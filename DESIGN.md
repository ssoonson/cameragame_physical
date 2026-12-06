---
name: 추울발 드림팀!
description: 사람 모양으로 오려낸 칸 공책 벽을 몸으로 통과하고, 선생님 빨간 펜으로 채점받는 교실 몸놀이 게임
colors:
  cover: "#1d6f47"
  cover-dk: "#145234"
  red: "#d92b2b"
  red-dk: "#b31f1f"
  st-yellow: "#ffd23f"
  hi: "#ffe45c"
  paper: "#fafcf7"
  grid: "#cfe7d6"
  grid-2: "#a9d6b8"
  pencil: "#2c3236"
  pencil-2: "#586168"
  cell-white: "#ffffff"
  tape: "rgba(236, 222, 182, 0.92)"
  tape-edge: "rgba(190, 170, 120, 0.45)"
  play-dark: "#10140f"
  disabled-paper: "#e6e8e3"
  disabled-ink: "#7d857f"
typography:
  display:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(3rem, 7vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 400
  title:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2.3rem"
    fontWeight: 400
  sticker-label:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(1.6rem, 2.6vw, 2.2rem)"
    fontWeight: 400
    lineHeight: 1.05
  button:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 400
    letterSpacing: "0.02em"
  label:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 400
  stamp:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "system-ui, -apple-system, Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.6
  hand-numeral:
    fontFamily: "Gaegu, Apple SD Gothic Neo, sans-serif"
    fontSize: "6.4rem"
    fontWeight: 700
    lineHeight: 1
  hand-name:
    fontFamily: "Gaegu, Apple SD Gothic Neo, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 700
    lineHeight: 1.05
  hand-choice:
    fontFamily: "Gaegu, Apple SD Gothic Neo, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 700
    lineHeight: 1.1
  hand-link:
    fontFamily: "Gaegu, Apple SD Gothic Neo, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
  pen-score:
    fontFamily: "Nanum Pen Script, Gaegu, cursive"
    fontSize: "3.4rem"
    fontWeight: 400
    lineHeight: 1
  pen-verdict:
    fontFamily: "Nanum Pen Script, Gaegu, cursive"
    fontSize: "clamp(4.4rem, 15vh, 8.4rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  nameplate: "3px"
  spine: "4px"
  hud: "6px"
  sheet: "10px"
  page: "14px"
  sticker: "16px"
  none: "0px"
spacing:
  cell: "34px"
  cell-tv: "42px"
  xs: "6px"
  sm: "10px"
  md: "22px"
  lg: "48px"
components:
  button-sticker:
    backgroundColor: "{colors.st-yellow}"
    textColor: "{colors.pencil}"
    typography: "{typography.button}"
    rounded: "{rounded.sticker}"
    padding: "14px 30px 12px"
  button-sticker-disabled:
    backgroundColor: "{colors.disabled-paper}"
    textColor: "{colors.disabled-ink}"
    rounded: "{rounded.sticker}"
  link-pencil:
    textColor: "{colors.pencil}"
    typography: "{typography.hand-link}"
    padding: "8px 4px"
  choice-circle:
    textColor: "{colors.pencil}"
    typography: "{typography.hand-choice}"
    padding: "6px 14px"
  choice-circle-checked:
    textColor: "{colors.red-dk}"
    typography: "{typography.hand-choice}"
  input-line:
    textColor: "{colors.pencil}"
    typography: "{typography.hand-name}"
    rounded: "{rounded.none}"
    padding: "4px 4px 6px"
  write-cell:
    backgroundColor: "{colors.cell-white}"
    textColor: "{colors.pencil}"
    typography: "{typography.hand-numeral}"
    size: "128px"
  tape-label:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.pencil}"
    typography: "{typography.hand-choice}"
    padding: "6px 16px 4px"
  button-tape:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.pencil}"
    padding: "8px 18px 6px"
  nameplate:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.cover-dk}"
    typography: "{typography.display}"
    rounded: "{rounded.nameplate}"
    padding: "30px 40px 26px"
  worksheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pencil}"
    rounded: "{rounded.sheet}"
    padding: "34px 48px 32px 70px"
  note-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.pencil}"
    rounded: "{rounded.spine}"
    padding: "26px 30px 24px"
  score-total:
    textColor: "{colors.red}"
    typography: "{typography.pen-score}"
---

# Design System: 추울발 드림팀!

## Overview

**Creative North Star: "받아쓰기 공책 (The Dictation Notebook)"**

이 게임의 모든 화면은 초등학생 책가방 속 받아쓰기 공책 한 권이다. 진한 초록 표지가 첫 화면과 교실 TV의 바탕을 차지하고, 읽을 거리는 모두 그 위에 놓인 흰 칸 공책 종이에 있다. 다가오는 벽도 사람 모양으로 오려낸 공책 한 장이고, 통과하면 선생님이 빨간 펜으로 ○를 그리고 '참 잘했어요' 도장을 찍어 준다. 실패하면 그 공책 벽이 가운데부터 찢어진다.

글씨는 세 사람이 쓴다. 공책 표지와 학습지에 찍힌 인쇄체(Do Hyeon), 아이가 연필로 꾹꾹 눌러 쓴 숫자와 이름(Gaegu 굵게), 선생님의 빨간 펜(Nanum Pen Script). 누가 썼는지가 곧 의미다. 주요 행동은 표지나 종이에 붙인 흰 테두리 다이컷 스티커, 보조 행동은 물결 연필 밑줄, 고른 답은 빨간 펜 동그라미다. 라벨과 QR은 마스킹 테이프가 붙들고 있다. 칸 공책 격자선, 점선 십자 쓰기 칸, 연필 빗금은 장식이 아니라 이 세계의 재료다.

밀도는 낮고 크기는 크다. 학생은 2~3걸음, TV는 몇 미터 떨어져서 보므로 숫자는 쓰기 칸을 가득 채우고, 상태는 색·모양·문구가 함께 전한다. 이 방향이 거부한 기본값은 어두운 게임 HUD, 네온, 노란 벽돌, 파스텔 카드 메뉴다.

**Key Characteristics:**
- 초록 표지 위에 흰 칸 공책 종이: 표지는 바탕, 종이는 읽는 면
- 세 목소리 글씨: 인쇄체 · 아이 연필 · 선생님 빨간 펜
- 빨간색은 언제나 선과 글씨(잉크)이고 면이 아니다
- 손으로 붙인 물건(스티커, 테이프, 쪽지, 도장)은 살짝 기울고, 인쇄된 종이는 반듯하다
- 판정은 모양으로 먼저: 빨간 ○ 대 연필 ✕, 도장 대 찢어진 벽

## Colors

진한 공책 표지 초록과 흰 칸 종이가 면을 나누고, 선생님 빨간 펜 하나가 모든 판정을 맡으며, 노랑은 스티커와 형광펜으로만 짧게 나온다.

### Primary
- **공책 표지 초록 Notebook Cover Green** (#1d6f47): 첫 화면, 교실 TV, 참가·연습 학습지 뒤의 책상 바탕. 표지에는 아주 옅은 종이 결 노이즈(fractalNoise, 알파 0.09)가 겹친다. 표지 위 글씨는 흰색(대비 6.15:1)만 쓴다. 연결 성공 문구(`.conn.ok`)에도 쓰인다.
- **제본 초록 Spine Green** (#145234): 인쇄체 제목, 이름표의 이중 테두리(7px double), 스티커 화면 테두리·아이콘 선, 출석부 번호. 종이 위에서 8.89:1.

### Secondary
- **선생님 빨간 펜 Teacher's Red Pen** (#d92b2b): 판정과 채점 전용. 고른 설정의 동그라미, 맞은 관절 ○, 통과 링, 채점표의 ○와 점수, 순위 숫자, 목록 번호, 도장, 공책 왼쪽 여백선(알파 0.35~0.5), 목표선. 종이 위 4.69:1.
- **진한 빨간 펜 Deep Red Pen** (#b31f1f): 동그라미 친 선택지의 글씨, 오류 문구. 작은 글씨에 빨강이 필요할 때 이쪽을 쓴다(6.49:1).

### Tertiary
- **스티커 노랑 Sticker Yellow** (#ffd23f): 주요 행동 스티커 버튼의 면. 연필 글씨와 9.0:1.
- **형광펜 노랑 Highlighter Yellow** (#ffe45c): 형광펜 밑칠(1등 모둠 이름, 실패 문구 띠, 설명서 소제목·강조), 선택 영역, 현재 입력 칸 표시, 표지 위 포커스 링.

### Neutral
- **칸 공책 종이 Grid Paper White** (#fafcf7): 모든 읽는 면의 바탕. 공책 벽, 쪽지, 학습지, 펼친 공책.
- **연두 칸선 Grid Line Mint** (#cfe7d6): 종이의 1px 격자선.
- **진한 칸선 Cell Border Mint** (#a9d6b8): 쓰기 칸 테두리(3px), 점선 십자 안내선, 출석부·채점표의 줄, 미터 칸.
- **연필심 Pencil Graphite** (#2c3236): 기본 글씨색, 틀린 관절 ✕, TV 미리보기 빗금(알파 0.55)과 외곽선, 공책 벽 테두리(알파 0.35)와 구멍 두께(알파 0.45).
- **흐린 연필 Soft Pencil** (#586168): 보조 설명, 주소, 연결 상태, 힌트, 미터 빗금. 종이 위 6.12:1.
- **쓰기 칸 흰색 Cell White** (#ffffff): 쓰기 칸과 채점 칸 속, QR 바탕, 스티커의 다이컷 흰 테두리, 표지 위 글씨.
- **마스킹 테이프 Masking Tape** (rgba(236, 222, 182, 0.92)) · **테이프 가장자리 Tape Edge** (rgba(190, 170, 120, 0.45)): 테이프 조각과 테이프 라벨·버튼의 면, 그리고 양 끝 2px 점선 찢김 자국.
- **카메라 어둠 Camera Dark** (#10140f): 게임 화면의 바탕. 카메라 영상 바깥 여백이며, 그 위 HUD는 모두 종이와 테이프다.
- **지우개 회색 Eraser Grey** (#e6e8e3 면 / #7d857f 글씨): 비활성 스티커 버튼에만.

### Named Rules
**The Red Is Ink Rule.** 빨강(#d92b2b)은 선생님 펜의 잉크다. 선, 동그라미, 글씨, 도장 테두리로만 나오고 버튼이나 카드의 면을 칠하지 않는다. 빨간 펜 글씨체(Nanum Pen Script)는 언제나 빨강으로만 쓴다.

**The Cover And Paper Rule.** 초록 표지는 바탕이고, 읽어야 하는 문장은 종이 위에 있다. 표지 위에 직접 올라가는 것은 흰 글씨, 스티커, 이름표, 테이프뿐이다.

## Typography

**Display Font:** Do Hyeon (with Apple SD Gothic Neo, Malgun Gothic, sans-serif) — 공책 표지·학습지에 찍힌 인쇄체
**Hand Font:** Gaegu 700 (with Apple SD Gothic Neo, sans-serif) — 아이의 연필 손글씨
**Pen Font:** Nanum Pen Script 400 (with Gaegu, cursive) — 선생님의 빨간 펜
**Body Font:** system-ui (with -apple-system, Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif) — 안내 문장
세 손글씨·인쇄체는 `fonts/fonts.css`에 유니코드 범위로 나눈 woff2로 직접 담겨 있다(외부 글꼴 서버 없음).

**Character:** 인쇄체는 공책이 말하는 목소리, Gaegu는 학생이 채워 넣은 답, 빨간 펜은 채점이다. 문장(설명·안내)은 기기 기본 글꼴로 조용히 두어 세 목소리가 더 또렷하게 들리게 한다. 모든 텍스트는 `word-break: keep-all`.

### Hierarchy
- **Display** (Do Hyeon 400, clamp(3rem, 7vw, 5.4rem), 1.05): 표지 이름표의 '추울발 드림팀!'. 제본 초록.
- **Headline** (Do Hyeon 400, 2.6rem): 학습지 제목('모둠 태블릿', 'TV 없이 연습').
- **Title** (Do Hyeon 400, 2.3rem): 펼친 공책 쪽 제목('방 번호', '채점표', '벽 1 / 10'). 키 작은 화면(높이 820px 이하)에서 2rem.
- **Sticker Label** (Do Hyeon 400, clamp(1.6rem, 2.6vw, 2.2rem), 1.05): 첫 화면 스티커 이름. 아래에 빨간 펜 손 밑줄.
- **Button** (Do Hyeon 400, 1.7rem, 0.02em): 스티커 버튼 글씨. 쪽지 안에서는 1.4rem.
- **Label** (Do Hyeon 400, 1.3rem): 설정 문항 이름(게임 시간·벽 간격…), 문항 번호.
- **Stamp** (Do Hyeon 400, 1.45rem, 1.1): '참 잘했어요' 도장 글씨. 도장은 인쇄된 고무도장이므로 인쇄체다.
- **Body** (system-ui 400, 1.1rem, 1.6): 안내 문장, 진행 단계, 쪽지 본문. 설명서는 1.75 줄간격, 문단 최대 68ch.
- **Hand Numeral** (Gaegu 700, 6.4rem, 1): 쓰기 칸 속 방 번호·카운트다운 숫자. TV 대기 칸 8.4rem, TV 게임 칸 8.5~10.5rem, 태블릿 게임 칸 7.6rem.
- **Hand Name** (Gaegu 700, 2.2rem, 1.05): 채점표 모둠 이름, 이름 쓰는 줄. 최종 채점 2.6rem, 출석부 1.95rem.
- **Hand Choice** (Gaegu 700, 1.85rem, 1.1): 동그라미 칠 선택지, 테이프 라벨.
- **Hand Link** (Gaegu 700, 1.35rem): 연필 밑줄 링크. 표지 아래 설명서 링크는 1.45rem.
- **Pen Score** (Nanum Pen Script 400, 3.4rem, 1): 채점표 점수. 최종 채점 4.2rem.
- **Pen Verdict** (Nanum Pen Script 400, clamp(4.4rem, 15vh, 8.4rem), 1): 통과 문구, 카운트다운 끝의 출발 글씨. 흰 글로우 그림자로 카메라 위에서도 읽힌다.

### Named Rules
**The Three Voices Rule.** 글씨체는 '누가 썼나'로 고른다. 공책이 인쇄한 것(제목·문항·스티커·도장)은 Do Hyeon, 학생이 쓴 것(숫자·이름·고른 답·연필 링크·테이프 라벨)은 Gaegu 700, 선생님이 채점한 것(점수·통과·출발)은 빨간 Nanum Pen Script. 안내 문장은 어느 목소리도 아닌 기본 글꼴.

**The Fill The Cell Rule.** 숫자는 쓰기 칸을 가득 채운다. 글자 크기는 칸 한 변의 약 75~80%(128px 칸에 6.4rem)이고 줄간격은 1이다. 몇 미터 밖에서 읽히는 것이 먼저다.

## Layout

공간은 칸 공책 한 칸(`--cell` 34px)을 단위로 한다. 종이 격자가 34px이고, 출석부 줄은 1.25칸, 설정 문항 줄은 1.5칸, 채점표 줄은 2칸, 최종 채점 줄은 2.6칸이다. 화면마다 하나의 공책 물건이 가운데 놓인다.

- **표지(첫 화면):** 가운데 정렬 그리드. 내용 폭 최대 1120px, 왼쪽에 34px 제본 띠(제본 초록과 #0f4029의 4px 줄무늬, 안쪽 그림자)가 화면 높이 전체에 고정된다. 이름표 최대 760px, 그 아래 48px 띄워 스티커 3장(3열, 30px 간격, 최대 1020px), 다시 48px 띄워 연필 링크와 개인정보 한 줄.
- **교실 TV:** 펼친 공책 두 쪽(1fr 1fr), 폭 min(1760px, 96vw) · 높이 min(1000px, 92vh). 왼쪽 쪽 30px 지점에 빨간 여백선. 최종 채점은 한 쪽짜리 종이(최대 1240px).
- **학습지(참가·연습):** 초록 책상 위 종이 한 장, 폭 min(880px, 94vw), 위 4vh 여백. 왼쪽 46~48px에 빨간 여백선, 안쪽 패딩 34 / 48 / 32 / 70px. 문항 사이 22px.
- **게임(태블릿):** 카메라 화면이 전부를 차지하고 UI는 가장자리로 물러난다. 위쪽 HUD 띠(테이프 라벨 좌우, 가운데 종이 미터 최대 460px), 오른쪽 아래 쓰기 칸 카운트다운, 왼쪽 아래 테이프 버튼, 가운데 판정.
- **행동 줄:** 스티커 버튼 + 연필 링크를 한 줄에, 간격 18px 22px, 위 22px.

반응형:
- **폭 820px 이하:** 스티커가 1열(최대 340px)로 쌓이고 이름표 제목이 clamp(2.3rem, 11vw, 3rem)로 줄며 화면 스크롤이 열린다.
- **높이 820px 이하:** TV 쪽 패딩·쓰기 칸(104px)·제목(2rem)·선택지(1.3rem)·간격을 줄인다.
- **교실 TV(폭 1600px 이상, 높이 950px 이상):** TV 화면이 켜져 있을 때 루트 글자 크기를 20px로 키우고 칸을 42px로 넓힌다(대기 쓰기 칸 168px, 게임 칸 210px). rem으로 지정한 모든 것이 함께 커진다.

**The Cell Rule.** 줄 높이와 간격은 `--cell`의 배수로 잡는다. TV에서 `--cell`만 바꾸면 종이 격자와 줄이 함께 커져야 한다.

## Elevation & Depth

깊이는 '책상 위에 놓인 종이'다. 그림자는 모두 부드럽게 아래로 떨어지는 환경 그림자(x 오프셋 0, y 양수, 큰 블러)이고, 표지 초록 위에 종이·스티커·쪽지가 얹혀 있는 정도만 보여 준다. 펼친 공책은 가운데 접힘을 안쪽 그림자로 표현한다. 이 밖의 층은 없다.

### Shadow Vocabulary
- **놓인 공책 Lying Spread** (`filter: drop-shadow(0 18px 26px rgba(0,0,0,0.35))`): 펼친 공책과 최종 채점 종이.
- **놓인 종이 Lying Sheet** (`box-shadow: 0 16px 30px rgba(0,0,0,0.3)`): 학습지, 설명서 종이. 이름표는 `0 18px 28px rgba(0,0,0,0.28)`.
- **가운데 접힘 Gutter** (`box-shadow: inset -26px 0 30px -24px rgba(0,0,0,0.35)` / 오른쪽 쪽은 `inset 26px …`): 펼친 공책 두 쪽이 만나는 곳.
- **다이컷 스티커 Die-cut Lift** (`filter: drop-shadow(0 12px 12px rgba(0,0,0,0.32))`, 마우스 올리면 `0 18px 18px …0.34`와 -4px 이동, 누르면 `0 4px 5px …0.3`과 +4px): 첫 화면 스티커.
- **스티커 버튼 Sticker Button** (`box-shadow: 0 0 0 5px #fff, 0 6px 14px 2px rgba(20,40,30,0.28)`): 첫 번째 층은 그림자가 아니라 5px 흰 다이컷 테두리다. 누르면 `0 0 0 5px #fff, 0 2px 6px rgba(20,40,30,0.25)`.
- **떠 있는 쪽지 Floating Note** (`box-shadow: 0 16px 34px rgba(0,0,0,0.4)`): 게임 화면 위 안내 쪽지(카메라 위라 더 진하다). 판정 쪽지 `0 8px 16px rgba(0,0,0,0.3)`, HUD 종이 `0 4px 10px rgba(0,0,0,0.3)`.
- **테이프 Tape** (`box-shadow: 0 1px 2px rgba(0,0,0,0.08)`, 라벨·버튼은 `0 2px 6px rgba(0,0,0,0.25~0.3)`): 종이에 거의 붙어 있는 얇은 층.

### Named Rules
**The Paper On The Desk Rule.** 그림자는 종이가 책상에 놓인 높이만큼만, 아래로만 떨어진다. 딱딱한 오프셋 그림자, 색 있는 글로우, 여러 겹의 카드 층은 쓰지 않는다. 흰 글로우는 카메라 영상 위에서 빨간 펜과 연필 표시를 읽히게 할 때만 쓴다.

## Shapes

모양은 '손으로 오리고 그린 것'과 '인쇄된 것'으로 나뉜다. 인쇄된 종이(펼친 공책 바깥 모서리 14px, 접힘 쪽 4px, 학습지 10px, 이름표 3px)는 반듯하고 모서리가 거의 각지다. 손으로 붙인 물건은 기운다: 스티커 버튼 -1.2°, 첫 화면 스티커 -3° · 2° · -1.5°, 테이프 라벨 ±1~1.5°, 안내 쪽지 -1°(구석 쪽지 1.5°), HUD 종이 -0.4°, 판정 쪽지 6°, 도장 -14~-18°. 테이프 조각은 92×26px, 모서리에 ±30° 정도로 비스듬히 붙는다.

빨간 펜 동그라미는 완벽한 원이 아니다. 고르지 않은 border-radius(예: `50% 46% 52% 44% / 56% 50% 48% 52%`)에 한쪽 테두리만 알파를 낮춰(0.6~0.75) 펜 압력이 빠진 자리를 만들고, 비스듬히 돌린다. 캔버스의 맞은 관절 ○는 열린 호(−0.3 ~ 1.85π)로 그린다. 도장은 6px 이중 테두리 원에 SVG 노이즈 변위 필터(`#rough`, scale 3.2)를 걸어 잉크 번짐을 낸다. 공책 벽의 구멍은 관절을 둥근 끝 선으로 이은 사람 모양이고, 찢어질 때는 가운데를 12구간 지그재그로 갈라 두 쪽이 벌어지며 떨어진다.

**The Hand-Placed Tilt Rule.** 손으로 붙이거나 찍은 것(스티커, 테이프, 쪽지, 도장)은 0.4°~3° 기울이고(도장은 더 크게), 인쇄된 종이 면은 기울이지 않는다.

## Components

### Buttons
손톱으로 떼어 붙인 듯한 두툼한 스티커와, 연필로 그은 물결 밑줄. 두 종류뿐이다.
- **Shape:** 둥근 스티커(16px), 5px 흰 다이컷 테두리, -1.2° 기울기.
- **Primary (스티커 버튼):** 스티커 노랑 면, 연필 글씨, Do Hyeon 1.7rem, 패딩 14px 30px 12px. 시작!, 한 판 더, 들어가기, 카메라 켜고 시작, 쪽지 안의 주요 버튼.
- **Hover / Active:** 마우스를 올리면 2px 떠오르고, 누르면 2px 눌리며 그림자가 짧아진다. 전환 .25s `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Disabled:** 지우개 회색 면과 글씨, 그림자를 낮춘다(방에 모둠이 없을 때의 시작!).
- **Secondary (연필 링크):** 배경 없음, Gaegu 700 1.35rem, 2px 물결 밑줄(오프셋 5px), 글씨색은 놓인 면을 따른다. 처음으로, 전체화면 · 소리 켬, 설명서 링크.
- **Tape Button:** 게임 화면 왼쪽 아래 '틀 다시 맞추기' · '나가기'. 마스킹 테이프 면, Gaegu 700 1.6rem, 양 끝 점선, -1° / 1.2°.

### Chips (빨간 펜 동그라미 선택지)
- **Style:** 테두리·배경 없는 Gaegu 700 글씨(설정 1.85rem, 모둠 번호 64px 칸 2.4rem). 실제 라디오 입력은 숨기고 글씨가 대신한다.
- **State:** 고르면 빨간 펜 3~4px 손 동그라미가 0.6배에서 1배로 커지며 나타나고(.35s), 글씨가 진한 빨간 펜이 된다. 마우스 올림은 형광펜 반투명 밑칠(알파 0.45)이며 `@media (hover: hover)` 안에서만.

### Cards / Containers
- **이름표 Nameplate:** 표지에 붙인 흰 이름표. 종이 면, 7px 제본 초록 이중 테두리 바깥에 10px 종이 outline, 양 위 모서리 테이프.
- **펼친 공책 · 한 쪽 종이 Spread / Page:** 칸 공책 격자 면, 바깥 14px · 접힘 4px, 접힘 안쪽 그림자, 왼쪽 쪽 빨간 여백선. 패딩 34px 44px 28px.
- **학습지 Worksheet:** 칸 공책 면 + 빨간 여백선, 10px, 놓인 종이 그림자. 문항은 '1. 2. 3.' 인쇄체 번호 + 문장.
- **안내 쪽지 Note Card:** 게임 화면 위 28px 격자의 작은 종이, 4px, -1°, 양 위 테이프. 구석형은 오른쪽 아래 1.5°.
- **Internal Padding:** 칸 단위에 가깝게 22~48px.

### Inputs / Fields
- **방 번호 쓰기 칸 Code Cells:** 84px 쓰기 칸 4개를 이어 붙이고(테두리 겹침 없음), 투명한 숫자 입력이 위를 덮는다. 지금 쓸 칸은 형광펜 밑칠, 포커스가 있으면 칸 아래에 연필 커서가 깜박인다.
- **이름 쓰는 줄 Line Input:** 아래 3px 연필 선 하나, 배경 없음, 모서리 0, Gaegu 700 2.2rem. 포커스 시 형광펜 밑칠(알파 0.4). placeholder는 #6b746f(4.67:1).
- **Error:** 진한 빨간 펜 굵은 글씨 1.05rem, 입력 아래.
- **Focus:** 종이 위에서는 연필색(#2c3236) 3px 링, 표지 초록 위(첫 화면)에서는 형광펜 노랑 3px 링. 오프셋은 둘 다 3px.

### Navigation
별도 내비게이션 막대는 없다. 첫 화면의 다이컷 스티커 3장이 곧 길이고(교실 TV · 모둠 태블릿 · TV 없이 연습), 돌아가기는 모든 화면의 '처음으로' 연필 링크가 맡는다.

### 다이컷 스티커 Home Sticker (signature)
첫 화면의 주 행동 자체. SVG로 오린 기기 모양(TV, 태블릿, 사람 모양 구멍이 난 종이) 위에 14px 흰 칼선(stroke, round join), 제본 초록 화면 테두리, 손그림 아이콘(3.2px 둥근 선), 인쇄체 라벨과 그 아래 빨간 펜 손 밑줄. 스티커 밑 표지 위에 흰 한 줄 설명(1.02rem). 세 장이 서로 다르게 기울고 가운데 장은 8px 내려앉는다.

### 쓰기 칸 Write Cell (signature)
받아쓰기 공책의 한 칸. 흰 면, 3px 진한 칸선 테두리, 가로·세로 가운데에 6px 간격 점선 십자 안내선(알파 0.8). 방 번호 128px, TV 게임 168px, 태블릿 카운트다운 150px. 카운트다운 칸은 2° 기울어 0.6배에서 나타나고, 숫자가 바뀔 때마다 1.12배에서 톡 내려앉는다(.32s). 0이 되면 숫자 대신 빨간 펜 글씨가 들어간다.

### 판정 Judge (signature)
- **통과:** 빨간 펜 링(9px, 둥근 끝)이 stroke-dashoffset으로 .55s 동안 그려지고, 0.15s 뒤 칸 종이 쪽지가 올라오며, 0.45s 뒤 '참 잘했어요' 도장이 1.7배에서 찍힌다. 큰 문구는 빨간 펜 글씨.
- **실패:** 공책 벽이 찢어져 떨어지고, 큰 문구는 연필 글씨로 종이 쪽지(-3°) 위에 쓴다.
- **그 밖의 안내:** 인쇄체 큰 문구 아래 형광펜 띠(44~86%).

### 채점표 Score Sheet (signature)
모둠 한 줄에 빨간 순위 숫자, 연필 이름, 벽마다 하나의 칸(44px 이하 정사각, 1.5px 칸선), 빨간 펜 점수. 깬 벽 칸에는 빨간 ○가 돌며 그려지고(draw-in .45s), 놓친 칸에는 작은 회색 점이 남는다. 최종 채점의 1등은 이름에 형광펜 밑칠, 줄 끝에 '참 잘했어요' 도장(104px, -14°)이 찍힌다.

### 출석부 Roster
참가 모둠 2열 목록. 인쇄체 번호, 연필 이름, 들어온 모둠 옆에 작은 빨간 손 동그라미. 끊긴 모둠은 이름 뒤에 빨간 '(끊김)'.

### HUD (게임 화면)
어두운 패널을 쓰지 않는다. 모둠 이름·깬 벽(빨간 펜 숫자)·벽 번호·남은 시간은 테이프 라벨로, 채움 미터는 작은 종이 조각 위 10칸 쓰기 칸이다. 채운 칸은 연필 빗금, 목표를 넘으면 빨간 빗금, 목표 위치는 4° 기운 빨간 4px 선.

### 공책 벽 Paper Wall (canvas)
다가오는 벽은 캔버스에 그린 칸 공책 한 장: 종이 면, 몸 단위 0.075 간격의 연두 격자, 왼쪽 9% 지점의 빨간 여백선(알파 0.45), 연필 테두리(알파 0.35). 사람 모양 구멍은 destination-out으로 오려 내고, 7px 넓힌 연필 그림자(알파 0.45)로 종이 두께를 낸다. 전체 알파 0.84로 학생이 비쳐 보인다. 실패하면 위 '찢어짐'대로 갈라진다.

### 관절 표시 Joint Marks (canvas)
맞은 관절은 반지름 13px 빨간 펜 열린 ○(4.5px), 아직 안 맞은 관절은 반지름 9px 연필 ✕(4px). 둘 다 9px 흰 테두리를 먼저 깔아 카메라 위에서 읽히게 한다. 틀 맞추기 단계에서는 흰 반투명 사람 그림(알파 0.16)과 흰 외곽선·흰 점으로 설 자리를 안내한다.

### TV 미리보기 Preview Hatch (canvas)
TV 왼쪽 쪽에는 다가오는 틀을 연필 빗금(12px 타일, 2px 사선, 알파 0.55)으로 칠하고 3px 연필 외곽선을 두른다. 벽이 가까워질수록 0.5배에서 1배로 커진다.

## Do's and Don'ts

### Do:
- **Do** 읽을 거리를 칸 공책 종이(#fafcf7, 34px 격자) 위에 두고, 초록 표지(#1d6f47)는 바탕으로만 쓴다.
- **Do** 글씨체를 '누가 썼나'로 고른다: 인쇄는 Do Hyeon, 학생은 Gaegu 700, 채점은 빨간 Nanum Pen Script.
- **Do** 주요 행동은 5px 흰 테두리 스티커 버튼(16px, -1.2°), 보조 행동은 2px 물결 연필 밑줄로 만든다. 화면에 주요 행동은 하나.
- **Do** 고른 것과 맞은 것은 빨간 펜 손 동그라미로, 틀린 것은 연필 ✕로 표시해 색이 아니라 모양으로도 구분되게 한다.
- **Do** 숫자는 점선 십자 쓰기 칸을 가득 채워 쓴다.
- **Do** 마우스 올림 효과는 `@media (hover: hover)` 안에 두어 갤럭시탭 터치에서 남지 않게 한다.
- **Do** 교실 TV(1600×950 이상)에서는 루트 20px, `--cell` 42px로 전체를 키운다.
- **Do** 움직임은 `cubic-bezier(0.16, 1, 0.3, 1)` 하나로, 펜이 그려지고 도장이 찍히는 순서로 짧게(.25~.55s) 두고, `prefers-reduced-motion`에서는 1ms로 줄인다.

### Don't:
- **Don't** 어두운 게임 HUD 패널, 네온, 노란 벽돌, 파스텔 카드 메뉴를 쓴다. 게임 화면 위 UI도 종이와 테이프다.
- **Don't** 빨강(#d92b2b)으로 버튼·카드·배경 면을 칠한다. 빨강은 선과 글씨뿐이다.
- **Don't** Nanum Pen Script를 빨강이 아닌 색으로, 또는 문장 본문에 쓴다.
- **Don't** 인쇄된 종이 면(펼친 공책, 학습지, 이름표)을 기울인다. 기울기는 붙이고 찍은 물건의 몫이다.
- **Don't** 딱딱한 오프셋 그림자나 색 글로우를 쓴다. 그림자는 아래로 떨어지는 부드러운 그림자뿐이다.
- **Don't** 통과·실패를 색만으로 알린다. 링·도장·찢어짐·문구가 함께 나와야 한다.
