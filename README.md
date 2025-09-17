# 从 FurryConsChina 同步活动信息到 WikiFur 中文版的机器人

[For English README, click here.](README.en.md)

一个用于将 [FurryConsChina（furrycons.cn / FCC）](https://www.furrycons.cn/)活动数据抓取并转换为 MediaWiki 文本，推送到 WikiFur 中文版对应模板（[模板:Events](https://zh.wikifur.com/wiki/Template:Events)）的自动化工具。

更改记录请见 [CHANGELOG](CHANGELOG)。

## 功能

- 从 FurryConsChina 获取活动数据并生成 WikiText 活动列表
- 支持本地预览（get-wt）与直接推送到 WikiFur（push）
- 可与 cron、systemd.timer 或 Windows 任务计划等工具结合实现定时同步

## 依赖与要求

- Node.js（推荐 LTS 版本）
- npm
- FCC API 密钥（FEC_API_KEY）
- WikiFur 登录凭据（WIKIFUR_USERNAME / WIKIFUR_PASSWORD）

## 安装

1. 克隆仓库并进入项目根目录：

    ```bash
    git clone <repo-url>
    cd wikifur-zh-events-update
    ```

2. 安装依赖：

    ```bash
    npm install
    ```

## 配置（.env）

在项目根目录创建 `.env` 文件，示例：

```env
# FurryConsChina (furrycons.cn) 的 API 密钥
FEC_API_KEY=your_fec_api_key_here

# WikiFur 的登录凭据
WIKIFUR_USERNAME=your_wikifur_username
WIKIFUR_PASSWORD=your_wikifur_password
```

说明：
- 将示例值替换为真实凭据，值两侧不要加引号。
- 严禁将 `.env` 提交到版本控制系统（必须在 .gitignore 中忽略）。

## 使用

`npm` 命令：

- `npm run test-fcc`   测试与 FCC 的连通性及 API 凭证
- `npm run get-wt`     生成 WikiText 并输出到控制台（不推送）
- `npm run dry`        测试与 WikiFur 的连通性以及登录凭据（成功时只输出“`Error: In dry-run mode`”）
- `npm run push`       将生成的 WikiText 推送到 WikiFur （成功时无输出）

## 定时运行

可将项目以脚本方式加入系统定时任务：

- cron（Linux）或 systemd.timer：在定时任务中执行 npm run push
- Windows 任务计划程序：创建一个运行目录为项目根、执行 npm run push 的计划任务

确保运行环境的 `.env` 可用，或在系统级环境变量中配置相应的凭据。

## 注意事项与安全

- 所有凭据视为敏感信息，切勿将其推送到公共仓库。
- 推荐为运行此工具的用户创建最小权限的 Wiki 机器人账号。
- 在生产环境中使用密钥管理或 CI/CD 的秘密存储以提高安全性。

## 版权声明

版权所有：© 2025 谢友添。保留一切权利。

**警告**：本计算机程序受著作权法和国际公约的保护，未经授权擅自复制或传播本程序的部分或全部，可能受到民事及刑事制裁，并将在法律许可的范围内受到最大可能的起诉。

## 其他

更多信息或问题请参阅项目中的其它文档（如 CHANGELOG、源码注释）。