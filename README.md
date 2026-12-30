# 윤슬 YOUNSEUL — 화장품 샘플 웹페이지 (아주 연한 핑크 · GEO 샘플)

김상순 님(IroKAI Lab)이 와인바 샘플(`projects/winebar-sample/`), 건축 사무실 샘플(`projects/architecture-sample/`)에 이어 **화장품 샘플 페이지**로 새로 만든 완성본입니다.
기존 두 샘플의 틀(사진 중심 구성, 16개 언어, 하단 '기획자 김상순' 크레딧, GEO 구조)을 이어 가되, 김상순 님 지시대로 색을 **거의 흰색에 가까운 아주 연한 핑크(맑고 깨끗한 피부의 방향)** 로 바꾸고, **캠페인 화보·영상**과 **복제 방지**를 더했습니다.

- 이 폴더 안에만 있습니다. **외부 배포·GitHub push·`kimsangsoon.com` 수정은 하지 않았습니다.**
- 브랜드명 **윤슬 YOUNSEUL** 은 임시 이름입니다. 다른 이름으로 바꾸고 싶으시면 말씀해 주세요(i18n 문구·JSON-LD·README만 일괄 교체하면 됩니다).
- 제품·가격·용량·성분·수치·주소·시간·답변은 **모두 가상·예시**입니다. 실제 회사·제품이 아닙니다.

## 바로 열기
- `index.html` 을 브라우저로 열면 됩니다 (인터넷 없이 로컬 동작 — 사진·폰트·영상 모두 로컬 파일).
- 언어는 상단 오른쪽 지구본 버튼(4×4 드롭다운) 또는 맨 아래 언어 버튼으로 바꿉니다. 기본 표시어는 **한국어**.
- 주소 끝에 `?lang=en` 처럼 붙여 바로 특정 언어로 열 수 있습니다: `ko, en, ja, zh, es, vi, th, id, tl, ar, de, fr, pt, ru, hi, tr` (16개).
- 색인·GEO용 파일: `robots.txt`, `sitemap.xml`, `llms.txt` 가 같은 폴더에 있습니다.

## 구성 (위에서 아래로)
1. **샘플 고지 바** — "샘플 페이지입니다" (16개 언어 전환)
2. **헤더** — 윤슬 YOUNSEUL 로고, 메뉴 6개(브랜드·캠페인·제품·성분 가이드·자주 묻는 질문·매장·쇼핑), 16개 언어 선택기(작은 드롭다운 4×4 그리드), `제품 문의` 버튼
3. **Hero(첫 화면)** — 연한 핑크 바탕. 왼쪽에 태그라인 `스킨케어 · 메이크업 — 서울`, 제목 "맑은 피부에, 빛을 담습니다", 소개 문구(산소 같은 촉촉함), 버튼 2개 / 오른쪽에 대표 제품 사진과 `YOUNSEUL · SEOUL · SAMPLE` 배지
4. **브랜드 이야기** — "피부가 맑아지면, 하루가 맑아집니다" + 사진 3장 + 3원칙(순한 처방·맑은 빛·가벼운 사용감) + 예시 수치 3개(2021 / 3 / 9, 모두 예시 표기)
5. **캠페인 — 물빛 캠페인 "산소 같은 촉촉함, 윤슬"** — **김상순 님 제공 화보**(물속 버블, 넓게) + **김상순 님 제공 5초 세로 영상**(손에 윤슬 제품을 든 물속 컷, 9:16 작은 카드, `autoplay muted loop playsinline`, 무음 자동 반복) + "사진 제공 · 김상순 님" 표기
6. **라인별 제품** — 탭 3개(이슬·수분 / 윤슬·광채 / 물들·색조), 탭마다 라인 사진 1장 + 소개 + 제품 카드 3장(이름·간단 소개·용량·가격 예시) = **제품 9종**
7. **성분·피부 고민 가이드 (GEO)** — 주요 성분 사전 6종(나이아신아마이드·히알루론산·세라마이드·판테놀·펩타이드·병풀) + **피부 고민별 추천 라인 표 5행**(고민·추천 라인·추천 제품) + **매일의 3단계 루틴**
8. **자주 묻는 질문 (GEO)** — 질문 10개를 H3 질문 + 단답형 답변으로 화면에 표시
9. **매장·쇼핑** — 매장 주소·운영시간·전화·온라인 스토어·제품 상담·오시는 길 모두 '준비 중 / 샘플' 자리표시자, 매장 사진 2장, `문의` 버튼(→ kimsangsoon.com)
10. **Footer** — 한 줄 태그라인, 언어 16개 버튼, © 2026 IroKAI Lab · 샘플 페이지, 사진 출처 안내, 맨 위로, **`이 페이지의 디자인·문구·사진의 무단 복제를 금합니다. © 이로운 K.AI Lab`**, **`기획자 김상순 · 문의 kimsangsoon.com`** (16개 언어 모두 — 이름은 번역하지 않음)

## 라인별 제품 9종 (가상 제품 · 가격은 예시)
| 라인 | 제품 | 용량 | 가격(예시) |
|---|---|---|---|
| 이슬 · 수분 라인 | 이슬 수분 토너 | 200 ml | ₩ 32,000 |
| 이슬 · 수분 라인 | 이슬 수분 세럼 | 50 ml | ₩ 48,000 |
| 이슬 · 수분 라인 | 이슬 수분 크림 | 50 ml | ₩ 42,000 |
| 윤슬 · 광채 라인 | 윤슬 글로우 세럼 | 30 ml | ₩ 58,000 |
| 윤슬 · 광채 라인 | 윤슬 탄력 크림 | 50 ml | ₩ 64,000 |
| 윤슬 · 광채 라인 | 윤슬 아이 크림 | 15 ml | ₩ 52,000 |
| 물들 · 색조 라인 | 물들 벨벳 립 틴트 | 4 g | ₩ 26,000 |
| 물들 · 색조 라인 | 물들 새틴 파운데이션 | 30 ml | ₩ 44,000 |
| 물들 · 색조 라인 | 물들 실크 블러셔 | 6 g | ₩ 28,000 |

## GEO(Generative Engine Optimization) 항목 — 이 페이지에 모두 들어 있음
### 1) 구조화 데이터 (JSON-LD, `<head>` 안 `@graph` 9개 노드)
| @type | 개수 | 내용 |
|---|---|---|
| Organization | 1 | 윤슬 YOUNSEUL · 시작 2021(예시) · knowsAbout 8 · knowsLanguage 16 · `disambiguatingDescription`에 가상 샘플임을 명시 |
| WebSite | 1 | 16개 언어 inLanguage, publisher → Organization |
| WebPage | 1 | 이름·설명·대표 이미지(캠페인 화보)·breadcrumb·날짜 |
| BreadcrumbList | 1 | 홈 → 브랜드 → 캠페인 → 제품 → 성분 가이드 → 자주 묻는 질문 → 매장·쇼핑 (7단계) |
| ItemList | 1 | 제품 9종(Product 9 — 이름·설명·이미지·용량(additionalProperty)·가격 Offer/KRW·브랜드) |
| DefinedTermSet | 1 | DefinedTerm 6개 — 나이아신아마이드·히알루론산·세라마이드·판테놀·펩타이드·병풀(센텔라) |
| FAQPage | 1 | Question 10 / Answer 10 — 화면에 보이는 FAQ 10문항과 같은 문구 |
| HowTo | 1 | 매일의 3단계 루틴(HowToStep 3) |
| Store | 1 | 성수동 플래그십(가상) · 주소 자리표시자 · openingHours Tu-Su 11:00-20:00 |

### 2) 질문형 콘텐츠 (화면에 보이는 Q&A)
- FAQ 10문항(배송·정품·가격·지성 피부·민감 피부·임산부·유통기한·오프라인 매장·온라인 구매·제품 상담)
- 성분 사전 6항목, 피부 고민별 추천 표 5행, 3단계 루틴 — 발췌하기 좋은 표·정의 형태

### 3) 크롤링·색인 준비
- `<title>`, meta description, robots(`index, follow, max-image-preview:large, max-snippet:-1`), OG·Twitter 카드, **canonical**, **hreflang 16개 + x-default**, theme-color, favicon
- `robots.txt` — GPTBot · OAI-SearchBot · ChatGPT-User · PerplexityBot · Perplexity-User · ClaudeBot · Claude-User · Claude-SearchBot · Google-Extended · Applebot-Extended · CCBot · Amazonbot · cohere-ai · meta-externalagent · Yeti · NaverBot · Daum 등 **AI 크롤러 명시 허용** + Sitemap
- `sitemap.xml` — 단일 URL + 16개 언어 `xhtml:link` 대체 링크
- `llms.txt` — 브랜드·라인 제품 9종 표·성분 6종·고민별 표·루틴·FAQ 10문항·앵커·색인 파일을 AI 읽기용으로 요약
- 이미지 `alt`: 구체적 설명(예: "연한 핑크 배경 위에 나란히 놓인 화이트 드로퍼 스킨케어 병 세 개 — 윤슬 대표 제품 사진")

> **검색 콘솔 등록은 배포 뒤에**: canonical·og:url·sitemap·robots·llms.txt 안의 주소는 `https://labor-guide.github.io/cosmetics-sample/` 를 가정한 **예상 배포 주소**입니다(앞선 두 샘플의 `labor-guide.github.io/<이름>/` 패턴). 실제 배포 위치가 다르면 이 주소들을 바꾼 뒤 Google Search Console·네이버 서치어드바이저·빙 웹마스터에 `sitemap.xml`을 등록하면 됩니다.

## 16개 언어
한국어(ko) · English(en) · 日本語(ja) · 中文(zh, 간체) · Español(es) · Tiếng Việt(vi) · ไทย(th) · Bahasa Indonesia(id) · Tagalog(tl) · العربية(ar) · Deutsch(de) · Français(fr) · Português(pt) · Русский(ru) · हिन्दी(hi) · Türkçe(tr)

- 앞선 샘플과 같은 구조(`i18n/*.js`, `window.I18N`)입니다. **키 158개 × 16언어 = 2,528개**, 키 누락·빈 번역 0(스크립트 검수).
- 고지 바·헤더·Hero·브랜드 이야기·캠페인·제품 9종·성분 6종·고민 표·루틴·FAQ 10문항·매장 안내·푸터·버튼·aria 라벨·문서 제목·메타 설명까지 전부 전환됩니다.
- **아랍어(RTL)**: 페이지 전체 방향은 LTR 유지, 문단 요소에만 `dir="rtl"`(아랍어에서 179개 요소) + 전용 폰트. 레이아웃·가로 넘침 없음 확인. Thai·CJK는 전용 폰트로 표시.
- 언어 선택은 `localStorage`(`younseul-lang`)에 기억됩니다.
- **캠페인 카피 방향**: 김상순 님 말 "산소 같은. 촉촉함을 강조하는 거지." — 캠페인 제목 "산소 같은 촉촉함, 윤슬"과 소개 문구, Hero 소개의 '산소 같은 촉촉함'을 16개 언어에 같은 결로 반영했습니다.

## 사진·영상 (Pexels 20장 + 김상순 님 제공 화보 1장 + 영상 1개)
- Pexels 사진은 **Pexels License**(무료, 상업 이용 가능, 출처 표기 의무 없음)로 내려받아 로컬 `img/`에 두었습니다(외부 핫링크 없음).
- 원본·작가·라이선스 목록: `img/credits.json` (아래 표와 동일).
- **김상순 님 제공 화보 1장**은 steering 지시대로 `attachments/2026-12-30/file_000000001ff48206993ec09d2d92407e-03057a55fb8a459ea10f066ade024dc3.jpg` → `img/campaign-bubble.jpg` 로 복사해 캠페인 메인 컷으로 넓게 썼고, 페이지에서는 **"사진 제공 · 김상순 님"** 으로 표기합니다(외부 사진가 아님).
- **"너무 나 같지 않다"고 하신 사진**(`file_0000000046848230…`)은 쓰지 않았습니다.
- **캠페인 영상**: 처음 만든 `2026-12-30_화장품_물빛광고_5초.mp4`(첫 사진 기준)는 쓰지 않기로 하셔서 넣지 않았고, 새로 만든 **`downloads/2026-12-30_화장품_손에제품_광고_5초.mp4`**(손에 윤슬 제품을 든 5초·720×1280·9:16 세로)를 `img/campaign-video.mp4` 로 복사해 캠페인 섹션의 작은 세로 카드로 넣었습니다. `autoplay muted loop playsinline`(무음 자동 반복), poster는 `downloads/2026-12-30_화장품_광화보_손에_제품.png` → `img/campaign-video-poster.jpg`.
- 참고: Pexels 실사 사진 일부에는 다른 업체의 용기 라벨(예: miyolo, BESOMA 등)이 사진 속에 찍혀 있습니다. 레이아웃용 샘플 사진이므로 그대로 두었고, 실제 브랜드로 쓸 때는 자체 제품 촬영으로 바꾸면 됩니다.
- Pexels 사진 페이지에는 EXIF 작가명이 있는 사진만 작가명을 적었고(5장), 나머지는 "Pexels 기여자 (사진 페이지 참조)"와 사진 페이지 주소를 기록했습니다.

| 파일 | 쓰임 | 사진가/제공 | Photo ID | 크기 | 원본/페이지 |
|---|---|---|---|---|---|
| `img/hero.jpg` | hero | Álvaro Negrillo | `4173383` | 2000×2000 | [원본](https://images.pexels.com/photos/4173383/pexels-photo-4173383.jpeg) · [페이지](https://www.pexels.com/photo/4173383/) |
| `img/about-1.jpg` | about | Pexels 기여자 (사진 페이지 참조) | `27544691` | 1200×672 | [원본](https://images.pexels.com/photos/27544691/pexels-photo-27544691.jpeg) · [페이지](https://www.pexels.com/photo/27544691/) |
| `img/about-2.jpg` | about | Pexels 기여자 (사진 페이지 참조) | `7691161` | 1200×1800 | [원본](https://images.pexels.com/photos/7691161/pexels-photo-7691161.jpeg) · [페이지](https://www.pexels.com/photo/7691161/) |
| `img/about-3.jpg` | about | Pexels 기여자 (사진 페이지 참조) | `15930069` | 1200×1500 | [원본](https://images.pexels.com/photos/15930069/pexels-photo-15930069.jpeg) · [페이지](https://www.pexels.com/photo/15930069/) |
| `img/line-dew.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `24602075` | 1300×1625 | [원본](https://images.pexels.com/photos/24602075/pexels-photo-24602075.jpeg) · [페이지](https://www.pexels.com/photo/24602075/) |
| `img/line-glow.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `15930068` | 1300×1625 | [원본](https://images.pexels.com/photos/15930068/pexels-photo-15930068.jpeg) · [페이지](https://www.pexels.com/photo/15930068/) |
| `img/line-color.jpg` | products | Iaroslav Danylchenko | `7256145` | 1300×1950 | [원본](https://images.pexels.com/photos/7256145/pexels-photo-7256145.jpeg) · [페이지](https://www.pexels.com/photo/7256145/) |
| `img/prod-toner.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `14473396` | 1000×1778 | [원본](https://images.pexels.com/photos/14473396/pexels-photo-14473396.jpeg) · [페이지](https://www.pexels.com/photo/14473396/) |
| `img/prod-serum.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `6690885` | 1000×1500 | [원본](https://images.pexels.com/photos/6690885/pexels-photo-6690885.jpeg) · [페이지](https://www.pexels.com/photo/6690885/) |
| `img/prod-cream.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `15930072` | 1000×1250 | [원본](https://images.pexels.com/photos/15930072/pexels-photo-15930072.jpeg) · [페이지](https://www.pexels.com/photo/15930072/) |
| `img/prod-glowserum.jpg` | products | Álvaro Negrillo | `4841460` | 1000×1000 | [원본](https://images.pexels.com/photos/4841460/pexels-photo-4841460.jpeg) · [페이지](https://www.pexels.com/photo/4841460/) |
| `img/prod-firming.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `36375310` | 1000×1500 | [원본](https://images.pexels.com/photos/36375310/pexels-photo-36375310.jpeg) · [페이지](https://www.pexels.com/photo/36375310/) |
| `img/prod-eye.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `24602069` | 1000×1250 | [원본](https://images.pexels.com/photos/24602069/pexels-photo-24602069.jpeg) · [페이지](https://www.pexels.com/photo/24602069/) |
| `img/prod-lip.jpg` | products | Iaroslav Danylchenko | `7256136` | 1000×1500 | [원본](https://images.pexels.com/photos/7256136/pexels-photo-7256136.jpeg) · [페이지](https://www.pexels.com/photo/7256136/) |
| `img/prod-found.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `14311551` | 1000×1778 | [원본](https://images.pexels.com/photos/14311551/pexels-photo-14311551.jpeg) · [페이지](https://www.pexels.com/photo/14311551/) |
| `img/prod-blush.jpg` | products | Pexels 기여자 (사진 페이지 참조) | `2533266` | 1000×677 | [원본](https://images.pexels.com/photos/2533266/pexels-photo-2533266.jpeg) · [페이지](https://www.pexels.com/photo/2533266/) |
| `img/guide-texture.jpg` | guide | Pexels 기여자 (사진 페이지 참조) | `3695378` | 1600×2400 | [원본](https://images.pexels.com/photos/3695378/pexels-photo-3695378.jpeg) · [페이지](https://www.pexels.com/photo/3695378/) |
| `img/guide-ingredients.jpg` | guide | Pexels 기여자 (사진 페이지 참조) | `6690234` | 1200×800 | [원본](https://images.pexels.com/photos/6690234/pexels-photo-6690234.jpeg) · [페이지](https://www.pexels.com/photo/6690234/) |
| `img/visit-1.jpg` | visit | MAXArtbovich | `13068364` | 1200×801 | [원본](https://images.pexels.com/photos/13068364/pexels-photo-13068364.jpeg) · [페이지](https://www.pexels.com/photo/13068364/) |
| `img/visit-2.jpg` | visit | MAXArtbovich | `13068378` | 1200×801 | [원본](https://images.pexels.com/photos/13068378/pexels-photo-13068378.jpeg) · [페이지](https://www.pexels.com/photo/13068378/) |
| `img/campaign-bubble.jpg` | campaign | 김상순 님 제공 | — | 1122×1402 | attachments/2026-12-30/file_000000001ff48206993ec09d2d92407e-03057a55fb8a459ea10f066ade024dc3.jpg |
| `img/campaign-video.mp4` | campaign | 김상순 님 제공 | — | 720×1280 | downloads/2026-12-30_화장품_손에제품_광고_5초.mp4 |
| `img/campaign-video-poster.jpg` | campaign | 김상순 님 제공 | — | 720×1280 | downloads/2026-12-30_화장품_광화보_손에_제품.png |

## 복제 방지 (양산 방지) — 김상순 님 지시
- **우클릭·컨텍스트 메뉴 차단**: 링크·버튼 위에서는 링크 열기 편의를 위해 허용하고, 그 밖의 영역에서는 차단.
- **이미지 드래그 저장 차단**: `-webkit-user-drag:none`, `dragstart` 취소, 이미지 `pointer-events:none`.
- **텍스트 선택·복사 차단**: `user-select:none`(입력칸 예외), `selectstart`·`copy`·`cut` 취소.
- **저장·소스 보기 단축키 차단**: Ctrl/Cmd + S, Ctrl/Cmd + U.
- **이미지 위 투명 레이어**: `.ph::before`(투명)로 길게 눌러 저장하기를 방해.
- **워터마크**: 모든 사진 모서리에 아주 작고 연한 `샘플 · 기획자 김상순`(10px, 반투명). 캠페인 메인 화보에는 반복 패턴 워터마크(`img/wm-tile.svg`)를 아주 옅게.
- **하단·HTML 주석**: `이 페이지의 디자인·문구·사진의 무단 복제를 금합니다. © 이로운 K.AI Lab` — 푸터와 `index.html` 주석 첫 줄에 한 줄씩.
- **한계(숨기지 않음)**: 스크린샷 촬영, 브라우저 확장 프로그램, 개발자 도구·캐시에서의 이미지 직접 접근까지 완벽하게 막을 수는 없습니다. 위 조치는 일반적인 복사·저장 시도를 막고 사용 흔적(워터마크·문구)을 남기는 수준입니다.
- 검수에서 **언어 선택·탭·링크(문의 → kimsangsoon.com 새 탭)·모바일 메뉴가 정상 동작**함을 확인했습니다(아래 검수 표).

## 검수 (2026-12-30, Playwright/Chromium)
- **PC 1280×800 · 모바일 390×844**: 가로 넘침 없음(`scrollWidth == innerWidth`), 콘솔/페이지 오류 0, 깨진 사진 0(21개 `<img>` 전부 로드), 영상 로드·재생 확인(720×1280, muted, loop, playsinline, autoplay, currentTime 증가).
- **16개 언어 전수**: 키 누락 0, 빈 번역 0, 문서 제목·`<html lang>` 전환 확인, PC·모바일 모두 넘침 없음(모바일 16개 언어 `scrollWidth 390`).
- 아랍어: `<html dir="ltr">` 유지, `dir="rtl"` 요소 179개, 가로 넘침 없음.
- 인터랙션 확인: 언어 드롭다운 **4열×4행(16개)**·선택 저장(`localStorage`), 제품 탭 3개 전환(사진·제품명·카드 3장 교체), 모바일 메뉴 열기/닫기, 모바일 언어 메뉴(화면 안에 들어옴), `문의` 링크 새 탭 열림(https://kimsangsoon.com/).
- 복제 방지 확인: body 우클릭 차단(true)·링크 우클릭 허용(false), 이미지 dragstart 차단, selectstart/copy 차단, `-webkit-user-drag:none`·`user-select:none`·`pointer-events:none` 적용, Ctrl+S/Ctrl+U 차단, 투명 레이어 존재. 이 모든 기능이 언어 선택·탭·링크를 막지 않음 확인.
- 스크린샷(`downloads/`):
  - `화장품샘플_데스크톱_hero_1280x800.png`
  - `화장품샘플_데스크톱_언어선택_4x4_1280x800.png`
  - `화장품샘플_데스크톱_캠페인_1280x800.png`
  - `화장품샘플_데스크톱_제품_1280x800.png`
  - `화장품샘플_데스크톱_성분가이드_1280x800.png` · `화장품샘플_데스크톱_고민별표_1280x800.png` · `화장품샘플_데스크톱_루틴_1280x800.png`
  - `화장품샘플_데스크톱_FAQ_1280x800.png` · `화장품샘플_데스크톱_매장_1280x800.png` · `화장품샘플_데스크톱_푸터_1280x800.png`
  - `화장품샘플_모바일_hero_390x844.png` · `화장품샘플_모바일_메뉴_390x844.png` · `화장품샘플_모바일_언어선택_390x844.png`
  - `화장품샘플_모바일_캠페인_390x844.png` · `화장품샘플_모바일_제품_390x844.png` · `화장품샘플_모바일_성분가이드_390x844.png`
  - `화장품샘플_모바일_FAQ_390x844.png` · `화장품샘플_모바일_매장_390x844.png` · `화장품샘플_모바일_푸터_390x844.png`
  - `화장품샘플_16개언어_첫화면_시트.png`
- 미리보기(`previews/`): `desktop-1280x800-full.jpg` (1280×8328), `mobile-390x844-full.jpg` (390×14127), `languages-16-sheet.png` (2560×1600)

## 파일 구조
```
projects/cosmetics-sample/
├─ index.html          # 페이지 (한국어 기본 문구 + JSON-LD @graph + GEO 표·FAQ)
├─ styles.css          # 디자인 (흰 + 아주 연한 핑크, 반응형, 워터마크·복제 방지 스타일)
├─ app.js              # 16개 언어 전환 · 라인 탭 · 모바일 메뉴 · 등장 모션 · 복제 방지
├─ i18n/               # ko·en·ja·zh·es·vi·th·id·tl·ar·de·fr·pt·ru·hi·tr.js (각 158키)
├─ img/                # 사진 20장(Pexels) + 캠페인 화보 1장 + 영상·poster + wm-tile.svg + credits.json
├─ fonts/              # woff2 + fonts.css (Cormorant Garamond, Noto Sans/Thai/Arabic, Younseul Serif CJK 부분집합)
├─ previews/           # 전체 페이지(PC·모바일) JPG, 16개 언어 첫 화면 시트
├─ robots.txt          # AI 크롤러 허용 명시 + Sitemap
├─ sitemap.xml         # 16개 언어 hreflang
├─ llms.txt            # AI 읽기용 요약 (브랜드·제품 9종·성분·고민표·루틴·FAQ)
├─ .nojekyll
└─ README.md
```

## 배포 제안 (아직 하지 않음 — 사용자 확인 필요)
- 앞선 두 샘플처럼 **`labor-guide` 조직에 새 레포 `cosmetics-sample`** 이 필요합니다. 레포 생성은 사용자 계정에 새 공개 저장소가 생기는 일이라 **사용자 확인 뒤에** 진행하세요.
- 확인되면: `cd projects/cosmetics-sample && git init && git add -A && git commit -m "화장품 샘플 페이지 (윤슬 YOUNSEUL) 16개 언어·GEO" && git branch -M main && git remote add origin https://github.com/labor-guide/cosmetics-sample.git && git push -u origin main` → GitHub Pages(main / root) 활성화 → `https://labor-guide.github.io/cosmetics-sample/` 로 열립니다.
- canonical·hreflang·og:url·sitemap·robots·llms.txt 의 주소가 이 예상 주소로 되어 있습니다. 실제 레포·경로가 다르면 일괄 치환이 필요합니다.

## 샘플·가상 정보 안내
- 브랜드 **윤슬 YOUNSEUL**(임시 이름)과 제품 9종·가격·용량·성분 설명·수치(2021·3·9)·루틴·FAQ 답변은 **모두 예시**입니다.
- 주소·전화·이메일·온라인 스토어·지도는 지어내지 않고 "준비 중(샘플)"으로 두었습니다(개인정보·실제 연락처 없음).
- 페이지 맨 위 한 줄 **"샘플 페이지입니다"** 와 푸터 © 표기, 하단 복제 금지 문구가 모든 언어에 표시됩니다.
