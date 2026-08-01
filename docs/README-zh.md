
<h1 align="center">
ScholarPages
</h1>

<div align="center">

[![](https://img.shields.io/github/stars/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/forks/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/issues/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/license/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages/blob/main/LICENSE)  | [English README](../README.md)

</div>

<p align="center">现代化、响应式、可自定义的学术个人主页模板</p>

<p align="center">
  <a href="https://www.mubuky.com/ScholarPages/" target="_blank">🌐 在线演示</a>
</p>

## ✨ 特色亮点

ScholarPages 是一个增强版的学术主页模板，具有精美的样式和强大的自定义选项：

- 🎨 **可自定义主题颜色**：轻松自定义链接悬停颜色、标题颜色和代码高亮样式
- 🔄 **自动更新谷歌学术引用**：使用谷歌学术爬虫和 GitHub Actions 自动更新引用数据
- 📊 **支持谷歌分析**：通过简单配置即可跟踪主页访问流量
- 📱 **完全响应式**：自动适配不同屏幕尺寸和视口
- 🗂️ **结构化论文数据**：使用 YAML 管理论文、主题筛选、代表作高亮和紧凑的两点式摘要
- 👥 **自适应作者列表**：超过一行自动折叠，展开过程平滑且不产生布局跳动
- 📰 **紧凑新闻流**：日期 Badge 与无障碍展开动画让长时间线保持整洁
- 🎯 **简洁现代的设计**：图片懒加载、WebP 示例，并支持系统“减少动态效果”设置
- 🔍 **SEO 优化**：搜索引擎优化帮助搜索引擎更好地发现和排名您的内容
- 🌐 **沉浸式页脚**：可配置背景图、玻璃质感 CTA、自动更新时间和可选 ICP 备案号

## 🎨 主题自定义

ScholarPages 提供了增强的样式，您可以轻松自定义：

### 颜色主题
- **链接悬停效果**：平滑的颜色过渡，可自定义悬停颜色（默认：橙色 #f09228）
- **标题颜色**：h1 和 h2 标题的自定义颜色（默认：蓝色 rgb(82, 123, 189)）
- **代码高亮**：行内代码的自定义背景和文本颜色（默认：深蓝色 #03228d）

### 页脚配置
- 可配置背景图、标题与联系按钮
- 自动显示最后更新时间
- 可选 ICP 备案号和自定义文本

### 如何自定义

编辑 `_sass/_variables.scss` 修改主题颜色：
```scss
/* 主题颜色 - 可自定义 */
$theme-link-hover-color     : #f09228;           // 链接悬停颜色
$theme-heading-color        : rgb(82, 123, 189); // 标题颜色
$theme-code-highlight-bg    : #03228d;           // 代码背景色
$theme-code-highlight-text  : #fff;              // 代码文本颜色
```

在 `_config.yml` 中配置页脚：
```yaml
footer:
  background_image  : "images/footer/earth-horizon.webp"
  eyebrow           : "Keep exploring"
  title             : "您的页脚主张"
  cta_label         : "Get in touch"
  show_last_updated : true
  icp_number        : "" # 可选，适用于中国网站
  custom_text       : "" # 可选
```

详细的自定义指南请查看 [docs/THEME_CUSTOMIZATION.md](THEME_CUSTOMIZATION.md)。

## 🚀 快速开始

### 1. Fork 并重命名仓库

Fork 此仓库并重命名为 `USERNAME.github.io`，其中 `USERNAME` 是您的 GitHub 用户名。

### 2. 配置谷歌学术引用爬虫

1. 从您的谷歌学术个人资料 URL 中找到您的谷歌学术 ID
   - 例如：`https://scholar.google.com/citations?user=SCHOLAR_ID`
   - `SCHOLAR_ID` 就是您的谷歌学术 ID
2. 将谷歌学术 ID 添加为仓库密钥：
   - 前往 `Settings -> Secrets -> Actions -> New repository secret`
   - 设置 `name=GOOGLE_SCHOLAR_ID` 和 `value=SCHOLAR_ID`
3. 启用 GitHub Actions：
   - 前往 `Actions` 标签页
   - 点击 "I understand my workflows, go ahead and enable them"
   - 此 action 将在 `google-scholar-stats` 分支生成 `gs_data.json`
   - 更新主分支时自动运行，并每天 UTC 时间 08:00 定时运行

### 3. 生成网站图标

1. 使用 [favicon-generator](https://redketchup.io/favicon-generator) 生成网站图标文件
2. 下载所有生成的文件到 `images/` 目录

### 4. 配置您的主页

编辑 `_config.yml` 自定义您的主页：

```yaml
# 网站设置
title                    : "您的名字"
description              : "您的描述"
repository               : "USERNAME/USERNAME.github.io"
google_scholar_stats_use_cdn : true

# 谷歌分析（可选）
google_analytics_id      : ""

# SEO 相关（可选）
google_site_verification : ""
bing_site_verification   : ""
baidu_site_verification  : ""

# 网站作者
author:
  name             : "您的名字"
  avatar           : "images/profile.png"
  bio              : "您的职位与机构"
  location         : "城市，国家"
  employer         : ""
  googlescholar    : "https://scholar.google.com/citations?user=YOUR_ID"
  email            : "your.email@example.com"
  github           : "your-github-username"
  linkedin         : "your-linkedin-username"
  # ... 更多社交链接

# 页脚配置
footer:
  background_image  : "images/footer/earth-horizon.webp"
  title             : "您的页脚主张"
  cta_label         : "Get in touch"
  show_last_updated : true
  icp_number        : ""  # 可选，适用于中国网站
  custom_text       : ""  # 可选的自定义页脚文本

# 新闻配置
news:
  visible_items     : 3
```

### 5. 添加您的内容

主页内容已拆分为职责清晰的文件：

- 编辑 `_pages/includes/intro.md`、`honor.md` 和 `others.md` 管理叙述型内容。
- 编辑 `_data/news.yml` 管理带日期的新闻，最新内容放在最前面。
- 编辑 `_data/publications.yml` 管理论文主题和卡片；使用 `leading: true` 标记代表作，在自己的作者项上使用 `self: true`。
- 论文缩略图放在 `images/` 中，推荐使用 WebP 以提升加载速度，并填写替代文本、宽度和高度。
- 摘要建议保持两点，每点约两行，使卡片信息充实但不过长。

### 6. 发布您的主页

您的主页将发布在 `https://USERNAME.github.io`

## 🛠️ 本地开发

### 环境要求

安装 Jekyll 构建环境：
- Ruby
- RubyGems
- GCC
- Make

详细安装说明请参考 [Jekyll 安装指南](https://jekyllrb.com/docs/installation/#requirements)。

### 本地运行

1. 克隆您的仓库：
   ```bash
   git clone https://github.com/USERNAME/USERNAME.github.io.git
   cd USERNAME.github.io
   ```

2. 启动 Jekyll 实时重载服务器：
   ```bash
   bash run_server.sh
   ```

3. 在浏览器中打开 http://127.0.0.1:4000

4. 修改源文件时服务器会自动重新加载

5. 提交并推送您的更改：
   ```bash
   git add .
   git commit -m "更新主页"
   git push
   ```

## 📖 文档

- [主题自定义指南](THEME_CUSTOMIZATION.md) - 详细的颜色和样式自定义指南
- [Jekyll 文档](https://jekyllrb.com/docs/)
- [Markdown 指南](https://www.markdownguide.org/)

## 📝 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](../LICENSE) 文件。

## 🙏 致谢

ScholarPages 基于并受以下优秀开源项目的启发：

- **[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)** - 启发 ScholarPages 的原始模板（MIT 许可证）
- **[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes)** - 影响设计的 Jekyll 主题（MIT 许可证）
- **[Academic Pages](https://github.com/academicpages/academicpages.github.io)** - 学术主页模板（MIT 许可证）

## 🌟 Star 历史

如果您觉得这个模板有用，请考虑给它一个 star！⭐

## 📮 联系与支持

如果您有任何问题或建议，请：
- 提交 [Issue](https://github.com/Mubuky/scholarpages/issues)
- 提交 [Pull Request](https://github.com/Mubuky/scholarpages/pulls)

---

<p align="center">用 ❤️ 为学术社区制作</p>
