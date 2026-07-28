# 실사용 연결 메모

## 현재 단계
- 앱은 아직 브라우저 로컬 저장을 기본 저장소로 사용합니다.
- `.env`에 Supabase URL/Anon Key를 넣으면 앱 상단 안내에 연결 준비 상태가 표시됩니다.
- 실제 원격 저장 전환을 위해 `supabase/schema.sql`을 추가했습니다.

## Supabase 연결 순서
1. Supabase 프로젝트 생성
2. SQL Editor에서 `supabase/schema.sql` 실행
3. `.env.example`을 `.env`로 복사
4. `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 입력
5. 다음 구현 단계에서 localStorage 훅을 Supabase 쿼리로 교체

## 보안 메모
- 현재 MVP 비밀번호는 로컬 저장소에 평문 저장됩니다.
- 실제 운영에서는 Supabase Auth 또는 서버 함수에서 해시 처리해야 합니다.
- 퇴사자는 삭제하지 않고 `status = resigned`로 관리해야 과거 기록이 보존됩니다.

## 원격 동기화 구현 상태

- `src/lib/supabaseSync.ts`가 Supabase REST API 푸시/풀을 담당합니다.
- 앱의 사장님 화면에 원격 저장/원격 불러오기 패널이 추가되었습니다.
- `.env`에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`가 없으면 버튼은 비활성화됩니다.
- 직원 비밀번호는 Supabase로 전송하지 않습니다. 실제 운영 로그인은 Supabase Auth로 분리해야 합니다.
