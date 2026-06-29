# ABA — Anti Broccoli Association · 웹 PRD (Scrollytelling v1)

> 단일 진실 소스(SSOT) 구분
> - **톤·세계관·카피** → `docs/WORLDVIEW.md`
> - **셸 비주얼(Hero·사이드바) 픽셀·토큰** → Figma 파일 (fileKey `K95QUAP5lV6hGGzyjnBaUf`)
> - **이 문서(PRD)** → 무엇을·어떤 순서로 만들지, 화면/동작/데이터 명세

---

## 1. 개요

### 1.1 제품
브로콜리의 정체를 알아버린 사람들의 익명 결사 **ABA**의 1페이지 스크롤리텔링 사이트. 방문자가 Hero에서 스크롤을 내리면 감시 콘솔(좌·우 고정 사이드바) 안으로 들어가고, 가운데에서 조사 파일이 한 장씩 열리다가 어느 순간 화자가 "너"로 돌아서며 가입으로 이어진다.

### 1.2 목표
- 방문자가 **끝까지 스크롤**하게 만든다(이탈 전 the turn 도달).
- "이건 단순 패러디가 아니라 나에 대한 이야기"라는 **개인화 전환(the turn)** 을 체감시킨다.
- 가입(각성) 전환을 유도한다.

### 1.3 성공 기준 (v1)
- Hero → join까지 끊김 없이 스크롤된다(데스크톱·모바일).
- 좌·우 사이드바가 가운데 스크롤에 따라가지 않고 고정된다.
- the turn에서 검열 해제 + 3인칭→2인칭 전환이 동작한다.
- `prefers-reduced-motion`에서도 모든 내용이 읽힌다.

### 1.4 비범위 (v1에서 만들지 않음)
탭(ARCHIVE/CASES/EVIDENCE/FORUM/ABOUT) 내부 페이지, SHOP, 회원가입 백엔드/등급/회원증, 게시판·제보 DB. → 부록 B 로드맵.

---

## 2. 세계관 요약 (상세는 docs/WORLDVIEW.md)
- ABA = "연결해버린" 사람들의 익명 안티 결사. **각성의 결과**이지 반(反)건강이 아니다.
- **톤 가드레일(절대):** deadpan(웃기려 하지 않음) · 반건강 아님("독이니 먹지 마" 금지) · 정부기관 아님(음지 익명) · 실존 인물/브랜드/IP 미사용.
- 핵심 에피그래프: "세상은 브로콜리를 의심하지 않는다. 그래서, 우리가 의심한다."

---

## 3. 정보 구조 (IA)

```
/ (단일 페이지)
├─ HERO              풀블리드 100vh 진입
└─ CONSOLE           좌 사이드바(고정) · 가운데 STAGE(스크롤) · 우 사이드바(고정)
     └─ STAGE (HOME 탭의 내용)
         1) MANIFESTO
         2) EVIDENCE (의혹 01–05 + 06 잠금)
         3) THE TURN  ← 시그니처
         4) JOIN

좌 사이드바 nav: HOME(활성) · ARCHIVE · CASES · EVIDENCE · FORUM · ABOUT
  → HOME 외 전부 v1에서는 잠금([locked], 비활성). 탭은 가운데 STAGE만 교체하는 구조(P2).
```

---

## 4. 화면·섹션 명세

### 4.1 HERO (셸 · Figma SSOT)
- **상단 바:** `WELCOME, VISITOR.` / `YOU ARE NOT SUPPOSED TO BE HERE.` · 중앙 `//// EST. 2008 ////` · 우측 `ANONYMOUS NETWORK` + 위장 IP.
- **좌측 레일:** 세로 `BRC-001`, 글로브 글리프, 탤리/바코드 텍스처.
- **헤드라인:** `ABA`(t-hero, green) + `ANTI BROCCOLI ASSOCIATION` + 태그라인(에피그래프) + `Join in` 버튼(→ join으로 스크롤).
- **표본:** 브로콜리 이미지 + 크로스헤어 + 코너 프레임 + `SPECIMEN #003` 패널(STATUS/THREAT/LAST SEEN/LOCATION) + 찢긴 노트("THE TRUTH IS ALREADY INSIDE YOUR SYSTEM").
- **하단:** `SCROLL DOWN` + 화살표.
- ⚠️ 카피 결정 필요(부록 A): `EST.` 연도와 "watching for N years"를 세계관 **18년**에 맞출지(=EST.2008), Hero 목업의 1992/25년을 살릴지. / `SEPCIMEN` → `SPECIMEN` 오타 교정.

### 4.2 CONSOLE 셸 (좌·우 고정)
**좌 사이드바**
- 로고(브로콜리 마크 + ABA + ANTI BROCCOLI ASSOCIATION)
- nav 6항목(HOME 활성: 배경 green/글자 bg-base · 나머지 `[locked]` muted, 클릭 비활성)
- `■ DATABASE STATUS: ONLINE` · `LAST UPDATE` 타임스탬프(live)
- 하단 0번(환자 0) 점묘 얼굴

**우 사이드바**
- `LIVE FEED` — `CAM_03 / SCHOOL_CAFETERIA_02` + 급식실 캠 이미지 + 타임스탬프(live) + REC 점멸
- `LAST CASE #173` — 캐러셀 닷 + 제보문 + 날짜 + →
- ABA 멤버카드(브로콜리 마크 + ABA)
- `ACTIVE MEMBERS: 1 AND COUNTING` + 정장 3인 실루엣

### 4.3 STAGE 4비트 (스테이지 · 코드 SSOT)
| # | 섹션 | 내용 | 메커닉 |
|---|---|---|---|
| 1 | MANIFESTO | 에피그래프 대형 타이포 | reveal |
| 2 | EVIDENCE | 의혹 01–05 파일 카드 + 06 잠금 카드 | 카드별 reveal |
| 3 | **THE TURN** | "그들은 의심하지 않았다"(3인칭) → "너는 편식한 게 아니야. 제일 먼저 알아챈 거야."(2인칭) | **sticky 점유 + 검열(████) 해제 + 화자 전환** |
| 4 | JOIN | "당신은 편식한 게 아니었다" + 가입 신청 버튼 | reveal + 데드팬 접수 피드백 |

---

## 5. 스크롤리텔링 스펙

### 5.1 서사 아크
스크롤 = 조사 = 점점 끌려들어감. **3인칭 조사파일 → (the turn) → 2인칭 "너"** 가 척추.

### 5.2 THE TURN (유일한 시그니처, ~55% 깊이)
- `position:sticky; min-height:100vh` 로 화면을 잠깐 점유.
- 충분히 보이면(`intersectionRatio>0.55`) `.revealed`:
  - 3인칭 문장은 흐려지고(opacity .25),
  - `████` 검열막이 사라지며 "너" 카피가 드러나고 색이 `--accent-green-bright`,
  - 커서 깜빡임.
- **reduced-motion:** 검열막 즉시 해제 + 최종 상태로 표시(모션 없음).

### 5.3 reveal (baseline)
- `IntersectionObserver`로 `[data-reveal]` 진입 시 `.in`(opacity/translateY).
- reduced-motion: 즉시 표시.

### 5.4 메커닉 우선순위
P1 필수 = reveal + THE TURN **하나만**. 그 외(빨간 실, 감시 카운터, LAST CASE 싱크, evidence 검열, #006 잠금 벽)는 P1.5 polish.

---

## 6. 디자인 시스템

### 6.1 토큰 (값은 Figma에서 추출 — 하드코딩 금지)
Figma 변수 컬렉션 **"ABA"**(Dark 단일 모드)를 `styles/tokens.css`의 CSS 변수로 **추출**해 사용. 카테고리:
- **color**: bg(base/raise) · accent(green/green-bright/red) · text(primary/muted) · border(green/green-soft/hairline)
- **spacing**: xs–5xl 스케일
- **radius**: none(0)/xs(2) — 브루탈리스트, 기본 0
- 추출 결과의 변수명은 Figma 코드신택스(`--color-accent-green` 등)와 일치시킨다.

### 6.2 타입
- **Teko**(디스플레이) + **Share Tech Mono**(나머지 전부).
- 스케일(텍스트 스타일): Hero / Display / Title / Lead / Label(tracked) / Caption / Micro.

### 6.3 컴포넌트 (Figma 컴포넌트와 1:1)
Button(arrow) · Tag · Divider · ScrollCue · Crosshair · CornerFrame · MetaPanel(=SPECIMEN 패널). STAGE의 evidence 카드는 MetaPanel 톤을 재사용.

---

## 7. 셸 vs 스테이지 아키텍처 (핵심)
- **셸**(Hero + 좌·우 사이드바) = **Figma가 진실**. 픽셀은 Dev Mode/MCP 값 그대로, 추정 금지.
- **스테이지**(가운데 스토리) = **코드가 진실**. 디자인 파일 없음. 토큰만 지키면 자유.
- 파일도 분리: `shell.css/shell.js` ↔ `stage.css/stage.js`. 한 작업에서 둘을 같이 건드리지 않는다.

---

## 8. 기술 스택
- **빌드리스 vanilla HTML/CSS/JS** (단일 페이지·연출 중심, SSR/SEO 불필요).
- 스크롤: **Lenis**(부드러운 스크롤, polish) + **IntersectionObserver**(reveal·the turn). 핀/시퀀스 필요 시에만 GSAP.
- 폰트: Google Fonts 또는 로컬(Teko, Share Tech Mono).
- 빌드 에이전트: **Codex** (지시 파일 `AGENTS.md`). Figma 값은 Figma MCP 또는 Dev Mode로 취득.
- 배포: **Vercel**.

### 8.1 파일 구조
```
index.html
styles/   tokens.css(추출) · shell.css · stage.css
scripts/  shell.js(사이드바 live) · stage.js(스크롤)
assets/   hero-broccoli · cam03 · face-0 · members …
docs/     PRD.md · WORLDVIEW.md
AGENTS.md
```

---

## 9. 콘텐츠 데이터

### 9.1 의혹 사다리 (evidence, 세계관 verbatim)
1. 나무처럼 생겼지만, 나무가 아니다.
2. 구조가 가장 복잡한데, 아무도 묻지 않는다.
3. 급식·냉동·방치 — 그래도 안 죽는다.
4. "건강"은 커버스토리다.
5. 모두 똑같이 생겼다. 어쩌면, 하나뿐이다.
6. (잠금 · 회원 전용)

### 9.2 THE TURN 카피
- 3인칭: "그들은 의심하지 않았다."
- 2인칭: "너는 편식한 게 아니야. 제일 먼저 알아챈 거야."

### 9.3 사이드바 콘텐츠
- LAST CASE #173: "어제 엄마가 브로콜리를 줬어요. 그저께도 줬거든요. 자가 번식 중인 걸까요?"
- ACTIVE MEMBERS: `1` / `AND COUNTING…`
- 0번: 환자 0(사라짐, 빈 의자) — 얼굴은 점묘 실루엣.

> 콘텐츠는 가능하면 `scripts/`의 데이터 객체(또는 작은 JSON)로 분리해 카피 수정이 코드 수정과 섞이지 않게 한다.

---

## 10. 접근성·성능
- `prefers-reduced-motion` → reveal/the turn/Lenis 모션 폴백(최종 상태 즉시 표시, 네이티브 스크롤).
- 모든 인터랙션 키보드 포커스/Enter 동작, `:focus-visible` 가시.
- 좌·우 사이드바 `position:sticky`. 모바일에서는 사이드바 정적화 + 단일 컬럼.
- 핵심 에셋 프리로드, 전역 스캔라인 등 장식은 `pointer-events:none`.

---

## 부록 A — 열린 결정 사항

| 결정 | 옵션 | 추천 |
|---|---|---|
| Hero 연차 표기 | 18년(EST.2008) ↔ 25년/1992(목업) | **18년으로 통일**(세계관 일치) |
| `SEPCIMEN` 오타 | 유지 / 교정 | **`SPECIMEN`으로 교정** |
| 토큰 출처 | 하드코딩 / Figma 추출 | **Figma 추출** |
| Lenis 도입 시점 | P1 / P1.5 | **P1.5 polish** |

---

## 부록 B — 로드맵 (P2+)
- **탭**: ARCHIVE(자료고) · CASES(제보 케이스) · EVIDENCE(증거) · FORUM(익명 게시판) · ABOUT(협회=위장). → 가운데 STAGE만 교체, 셸 유지.
- **SHOP**: 굿즈(ARG 해금 연출과 연계 가능).
- **멤버 시스템**: 각성 → 가입신청 → 등급(회원→목격자→조사관→자료관→내부고발자) → 회원증.
