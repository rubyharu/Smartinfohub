# SmartInfoHub

영문 글로벌 웹툴 사이트. 순수 정적 HTML/CSS/JS — 빌드 도구 없음, 서버·DB 없음, 모든 계산은 브라우저에서 실행.
총 **28개 HTML 페이지** (계산기 10 · 가이드 10 + 가이드 허브 · 정책/안내 7).

```
products/smartinfohub/
├── index.html                             홈 (10개 툴 카드 + 카테고리 필터 + 가이드 + 방법론)
├── freelance-rate-calculator.html         프리랜서 시급/일급 계산기
├── self-employment-tax-calculator.html    미국 자영업자 SE tax + 분기 예납세 (2026 기준)
├── salary-to-hourly-calculator.html       연봉 → 월/격주/주/일/시급 + 유효 시급 (PTO·무급 휴가·추가 근로 반영)
├── markup-margin-calculator.html          마크업·마진·손익분기 가격
├── roi-roas-calculator.html               마케팅 ROAS·ROI·손익분기 ROAS/CPA
├── compound-interest-calculator.html      복리 + 물가상승 반영 실질가치 (SVG 차트)
├── loan-amortization-calculator.html      대출 월납입·상환표·추가 납입 절감액
├── saas-mrr-ltv-calculator.html           SaaS MRR/ARR/Churn/LTV/CAC
├── burn-rate-runway-calculator.html       스타트업 번률·런웨이·손익분기 월 (SVG 차트)
├── emergency-fund-calculator.html         비상금 목표·현재 커버리지·달성까지 기간
├── guides/
│   ├── index.html                         가이드 허브 (4개 주제별 10편)
│   ├── how-to-set-freelance-rates.html
│   ├── quarterly-estimated-taxes-guide.html
│   ├── gross-margin-vs-markup-guide.html
│   ├── small-business-break-even-analysis.html
│   ├── saas-unit-economics-ltv-cac.html
│   ├── startup-burn-rate-management.html
│   ├── marketing-roas-vs-roi-guide.html
│   ├── compound-interest-vs-inflation.html
│   ├── freelancer-emergency-fund-plan.html
│   └── loan-extra-payment-strategies.html
├── editorial-policy.html                  편집 정책·방법론 (검증 절차, 1차 출처, 수정 절차, 광고 독립성)
├── glossary.html                          금융·소상공인 용어 사전 (약 70개 용어)
├── about.html  privacy.html  terms.html  contact.html
├── sitemap.xml  robots.txt
└── assets/
    ├── style.css      디자인 시스템 (라이트 테마, 390px/1280px 반응형 + 가이드/TOC 스타일)
    ├── site.js        모바일 네비, 카테고리 필터, 입력 편의
    ├── calc.js        계산기 공용 헬퍼 (통화·퍼센트 포맷, 입력 검증)
    ├── favicon.svg
    └── og-image.png   SNS 공유 이미지 (1200×630)
```

## 로컬 확인

```bash
cd products/smartinfohub
python3 -m http.server 8000
# http://127.0.0.1:8000
```

## 배포 (호스팅비 0원)

### 옵션 A — Cloudflare Pages (권장: 무료·무제한 대역폭·커스텀 도메인)
1. Cloudflare 대시보드 → Workers & Pages → Create → Pages → **Connect to Git** (또는 `Direct Upload`로 폴더 업로드)
2. Build command: *(비움)* / Build output directory: `/`
3. 배포 후 **Custom domains** → `smartinfohub.com` 추가 (도메인이 Cloudflare에 있으면 DNS 자동 설정)

### 옵션 B — GitHub Pages (현재 사용 중)
1. `rubyharu/Smartinfohub` 레포의 Settings → Pages
2. Source: **Deploy from a branch** → `main` / `/ (root)`
3. 커스텀 도메인: Settings → Pages → Custom domain에 `smartinfohub.com` 입력 후, 도메인 DNS에
   `CNAME www → rubyharu.github.io` 및 A 레코드(185.199.108.153 / .109.153 / .110.153 / .111.153) 설정
4. HTTPS 강제(Enforce HTTPS) 체크

> `index.html`의 canonical/OG URL은 `https://smartinfohub.com/...` 기준입니다. 도메인을 바꾸려면
> `grep -rl "smartinfohub.com" . | xargs sed -i 's/smartinfohub.com/새도메인/g'` 로 일괄 치환하세요.

## 애드센스 신청 순서

1. 위 방법으로 배포하고 커스텀 도메인이 HTTPS로 열리는지 확인
2. Google AdSense → 사이트 추가 → `smartinfohub.com` 입력
3. 소유 확인(애드센스가 주는 스크립트를 `<head>`에 넣거나, `ads.txt` 업로드)
4. 심사 통과 후 `ca-pub-XXXXXXXXXXXXXXXX` 코드를 각 페이지 `<head>`에 삽입, `ads.txt`에
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` 추가
5. 광고 슬롯은 각 계산기 결과 아래·가이드 중간에 넣는 것이 정책상 안전(콘텐츠와 광고 구분)
6. **광고가 실제로 게재되면** `privacy.html`의 5항(현재는 "광고 미게재, 도입 시 적용될 쿠키·옵트아웃")과
   `about.html`의 재원 항목, `terms.html` 6항의 문구를 함께 갱신할 것

현재 모든 페이지는 애드센스 심사 기준에 맞춰 **정책 페이지(about·contact·privacy·terms·editorial-policy·glossary)**,
**계산기 10종(각 1,400단어 이상 본문 + FAQ + 구조화 데이터)**, **가이드 10편(각 1,200단어 이상 + 목차 + 표 + 내부 링크)**을 갖추고 있습니다.

## 콘텐츠·계산 규칙

- 세금 계산기는 **2026년 미국 기준**(IRS Rev. Proc. 2025-32 브래킷·표준공제 $16,100/$32,200, SS 과세상한 $184,500,
  분기 예납 마감 4/15, 6/15, 9/15, 1/15). 연도가 바뀌면 `self-employment-tax-calculator.html`의
  `BRACKETS`, `STANDARD_DEDUCTION`, `SS_WAGE_BASE`와 `quarterly-estimated-taxes-guide.html`의 날짜·수치를 갱신할 것.
- 모든 결과는 "추정치"이며 교육·계획 목적. 정책 페이지에 면책 고지 포함.
- 사용자가 입력한 값은 전송·저장되지 않음(서버 없음). 이 약속을 깨는 스크립트(외부 분석 등)를 추가하지 말 것.
- 가짜 저자·자격·후기, 가짜 `ads.txt` 금지. 출처가 필요한 수치는 1차 자료(IRS·SSA·DOL 등)로 확인.
- `guides/` 안에서는 상대경로가 `../assets/...`, `../index.html`, `../guides/index.html` 형태인지 확인.

## 검증

- 정적 감사: 28개 HTML의 단어 수, 내부 링크(앵커 포함), JSON-LD 파싱·필수 타입, title/description/canonical 유일성,
  sitemap 28개 URL 일치, robots.txt, 금지 문구·광고 스크립트 혼입 여부.
- 브라우저 감사(Playwright): 28개 페이지 200 응답·콘솔 에러 0, 1280/390 가로 넘침 없음, 홈 필터 5종, 모바일 메뉴,
  신규 계산기 5종 기본·변경·경계값(0, 적자, 0% 이자, 원금 초과 추가납입, 목표 달성 등)을 독립 Python 모델과 비교,
  기존 계산기 5종 회귀 확인.
- 검증 스크립트는 워크스페이스(`.work/sih_build/`)에만 두고 레포에는 커밋하지 않습니다.
