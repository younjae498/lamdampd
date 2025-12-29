# Vercel 배포 가이드

## 자동 배포 설정

### 1. Vercel 계정 연결

1. [Vercel](https://vercel.com) 접속
2. GitHub 계정으로 로그인
3. "Add New Project" 클릭

### 2. GitHub 저장소 연결

1. "Import Git Repository" 선택
2. `johanyu95-spec/lamdampdwebsite` 저장소 선택
3. "Import" 클릭

### 3. 프로젝트 설정

**Framework Preset**: Next.js (자동 감지됨)

**Build Settings**:
- Build Command: `npm run build`
- Output Directory: `.next`
- Install Command: `npm install`
- Development Command: `npm run dev`

### 4. 환경 변수 설정

Vercel 대시보드에서 Environment Variables 추가:

```
GEMINI_API_KEY=your_gemini_api_key
LAMDAMPD_API_KEY=your_lamdampd_api_key
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
```

**중요**: Production, Preview, Development 모두 체크

### 5. 배포

"Deploy" 버튼 클릭

## 배포 후 확인사항

### 보안 헤더 확인

배포 후 브라우저 개발자 도구에서 확인:

```bash
curl -I https://your-domain.vercel.app
```

확인할 헤더:
- ✅ Strict-Transport-Security
- ✅ X-Frame-Options
- ✅ X-Content-Type-Options
- ✅ X-XSS-Protection
- ✅ Referrer-Policy

### 성능 확인

1. **Lighthouse 점수**
   - Performance: 90+ 목표
   - Accessibility: 95+ 목표
   - Best Practices: 95+ 목표
   - SEO: 95+ 목표

2. **Core Web Vitals**
   - LCP (Largest Contentful Paint): < 2.5s
   - FID (First Input Delay): < 100ms
   - CLS (Cumulative Layout Shift): < 0.1

## 자동 배포 워크플로우

### main 브랜치 푸시 시
```bash
git add .
git commit -m "your message"
git push origin main
```
→ Vercel이 자동으로 프로덕션 배포

### 다른 브랜치 푸시 시
```bash
git checkout -b feature/new-feature
git push origin feature/new-feature
```
→ Vercel이 자동으로 프리뷰 배포 생성

## 커스텀 도메인 설정

### 1. Vercel 대시보드

1. 프로젝트 → Settings → Domains
2. 도메인 입력 (예: lamdampd.com)
3. DNS 설정 안내 확인

### 2. DNS 설정

도메인 제공업체에서 다음 레코드 추가:

**A Record**:
```
Type: A
Name: @
Value: 76.76.21.21
```

**CNAME Record**:
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3. SSL 인증서

Vercel이 자동으로 Let's Encrypt SSL 인증서 발급

## 환경별 설정

### Production
- URL: `https://lamdampd.com`
- Branch: `main`
- 환경 변수: Production 값 사용

### Preview
- URL: `https://lamdampd-git-[branch]-[username].vercel.app`
- Branch: 모든 브랜치
- 환경 변수: Preview 값 사용

### Development
- URL: `http://localhost:3000`
- 환경 변수: `.env.local` 파일 사용

## 배포 최적화

### 1. 이미지 최적화

Next.js Image 컴포넌트 사용:
```tsx
import Image from 'next/image'

<Image
  src="/images/logo.png"
  alt="Logo"
  width={200}
  height={100}
  priority
/>
```

### 2. 폰트 최적화

```tsx
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
```

### 3. 번들 크기 분석

```bash
npm run build
```

`.next/analyze` 폴더에서 번들 크기 확인

## 모니터링

### Vercel Analytics

1. 프로젝트 → Analytics 탭
2. 실시간 방문자 수, 페이지 뷰 확인
3. Core Web Vitals 모니터링

### 에러 추적

Vercel 대시보드 → Logs에서 실시간 로그 확인

## 롤백

문제 발생 시 이전 배포로 롤백:

1. Vercel 대시보드 → Deployments
2. 이전 배포 선택
3. "Promote to Production" 클릭

## 문제 해결

### 빌드 실패

```bash
# 로컬에서 빌드 테스트
npm run build

# 의존성 재설치
rm -rf node_modules package-lock.json
npm install
```

### 환경 변수 누락

Vercel 대시보드에서 환경 변수 확인 및 재배포

### 캐시 문제

Vercel 대시보드 → Settings → Clear Cache

## 유용한 명령어

```bash
# Vercel CLI 설치
npm i -g vercel

# 로컬에서 Vercel 환경으로 배포 테스트
vercel dev

# 프로덕션 배포
vercel --prod

# 환경 변수 확인
vercel env ls

# 로그 확인
vercel logs
```

## 참고 자료

- [Vercel 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Vercel CLI](https://vercel.com/docs/cli)

---

**배포 상태**: 준비 완료  
**GitHub 저장소**: https://github.com/johanyu95-spec/lamdampdwebsite  
**Vercel 프로젝트**: 설정 대기
