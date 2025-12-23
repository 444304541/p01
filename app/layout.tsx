import '../styles/globals.css'
import type { Metadata } from 'next'
import NavMenu from './components/NavMenu'

export const metadata: Metadata = {
  title: 'PromptElevator - AI提示词专业提升工具',
  description: '将普通描述转换为专业、高质量、可直接用于各大AI模型的提示词',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-background">
        <NavMenu />
        <main className="container mx-auto px-4 pt-24 pb-8">
          {children}
        </main>
        <footer className="bg-white border-t py-6">
          <div className="container mx-auto px-4 text-center text-gray-600">
            <p>© 2025 PromptElevator. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  )
}
