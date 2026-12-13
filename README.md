# kimtaeho.co.kr

조경가 김태호 포트폴리오 + 블로그.

- 사이트 파일: `public/` (프로젝트 글은 `public/data.json`, 사진은 `public/img/`)
- 블로그 글: `content/posts/*.json` — `kimtaeho.co.kr/admin` 에서 쓰면 여기에 저장돼요.
- 빌드: `node build.js` → `public/posts.json` 생성

## Cloudflare 설정 (Workers, Git 연결)
- 이름: `kimtaeho` (wrangler.jsonc 의 name 과 같아야 함)
- 빌드 명령: `node build.js`
- 배포 명령: `npx wrangler deploy`

## 글쓰기 화면 로그인
`/admin` → "Sign in with Token" → GitHub 토큰(Fine-grained, 이 저장소만, Contents: Read and write) 붙여넣기.
