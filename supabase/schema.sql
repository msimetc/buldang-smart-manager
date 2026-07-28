-- 불당점 스마트 매니저 Supabase schema
-- Supabase SQL Editor에서 한 번 실행합니다.
-- 로그인은 별도 회원가입 없이 매장 내부 PIN 방식이라, 앱은 Supabase Auth의
-- 익명 로그인(anonymous sign-in)으로 세션만 만들고 RLS는 "authenticated"에게 허용합니다.
-- Authentication > Sign In / Providers > Anonymous Sign-Ins 를 켜야 합니다.

create table if not exists public.employees (
  id text primary key,
  name text not null,
  title text not null,
  role text not null check (role in ('owner', 'manager', 'staff')),
  password text not null default '0000',
  status text not null default 'active' check (status in ('active', 'resigned')),
  started_at date not null default current_date,
  resigned_at date,
  hourly_wage integer not null default 10320,
  color text not null default '#A7D7C5',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.login_events (
  id bigint primary key,
  user_id text,
  name text not null,
  role text not null,
  logged_at text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.checklist_items (
  id bigint primary key,
  group_name text not null check (group_name in ('오픈', '마감')),
  label text not null,
  done boolean not null default false,
  created_at_text text,
  updated_at timestamptz not null default now()
);

create table if not exists public.attendance_logs (
  id bigint primary key,
  name text not null,
  schedule text,
  fingerprint text,
  qr text,
  status text not null,
  type text not null check (type in ('working', 'late', 'upcoming')),
  created_at timestamptz not null default now()
);

create table if not exists public.handovers (
  id bigint primary key,
  level text not null check (level in ('긴급', '확인', '일반')),
  title text not null,
  detail text not null,
  author text not null,
  time text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.chat_messages (
  id bigint primary key,
  room text not null check (room in ('전체 매장', '단체 주문', '오픈·마감')),
  author text not null,
  role text not null,
  text text not null,
  mine boolean default false,
  notice boolean default false,
  time text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.shifts (
  id bigint primary key,
  employee_id text not null,
  shift_date date not null,
  start_time text not null,
  end_time text not null,
  position text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.sales_entries (
  id bigint primary key,
  sale_date date not null,
  amount bigint not null,
  memo text,
  created_at timestamptz not null default now()
);

create table if not exists public.inventory_items (
  id bigint primary key,
  name text not null,
  qty numeric not null default 0,
  min_qty numeric not null default 0,
  unit text not null default '개',
  updated_at timestamptz not null default now()
);

create table if not exists public.reorder_requests (
  id bigint primary key,
  item_id bigint,
  item_name text not null,
  requested_at text not null,
  status text not null default '대기' check (status in ('대기', '완료')),
  created_at timestamptz not null default now()
);

create table if not exists public.group_orders (
  id bigint primary key,
  customer text not null,
  items_summary text not null,
  quantity integer not null default 1,
  pickup_time text not null,
  status text not null default '준비중' check (status in ('준비중', '완료')),
  created_at timestamptz not null default now()
);

alter table public.employees enable row level security;
alter table public.login_events enable row level security;
alter table public.checklist_items enable row level security;
alter table public.attendance_logs enable row level security;
alter table public.handovers enable row level security;
alter table public.chat_messages enable row level security;
alter table public.shifts enable row level security;
alter table public.sales_entries enable row level security;
alter table public.inventory_items enable row level security;
alter table public.reorder_requests enable row level security;
alter table public.group_orders enable row level security;

-- MVP: 매장 하나만 쓰는 전제로, 익명 로그인 세션(authenticated)이면 모두 읽고 쓸 수 있게 허용합니다.
-- 여러 매장을 지원하게 되면 store_id 컬럼 + 정책으로 좁혀야 합니다.
drop policy if exists "authenticated all employees" on public.employees;
create policy "authenticated all employees" on public.employees for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all login_events" on public.login_events;
create policy "authenticated all login_events" on public.login_events for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all checklist" on public.checklist_items;
create policy "authenticated all checklist" on public.checklist_items for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all attendance" on public.attendance_logs;
create policy "authenticated all attendance" on public.attendance_logs for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all handovers" on public.handovers;
create policy "authenticated all handovers" on public.handovers for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all chat" on public.chat_messages;
create policy "authenticated all chat" on public.chat_messages for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all shifts" on public.shifts;
create policy "authenticated all shifts" on public.shifts for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all sales" on public.sales_entries;
create policy "authenticated all sales" on public.sales_entries for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all inventory" on public.inventory_items;
create policy "authenticated all inventory" on public.inventory_items for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all reorder" on public.reorder_requests;
create policy "authenticated all reorder" on public.reorder_requests for all to authenticated using (true) with check (true);

drop policy if exists "authenticated all group_orders" on public.group_orders;
create policy "authenticated all group_orders" on public.group_orders for all to authenticated using (true) with check (true);

-- Realtime 구독을 위해 publication에 테이블 추가 (Supabase 기본 supabase_realtime publication 사용)
alter publication supabase_realtime add table
  public.employees,
  public.login_events,
  public.checklist_items,
  public.attendance_logs,
  public.handovers,
  public.chat_messages,
  public.shifts,
  public.sales_entries,
  public.inventory_items,
  public.reorder_requests,
  public.group_orders;
