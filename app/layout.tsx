import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: '无人机远程作业与监控系统',
  description: '基于 Next.js + TypeScript 构建的无人机前端界面',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  );
}
