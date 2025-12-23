# PromptElevator - AI提示词专业提升工具

## 项目介绍

PromptElevator是一个专业的AI提示词生成工具站，面向普通用户和半专业创作者，帮助用户将简单描述转换为高质量、可直接用于各大AI模型的专业提示词。

## 核心功能

1. **文生图提示词**：将中文描述转换为Midjourney、DALL·E、通义万相、Wan 2.2等模型的专业英文提示词
2. **文生视频提示词**：生成包含分镜、时长、风格的专业视频提示词，支持Pika、Runway、Wan 2.2等模型
3. **专业文章/行业报告提示词**：创建包含角色设定、输出结构、写作要求的超级提示词

## 技术栈

- Next.js 14
- TypeScript
- Tailwind CSS
- OpenAI API (通过OpenRouter)

## 项目结构

```
.
├── app/
│   ├── api/
│   │   └── prompt/
│   │       └── route.ts        # API路由，处理提示词生成请求
│   ├── image-prompt/
│   │   └── page.tsx            # 文生图提示词生成页面
│   ├── video-prompt/
│   │   └── page.tsx            # 文生视频提示词生成页面
│   ├── text-prompt/
│   │   └── page.tsx            # 文本/报告提示词生成页面
│   ├── layout.tsx              # 根布局
│   └── page.tsx                # 首页
├── components/                 # 组件目录
├── styles/
│   └── globals.css             # 全局样式
├── package.json                # 项目依赖
├── tailwind.config.js          # Tailwind配置
├── tsconfig.json               # TypeScript配置
└── .gitignore                  # Git忽略文件
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

### 3. 访问应用

打开浏览器访问 `http://localhost:3000`

## 使用说明

### 文生图提示词生成

1. 进入文生图页面
2. 输入您想要的图像描述（中文即可）
3. 选择目标模型（Midjourney、DALL·E等）
4. 选择风格（写实商业产品、二次元插画等）
5. 点击"生成专业提示词"按钮
6. 复制生成的提示词，粘贴到您选择的AI图像生成工具中使用

### 文生视频提示词生成

1. 进入文生视频页面
2. 输入您想要的视频描述（中文即可）
3. 选择视频时长（15秒、30秒、60秒）
4. 选择视频风格（商业广告、Vlog等）
5. 选择目标模型（Pika、Runway等）
6. 点击"生成专业提示词"按钮
7. 复制生成的提示词，粘贴到您选择的AI视频生成工具中使用

### 专业文章/行业报告提示词生成

1. 进入文本/报告页面
2. 输入您的需求描述（中文即可）
3. 选择文档类型（行业报告、长文文章等）
4. 选择语气风格（专业严谨、实战派等）
5. 可选：输入目标读者
6. 点击"生成超级提示词"按钮
7. 复制生成的提示词，粘贴到GPT、Claude等大语言模型中使用

## 配置

### OpenAI API密钥

项目使用OpenRouter提供的OpenAI API服务。当前已配置了API密钥，但建议在生产环境中使用环境变量来配置：

```bash
# .env.local
OPENROUTER_API_KEY=your-api-key
```

## 自定义样式

项目使用Tailwind CSS进行样式管理，主要样式定义在以下文件中：

- `styles/globals.css`：全局样式和自定义工具类
- `tailwind.config.js`：Tailwind配置，包括颜色、渐变等

## 开发说明

### 添加新的提示词类型

1. 在 `app/api/prompt/route.ts` 中添加新的类型处理逻辑
2. 创建对应的页面组件
3. 在首页添加入口

### 自定义提示词生成规则

修改 `app/api/prompt/route.ts` 中的系统提示词模板，以调整生成的提示词格式和内容。

## 许可证

MIT
