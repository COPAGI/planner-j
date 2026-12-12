-- ============================================================
-- 주하 공부 플래너 — 가족이 같이 보기 (Supabase 설정)
-- 「우리 가족 책장」과 같은 Supabase 무료 프로젝트(family-bookshelf)에
-- 표 1개와 함수 2개를 더합니다. 책장 표(books·wishlist·goals)는 건드리지 않습니다.
-- 다시 실행해도 안전합니다.
--
-- 보안 방식 (책장보다 한 단계 더 막아 둠)
--  * 표 자체는 앱 키(anon)로 읽거나 목록을 볼 수 없습니다.
--  * 앱은 함수 2개(planner_get, planner_put)만 부를 수 있고,
--    가족 코드를 정확히 아는 기기만 그 가족의 플래너를 읽고 씁니다.
--  * 그래서 가족 코드는 짧은 단어 대신 앱이 만들어 주는 긴 코드를 쓰세요.
--  * 주하 이름 외의 개인정보(학교·주소·전화)는 플래너에 적지 않는 게 좋아요.
-- ============================================================

create table if not exists public.planner_state (
  family_code text primary key check (char_length(family_code) between 10 and 64),
  state       jsonb not null default '{}'::jsonb,
  rev         integer not null default 0,
  updated_at  timestamptz not null default now()
);

alter table public.planner_state enable row level security;
-- 정책을 하나도 만들지 않으므로 표를 직접 읽거나 쓸 수 없습니다.
revoke all on table public.planner_state from anon, authenticated;

-- 읽기: 가족 코드가 맞을 때만 그 한 줄을 돌려줍니다.
create or replace function public.planner_get(p_code text)
returns table (st jsonb, cur_rev integer, saved_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select s.state, s.rev, s.updated_at
  from public.planner_state s
  where s.family_code = p_code
    and char_length(p_code) between 10 and 64;
$$;

-- 쓰기: 마지막으로 받은 번호(p_base_rev)가 지금 번호와 같을 때만 저장합니다.
-- 다르면 ok=false 와 지금 번호를 돌려주고, 앱이 합친 뒤 다시 저장합니다.
create or replace function public.planner_put(p_code text, p_state jsonb, p_base_rev integer)
returns table (ok boolean, new_rev integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_cur integer;
begin
  if p_code is null or char_length(p_code) not between 10 and 64 then
    raise exception 'bad family code';
  end if;
  if p_state is null or jsonb_typeof(p_state) <> 'object' then
    raise exception 'bad state';
  end if;
  if pg_column_size(p_state) > 400000 then
    raise exception 'state too large';
  end if;

  select s.rev into v_cur from public.planner_state s where s.family_code = p_code for update;

  if not found then
    insert into public.planner_state (family_code, state, rev) values (p_code, p_state, 1);
    return query select true, 1;
    return;
  end if;

  if v_cur <> p_base_rev then
    return query select false, v_cur;
    return;
  end if;

  update public.planner_state
     set state = p_state, rev = v_cur + 1, updated_at = now()
   where family_code = p_code;
  return query select true, v_cur + 1;
end;
$$;

revoke all on function public.planner_get(text) from public;
revoke all on function public.planner_put(text, jsonb, integer) from public;
grant execute on function public.planner_get(text) to anon, authenticated;
grant execute on function public.planner_put(text, jsonb, integer) to anon, authenticated;

-- 끝. 앱(index.html)에는 책장과 같은 프로젝트 주소와 publishable 키만 들어갑니다.
