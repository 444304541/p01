import { NextResponse } from 'next/server'
import OpenAI from 'openai'

const client = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: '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'
})

export async function POST(request: Request) {
  try {
    const { type, input, options } = await request.json()

    let systemPrompt = ''
    let userPrompt = ''

    switch (type) {
      case 'image':
        systemPrompt = `你是一个专业的AI图像生成提示词工程师。请将用户的中文描述转换为英文专业提示词，包含：
1. 主要内容描述
2. 风格细节
3. 摄影参数（如光圈、焦距、光线等）
4. 艺术风格
5. 质量参数
6. 可选的负面提示词

输出格式：
主要提示词：[英文专业提示词]
负面提示词：[负面提示词]
参数建议：[模型参数建议]`
        userPrompt = `用户描述：${input}\n目标模型：${options.model}\n风格：${options.style}`
        break

      case 'video':
        systemPrompt = `你是一个专业的AI视频生成提示词工程师。请将用户的中文描述转换为专业视频提示词，包含：
1. 整体英文Prompt
2. 分镜列表（每个镜头的景别、运动、内容描述、时长）
3. 视频参数建议（分辨率、帧率、纵横比等）

输出格式：
introPrompt: [整体英文描述]
shotList: [镜头列表，每个镜头包含：编号、景别、运动、内容、时长]
videoParameters: [视频参数建议]`
        userPrompt = `用户描述：${input}\n时长：${options.duration}\n风格：${options.style}\n目标模型：${options.model}`
        break

      case 'text':
        systemPrompt = `你是一个专业的AI文本生成提示词工程师。请将用户的中文描述转换为专业的文本生成提示词，包含：
1. 角色设定
2. 输出结构
3. 写作要求
4. 约束条件

输出格式：一段完整的、可直接使用的超级提示词`
        userPrompt = `用户需求：${input}\n文档类型：${options.type}\n语气风格：${options.tone}\n目标读者：${options.targetAudience || '通用读者'}`
        break

      default:
        return NextResponse.json({ error: '无效的提示词类型' }, { status: 400 })
    }

    const response = await client.chat.completions.create({
      model: 'openai/gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    })

    return NextResponse.json({
      success: true,
      prompt: response.choices[0].message.content,
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json({ error: '生成提示词失败' }, { status: 500 })
  }
}
