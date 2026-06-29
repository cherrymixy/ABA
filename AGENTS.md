# ABA — Codex 작업 규칙

## 프로젝트
브로콜리의 정체를 알아버린 사람들의 익명 결사 "ABA"의 1페이지 스크롤리텔링 사이트.
- 명세 SSOT: docs/PRD.md  (무엇을·어떤 순서로)
- 톤·카피 SSOT: docs/WORLDVIEW.md
- 셸(Hero + 좌·우 사이드바) 비주얼 SSOT: Figma 파일 (fileKey K95QUAP5lV6hGGzyjnBaUf)
- 색·간격·타입 SSOT: styles/tokens.css (Figma 변수에서 추출)

## 확정 스택
빌드리스 vanilla HTML/CSS/JS + Lenis(부드러운 스크롤, polish) + IntersectionObserver.
핀/시퀀스 필요 시에만 GSAP. 배포: Vercel.

## 폴더 구조
index.html
styles/   tokens.css(추출) / shell.css(셸) / stage.css(스테이지)
scripts/  shell.js(사이드바 live) / stage.js(스크롤)
assets/   hero-broccoli, cam03, face-0, members …
docs/     PRD.md, WORLDVIEW.md

## 핵심 아키텍처 (셸 vs 스테이지)
- 셸은 Figma 픽셀 그대로. 측정 스크립트 만들지 말고 Dev Mode/MCP 값을 직접 넣는다(추정 금지).
- 스테이지(가운데)는 토큰만 지키면 자유. 디자인 파일 없음.
- 색·간격·타입은 styles/tokens.css 의 CSS 변수만. raw hex / 임의 px 금지.
- 좌·우 사이드바는 position:sticky. stage 스크롤에 절대 따라 움직이지 않는다.
- 토큰은 하드코딩하지 않는다. Figma 변수 컬렉션 "ABA"에서 추출한다.
- 회색박스(정적) 먼저, 모션은 마지막 전용 패스에서.

## 작업 규칙 (매우 중요)
- 요청한 범위만 작업한다. 앞서 다른 화면/탭을 미리 만들지 않는다.
- shell.* 와 stage.* 를 한 작업에서 같이 건드리지 않는다. 가운데 고치다 사이드바 건드리면 롤백.
- 무거운 단계(토큰 추출, Console 레이아웃, THE TURN)는 코드 전에 '계획'을 먼저 보여주고 승인을 기다린다.
- 단계가 끝날 때마다 작게 커밋한다.
- 동작하던 기능을 연출/리팩터로 깨지 않는다.

## 접근성·성능
- prefers-reduced-motion 시 reveal/the turn/Lenis 모션 폴백(최종 상태 즉시 표시, 네이티브 스크롤).
- 모든 클릭 인터랙션은 키보드 포커스/Enter로도 동작. :focus-visible 가시.
- 사이드바 sticky 유지, 핵심 에셋 프리로드.

## 톤·저작권 가드레일 (절대)
- deadpan. 절대 웃기려 하지 않는다.
- 반건강 아님("독이니 먹지 마" 류 금지). 정부기관 톤 아님(음지 익명 결사).
- 실존 인물/브랜드/IP를 코드·에셋·문구에 넣지 않는다. 모든 비주얼은 오리지널.
