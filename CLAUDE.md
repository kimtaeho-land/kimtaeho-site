# kimtaeho.co.kr — 작업 안내서 (Claude용)

조경가 김태호(GitHub: kimtaeho-land)의 포트폴리오 + 블로그 사이트.
사용자는 개발자가 아니다. 한국어로, 쉬운 말로 설명한다.

## 구조
| 역할 | 서비스 | 비고 |
|---|---|---|
| 도메인 소유 | 닷홈 | 네임서버 → Cloudflare (justin / meera.ns.cloudflare.com). 매년 연장 |
| DNS + 호스팅 | Cloudflare Workers (이름 `kimtaeho`) | main 에 push 하면 자동 빌드·배포 (1~2분) |
| 원본 저장 | GitHub `kimtaeho-land/kimtaeho-site` | 이 저장소 |
| 블로그 글쓰기 | Sveltia CMS, `kimtaeho.co.kr/admin` | GitHub 토큰(Fine-grained, Contents RW, 2027-12-13 만료)으로 로그인 |

- Cloudflare 빌드: 빌드 명령 `node build.js`, 배포 명령 `npx wrangler deploy`.
- `wrangler.jsonc` 의 `routes` 가 `kimtaeho.co.kr`, `www.kimtaeho.co.kr` 을 연결한다. routes 가 있어서 workers.dev 주소는 꺼져 있다.
- 예전 크리에이터링크 주소(/PROJECT/view/… 등)는 `public/_redirects` 로 새 화면에 연결된다.

## 파일
- `public/index.html` — 사이트 전체(한 파일, CSS·JS 포함). 해시 라우팅: `#project`, `#project-<id>`, `#blog`, `#post-<id>`, `#about`, `#contact`.
- `public/data.json` — 프로젝트 16개(제목, 썸네일, 글·사진 블록), ABOUT, CONTACT 내용.
- `public/img/` — `thumbs/<id>.jpg`(목록), `p/<id>/<n>.jpg`(상세), `blog/`, `uploads/`(CMS가 올린 사진).
- `content/posts/*.json` — 블로그 글 `{title, date(YYYY-MM-DD), cover, body(markdown)}`. CMS가 여기에 저장.
- `build.js` — 글을 모아 `public/posts.json` 생성(빌드 때 자동).
- `public/admin/` — Sveltia CMS (`config.yml`: 저장소, 컬렉션, 필드).

## 현재 디자인 (2026-12-13 확정, 사용자의 포토샵 시안 기준)
- 글꼴: 전부 `--f: "Helvetica Neue",Helvetica,Arial,"Noto Sans KR",sans-serif` (한글은 Noto Sans KR).
- 상단: 로고 `KIMTAEHO`(700, 32px) 아래 `Landscape Maintenance`(500) — 이름과 2px 간격, JS `fitRole()` 이 글자 크기를 이름 너비(O 끝)에 맞춤. 그 아래 화면 폭 검은 1px 구분선.
- 왼쪽 메뉴: PROJECT / BLOG / ABOUT / CONTACT, 700 15px, 줄간격 39px, 왼쪽 끝을 K 에 정렬.
- 프로젝트 목록: 사이드 218px, 4열(≤1100px 3열, 모바일 2열), 사진 사이 간격 없음, 비율 258:281, 이름은 사진 아래 오른쪽 정렬 12.5px. 분류 필터 없음(사용자가 없앰).
- 상세: 최대 960px, 사진 2열 간격 10px, 4:3, 클릭하면 크게 보기.
- 모바일(≤767px): 로고 + ≡ 메뉴 버튼.

## 작업 방식 (사용자와 합의)
1. 디자인 변경은 **먼저 시안 이미지를 보여 주고**, 승인받은 뒤 반영한다.
   - 로컬에서 `public/` 를 띄워 Playwright 로 PC(1288px)·모바일(390px) 스크린샷 → 사용자에게 보낸다.
   - 작업 환경에서는 웹폰트가 안 불러와져 대체 글꼴로 찍힌다는 점을 말해 준다.
2. 승인 후 `main` 에 커밋·푸시 → 2분 뒤 실제 사이트(kimtaeho.co.kr)에서 확인하고 결과를 알린다.
3. push 전 `git pull`(CMS가 올린 글 커밋이 있을 수 있음). force push 금지.
4. 블로그 글 내용 자체는 사용자가 /admin 에서 쓴다. 요청이 있을 때만 대신 쓴다.
5. 토큰·비밀번호는 절대 받거나 저장소에 넣지 않는다.
6. 바뀐 내용을 쉽게 설명하고, 되돌릴 수 있다는 것도 알려 준다(커밋 기록).
