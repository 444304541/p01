# Node.js和npm安装指南

为了运行PromptElevator项目，您需要安装Node.js和npm。以下是详细的安装步骤：

## 下载Node.js

1. 访问Node.js官方网站：https://nodejs.org/
2. 下载适合您操作系统的LTS（长期支持）版本
   - Windows：选择"Windows Installer (.msi)"
   - macOS：选择"macOS Installer (.pkg)"
   - Linux：根据您的发行版选择相应的安装方式

## 安装Node.js

### Windows安装步骤：
1. 运行下载的.msi文件
2. 在安装向导中，接受许可协议
3. 选择安装路径（建议使用默认路径）
4. 选择要安装的组件（默认即可）
5. 点击"Next"和"Install"完成安装
6. 安装完成后，点击"Finish"

### macOS安装步骤：
1. 运行下载的.pkg文件
2. 按照安装向导的提示完成安装

### Linux安装步骤（以Ubuntu为例）：
```bash
# 使用NodeSource安装LTS版本
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## 验证安装

安装完成后，打开新的终端窗口，运行以下命令验证安装是否成功：

```bash
node --version
npm --version
```

如果安装成功，您将看到Node.js和npm的版本号。

## 运行项目

安装完成后，您可以在项目目录中运行以下命令启动开发服务器：

```bash
npm run dev
```

服务器启动后，您可以在浏览器中访问 http://localhost:3000 查看网站。

## 常见问题

### npm命令仍然无法识别
- 确保您打开了新的终端窗口（旧窗口可能没有更新环境变量）
- 检查Node.js是否正确安装
- 尝试重新启动计算机

### 端口被占用
如果端口3000被占用，Next.js会自动使用下一个可用端口（如3001、3002等）。您可以在终端输出中看到实际使用的端口号。

### 依赖安装问题
如果遇到依赖安装问题，可以尝试清理npm缓存并重新安装：

```bash
npm cache clean --force
npm install
```
