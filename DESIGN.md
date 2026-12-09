---
name: 뼈대 맞추기 대작전
description: 검정 테두리와 딱딱한 그림자 위에서 빨간 벽이 다가오고 민트가 통과를 알리는 교실 몸놀이 게임
colors:
  pass-mint: "#4dffbc"
  wall-red: "#ff4d4d"
  ground-gray: "#d9d9d9"
  depth-gray: "#898989"
  ink: "#111111"
  ink-soft: "#3a3a3a"
  panel-white: "#ffffff"
typography:
  display:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(4.2rem, 10vw, 8.6rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "clamp(4rem, 15vh, 8.2rem)"
    fontWeight: 400
    lineHeight: 1
  numeral:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "7rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "2.2rem"
    fontWeight: 400
    lineHeight: 1.1
  hud:
    fontFamily: "Do Hyeon, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1.1
  body:
    fontFamily: "system-ui, -apple-system, Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 600
    lineHeight: 1.55
  label:
    fontFamily: "system-ui, -apple-system, Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 800
    lineHeight: 1.1
  caption:
    fontFamily: "system-ui, -apple-system, Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.6
rounded:
  none: "0px"
spacing:
  tight: "10px"
  sm: "16px"
  md: "22px"
  lg: "26px"
  xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "14px 34px 12px"
  button-primary-disabled:
    backgroundColor: "{colors.ground-gray}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "14px 34px 12px"
  button-secondary:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 18px 8px"
  mode-bar-tv:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "18px 22px"
    width: "92%"
  mode-bar-tablet:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "18px 22px"
    width: "100%"
  mode-bar-practice:
    backgroundColor: "{colors.depth-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "18px 22px"
    width: "84%"
  option-chip:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "9px 16px 7px"
  option-chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.pass-mint}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "9px 16px 7px"
  number-tile:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    typography: "{typography.numeral}"
    rounded: "{rounded.none}"
    width: "124px"
    height: "140px"
  count-tile-go:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    width: "150px"
    height: "150px"
  hud-chip:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    typography: "{typography.hud}"
    rounded: "{rounded.none}"
    padding: "6px 14px 3px"
  hud-chip-score:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    typography: "{typography.hud}"
    rounded: "{rounded.none}"
    padding: "6px 14px 3px"
  judge-stamp-pass:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    padding: "16px 30px 8px"
  judge-stamp-fail:
    backgroundColor: "{colors.wall-red}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    rounded: "{rounded.none}"
    padding: "16px 30px 8px"
  roster-slot-empty:
    backgroundColor: "{colors.ground-gray}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.none}"
    padding: "10px 12px 9px"
  roster-slot-joined:
    backgroundColor: "{colors.pass-mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px 9px"
  roster-slot-offline:
    backgroundColor: "{colors.depth-gray}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 12px 9px"
  panel-box:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px 28px 22px"
  text-input:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 16px 10px"
    width: "min(440px, 100%)"
  status-error:
    backgroundColor: "{colors.wall-red}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 12px"
---

# Design System: 뼈대 맞추기 대작전

## Overview

**Creative North Star: "검정 테두리 놀이 기구"**

이 시스템은 교실 바닥에 세워 둔 놀이 기구처럼 생겼다. 모든 면은 평평한 한 가지 색이고, 모든 경계는 두꺼운 검정 실선이며, 모든 물체는 블러 없는 검정 그림자를 바닥에 떨어뜨린다. 그 위에서 일어나는 일은 단 두 가지다. 빨간 벽이 다가오고, 민트가 통과를 알린다. 색은 장식이 아니라 신호라서, 1학년이 글을 읽지 않고도 "빨강은 벽, 민트는 됐다"를 안다.

밀도는 낮고 크기는 크다. 태블릿은 2~3걸음, 교실 TV는 몇 미터 떨어져 보기 때문에 글씨는 표지판처럼 굵고, 숫자는 타일 하나를 통째로 차지한다. 버튼은 진짜 물건처럼 눌린다. 누르면 그림자 길이만큼 내려앉아 바닥에 붙는다. 게임 중에는 카메라 속 학생과 벽이 화면을 차지하고, HUD는 가장자리의 작은 검정 테두리 칩으로 물러난다.

이 세계는 초록 공책, 어두운 네온 게임 HUD, 파스텔 카드 메뉴를 거부한다. 둥근 모서리, 흐린 그림자, 그라데이션, 반투명 유리 효과는 이 세계의 재료가 아니다.

**Key Characteristics:**
- 연회색 바닥(ground) 위에 흰 패널, 깊이는 중회색 면으로 만든다.
- 경계는 검정 4px(작은 부품 3px) 실선, 모서리는 0px.
- 그림자는 블러 0의 검정 오프셋(6px / 4px / 3px)이며 구조의 일부다.
- 빨강은 벽·쾅·틀림·경고, 민트는 시작·통과·맞음·참가·우승에만 쓴다.
- 제목·숫자·판정은 Do Hyeon 한 목소리, 설명은 시스템 고딕.
- 누르거나 고르면 그림자가 사라지며 그만큼 내려앉는다.

## Colors

다섯 개의 무채색 위에 빨강과 민트 두 신호색만 얹은, 'Sharp edge' 팔레트 그대로의 고대비 구성.

### Primary
- **통과 민트** (#4dffbc): 시작·통과·맞은 관절·참가 완료·우승을 뜻한다. 주 행동 버튼('시작!', '들어가기 · 카메라 켜기', '한 판 더'), 모둠 태블릿 막대 버튼, 카운트다운의 '시작!' 타일, '통과!' 판정 도장, 깬 벽 칩, 참가한 모둠 칸, 순위표의 깬 벽 칸, 최종 순위 1등 줄에 칠한다. 고른 상태에서는 검정 바탕 위 민트 글자로 뒤집힌다.

### Secondary
- **벽 빨강** (#ff4d4d): 다가오는 벽 그 자체와 실패의 색. 게임 캔버스의 벽 판, '쾅!' 판정 도장, 순위표의 못 깬 벽 칸(검정 ✕ 포함), 입력 오류 상자, 연결 끊김 표시, 통과 목표선에 쓴다.

### Neutral
- **바닥 회색** (#d9d9d9): 모든 화면의 바닥. 아직 비어 있는 모둠 칸, 연결 대기 표시, 비활성 버튼, TV 미리보기 칸의 바탕도 이 색이다.
- **깊이 회색** (#898989): 한 단 내려간 면. 'TV 없이 연습' 막대 버튼, 연결이 끊긴 모둠 칸과 순위 줄, 관절 맞춤 막대의 아직 기준에 못 미친 채움.
- **먹** (#111111): 모든 테두리, 모든 그림자, 본문 글자, 게임 화면 배경, 남은 시간 시계 바탕, 고른 상태의 바탕.
- **흐린 먹** (#3a3a3a): 보조 설명, 빈 칸 점선 테두리, 비활성 글자. 본문 대신 쓰지 않는다.
- **패널 흰색** (#ffffff): 상자, 숫자 타일, 보조 버튼, HUD 칩, 입력칸의 면.

### Named Rules
**The 두 신호 Rule.** 채도 있는 색은 빨강과 민트 둘뿐이다. 민트는 "됐다", 빨강은 "벽/안 됐다"만 말한다. 빨강을 순위·제목·장식에 쓰지 않고, 민트를 경고에 쓰지 않는다.

**The 색만으로 말하지 않기 Rule.** 통과와 실패는 항상 색과 함께 글자('통과!' / '쾅!'), 모양(민트 점 / ✕), 소리로 같이 전한다. 순위표의 못 깬 칸에도 빨강 위에 검정 ✕를 얹는다.

**The 초록 금지 Rule.** 민트(#4dffbc)의 이웃인 초록 계열을 새로 들이지 않는다. 사용자가 초록 세계를 거부했다.

## Typography

**Display Font:** Do Hyeon 400 (Apple SD Gothic Neo, Malgun Gothic 대체), fonts/fonts.css에서 직접 제공
**Body Font:** system-ui 고딕 (Apple SD Gothic Neo, Malgun Gothic, Noto Sans KR 대체)

**Character:** Do Hyeon은 도로 표지판처럼 굵고 각진 한 가지 굵기의 목소리다. 제목, 숫자, 판정, 버튼 이름은 모두 이 글꼴이 맡고, 문장으로 된 설명만 시스템 고딕이 600~800 굵기로 받친다.

### Hierarchy
- **Display** (400, clamp(4.2rem, 10vw, 8.6rem), 0.92): 첫 화면의 '뼈대 맞추기 / 대작전' 제목에만 쓴다.
- **Headline** (400, clamp(4rem, 15vh, 8.2rem), 1): '통과!' / '쾅!' 판정 도장. 일반 안내 도장('다음 사람!', '틀 맞춤 완료!')은 clamp(3rem, 10vh, 5.6rem).
- **Numeral** (400, 7rem, 1): 방 번호 타일과 카운트다운 숫자. 카운트다운 타일은 TV에서 9rem, 태블릿에서 7.8rem.
- **Title** (400, 2.2rem, 1.1): 상자 제목('방 번호', '참가한 모둠', '실시간 순위'). 막대 버튼 이름 2.3rem, 폼 제목 2.6rem, 주 버튼 1.9rem도 이 층위다.
- **HUD** (400, 1.7rem, 1.1): 게임 화면 칩(모둠 이름, 깬 벽, 벽 번호, 시간)과 순위표 모둠 이름(1.9rem).
- **Body** (600, 1.12rem, 1.55): 안내 상자 문장, 첫 화면 소개(1.2rem/1.6), TV 진행 단계(1.3rem/1.5). 설명서 본문은 68ch로 끊는다.
- **Label** (800, 1.15rem, 1.1): 고르기 버튼 글자, 모둠 칸 이름, 오류 문장, 연결 상태.
- **Caption** (600, 0.95rem, 1.6): 흐린 먹 색의 보조 설명, 주소, 첫 화면 바닥 문구.

### Named Rules
**The 한 목소리 Rule.** 표시용 글꼴은 Do Hyeon 400 하나뿐이다. 굵기를 바꾸거나 두 번째 표시용 글꼴을 들이지 않는다. 강조는 크기와 색 면으로 한다.

**The 아래 여백 보정 Rule.** Do Hyeon은 글자가 위로 떠 보이므로, 이 글꼴이 들어간 칸은 위 여백을 아래보다 2~4px 크게 준다(예: 14px 34px 12px, 숫자 타일 padding-top 6~12px).

## Layout

화면마다 하나의 큰 판을 바닥 가운데에 놓는다. 첫 화면은 두 칸(1.05fr : 1fr, 간격 48px)으로 왼쪽에 제목과 벽 표지, 오른쪽에 길이가 다른 막대 버튼 세 개(92% / 100% / 84%)를 22px 간격으로 쌓는다. 860px 이하에서는 한 칸으로 접히고 막대는 모두 100%가 된다.

교실 TV는 min(1760px, 95vw) × min(1000px, 92vh) 판 안에서 대기 화면은 1fr : 1.15fr 두 칸(왼쪽 방 번호 상자가 두 줄 차지), 게임 화면은 1.1fr : 1fr 두 칸(미리보기 / 실시간 순위)으로 26px 간격을 둔다. 모둠 칸은 4열, 모둠 번호 고르기는 8열이다. 참가·연습 폼은 min(860px, 94vw) 폭의 상자 하나다.

간격은 10px(타일·고르기 사이), 16px(버튼 줄·단계 목록), 22px(묶음 사이), 26px(TV 판 사이), 48px(첫 화면 두 칸 사이)을 되풀이한다.

화면 높이가 820px 이하이면 방 번호 타일, 상자 제목, 고르기 버튼, 순위 줄을 한 단계 줄인다. 1600×950 이상의 교실 TV에서는 TV 화면이 켜져 있을 때 뿌리 글자 크기를 20px로 올려 전체를 키우고, 방 번호 타일(150×170px)과 카운트다운 타일(210px)을 따로 키운다.

## Elevation & Depth

깊이는 블러 없는 검정 오프셋 그림자로만 만든다. 그림자는 분위기가 아니라 구조다. 모든 물체가 바닥 위에 '서 있다'는 것을 보여 주고, 눌림과 고름은 그림자가 사라지는 것으로 보여 준다. 무채색 면의 높낮이는 흰색(위) → 바닥 회색(바닥) → 깊이 회색(한 단 아래)으로 읽힌다.

### Shadow Vocabulary
- **기본 그림자** (`box-shadow: 6px 6px 0 #111111`): 상자, 주 버튼, 막대 버튼, 판정 전 숫자 타일, 첫 화면 제목 판.
- **작은 그림자** (`box-shadow: 4px 4px 0 #111111`): 보조 버튼, 숫자 타일, QR 상자, 폼 제목, 모둠 번호 버튼.
- **칩 그림자** (`box-shadow: 3px 3px 0 #111111`): 고르기 버튼, HUD 칩, 순위 줄, 참가한 모둠 칸.
- **들림 그림자** (`box-shadow: 8px 8px 0 #111111`, 막대 버튼은 10px): 마우스를 올렸을 때 -2px(막대 -3px) 들리며 늘어난다. 일반 안내 도장과 설명서 판도 8px.
- **도장 그림자** (`box-shadow: 12px 12px 0 #111111`): '통과!' / '쾅!' 판정 도장 전용.
- **파인 그림자** (`box-shadow: inset 4px 4px 0 #d9d9d9`): 비어 있는 글자 입력칸. 초점이 오면 작은 그림자로 바뀌며 솟는다.

### Named Rules
**The 내려앉기 Rule.** 누르는 순간 물체는 그림자 길이만큼 오른쪽 아래로 이동하고(translate 4px 4px, 막대 5px, 고르기 3px) 그림자는 0이 된다. 고른 상태도 같은 자리에 내려앉은 채로 머문다.

**The 블러 0 Rule.** 그림자는 언제나 먹색, 블러 0, 오른쪽 아래 방향이다. 흐린 그림자, 색 그림자, 위쪽 그림자를 쓰지 않는다.

## Shapes

모서리는 전부 각지다(0px). 경계는 먹색 실선 4px, 작은 부품(고르기 버튼, 칩, 순위 줄, 모둠 칸, 상태 표시)은 3px, 순위표의 벽 칸과 관절 막대 칸은 2px. 판정 도장은 6px로 가장 두껍다. 점선은 두 곳에만 쓴다. 아직 비어 있는 모둠 칸(흐린 먹 3px 점선)과 비활성 주 버튼.

기울임은 '찍힌 도장'의 표시다. 판정 도장은 통과 -5도, 실패 4도, 일반 안내 -2도로 기울고, 첫 화면의 벽 표지는 6도 기운다.

반복되는 실루엣은 사람 모양 구멍이다. 첫 화면 벽 표지에서는 빨간 판에 뚫린 구멍 사이로 민트가 보이고, 게임 캔버스에서는 같은 구멍이 굵은 먹색 둘레를 두른 채 다가온다. 아이콘은 4.5~5.5px 굵기의 각진 끝(square / miter) 선 그림이다.

## Components

### Buttons
놀이 기구의 큰 단추처럼, 두껍고 눌리는 맛이 있다.
- **Shape:** 각진 모서리(0px), 먹색 4px 테두리.
- **Primary:** 통과 민트 면, 먹 글자, Do Hyeon 1.9rem, 기본 그림자. TV의 '시작!'은 2.6rem로 더 크다.
- **Secondary:** 패널 흰색 면, Do Hyeon 1.25rem, 작은 그림자. '처음으로', '전체화면 · 소리 켬'.
- **Hover / Focus:** 마우스가 있는 기기에서만(@media (hover: hover)) -2px 들리며 그림자 8px. 키보드 초점은 먹색 4px 윤곽선, 4px 띄움. 전환은 0.12초, cubic-bezier(0.16, 1, 0.3, 1).
- **Active:** 내려앉기 규칙대로 4px 이동, 그림자 0.
- **Disabled:** 바닥 회색 면, 흐린 먹 글자, 점선 테두리, 그림자 없음. 모둠이 하나도 없을 때의 '시작!'.

### 모드 막대 버튼 (첫 화면 대표 부품)
- 64px 선 아이콘 + 제목(Do Hyeon 2.3rem)과 한 줄 설명 + 40px 화살표의 세 칸 구성, 안쪽 여백 18px 22px.
- 색과 길이로 역할을 나눈다. 교실 TV 흰색 92%, 모둠 태블릿 민트 100%, TV 없이 연습 깊이 회색 84%. 오른쪽 끝이 들쭉날쭉하게 쌓인다.
- 마우스를 올리면 -3px 들리고 그림자 10px, 누르면 5px 내려앉는다.

### Chips (고르기 버튼)
- **Style:** 흰 면, 먹색 3px 테두리, 시스템 고딕 800 1.15rem, 칩 그림자.
- **State:** 고르면 먹 바탕에 민트 글자로 뒤집히고 3px 내려앉는다. 마우스를 올리면 고르지 않은 칸이 민트로 미리 칠해진다. 모둠 번호 버튼(정사각형, Do Hyeon 2.4rem)도 같은 문법을 4px로 따른다.

### Cards / Containers (상자)
- **Corner Style:** 0px.
- **Background:** 패널 흰색.
- **Shadow Strategy:** 기본 그림자(6px).
- **Border:** 먹색 4px.
- **Internal Padding:** 24px 28px(TV 상자), 28px 34px(방 번호 상자), 30px 40px(폼·최종 순위).

### Inputs / Fields
- **Style:** 흰 면, 먹색 4px 테두리, Do Hyeon 2rem 글자, 파인 그림자로 비어 있는 홈처럼 보인다.
- **Focus:** 윤곽선 대신 작은 그림자(4px)로 솟아오른다.
- **방 번호 칸:** 실제 입력칸을 감추고 숫자 타일 네 개(86×96px)로 보여 준다. 지금 쓸 칸은 민트로 칠하고 아래에 먹색 커서 막대가 1초 간격으로 깜박인다.
- **Error:** 벽 빨강 면, 먹색 3px 테두리, Label 글자의 상자로 문장을 띄운다.

### Navigation
화면 전환은 막대 버튼과 '처음으로' 보조 버튼이 맡는다. 게임 중에는 왼쪽 아래의 작은 칩 버튼('틀 다시 맞추기', '나가기', 3px 테두리, Do Hyeon 1.4rem)만 남고, 누르면 3px 내려앉는다.

### 숫자 타일
- 흰 면, 먹색 4px 테두리, 작은 그림자 위에 Do Hyeon 숫자 하나가 가득 찬다. 방 번호(124×140px), 참가 폼(86×96px), 카운트다운(TV 170px, 태블릿 150px).
- 카운트다운 숫자가 바뀔 때마다 1.25배·-4도에서 제자리로 0.28초 만에 꽝 박힌다. 마지막에는 민트 타일 '시작!'으로 바뀐다.

### 판정 도장
- 화면 한가운데에 기울어 찍히는 큰 상자. '통과!'는 민트 면 -5도, '쾅!'은 빨강 면 4도에 0.4초 흔들림, 둘 다 6px 테두리와 12px 그림자.
- 일반 안내('다음 사람!', '틀 맞춤 완료!')는 흰 면, 4px 테두리, 8px 그림자, -2도.

### 게임 캔버스의 벽과 관절 표시
- 벽은 불투명한 빨강 판에 먹색 테두리를 두르고, 사람 모양 구멍을 굵은 먹색 둘레로 감싼다. 다가오는 동안 투명하게 흐리지 않는다. 통과하면 커지며 사라지고, 실패하면 흔들린 뒤 가운데가 지그재그로 쪼개져 두 쪽이 떨어진다. TV 미리보기의 벽은 8px 먹색 판 그림자를 깐다.
- 맞은 관절은 먹색 3px 그림자를 깐 민트 원(반지름 13px, 먹색 4px 테두리). 아직 안 맞은 관절은 흰 띠를 두른 먹색 ✕다(현재 빌드 기준, 코드 주석은 빨간 ✕라고 적혀 있어 어긋남).
- 틀 맞추기 안내 사람 모양은 흰색 22% 면에 먹색 7px + 흰색 3px 겹 테두리.

### HUD 칩과 채움 막대
- 칩은 흰 면(깬 벽 칩만 민트), 먹색 3px 테두리, 칩 그림자, Do Hyeon 1.7rem.
- 가운데 흰 상자 안의 10칸 막대는 채운 칸을 깊이 회색으로, 목표를 넘으면 민트로 칠하고, 빨간 목표선(5px)이 넘어야 할 기준을 표시한다. 틀 맞추기 중에는 목표선을 감추고 '가만히 서 있기 %'를 민트로 채운다.

### 순위표
- 줄마다 흰 면, 3px 테두리, 칩 그림자. 순위 번호 칸, 모둠 이름(Do Hyeon), 벽 칸 줄(벽 수만큼, 칸당 최대 40px), 점수(Do Hyeon 3rem).
- 벽을 깨면 그 칸이 민트로 0.35초 만에 톡 튀어나오고, 못 깨면 빨강 위에 먹색 ✕가 들어간다. 연결이 끊긴 모둠 줄은 깊이 회색.
- 1등은 순위 번호 칸이 먹 바탕 민트 글자로 뒤집히고, 최종 순위에서는 줄 전체가 민트 면, 4px 테두리, 기본 그림자가 된다.

## Do's and Don'ts

### Do:
- **Do** 모든 경계를 먹색(#111111) 4px 실선으로, 작은 부품은 3px로 그린다.
- **Do** 그림자는 블러 0의 먹색 오프셋(6px / 4px / 3px)으로 두고, 누르거나 고르면 그 길이만큼 내려앉혀 그림자를 0으로 만든다.
- **Do** 민트는 시작·통과·맞음·참가·우승에만, 빨강은 벽·쾅·틀림·경고에만 쓴다.
- **Do** 통과/실패는 색과 함께 글자, 모양(민트 점 / ✕), 소리로 같이 알린다.
- **Do** 마우스 들림 효과는 @media (hover: hover) 안에만 둔다. 갤럭시탭에서 눌린 뒤 들린 채 남지 않게 한다.
- **Do** 키보드 초점은 먹색 4px 윤곽선, 4px 띄움으로 보여 준다.
- **Do** 1600×950 이상 TV에서는 뿌리 글자 크기를 20px로 올려 몇 미터 밖에서도 읽히게 한다.
- **Do** 움직임 줄이기 설정에서는 모든 애니메이션과 전환을 1ms로 줄인다.

### Don't:
- **Don't** 모서리를 둥글게 하거나, 그림자를 흐리게 하거나, 그라데이션·반투명 유리 면을 쓰지 않는다.
- **Don't** 초록 계열, 어두운 네온 게임 HUD, 파스텔 카드 메뉴로 돌아가지 않는다.
- **Don't** 빨강을 순위, 제목 장식, 밑줄, 초점 표시에 쓰지 않는다.
- **Don't** 다가오는 벽을 반투명하게 그리지 않는다. 벽은 불투명한 판이다.
- **Don't** Do Hyeon 말고 다른 표시용 글꼴을 들이거나 Do Hyeon의 굵기를 바꾸지 않는다.
- **Don't** 팔레트 밖의 색(회색 중간값 포함)을 새로 만들지 않는다. 필요한 높낮이는 흰색 / 바닥 회색 / 깊이 회색 / 먹으로 해결한다.
