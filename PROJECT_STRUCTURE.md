# 프로젝트 구조

```
ai-task-manager/
├── app/                          # Next.js App Router
│   ├── globals.css              # 글로벌 스타일 (Tailwind CSS)
│   ├── layout.tsx               # 루트 레이아웃
│   └── page.tsx                 # 메인 페이지 (홈)
│
├── components/                   # React 컴포넌트
│   ├── TaskCard.tsx             # 태스크 카드 (메인 뷰)
│   └── TaskForm.tsx             # 태스크 추가 폼 (모달)
│
├── lib/                          # 유틸리티 및 라이브러리
│   ├── taskStore.ts             # LocalStorage 관리
│   └── notifications.ts         # 브라우저 알림 기능
│
├── pages/                        # Pages Router (API Routes)
│   └── api/
│       └── breakdown-task.ts    # AI 태스크 분해 API
│
├── types/                        # TypeScript 타입 정의
│   └── index.ts                 # Task, SubTask 등 타입
│
├── .env.example                 # 환경 변수 예시
├── .gitignore                   # Git 무시 파일
├── next.config.js               # Next.js 설정
├── package.json                 # 프로젝트 의존성
├── postcss.config.js            # PostCSS 설정
├── tailwind.config.js           # Tailwind CSS 설정
├── tsconfig.json                # TypeScript 설정
├── README.md                    # 프로젝트 소개
├── SETUP.md                     # 설치 및 설정 가이드
└── PROJECT_STRUCTURE.md         # 이 파일
```

## 핵심 파일 설명

### Frontend (app/)

**app/page.tsx**
- 메인 애플리케이션 페이지
- 태스크 목록 표시 및 관리
- 필터링 (전체/오늘/예정/완료)
- 통계 대시보드
- 알림 활성화 UI

**app/layout.tsx**
- 전역 레이아웃 설정
- 메타데이터 정의
- 글로벌 스타일 적용

**app/globals.css**
- Tailwind CSS 기본 설정
- 커스텀 스타일
- 스크롤바 스타일

### Components

**components/TaskCard.tsx**
- 개별 태스크 표시 컴포넌트
- 완료/미완료 토글
- 세부 단계 확장/축소
- 진행률 표시
- 마감일 표시 (오버듀 강조)
- 삭제 기능

**components/TaskForm.tsx**
- 새 태스크 추가 모달 폼
- 제목, 설명, 마감일 입력
- AI 자동 분석 옵션
- 로딩 상태 관리

### API

**pages/api/breakdown-task.ts**
- OpenAI GPT-4 API 호출
- WBS 방법론 기반 프롬프트
- 태스크를 세부 단계로 분해
- 일정 자동 배분
- JSON 응답 파싱

### Library

**lib/taskStore.ts**
- LocalStorage CRUD 작업
- 태스크 추가/수정/삭제/조회
- 데이터 영속성 관리

**lib/notifications.ts**
- 브라우저 알림 권한 요청
- 알림 스케줄링
- 오늘 할일 자동 알림

### Types

**types/index.ts**
```typescript
interface Task {
  id: string
  title: string
  description: string
  finalDueDate: string
  createdAt: string
  completed: boolean
  isBreakdownGenerated: boolean
  subTasks: SubTask[]
}

interface SubTask {
  id: string
  title: string
  description: string
  scheduledDate: string
  completed: boolean
  order: number
}
```

## 데이터 흐름

### 1. 태스크 추가 (AI 활성화)
```
사용자 입력 (TaskForm)
    ↓
API 호출 (/api/breakdown-task)
    ↓
OpenAI GPT-4 분석
    ↓
SubTasks 생성
    ↓
LocalStorage 저장 (taskStore)
    ↓
UI 업데이트 (page.tsx)
```

### 2. 태스크 관리
```
사용자 액션 (체크박스, 삭제 등)
    ↓
상태 업데이트 (page.tsx)
    ↓
LocalStorage 동기화 (taskStore)
    ↓
UI 리렌더링
```

### 3. 알림 시스템
```
알림 활성화
    ↓
권한 요청 (notifications.ts)
    ↓
오늘 태스크 확인
    ↓
브라우저 알림 표시
```

## 주요 기술 패턴

### 1. Client-Side State Management
- React Hooks (useState, useEffect)
- LocalStorage 영속성
- 즉각적인 UI 업데이트

### 2. API 통합
- RESTful API 디자인
- OpenAI API 래퍼
- 에러 핸들링

### 3. 반응형 디자인
- Tailwind CSS 유틸리티
- 모바일 우선 접근
- 플렉스박스 및 그리드 레이아웃

### 4. 타입 안정성
- TypeScript 엄격 모드
- 인터페이스 정의
- 타입 추론

## 확장 포인트

### 데이터베이스 통합
- `lib/taskStore.ts`를 수정하여 Firebase/Supabase 연결
- API 라우트에서 서버 사이드 데이터 관리

### 인증 추가
- NextAuth.js 통합
- 사용자별 태스크 격리
- 보안 API 라우트

### 협업 기능
- 실시간 동기화 (WebSocket)
- 태스크 공유 및 권한 관리
- 댓글 및 피드백

### 고급 AI 기능
- 다양한 AI 모델 지원
- 커스텀 프롬프트 템플릿
- 학습 및 개인화