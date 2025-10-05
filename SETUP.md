# 설치 및 실행 가이드

## 빠른 시작

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일 생성:

```bash
OPENAI_API_KEY=your_openai_api_key_here
```

OpenAI API 키는 [OpenAI Platform](https://platform.openai.com/api-keys)에서 발급받을 수 있습니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

## 프로덕션 빌드

```bash
npm run build
npm start
```

## 기능 테스트

### 1. 기본 태스크 추가
- "새 태스크" 버튼 클릭
- 제목: "간단한 테스트"
- 마감일: 내일 날짜
- AI 옵션 비활성화
- 추가 버튼 클릭

### 2. AI 기능 테스트
- "새 태스크" 버튼 클릭
- 제목: "웹사이트 리뉴얼 프로젝트"
- 설명: "회사 홈페이지를 모던한 디자인으로 전면 개편. 반응형 디자인, SEO 최적화, 성능 개선 포함"
- 마감일: 2주 후
- "AI로 WBS 자동 분석" 체크
- 추가 버튼 클릭
- AI가 세부 단계를 생성하는지 확인

### 3. 알림 기능 테스트
- 상단의 "알림 OFF" 버튼 클릭
- 브라우저 권한 허용
- "알림 ON"으로 변경되는지 확인

### 4. 필터링 테스트
- 여러 태스크 추가
- "오늘", "예정", "완료" 필터 클릭
- 태스크가 올바르게 필터링되는지 확인

## 문제 해결

### OpenAI API 오류

**증상**: "Failed to breakdown task" 오류

**해결 방법**:
1. `.env.local` 파일 확인
2. API 키가 올바른지 확인
3. OpenAI 계정에 크레딧이 있는지 확인
4. 개발 서버 재시작

### 알림이 작동하지 않음

**증상**: 알림 버튼을 눌러도 작동하지 않음

**해결 방법**:
1. 브라우저가 알림을 지원하는지 확인 (Chrome, Firefox, Edge 권장)
2. 브라우저 설정에서 알림 권한 확인
3. localhost에서 테스트 (HTTPS 필요 없음)

### 스타일이 적용되지 않음

**증상**: 페이지가 스타일 없이 표시됨

**해결 방법**:
1. `node_modules` 삭제 후 재설치
2. `.next` 폴더 삭제
3. 개발 서버 재시작

```bash
rm -rf node_modules .next
npm install
npm run dev
```

## 기술 요구사항

- Node.js 18.17 이상
- npm 또는 yarn
- 모던 웹 브라우저 (Chrome, Firefox, Safari, Edge)

## 추가 설정

### VSCode 확장 프로그램 (권장)
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript and JavaScript Language Features

### 데이터 백업
모든 데이터는 브라우저의 LocalStorage에 저장됩니다.
브라우저 데이터를 삭제하면 태스크 데이터도 삭제되니 주의하세요.

데이터 내보내기 기능은 향후 업데이트 예정입니다.