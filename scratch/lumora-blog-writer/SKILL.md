---
name: lumora-blog-writer
description: LUMORA(lumoracode.kr) 블로그용 한국어 SEO 글을 주제 하나에서 완성해 게시한다. 여성 독자가 공감할 깊이 있는 심리·관계·자존감·마음공부 콘텐츠를 작성하고, 심리학 및 비조작적 NLP 언어 기법을 신중히 활용하며, 대표·본문 이미지를 생성해 WebP로 저장하고, 기존 글 중 관련 내부 링크를 자동 선별해 글 하단에 배치한다. lumora-platform 저장소에서 Markdown과 이미지를 검증하고 요청 범위만 Git 커밋한 뒤 Vercel 프로덕션 배포 및 실제 URL 확인까지 요청받았을 때 사용한다.
---

# LUMORA 블로그 게시

주제 입력부터 프로덕션 확인까지 한 흐름으로 끝낸다. 사용자가 중간 단계만 요청하면 그 단계까지만 수행한다.

## 시작

1. 저장소 루트가 `lumora-platform`인지 확인한다.
2. `git status --short --branch`와 `git diff --name-only`를 기록한다. 기존 변경은 사용자 소유이므로 수정·삭제·스테이징하지 않는다.
3. [references/project-contract.md](references/project-contract.md)를 읽는다.
4. 심리·NLP 표현, 글 구조, 이미지 톤이 필요하면 [references/editorial-guide.md](references/editorial-guide.md)를 읽는다.
5. 주제만 주어졌다면 검색 의도에 가장 가까운 카테고리와 핵심 키워드를 스스로 정한다. 선택이 결과를 크게 바꾸는 경우에만 짧게 확인한다.

아래 명령의 `python`은 활성 Python 실행 파일을 뜻한다. PATH에 없다면 Codex 데스크톱의 workspace dependencies를 불러와 제공된 Python 경로를 사용한다.

## 글 기획과 근거

1. 기존 제목·슬러그를 검색해 중복과 키워드 잠식을 피한다.
2. 사실 주장이나 심리학 개념이 핵심이면 웹에서 최신의 1차 자료나 권위 있는 기관 자료를 조사한다. 출처가 약한 주장은 사실처럼 단정하지 않는다.
3. 독자의 실제 장면, 감정의 이름, 심리 기제, 재해석, 작고 실행 가능한 전환 순서로 개요를 만든다.
4. NLP는 감각 언어, 관점 전환, 메타모델 질문, 미래 시연처럼 독자의 자기이해를 돕는 문장 기법으로만 쓴다. 과학적으로 확립된 치료법처럼 표현하거나 상대를 조종하는 기술로 쓰지 않는다.
5. 여성 전체를 하나의 성향으로 일반화하지 않는다. 진단, 치료 보장, 재회 보장, 독심술식 단정을 피한다.

## 내부 링크 자동 선택

다음 명령으로 기존 게시물 후보를 점수화한다.

```powershell
python <skill-dir>/scripts/select_internal_links.py --root . --topic "<주제와 핵심 키워드>" --category <category> --limit 8
```

후보의 실제 글을 읽고 검색 의도와 감정 흐름이 가장 자연스럽게 이어지는 2개를 선택한다. 새 글 자신이나 존재하지 않는 슬러그는 제외한다. 링크는 본문 중간에 흩뿌리지 말고 마지막 H2 `함께 읽으면 좋은 글` 아래에 배치한다. URL 형식은 `/blog/<slug>`이다.

## Markdown 작성

`content/blog/<category>/<slug>.md`에 UTF-8로 저장한다. 다음 형태를 지킨다.

```md
---
title: 핵심 키워드가 자연스럽게 포함된 제목
slug: lowercase-kebab-case
category: romance-reunion
tags: [키워드1, 키워드2, 키워드3, 키워드4]
summary: 독자의 상황과 얻을 답을 담은 1~2문장
metaDescription: 핵심 키워드를 포함한 검색 설명
publishedAt: YYYY-MM-DD
imageUrl: /images/<category>/<slug>-thumbnail.webp
imageAltText: 장면을 구체적으로 설명하는 한국어 대체 텍스트
status: published
recommendedTests: [reunion-test, attachment-code, love-code]
leadMagnetSlug: reunion-sns-kakao-strategy
baekdohwaProduct: reunion-secret
baekdohwaCtaTitle: 다시 연락할까, 조금 더 기다릴까?
baekdohwaCtaDescription: 흔들리는 마음에 필요한 건 분명한 기준입니다.
baekdohwaCtaButton: 재회의 방향 찾기
baekdohwaCampaign: blog_reunion_cta
---

도입 문단. 본문 H1은 넣지 않는다.

## 소제목

본문

![구체적인 한국어 대체 텍스트](/images/<category>/<slug>-01.webp)

## 함께 읽으면 좋은 글

- [관련 글의 실제 제목](/blog/existing-slug)
- [관련 글의 실제 제목](/blog/another-existing-slug)
```

- 제목은 클릭 유도 문구보다 검색 의도와 독자 효용을 우선한다.
- `summary`와 `metaDescription`은 각각 한 줄이며 YAML 특수문자가 있으면 큰따옴표로 감싼다.
- 제목은 페이지가 자동으로 H1을 만들므로 본문에서 반복하지 않는다.
- H2 4~6개, 필요할 때만 H3와 목록을 사용한다. 현재 렌더러가 지원하지 않는 표, 각주, 인용 블록, 코드 블록은 쓰지 않는다.
- 공백 제외 약 2,500~4,500자를 기본 범위로 삼되, 검색 의도를 완결하는 데 필요한 만큼 쓴다. 같은 말을 길이 때문에 반복하지 않는다.
- 대표 이미지는 frontmatter에만 지정한다. 같은 이미지를 본문 첫 줄에 다시 넣지 않는다.
- 본문 이미지 2개를 서로 다른 섹션 전환 지점에 둔다.
- 외부 연구를 본문에 인용했다면 짧게 풀어 쓰고 글 끝 내부 링크 섹션 직전에 `참고한 자료` H2를 둔다. 출처를 꾸며내지 않는다.

## 무료 테스트·리드 마그넷·백도화 CTA 설계

1. 게시글 주제와 가장 자연스럽게 이어지는 무료 테스트 1~3개를 12종 공식 목록에서 골라 `recommendedTests`에 적는다.
2. 주제와 맞는 기존 무료 전자책 3종 중 하나를 `leadMagnetSlug`에 적는다.
3. 백도화 상품은 단순 카테고리 고정이 아니라 글 제목·핵심 문제·통찰을 기준으로 판매 상품 공식 8종 중 1개를 `baekdohwaProduct`로 선정한다. 백도화 비록(`/birok`)은 CTA 추천 대상에서 전면 제외하며, 적합한 판매 상품이 없거나 관련성이 낮은 글에는 억지로 넣지 않고 `baekdohwaProduct: none`으로 CTA를 생략한다(기존 무료 테스트·무료 전자책·관련 게시글 추천은 유지).
4. `baekdohwaCtaTitle`, `baekdohwaCtaDescription`, `baekdohwaCtaButton`은 장황한 설명문이 아니라 게시글 주제와 검색 의도에 맞춘 **간결한 후킹 카피**로 글마다 개별 작성한다(상품별 기본 카피 반복 금지).
   - `baekdohwaCtaTitle`: 질문형·공감형·발견형 후킹 제목 1개 (한글 15~30자 내외, PC 기준 한 줄 권장)
   - `baekdohwaCtaDescription`: 고객이 얻을 핵심 가치를 담은 짧은 보조 문구 **1문장** (한글 20~45자 내외)
   - `baekdohwaCtaButton`: 단순 상품명 나열이 아닌 가치·행동 중심 문구 (한글 7~15자 내외)
   - 자극적 낚시, 공포·불안 조장, 재회·연애 성공·재물운 보장, 과학적 진단 단정, 가격 하드코딩은 금지한다.
5. `baekdohwaCampaign`은 `blog_`로 시작하는 식별자를 쓰며, 실제 링크는 사이트 중앙 모듈이 `utm_source=lumora&utm_medium=blog&utm_campaign=...&utm_content=<slug>`로 자동 조립한다. 자명스쿨 연결과 민감 개인정보 URL 전달은 절대 금지한다.

## 이미지 생성과 WebP 저장

기본 제공 이미지 생성 도구를 사용해 대표 1개와 본문 2개를 각각 별도 호출로 생성한다. 프롬프트는 [references/editorial-guide.md](references/editorial-guide.md)의 시각 규칙을 따르며 이미지 안에 글자, 로고, 워터마크를 넣지 않는다.

1. 최근 12개 게시물의 대표·본문 이미지 대체 텍스트와 최근 이미지 파일명을 살펴 인물, 창가, 휴대폰, 거울, 실, 촛불, 빈 의자처럼 반복된 소재를 기록한다.
2. 최근 3개 게시물에 인물 이미지가 거의 없었다면 이번 글 3장 중 1장은 반드시 `human-editorial`로 설계한다. 인물은 최대 1장만 허용하며 성인 여성의 뒷모습·측면·손·어깨·부분 실루엣처럼 절제해서 쓴다. 얼굴의 미모나 몸매가 주제가 되면 안 된다.
3. 글의 핵심 감정을 한 문장으로 정의하고, 편집 가이드의 6개 시각군에서 서로 다른 3개를 선택한다. 기본 구성은 `인물 1장 + 비인물 2장`이고, 주제상 인물이 정말 어색할 때만 세 장 모두 비인물로 만든다.
4. 세 이미지는 색감은 통일하고 장면은 다르게 만든다. midnight indigo, deep violet, muted lavender, candle amber, rose gold 계열을 공유하되, 장소·카메라 거리·중심 소재·시간감·촉감 중 최소 3개 축이 서로 달라야 한다.
5. 대표 이미지는 검색 결과 카드에서 읽히는 단일 상징과 넉넉한 여백으로 구성한다. 본문 첫 이미지는 갈등, 두 번째 이미지는 전환을 보여 준다. 같은 글에서 창가, 휴대폰, 거울, 실, 촛불, 빈 의자를 두 장 이상 중심 소재로 반복하지 않는다.
6. 각 프롬프트에 `Visual family`와 `Emotional metaphor`를 적어 선택 이유가 드러나게 한다. 세 프롬프트의 주제 명사·장소·소품이 서로 같은지 확인하고 같으면 생성 전에 다시 설계한다.
7. 생성 전 다음 짧은 다양성 점검을 스스로 통과해야 한다: `인물 포함 여부`, `세 시각군 중복 없음`, `반복 소품 없음`, `색감 앵커 공유`, `카메라 거리 분산`.
8. 생성 결과를 검사하고 프로젝트 안의 임시 경로로 복사한다.
9. 다음 명령으로 1536×864 WebP로 변환한다.

```powershell
python <skill-dir>/scripts/prepare_webp.py <generated-image> public/images/<category>/<slug>-thumbnail.webp
python <skill-dir>/scripts/prepare_webp.py <generated-image> public/images/<category>/<slug>-01.webp
python <skill-dir>/scripts/prepare_webp.py <generated-image> public/images/<category>/<slug>-02.webp
```

10. 세 WebP를 다시 열어 잘림, 왜곡, 인공적인 손·얼굴, 불필요한 텍스트가 없는지 확인한다. 세 장을 함께 보며 같은 모델·창가·휴대폰·거울·실·촛불·포즈가 반복되지 않는지도 확인한다. 편집 가이드의 루모라 스타일 앵커와 비교해 보라·골드 이중 조명, 풍부한 공간 깊이, 벨벳·실크·유리 같은 촉감이 살아 있는지 확인하고, 차가운 미니멀 스튜디오나 제품 광고처럼 보이면 다시 생성한다.
11. 기존 파일은 사용자가 교체를 명시하지 않는 한 덮어쓰지 않는다.

이미지 생성 도구를 사용할 수 없으면 프롬프트만 남긴 채 완료했다고 말하지 않는다. 제한을 알리고 이미지 생성 단계에서 멈춘다.

## 검증

먼저 스킬 검증기를 실행한다.

```powershell
python <skill-dir>/scripts/validate_post.py --root . --post content/blog/<category>/<slug>.md --require-body-images 2 --require-links 2
```

그다음 아래를 실행한다.

```powershell
npm run lint
npm run build
git diff --check
git diff -- content/blog/<category>/<slug>.md public/images/<category>/<slug>-thumbnail.webp public/images/<category>/<slug>-01.webp public/images/<category>/<slug>-02.webp
```

Markdown과 이미지만 추가한 경우 Next.js 코드를 수정하지 않는다. 앱 코드 변경이 정말 필요해지면 작업을 넓히기 전에 `AGENTS.md`와 `node_modules/next/dist/docs/`의 관련 문서를 읽는다.

## 커밋과 프로덕션 배포

검증이 성공하고 **대표자가 명시적으로 커밋·발행(배포)을 승인한 경우에만** 진행한다. 승인 없이 자동 커밋·푸시·배포하지 않는다.

1. 이번 실행에서 만든 Markdown과 이미지 경로만 `git add -- <exact paths>`로 스테이징한다.
2. `git diff --cached --name-only`로 기존 사용자 변경이 섞이지 않았는지 확인한다.
3. `git diff --cached --check`를 실행한다.
4. `Add <topic> blog post`처럼 범위가 분명한 메시지로 커밋한다.
5. `npm run deploy:prod`를 실행한다. 배포 명령이 권한이나 네트워크 승인 때문에 실패하면 필요한 승인 절차를 따른다.
6. 출력된 프로덕션 URL과 `https://www.lumoracode.kr/blog/<slug>`를 열어 HTTP 성공, 제목, 대표 이미지, 본문 이미지, 하단 내부 링크를 확인한다.
7. 실제 확인이 실패하면 배포 성공으로 보고하지 않는다. 원인을 진단하고 안전한 범위에서 수정·재검증·재배포한다.

`git push`는 사용자가 별도로 요청했을 때만 수행한다. 배포 전에 기존 작업트리를 깨끗하게 만들기 위해 사용자 변경을 버리거나 임시 저장하지 않는다.

## 완료 보고

다음만 간결하게 보고한다.

- 글 제목, 카테고리, 실제 게시 URL
- Markdown과 WebP 3개의 저장 경로
- 선택한 내부 링크 2개
- 실행한 검증과 결과
- 커밋 해시와 프로덕션 배포 URL
- 시작부터 존재하던 미포함 변경 또는 남은 제한
