# SmartInfoHub

영문 글로벌 웹툴 사이트. 순수 정적 HTML/CSS/JS — 빌드 도구 없음, 서버·DB 없음, 모든 계산은 브라우저에서 실행.

```
products/smartinfohub/
├── index.html                          홈 (5개 툴 카드 + 카테고리 필터)
├── freelance-rate-calculator.html      프리랜서 시급/일급 계산기
├── self-employment-tax-calculator.html 미국 자영업자 SE tax + 분기 예납세 (2026 기준)
├── markup-margin-calculator.html       마크업·마진·손익분기 가격
├── compound-interest-calculator.html   복리 + 물가상승 반영 실질가치 (SVG 차트)
├── saas-mrr-ltv-calculator.html        SaaS MRR/ARR/Churn/LTV/CAC
├── about.html  privacy.html  terms.html  contact.html
├── sitemap.xml  robots.txt
└── assets/
    ├── style.css      디자인 시스템 (라이트 테마, 390px/1280px 반응형)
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

### 옵션 B — GitHub Pages
1. `rubyharu/smartinfohub` 레포의 Settings → Pages
2. Source: **Deploy from a branch** → `main` / `/ (root)`
3. `https://rubyharu.github.io/smartinfohub/` 로 즉시 확인 가능 (모든 링크가 상대경로)
4. 커스텀 도메인: Settings → Pages → Custom domain에 `smartinfohub.com` 입력 후, 도메인 DNS에
   `CNAME www → rubyharu.github.io` 및 A 레코드(185.199.108.153 / .109.153 / .110.153 / .111.153) 설정
5. HTTPS 강제(Enforce HTTPS) 체크

> `index.html`의 canonical/OG URL은 이미 `https://smartinfohub.com/...` 기준입니다. 도메인을 바꾸려면
> `grep -rl "smartinfohub.com" . | xargs sed -i 's/smartinfohub.com/새도메인/g'` 로 일괄 치환하세요.

## 애드센스 신청 순서

1. 위 방법으로 배포하고 커스텀 도메인이 HTTPS로 열리는지 확인
2. Google AdSense → 사이트 추가 → `smartinfohub.com` 입력
3. 소유 확인(애드센스가 주는 스크립트를 `<head>`에 넣거나, `ads.txt` 업로드)
4. 심사 통과 후 `ca-pub-XXXXXXXXXXXXXXXX` 코드를 각 페이지 `<head>`에 삽입, `ads.txt`에
   `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` 추가
5. 광고 슬롯은 각 계산기 결과 아래·가이드 중간에 넣는 것이 정책상 안전(콘텐츠와 광고 구분)

현재 모든 페이지는 애드센스 심사 기준에 맞춰 **정책 페이지 4종 + 계산기별 700~1,000단어 가이드**를 갖추고 있습니다.

## 콘텐츠·계산 규칙

- 세금 계산기는 **2026년 미국 기준**(IRS Rev. Proc. 2025-32 브래킷·표준공제, SS 과세상한 $184,500).
  연도가 바뀌면 `self-employment-tax-calculator.html`의 `BRACKETS`, `STANDARD_DEDUCTION`, `SS_WAGE_BASE`를 갱신할 것.
- 모든 결과는 "추정치"이며 교육·계획 목적. 정책 페이지에 면책 고지 포함.
- 사용자가 입력한 값은 전송·저장되지 않음(서버 없음). 이 약속을 깨는 스크립트(외부 분석 등)를 추가하지 말 것.

## 검증 스크립트

`work/verify_smartinfohub.py` (워크스페이스에 있음, 레포에는 미포함) — 로컬 서버를 띄우고 Playwright로 10개 페이지 상태코드·콘솔 에러·내부 링크·
JSON-LD·계산 5종(입력 변경 포함)·1280/390 가로 스크롤을 자동 검사하고 스크린샷을 저장합니다.

```bash
export LD_LIBRARY_PATH=/workspace/.libs/usr/lib/x86_64-linux-gnu:$LD_LIBRARY_PATH
python3 work/verify_smartinfohub.py
```
