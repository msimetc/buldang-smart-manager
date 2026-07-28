# 불당점 스마트 매니저

맘스터치 천안 불당점의 매니저 부재 상황을 보완하기 위한 매장 운영 관리 웹앱입니다.

**배포 주소:** https://msimetc.github.io/buldang-smart-manager/

## 포함된 기능

- 사장용 오늘의 매장 대시보드 (실제 오늘 날짜/요일 기준)
- 주간 근무 스케줄 등록·삭제
- QR 출퇴근 기록
- 오픈·마감 체크리스트
- 인수인계 게시판 (작성/확인)
- 매장 채팅
- 직원 계정 관리 (추가/비밀번호 변경/퇴사·복직/완전 삭제)
- 급여 관리 (주간 근무시간 × 시급, CSV 다운로드)
- 매출 분석 (일별 매출 입력, 통계, 간이 차트)
- 재고·발주 관리 (재고 부족 알림, 발주 요청 이력)
- 단체 주문 관리
- 알림 드롭다운 (인수인계/재고/체크리스트 미완료 요약)
- 통합 검색
- 모바일 반응형 화면

## 데이터 저장 방식

**Supabase**를 실시간 백엔드로 사용합니다. 사장님/직원이 각자 다른 기기로 접속해도 체크리스트, 채팅, 인수인계, 스케줄, 재고 등 모든 데이터가 실시간으로 동일하게 보입니다 (Supabase Realtime 구독).

- 로그인은 매장 내부 PIN 방식이며, Supabase Auth의 익명 로그인(anonymous sign-in)으로 세션을 발급받아 RLS(Row Level Security)를 통과합니다.
- `.env`에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`가 없으면 브라우저 로컬 저장소만 사용하는 오프라인 모드로 자동 전환됩니다.
- 연결 방법은 `SUPABASE_SETUP.md`, 스키마는 `supabase/schema.sql` 참고.

기본 로그인 비밀번호 (초기 시드 계정):

- 사장님: `0000`
- 김지윤: `1111`
- 박서준: `2222`
- 그 외 직원: `0000`

실제 운영 시에는 직원 관리 화면에서 비밀번호를 바꿔주세요.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시되는 주소로 접속합니다.

## 빌드 / 배포

```bash
npm run build
npm run preview
```

`main` 브랜치에 push하면 GitHub Actions(`.github/workflows/deploy.yml`)가 자동으로 빌드하여 GitHub Pages에 배포합니다. 빌드에 필요한 환경변수는 저장소 Settings → Secrets and variables → Actions에 등록되어 있습니다:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_GOOGLE_SHEET_URL` (선택)

## Google Sheets 백업

Supabase와 별개로, 사장님 화면의 `시트용 CSV 내려받기` 버튼으로 운영 기록을 CSV로 내려받아 Google Sheets에 백업할 수 있습니다. 자세한 내용은 `GOOGLE_SHEETS_SETUP.md` 참고.

## 다음 개발 단계 후보

- 지문 출퇴근 기록기 실제 연동
- Supabase Auth 기반 정식 로그인(현재는 PIN 방식)
- CAPTCHA 등 익명 로그인 남용 방지 장치
