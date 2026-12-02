import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { sendLinePush } from "@/lib/line";

/**
 * GET /api/cron/announce            … 送信先の件数だけ返す（ドライラン。何も送らない）
 * GET /api/cron/announce?send=1     … 進行中の旅行がある全グループへお知らせを1通ずつ送る
 *
 * 新機能の告知など、運営からの一斉お知らせ用。GitHub Actions の手動実行（cron-jobs.yml の
 * announce-dry-run / announce-send）から CRON_SECRET 付きで呼び出す。
 * 送り直し事故を防ぐため、お知らせごとに送信期限を持たせ、期限を過ぎたら何もしない。
 * 次のお知らせを出すときは ANNOUNCEMENT の文面と期限を書き換えてデプロイする。
 */
const ANNOUNCEMENT = {
  // 2026-12-03 00:00 JST を過ぎたら送信しない
  sendUntil: new Date("2026-12-02T15:00:00.000Z"),
  text: [
    "【お知らせ】🏂 スノボver. が登場しました！",
    "",
    "すっかり冬の季節になりましたね。",
    "そろそろ、滑りに行きたくなってきませんか？⛷️",
    "",
    "アプリのデザインを雪山仕様に衣替えしました❄️",
    "・雪が舞うヘッダーと冬空カラー",
    "・ゴンドラ、雪だるま、温泉ザルなど新イラスト26種",
    "・ニット帽のシロクマが新マスコットに",
    "",
    "標準／グアム／韓国のデザインにも、画面右下のボタンからいつでも戻せます。",
  ].join("\n"),
};

export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const send = req.nextUrl.searchParams.get("send") === "1";
  if (send && new Date() >= ANNOUNCEMENT.sendUntil) {
    return NextResponse.json({ ok: false, reason: "expired" }, { status: 410 });
  }

  const supabase = createAdminClient();
  const { data: trips } = await supabase.from("trips").select("group_id").eq("status", "active");
  const groupIds = [...new Set((trips ?? []).map((t) => t.group_id))];

  let toLineGroups = 0;
  let toIndividuals = 0;

  for (const groupId of groupIds) {
    const [{ data: group }, { data: members }] = await Promise.all([
      supabase.from("groups").select("line_group_id").eq("group_id", groupId).maybeSingle(),
      supabase.from("users").select("user_id").eq("group_id", groupId),
    ]);

    // 他の通知と同じく、LINEグループ連携済みならグループへ1通、未連携ならメンバー個別に送る
    if (group?.line_group_id) {
      toLineGroups += 1;
      if (send) await sendLinePush(group.line_group_id, ANNOUNCEMENT.text);
    } else {
      toIndividuals += (members ?? []).length;
      if (send) await Promise.all((members ?? []).map((m) => sendLinePush(m.user_id, ANNOUNCEMENT.text)));
    }
  }

  // ログはActionsの公開ログに残るため、件数だけを返す
  return NextResponse.json({ ok: true, sent: send, groups: groupIds.length, toLineGroups, toIndividuals });
}
