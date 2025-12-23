'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function ImagePromptPage() {
  const [input, setInput] = useState('')
  const [model, setModel] = useState('Midjourney')
  const [style, setStyle] = useState('写实商业产品')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const models = ['Midjourney', 'DALL·E', '通义万相', 'Wan 2.2']
  const styles = ['写实商业产品', '二次元插画', '赛博朋克', '极简风', '复古胶片']

  const handleGenerate = async () => {
    if (!input.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/prompt', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'image',
          input,
          options: {
            model,
            style,
          },
        }),
      })

      const data = await response.json()
      if (data.prompt) {
        setResult(data.prompt)
      }
    } catch (error) {
      console.error('Error generating prompt:', error)
      setResult('生成失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(result)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-8">
        <Link href="/" className="inline-block mb-6 text-primary hover:underline">
          ← 返回首页
        </Link>
        <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          文生图专业提示词生成器
        </h1>
        <p className="text-gray-600">将您的简单描述转换为专业的AI绘图提示词</p>
      </header>

      <main className="flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="liquid-glass rounded-2xl p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="input" className="block text-sm font-medium text-gray-700 mb-2">
                  您的描述（中文即可）
                </label>
                <textarea
                  id="input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="w-full h-40 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-accent focus:border-transparent input-focus"
                  placeholder="例如：蓝色运动跑鞋的科技感广告图"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="model" className="block text-sm font-medium text-gray-700 mb-2">
                    目标模型
                  </label>
                  <select
                    id="model"
                    value={model}
                    onChange={(e) => setModel(e.target.value)}
                    className="custom-select w-full"
                  >
                    {models.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="style" className="block text-sm font-medium text-gray-700 mb-2">
                    风格
                  </label>
                  <select
                    id="style"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="custom-select w-full"
                  >
                    {styles.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full gradient-button text-white py-4 px-6 rounded-lg font-medium transition-all hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? '生成中...' : '生成专业提示词'}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="liquid-glass rounded-2xl p-6 md:p-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-primary">生成结果</h2>
              {result && (
                <button
                  onClick={handleCopy}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-sm font-medium"
                >
                  一键复制
                </button>
              )}
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-lg h-96 overflow-y-auto prompt-output">
              {result ? (
                <pre className="text-base whitespace-pre-wrap text-gray-800 font-sans leading-relaxed">{result}</pre>
              ) : (
                <p className="text-gray-400 italic text-center py-10">点击生成按钮后，专业提示词将显示在这里</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
