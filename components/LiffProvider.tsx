"use client";

import { createContext, useContext, useState, useCallback, useRef, useEffect } from "react";
import Script from "next/script";
import type { LiffProfile, Group, User, Trip } from "@/types";
import GroupSelectScreen from "./GroupSelectScreen";
import { useTheme } from "@/lib/theme-context";
import PalmSunset from "./guam-illustrations/PalmSunset";
import Gyeongbokgung from "./korea-illustrations/Gyeongbokgung";
import SnowMountain from "./snow-illustrations/SnowMountain";

interface GroupEntry {
  user: User;
  group: Group;
  trip: Trip | null;
  members: User[];
}

interface LiffContextValue {
  ready: boolean;
  error: string | null;
  profile: LiffProfile | null;
  group: Group | null;
  groupId: string | null;
  currentUser: User | null;
  members: User[];
  activeTrip: Trip | null;
  isAdmin: boolean;
  canApprove: boolean;
  reload: () => void;
  switchGroup: () => void;
  updateGroupApprover: (approverId: string) => void;
}

const Ctx = createContext<LiffContextValue>({
  ready: false,
  error: null,
  profile: null,
  group: null,
  groupId: null,
  currentUser: null,
  members: [],
  activeTrip: null,
  isAdmin: false,
  canApprove: false,
  reload: () => {},
  switchGroup: () => {},
  updateGroupApprover: () => {},
});

export function useLiff() {
  return useContext(Ctx);
}

export default function LiffProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [needLogin, setNeedLogin] = useState(false);
  const [needGroupSelect, setNeedGroupSelect] = useState(false);
  const [existingGroups, setExistingGroups] = useState<GroupEntry[]>([]);
  const [profile, setProfile] = useState<LiffProfile | null>(null);
  const [group, setGroup] = useState<Group | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [members, setMembers] = useState<User[]>([]);
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const initCalled = useRef(false);

  // 開発サーバーでNEXT_PUBLIC_LIFF_IDが未設定の場合、LINEログインなしで
  // 動作確認できるようにするバイパス（本番ビルドでは絶対に発動しない）
  const isDevBypass = process.env.NODE_ENV !== "production" && !process.env.NEXT_PUBLIC_LIFF_ID;

  const initDevBypass = useCallback(async () => {
    if (initCalled.current) return;
    initCalled.current = true;

    try {
      const devProfile: LiffProfile = {
        userId: "dev-local-user",
        displayName: "開発ユーザー",
        pictureUrl: undefined,
      };
      setProfile(devProfile);

      const res = await fetch(`/api/users/me?userId=${encodeURIComponent(devProfile.userId)}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(`[開発バイパス] 確認エラー: ${body.error ?? "不明（Supabaseの環境変数が未設定の可能性があります）"}`);
        return;
      }

      const { groups } = await res.json();
      setExistingGroups(groups ?? []);
      setNeedGroupSelect(true);
    } catch (e) {
      initCalled.current = false;
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  const init = useCallback(async () => {
    if (initCalled.current) return;
    initCalled.current = true;

    try {
      const liffId = process.env.NEXT_PUBLIC_LIFF_ID;
      if (!liffId) { setError("NEXT_PUBLIC_LIFF_ID が未設定です"); return; }

      const liff = window.liff;
      if (!liff) { setError("LIFF SDKが見つかりません"); return; }

      await Promise.race([
        liff.init({ liffId }),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error("init() 10秒タイムアウト")), 10000)
        ),
      ]);

      if (!liff.isLoggedIn()) { setNeedLogin(true); return; }

      const p = await liff.getProfile();
      const liffProfile: LiffProfile = {
        userId: p.userId,
        displayName: p.displayName,
        pictureUrl: p.pictureUrl,
      };
      setProfile(liffProfile);

      const res = await fetch(`/api/users/me?userId=${encodeURIComponent(liffProfile.userId)}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(`確認エラー: ${body.error ?? "不明"}`);
        return;
      }

      const { groups } = await res.json();
      setExistingGroups(groups ?? []);
      setNeedGroupSelect(true);
    } catch (e) {
      initCalled.current = false;
      setError(e instanceof Error ? e.message : String(e));
    }
  }, []);

  const handleGroupSelected = useCallback((
    selectedGroup: Group,
    selectedMembers: User[],
    selectedTrip: Trip | null,
    selectedUser: User
  ) => {
    setGroup(selectedGroup);
    setMembers(selectedMembers);
    setActiveTrip(selectedTrip);
    setCurrentUser(selectedUser);
    setNeedGroupSelect(false);
    setReady(true);
  }, []);

  const handleLogin = () => {
    window.liff.login({ redirectUri: window.location.href });
  };

  const reload = useCallback(() => {
    initCalled.current = false;
    setReady(false);
    setError(null);
    setNeedLogin(false);
    setNeedGroupSelect(false);
    setExistingGroups([]);
    setProfile(null);
    setGroup(null);
    setCurrentUser(null);
    setMembers([]);
    setActiveTrip(null);
    if (isDevBypass) initDevBypass(); else init();
  }, [init, initDevBypass, isDevBypass]);

  // グループ選択画面に戻る（グループ切り替え）
  const switchGroup = useCallback(() => {
    setReady(false);
    setGroup(null);
    setCurrentUser(null);
    setMembers([]);
    setActiveTrip(null);
    // existingGroups は再取得
    if (profile) {
      fetch(`/api/users/me?userId=${encodeURIComponent(profile.userId)}`)
        .then((r) => r.json())
        .then(({ groups }) => {
          setExistingGroups(groups ?? []);
          setNeedGroupSelect(true);
        })
        .catch(() => setNeedGroupSelect(true));
    } else {
      setNeedGroupSelect(true);
    }
  }, [profile]);

  const updateGroupApprover = useCallback((approverId: string) => {
    setGroup((prev) => prev ? { ...prev, approver_id: approverId } : null);
  }, []);

  const isAdmin = currentUser?.role === "admin";
  const canApprove = group?.approver_id
    ? currentUser?.user_id === group.approver_id
    : isAdmin;

  // 開発バイパス時はLINEのSDK読み込みを待たずに即座に開始する
  useEffect(() => {
    if (isDevBypass) initDevBypass();
  }, [isDevBypass, initDevBypass]);

  return (
    <>
      {!isDevBypass && (
        <Script
          src="https://static.line-scdn.net/liff/edge/2/sdk.js"
          strategy="afterInteractive"
          onLoad={init}
          onError={() => setError("LIFF SDK の読み込みに失敗しました")}
        />
      )}
      <Ctx.Provider value={{
        ready, error, profile, group,
        groupId: group?.group_id ?? null,
        currentUser, members, activeTrip,
        isAdmin, canApprove, reload, switchGroup, updateGroupApprover,
      }}>
        {!ready && (
          <div className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50 p-6 gap-4">
            {error && (
              <div className="w-full max-w-sm bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-700 whitespace-pre-wrap">
                ⚠️ {error}
              </div>
            )}
            {needLogin && !error && (
              <div className="text-center">
                {theme === "guam" && (
                  <PalmSunset className="w-28 h-32 mx-auto mb-2" />
                )}
                {theme === "korea" && (
                  <Gyeongbokgung className="w-32 h-24 mx-auto mb-2" />
                )}
                {theme === "snow" && (
                  <SnowMountain className="w-32 h-24 mx-auto mb-2" />
                )}
                <p className="text-sm text-gray-500 mb-3">LINEアカウントでのログインが必要です</p>
                <button
                  onClick={handleLogin}
                  className="bg-brand-green text-white rounded-xl px-6 py-3 font-bold text-sm"
                >
                  LINEでログイン
                </button>
              </div>
            )}
            {needGroupSelect && profile && !error && (
              <GroupSelectScreen
                profile={profile}
                existingGroups={existingGroups}
                onSelected={handleGroupSelected}
              />
            )}
            {!error && !needLogin && !needGroupSelect && (
              <div className="w-8 h-8 border-4 border-brand-green border-t-transparent rounded-full animate-spin" />
            )}
            {error && (
              <button onClick={reload} className="text-sm text-brand-green underline">
                再試行
              </button>
            )}
          </div>
        )}
        {children}
      </Ctx.Provider>
    </>
  );
}
