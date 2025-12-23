import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          PromptElevator
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          将“人类的模糊想法”，自动提升为“AI 可高质量执行的专家级 Prompt”
        </p>
      </header>

      {/* Main Content */}
      <main className="flex-grow py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Image Prompt Card */}
          <Link href="/image-prompt" className="feature-card liquid-glass rounded-2xl p-8 hover:shadow-lg">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto">
                🖼️
              </div>
              <h2 className="text-2xl font-bold mb-3 text-primary">文生图专业提示词</h2>
              <p className="text-gray-600">将普通描述转换为 Midjourney、DALL·E、通义万相 等模型的专业英文提示词</p>
            </div>
          </Link>

          {/* Video Prompt Card */}
          <Link href="/video-prompt" className="feature-card liquid-glass rounded-2xl p-8 hover:shadow-lg">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto">
                🎥
              </div>
              <h2 className="text-2xl font-bold mb-3 text-primary">文生视频专业提示词</h2>
              <p className="text-gray-600">生成包含分镜、时长、风格的专业视频提示词，支持 Pika、Runway 等模型</p>
            </div>
          </Link>

          {/* Text/Report Prompt Card */}
          <Link href="/text-prompt" className="feature-card liquid-glass rounded-2xl p-8 hover:shadow-lg">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto">
                📝
              </div>
              <h2 className="text-2xl font-bold mb-3 text-primary">专业文章/行业报告提示词</h2>
              <p className="text-gray-600">创建包含角色设定、结构大纲、写作要求的超级提示词</p>
            </div>
          </Link>
        </div>
      </main>
    </div>
  )
}
