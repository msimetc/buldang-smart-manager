# Supabase 연결 방법

## 연결 순서

1. https://supabase.com 에서 새 프로젝트 생성
2. SQL Editor에서 `supabase/schema.sql` 실행 (테이블 11개 + RLS 정책 생성)
3. **Authentication → Sign In / Providers → Allow anonymous sign-ins** 켜기 (필수)
4. Project Settings → API에서 Project URL과 Publishable(anon) key 복사
5. `.env.example`을 `.env`로 복사 후 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 입력

## 동작 방식

- 앱은 `src/lib/supabaseClient.ts`에서 익명 로그인(`signInAnonymously`)으로 세션을 만듭니다. 로그인 폼 없이 자동으로 처리됩니다.
- `supabase/schema.sql`의 RLS 정책은 `to authenticated`로 설정되어 있어서, 이 익명 세션이 있어야 테이블을 읽고 쓸 수 있습니다.
- `src/lib/sync.ts`의 `useSyncedCollection` 훅이 각 데이터(직원, 스케줄, 체크리스트, 채팅 등)를 Supabase와 실시간(Realtime) 구독으로 동기화합니다.
- `.env`에 URL/키가 없으면 `isSupabaseConfigured`가 `false`가 되어 브라우저 로컬 저장소만 쓰는 오프라인 모드로 자동 전환됩니다.

## 보안 메모

- 이 앱은 매장 내부 PIN 로그인이라 직원 비밀번호(4자리 PIN 등)도 `employees` 테이블에 함께 저장됩니다. 실제 계좌·주민번호 같은 민감 정보가 아니라는 전제의 MVP 설계입니다.
- RLS는 "익명 로그인 세션이면 전부 허용"으로 열려 있습니다. 여러 매장을 지원하게 되면 `store_id` 컬럼과 정책으로 데이터를 분리해야 합니다.
- 무제한 익명 로그인은 남용될 수 있으니, Supabase 대시보드에서 **CAPTCHA(hCaptcha/Turnstile) 연동**을 켜는 것을 권장합니다 (Authentication 설정 화면에 안내가 뜹니다).
- 실제 운영 로그인을 강화하려면 나중에 Supabase Auth의 이메일/비밀번호 또는 매직링크로 전환할 수 있습니다.
