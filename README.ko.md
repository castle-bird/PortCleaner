<div align="center">

<img src="src-tauri/icons/128x128@2x.png" alt="Port Cleaner" width="96" />

# Port Cleaner

**내 PC에서 포트를 열고 있는 프로그램을 찾아 한 번에 정리하는 데스크톱 앱**

[![Version](https://img.shields.io/badge/version-1.0.0-5ef2c0)](https://github.com/castle-bird/PortCleaner/releases)
[![Tauri](https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white)](https://tauri.app)
[![Platform](https://img.shields.io/badge/platform-Windows%2011-0078D4)](https://github.com/castle-bird/PortCleaner)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow)](LICENSE)

[English](README.md) · **한국어**

[웹사이트](https://portcleaner.pages.dev/) · [주요 기능](#주요-기능) · [화면 미리보기](#화면-미리보기) · [설치 및 실행](#설치-및-실행) · [구성](#구성) · [글꼴·라이선스](#글꼴라이선스)

</div>

> "3000번 포트를 누가 쓰고 있지?"를 터미널 명령어(`netstat`, `taskkill`) 없이 한눈에 확인하고 바로 정리합니다.

![Port Cleaner 메인 화면](images/playground.png)

*Node·Python·Java 개발 서버가 실행 중일 때의 화면입니다. 창을 넓히면 양옆에서 각 프로그램의 픽셀 몬스터가 돌아다닙니다.*

---

## 주요 기능

- **프로그램별 카드**: 포트를 열고 있는 프로그램마다 카드 하나로 묶어, 해당 프로그램이 사용 중인 모든 포트 번호를 한눈에 보여줍니다.
- **개발 서버 우선 정리**: `node`, `python`, `java`, `deno`, `bun`, `dotnet`, `php`, `ruby` 등 실행기가 직접 지정한 포트(49152번 미만)를 열고 있으면 상단에 모아 표시하고, 나머지 프로그램은 접어 둡니다.
- **2단계 치우기 확인**: 실수로 종료하지 않도록 **치우기** 버튼을 두 번 눌러야 프로세스를 종료합니다.
- **외부 접속 포트 강조**: `127.0.0.1` 로컬 전용이 아닌 외부 기기에서 접속 가능한 포트는 붉은 선과 개수로 바로 표시합니다.
- **시스템 프로세스 보호**: Windows 자체 프로세스는 조회만 가능하고 실수로 끌 수 없도록 잠금 처리합니다.
- **빠른 검색·하이라이트**: 포트 번호나 프로그램 이름으로 실시간 필터링하며, 일치하는 포트 번호를 강조 표시합니다.
- **시스템 트레이 상주·중복 실행 방지**: 창을 닫으면 트레이로 숨겨지며, 앱을 다시 실행하면 새 창 대신 기존 창을 앞으로 띄웁니다. 완전히 끄려면 트레이 메뉴에서 **종료**를 선택합니다.
- **픽셀 몬스터**: 프로그램 이름마다 고유한 픽셀 몬스터가 생성됩니다. 창을 넓히면 양옆 빈 공간에서 몬스터들이 걸어 다니고, 클릭하면 점프합니다.
- **한국어·영어 지원**: 시스템 언어를 자동 감지하며, 상단 타이틀바의 `EN` / `KO` 버튼으로 언제든 전환할 수 있습니다.

| 화면 요소 | 하는 일 |
| --- | --- |
| **개발 서버** | 로컬에서 띄워둔 개발 서버 프로세스를 상단에 우선 표시합니다 |
| **그 밖의 프로그램** | 개발 서버 외에 포트를 열고 있는 일반 프로그램을 접어 두었다가 필요할 때 펼쳐 봅니다 |
| **시스템 보기** | 잠금 처리된 Windows 시스템 프로세스까지 목록에 함께 표시합니다 |
| **치우기 → 한 번 더!** | 2.5초 안에 한 번 더 눌러야 해당 프로세스를 종료하고 열려 있던 포트를 모두 닫습니다 |
| **외부 접속 표시** | 다른 기기에서도 접근할 수 있는 포트에 붉은 왼쪽 테두리로 경고 표시를 붙입니다 |

---

## 화면 미리보기

<table>
  <tr>
    <td align="center" width="33%">
      <img src="images/main.png" alt="기본 화면" />
      <br />
      <sub><b>기본 화면</b> — 개발 서버와 외부 접속 포트(붉은 선)를 한눈에 확인</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/confirm.png" alt="치우기 2단계 확인" />
      <br />
      <sub><b>2단계 확인</b> — 첫 클릭 시 버튼이 경고로 바뀌고 몬스터가 겁을 먹음</sub>
    </td>
    <td align="center" width="33%">
      <img src="images/search.png" alt="포트 검색" />
      <br />
      <sub><b>실시간 검색</b> — 포트 번호나 이름으로 찾고 일치하는 포트를 강조</sub>
    </td>
  </tr>
</table>

---

## 지원 환경

- **Windows 11**에서 빌드와 동작을 확인했습니다.
- macOS와 Linux는 아직 빌드하거나 실행해 보지 않았습니다.

---

## 설치 및 실행

### 릴리즈 설치

[Releases](https://github.com/castle-bird/PortCleaner/releases)에서 최신 버전의 Windows 설치 파일을 내려받아 실행합니다.

> 코드 서명이 없는 오픈소스 앱이라 처음 실행할 때 Windows SmartScreen 경고가 뜰 수 있습니다. **추가 정보 → 실행**을 누르면 정상 실행됩니다.

### 소스에서 직접 실행·빌드

[Node.js](https://nodejs.org)와 [Rust](https://rustup.rs)가 필요합니다.
Windows에서는 Visual Studio C++ Build Tools도 필요합니다 ([Tauri 준비물](https://tauri.app/start/prerequisites/)).

```sh
npm install
npm run tauri dev     # 개발 모드로 실행
npm run tauri build   # 설치 파일 만들기
```

---

## 구성

- **화면**: React + TypeScript + Vite (`src/`)
- **본체**: Rust + [Tauri 2](https://tauri.app) (`src-tauri/`)
  - [`listeners`](https://crates.io/crates/listeners): 열린 TCP 포트와 프로세스 탐색
  - [`sysinfo`](https://crates.io/crates/sysinfo): 프로세스 종료
  - [`tauri-plugin-single-instance`](https://v2.tauri.app/plugin/single-instance/): 중복 실행 방지 및 기존 창 활성화
- **아이콘**: `app-icon.svg`를 수정한 뒤 `npx tauri icon app-icon.svg`로 아이콘 세트를 다시 생성합니다.

---

## 더 알아보기

- 만든 사람: [castle-bird](https://github.com/castle-bird)
- 의견·버그 제보: [Issues](https://github.com/castle-bird/PortCleaner/issues)

## 글꼴·라이선스

- 글꼴: [Jetendard](https://github.com/kuskhan/jetendard) (SIL Open Font License 1.1, 전문은 [`src/fonts/LICENSE-Jetendard.txt`](src/fonts/LICENSE-Jetendard.txt) 참고)
- 프로젝트 라이선스: [MIT License](LICENSE)
