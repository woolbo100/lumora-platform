# LUMORA 프로젝트 계약

## 저장 위치

- 저장소: `C:\Users\SAMSUNG\Documents\lumora-platform`
- 글: `content/blog/<category>/<slug>.md`
- 이미지: `public/images/<category>/<filename>.webp`
- 게시 URL: `https://www.lumoracode.kr/blog/<slug>`
- 프로덕션 배포: `npm run deploy:prod`

## 허용 카테고리

| slug | 레이블 | 대표 주제 |
|---|---|---|
| `romance-reunion` | 연애/재회 | 관계 변화, 이별, 재회, 연락 |
| `psychology-code` | 심리코드 | 애착, 인지 패턴, 감정 습관 |
| `attraction-self-esteem` | 매력/자존감 | 자기 가치, 경계, 존재감 |
| `level-up-self-development` | 레벨업자기계발 | 성장, 루틴, 선택, 집중 |
| `mind-study` | 마음공부 | 정서 조절, 자기연민, 내면 안정 |

`tarot-saju`는 현재 Markdown 로더의 허용 카테고리가 아니므로 사용하지 않는다.

## Frontmatter

현재 로더는 완전한 YAML 파서가 아니라 줄 단위 `key: value` 파서다. 모든 필드는 한 줄로 쓴다. 필수 권장 필드는 다음과 같다.

- `title`
- `slug`
- `category`
- `tags`: 한 줄 대괄호 목록
- `summary`
- `metaDescription`
- `publishedAt`: `YYYY-MM-DD`
- `imageUrl`
- `imageAltText`
- `status`: 게시 시 `published`

호환 별칭인 `date`, `thumbnail`, `excerpt`, `imageAlt`보다 위의 정식 필드를 우선한다. `aiGenerated`는 명시할 필요가 없다.

### 선택 퍼널·CTA Frontmatter 필드 (STEP 18)

신규 글 작성 시 주제에 맞춰 아래 선택 필드를 한 줄로 함께 지정한다(미지정 시 사이트 자동 매칭 엔진이 보조 동작).

- `recommendedTests`: 주제와 맞는 무료 테스트 1~3개 대괄호 목록 (`saju`, `naming`, `love-code`, `egen-vs-teto`, `aura-code`, `tarot`, `attachment-code`, `relationship-pattern`, `reunion-test`, `attraction-code`, `dream`, `emotion` 중 선택)
- `leadMagnetSlug`: 무료 전자책 슬러그 (`reunion-sns-kakao-strategy`, `love-pattern-attachment-self-check`, `magnetic-woman-attraction-capital` 중 선택)
- `baekdohwaProduct`: 백도화 판매 상품 키 (`baekdohwa-report`, `abundance-report`, `premium-compatibility-report`, `seoncheon-code-bigi`, `love-secret`, `reunion-secret`, `abundance-secret`, `love-reunion-bundle` 중 선택, 적합한 상품이 없거나 관련성 낮으면 `none`. `birok`은 전면 제외)
- `baekdohwaCtaTitle`: 질문형·공감형·발견형 후킹 제목 1개 (한글 15~30자 내외 권장, 기본 카피 반복 금지)
- `baekdohwaCtaDescription`: 고객 가치를 담은 짧은 보조 문구 1문장 (한글 20~45자 내외 권장, 공포·보장 단정 금지)
- `baekdohwaCtaButton`: 가치·행동 유도 버튼 문구 (한글 7~15자 내외 권장)
- `baekdohwaCampaign`: `blog_` 접두사의 안정적인 캠페인 식별자 (예: `blog_reunion_cta`)

### 백도화 공식 목적지 및 UTM 계약 (Skill v1.3.0-step18)

- 공식 도메인: `https://www.baekdohwa.com`
- 허용 경로 및 공식 판매 상품명(8종, 비록 `/birok` 전면 제외):
  - `/reports/baekdohwa-report` (선천코드 연애 리포트)
  - `/reports/abundance-report` (선천코드 풍요 리포트)
  - `/reports/premium-compatibility-report` (프리미엄 궁합 리포트)
  - `/reports/seoncheon-code-bigi` (선천코드 비기)
  - `/reports/love-secret` (연애비급)
  - `/reports/reunion-secret` (재회비방)
  - `/reports/abundance-secret` (풍요비책)
  - `/reports/love-reunion-bundle` (연애·재회 비급 세트)
- UTM 규격: `utm_source=lumora&utm_medium=blog&utm_campaign=<캠페인>&utm_content=<게시글-slug>` (`test_result`와 혼합 금지)
- 금지 사항: 존재하지 않거나 미판매 상품 추천 금지, 가격 하드코딩 금지, 자명스쿨 연결·언급 금지, 이름·생년월일·꿈/감정 원문 등 민감 개인정보 URL 전달 금지.

## 렌더러 제약

- 페이지 제목이 H1을 자동 생성한다. 본문 H1을 넣지 않는다.
- 지원: H2, H3, 단락, `- ` 목록, 단독 줄 이미지, 구분선, 굵게, 링크.
- 미지원 또는 부자연스러움: 표, blockquote, 코드 블록, 중첩 목록, 각주, HTML 의존 마크업.
- 이미지 Markdown은 하나의 독립된 블록이어야 한다.
- 대표 `imageUrl`과 같은 본문 이미지는 중복 렌더링이 생기지 않도록 본문에서 생략한다.
- 내부 링크는 `/blog/<slug>`이다. `/blog/<category>/<slug>`가 아니다.

## Git 안전 계약

- 시작 당시 존재하던 수정·미추적 파일은 건드리지 않는다.
- `git add .`와 `git add -A`를 사용하지 않는다.
- 새 글과 그 글을 위해 만든 이미지의 정확한 경로만 스테이징한다.
- 빌드 산출물 `.next`, 환경 파일, Vercel 로컬 설정은 커밋하지 않는다.
- 프로덕션 배포는 저장소의 `scripts/deploy-vercel.ps1`을 호출하는 `npm run deploy:prod`로 수행한다.
