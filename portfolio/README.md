# zombie_dev · portfolio

retro Win98 × pixel 감성 포트폴리오 — Next.js 14 + TypeScript

---

## 로컬 실행

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## 폴더 구조

```
src/
├── app/
│   ├── layout.tsx       # 폰트(Press Start 2P) + 메타데이터
│   ├── globals.css      # 모든 레트로 스타일
│   └── page.tsx         # 메인 페이지 (전체 레이아웃)
├── components/
│   ├── PlayerBar.tsx    # 상단 마퀴 + 편집
│   ├── UploadZone.tsx   # 이미지 업로드 공통 컴포넌트
│   ├── ProjectCard.tsx  # 프로젝트 카드
│   └── Guestbook.tsx    # 방명록
public/
│   └── (여기에 픽셀 고양이 GIF 넣어!)
```

---

## 커스터마이징

### 내용 수정
- `page.tsx` 상단 `INITIAL_PROJECTS`, `SKILLS`, `TIMELINE`, `CURRENTLY` 수정
- 브라우저에서 직접 클릭해서 텍스트 수정도 가능 (contentEditable)

### 이미지
- 프로필 이미지 · 프로젝트 이미지: 브라우저에서 클릭 업로드
- 픽셀 고양이 GIF: `public/cat.gif` 넣고 `page.tsx`에서 `<img src="/cat.gif" />` 추가
  - 추천 사이트: gifcities.org / tenor "pixel cat walking"

### 링크
- `page.tsx`에서 `github`, `tistory`, `twitter` href 교체

---

## AWS 배포

### 방법 1: S3 + CloudFront (정적, 무료에 가까움)

```bash
# 정적 export
# next.config.js에서 output: 'export' 로 변경 후:
npm run build

# out/ 폴더를 S3 버킷에 업로드
aws s3 sync out/ s3://YOUR_BUCKET_NAME --delete

# CloudFront distribution으로 HTTPS 연결
```

### 방법 2: EC2 + PM2 (서버 렌더링 유지)

```bash
# EC2에서
git clone YOUR_REPO
npm install
npm run build

# PM2로 실행
npm install -g pm2
pm2 start npm --name "portfolio" -- start
pm2 save
pm2 startup
```

### 방법 3: Vercel (제일 편함, 무료)

```bash
npm install -g vercel
vercel
```

---

## 픽셀 고양이 GIF 추천

- **gifcities.org** → 검색: `cat` (옛날 지오시티즈 GIF 아카이브)
- **tenor.com** → 검색: `pixel cat walking`, `pixel cat loaf`
- 다운받아서 `public/cat.gif` 로 넣기

```tsx
// page.tsx 프로필 이미지 박스에 추가
<img src="/cat.gif" alt="pixel cat" style={{ imageRendering: 'pixelated' }} />
```
