# Google Sheets 운영 방법

이 앱은 먼저 무료/간단 운영을 위해 Google Sheets 백업 방식을 지원합니다.

## 1. Google Sheet 만들기

Google Drive에서 새 Google 스프레드시트를 만들고 이름을 예를 들어 `불당점 스마트 매니저 운영기록`으로 지정합니다.

## 2. 탭 만들기

아래 이름으로 시트 탭 6개를 만듭니다.

1. `employees`
2. `login_events`
3. `checklist`
4. `attendance_logs`
5. `handovers`
6. `chat_messages`

## 3. 앱에서 CSV 내려받기

1. 앱에 사장님 계정으로 로그인합니다.
2. 상단의 `Google Sheets 백업 모드` 영역에서 `시트용 CSV 내려받기`를 누릅니다.
3. CSV 파일 6개가 내려받아집니다.

파일과 붙여넣을 탭은 아래처럼 대응됩니다.

| CSV 파일 | Google Sheets 탭 |
| --- | --- |
| `01_employees.csv` | `employees` |
| `02_login_events.csv` | `login_events` |
| `03_checklist.csv` | `checklist` |
| `04_attendance_logs.csv` | `attendance_logs` |
| `05_handovers.csv` | `handovers` |
| `06_chat_messages.csv` | `chat_messages` |

## 4. Google Sheets에 넣기

각 CSV를 열어서 전체 선택 후 해당 탭의 A1 셀에 붙여넣습니다.

또는 Google Sheets에서 `파일 > 가져오기 > 업로드`로 CSV를 올리고, 가져오기 위치를 해당 탭으로 선택합니다.

## 5. 현재 방식의 의미

- 앱 데이터는 계속 브라우저에 저장됩니다.
- Google Sheets는 백업/공유/검토용 저장소입니다.
- 완전 자동 동기화는 다음 단계에서 Apps Script 또는 Google API로 구현할 수 있습니다.

## 6. 추천 운영

- 하루 마감 후 사장님이 CSV를 내려받아 Google Sheets에 백업
- 급여 정산 전 `attendance_logs` 탭 확인
- 퇴사자 기록은 삭제하지 않고 `employees` 탭에서 상태로 관리

## 생성된 Google Sheet

https://docs.google.com/spreadsheets/d/1q7izOmy2D01OaP7iPr3WwCeSOFKmiZpAIJwQUIwYwjw/edit?usp=sharing

