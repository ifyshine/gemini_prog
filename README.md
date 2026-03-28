# To-Do List Application & Python Utilities

현대적이고 반응형인 To-Do List 애플리케이션과 유틸리티 Python 스크립트가 포함된 프로젝트입니다.

## 📝 프로젝트 개요

이 프로젝트는 순수 웹 기술을 사용하여 구축된 To-Do List 애플리케이션을 핵심으로 하며, 데이터 영속성을 위해 브라우저의 `localStorage`를 사용합니다. 또한 수치 연산을 수행하는 간단한 Python 스크립트들을 포함하고 있습니다.

## 🚀 주요 기능 (To-Do List)

- **할 일 관리:** 할 일 추가, 완료 상태 토글, 삭제 기능 제공.
- **필터링:** "전체", "진행 중", "완료" 상태별 할 일 필터링.
- **일괄 작업:** 완료된 모든 할 일을 한 번에 삭제.
- **통계 및 정보:** 남은 할 일 개수 실시간 카운터 및 동적 날짜 표시.

## 🛠 사용된 기술

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Icons:** [Lucide Icons](https://lucide.dev/) (CDN 로드)
- **Utilities:** Python 3 (square.py, sum.py)

## 📁 디렉토리 구조

- `todo-app/`: To-Do List 애플리케이션 관련 파일.
  - `index.html`: 메인 레이아웃 및 구조.
  - `style.css`: 반응형 디자인 및 스타일.
  - `app.js`: 애플리케이션 로직 및 상태 관리.
- `square.py`: 수치 제곱 연산 스크립트.
- `sum.py`: 수치 합계 연산 스크립트.
- `GEMINI.md`: 프로젝트 상세 기술 문서.

## 🏃 실행 방법

### To-Do List
1. `todo-app/index.html` 파일을 최신 웹 브라우저에서 직접 실행하세요. 별도의 빌드 과정이나 서버가 필요하지 않습니다.

### Python Utilities
1. 터미널에서 다음 명령어로 스크립트를 실행할 수 있습니다.
   ```bash
   python3 square.py
   python3 sum.py
   ```

## 📜 개발 규칙

- **명명 규칙:** 웹 프로젝트의 표준 관례(JS: camelCase, CSS: kebab-case)를 따릅니다.
- **상태 관리:** `app.js`의 중앙 `todos` 배열에서 상태를 관리하며, 상태 변경 시마다 UI가 다시 렌더링됩니다.
