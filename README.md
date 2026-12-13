# kimtaeho.co.kr

조경가 김태호 포트폴리오 + 블로그.

- 사이트 파일: `public/` (프로젝트 글은 `public/data.json`, 사진은 `public/img/`)
- 블로그 글: `content/posts/*.json` — `kimtaeho.co.kr/admin` 에서 쓰면 여기에 저장돼요.
- 빌드: `node build.js` → `public/posts.json` 생성

## Cloudflare Pages 설정
- Build command: `node build.js`
- Build output directory: `public`

## 글쓰기 화면 로그인
`/admin` → "Sign in with Token" → GitHub 토큰(Fine-grained, 이 저장소만, Contents: Read and write) 붙여넣기.
