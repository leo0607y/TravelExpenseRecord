-- ============================================================
-- Tabi-Pay データベーススキーマ
-- Supabase SQL Editorで実行する
-- ============================================================

-- Groups（旅行グループ）
CREATE TABLE IF NOT EXISTS groups (
  group_id   TEXT PRIMARY KEY,
  invite_code TEXT UNIQUE NOT NULL,
  created_by  TEXT,
  approver_id TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Users（LINEユーザー）
CREATE TABLE IF NOT EXISTS users (
  user_id      TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  picture_url  TEXT,
  group_id     TEXT NOT NULL REFERENCES groups(group_id),
  role         TEXT NOT NULL DEFAULT 'member'
                 CHECK (role IN ('admin', 'member')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Trips（旅行プロジェクト）
CREATE TABLE IF NOT EXISTS trips (
  trip_id       UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id      TEXT NOT NULL REFERENCES groups(group_id),
  title         TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'active'
                  CHECK (status IN ('active', 'settled')),
  carry_over_in INTEGER NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_daily_summary_sent_on       DATE, -- 本日の支出サマリーを最後に送った日（同日の二重実行での再送防止）
  last_savings_reminder_sent_month TEXT, -- 月次積立リマインドを最後に送った月 'YYYY-MM'（同月の二重実行での再送防止）
  next_trip_title TEXT -- 精算宣言時に指定した次回旅行タイトル（全送金完了時に自動作成する旅行の名前に使う）
);
-- ※ 既存DBへの適用:
--   ALTER TABLE trips ADD COLUMN IF NOT EXISTS last_daily_summary_sent_on DATE;
--   ALTER TABLE trips ADD COLUMN IF NOT EXISTS last_savings_reminder_sent_month TEXT;
--   ALTER TABLE trips ADD COLUMN IF NOT EXISTS next_trip_title TEXT;

-- Savings（積立・入金履歴）
CREATE TABLE IF NOT EXISTS savings (
  saving_id   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id     UUID NOT NULL REFERENCES trips(trip_id) ON DELETE CASCADE,
  user_id     TEXT NOT NULL REFERENCES users(user_id),
  amount      INTEGER NOT NULL CHECK (amount > 0),
  title       TEXT,
  status      TEXT NOT NULL DEFAULT 'pending'
                CHECK (status IN ('pending', 'approved')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  approved_at TIMESTAMPTZ
);
-- ※ 既存DBへの適用: ALTER TABLE savings ADD COLUMN IF NOT EXISTS title TEXT;

-- Expenses（支出）
CREATE TABLE IF NOT EXISTS expenses (
  expense_id     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id        UUID NOT NULL REFERENCES trips(trip_id) ON DELETE CASCADE,
  payer_id       TEXT NOT NULL REFERENCES users(user_id),
  amount         INTEGER NOT NULL CHECK (amount > 0), -- 精算計算で使う円換算額（USDの場合は概算→後で確定額に修正する）
  currency       TEXT NOT NULL DEFAULT 'JPY' CHECK (currency IN ('JPY', 'USD')),
  foreign_amount NUMERIC, -- currency='USD'のときのドル建て金額（参考表示用。精算計算には使わない）
  payment_type   TEXT NOT NULL CHECK (payment_type IN ('card', 'cash')),
  title          TEXT NOT NULL,
  memo           TEXT,
  image_url      TEXT,
  paid_at        DATE NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- ※ 既存DBへの適用:
--   ALTER TABLE expenses ADD COLUMN IF NOT EXISTS currency TEXT NOT NULL DEFAULT 'JPY' CHECK (currency IN ('JPY', 'USD'));
--   ALTER TABLE expenses ADD COLUMN IF NOT EXISTS foreign_amount NUMERIC;

-- ExpenseBeneficiaries（支出受益者・中間テーブル）
CREATE TABLE IF NOT EXISTS expense_beneficiaries (
  expense_id UUID NOT NULL REFERENCES expenses(expense_id) ON DELETE CASCADE,
  user_id    TEXT NOT NULL REFERENCES users(user_id),
  PRIMARY KEY (expense_id, user_id)
);

-- Reminders（アプリ内から予約するリマインダー。指定日時にLINEへ送信される）
-- ※ created_by は users(user_id) への外部キーを付けていない。
--   本番DBのusersテーブルに一意制約が想定通り付いておらず
--   REFERENCES users(user_id) がエラーになったため（42830）。
--   ユーザーの正当性チェックはアプリ側（APIルート）で行っている。
CREATE TABLE IF NOT EXISTS reminders (
  reminder_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id     UUID NOT NULL REFERENCES trips(trip_id) ON DELETE CASCADE,
  group_id    TEXT NOT NULL REFERENCES groups(group_id),
  created_by  TEXT NOT NULL,
  message     TEXT NOT NULL,
  send_at     TIMESTAMPTZ NOT NULL,
  sent_at     TIMESTAMPTZ,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_reminders_pending ON reminders(send_at) WHERE sent_at IS NULL;
-- ※ 既存DBへの適用: 上記の CREATE TABLE / CREATE INDEX をSupabase SQL Editorでそのまま実行すればよい

-- SettlementTransfers（旅行の締め宣言時に確定する送金ルートと、各送金の完了状況）
-- 「締める」を宣言した時点の送金ルートをスナップショットとして保存し、
-- 全レコードが 'sent' になった瞬間に自動で旅行を settled にして次の旅行を作成する。
-- ※ from_user_id / to_user_id は users(user_id) への外部キーを付けていない。
--   本番DBのusersテーブルに一意制約が想定通り付いておらず
--   REFERENCES users(user_id) がエラーになったため（42830、reminders テーブルと同じ事情）。
--   ユーザーの正当性チェックはアプリ側（APIルート）で行っている。
CREATE TABLE IF NOT EXISTS settlement_transfers (
  transfer_id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id      UUID NOT NULL REFERENCES trips(trip_id) ON DELETE CASCADE,
  from_user_id TEXT NOT NULL,
  to_user_id   TEXT NOT NULL,
  amount       INTEGER NOT NULL CHECK (amount > 0),
  status       TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'sent')),
  sent_at      TIMESTAMPTZ,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_settlement_transfers_trip_id ON settlement_transfers(trip_id);
-- ※ 既存DBへの適用: 上記の CREATE TABLE / CREATE INDEX と、下記のPublication追加をSupabase SQL Editorで実行すること
--   ALTER PUBLICATION supabase_realtime ADD TABLE settlement_transfers;

-- ============================================================
-- Storage バケット（画像アップロード用）
-- ============================================================
-- Supabase Dashboard > Storage から "expense-images" バケットを作成すること
-- アクセス制御: private（Authenticated のみ読み書き可）

-- ============================================================
-- インデックス（パフォーマンス）
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_trips_group_id  ON trips(group_id);
-- 進行中(active)の旅行は1グループにつき1つだけ（次の旅行の二重作成をDB側でも防ぐ）
-- ※ 既存DBへの適用: 下記の CREATE UNIQUE INDEX をSupabase SQL Editorで実行すること
CREATE UNIQUE INDEX IF NOT EXISTS uq_trips_one_active_per_group
  ON trips(group_id) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS idx_savings_trip_id ON savings(trip_id);
CREATE INDEX IF NOT EXISTS idx_expenses_trip_id ON expenses(trip_id);
CREATE INDEX IF NOT EXISTS idx_expense_beneficiaries_expense_id
  ON expense_beneficiaries(expense_id);

-- ============================================================
-- Realtime（各自の精算状況をリアルタイム反映するため）
-- ============================================================
-- 支出・積立・旅行の変更をブラウザへリアルタイム配信できるようにする。
-- 既存DBへの適用: Supabase SQL Editorで以下を実行（テーブルは既に
-- publication に含まれている場合はエラーになるため、含まれていない
-- テーブルのみ実行すること）。
ALTER PUBLICATION supabase_realtime ADD TABLE expenses;
ALTER PUBLICATION supabase_realtime ADD TABLE savings;
ALTER PUBLICATION supabase_realtime ADD TABLE trips;
ALTER PUBLICATION supabase_realtime ADD TABLE settlement_transfers;

-- ============================================================
-- データAPI権限（GRANT）
-- ============================================================
-- Supabaseは 2026-10-30 以降、public スキーマに「新しく作ったテーブル」へ
-- anon / authenticated / service_role の権限を自動付与しなくなる。
-- （既存テーブルの権限はそのまま残るので、本番DBでの対応は不要）
-- 新規プロジェクト・DB作り直し時にも動くよう、ここで明示的に付与する。
--
-- 本アプリのアクセス経路:
--   - service_role: APIルート（lib/supabase/server.ts）からの全読み書き → 全テーブルに全権限
--   - anon: ブラウザ（lib/useTripRealtime.ts）のRealtime購読のみ → 購読対象テーブルにSELECTのみ
--   - authenticated: Supabase Authを使っていない（LINEログイン）ため付与しない
--
-- ★ 今後テーブルを追加するときは、CREATE TABLE と一緒に下記と同様の GRANT も書くこと。
--   Realtime購読するテーブルなら anon への SELECT も必要。
GRANT SELECT, INSERT, UPDATE, DELETE ON
  groups, users, trips, savings, expenses, expense_beneficiaries,
  reminders, settlement_transfers
  TO service_role;

GRANT SELECT ON expenses, savings, trips, settlement_transfers TO anon;
