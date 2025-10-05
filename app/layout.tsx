import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI Task Manager - WBS 기반 일정 관리',
  description: 'AI가 복잡한 태스크를 WBS로 분석하여 일정을 자동으로 생성해주는 일정 관리 앱',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}