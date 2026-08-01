
<h1 align="center">
ScholarPages
</h1>

<div align="center">

[![](https://img.shields.io/github/stars/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/forks/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/issues/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages)
[![](https://img.shields.io/github/license/Mubuky/scholarpages)](https://github.com/Mubuky/scholarpages/blob/main/LICENSE)  | [中文文档](./docs/README-zh.md)

</div>

<p align="center">A Modern, Responsive and Customizable Academic Personal Homepage Template</p>

<p align="center">
  <a href="https://www.mubuky.com/ScholarPages/" target="_blank">🌐 View Live Demo</a>
</p>

## ✨ Highlights

ScholarPages is an enhanced academic homepage template with beautiful styling and powerful customization options:

- 🎨 **Customizable Theme Colors**: Easily customize link hover colors, heading colors, and code highlight styles
- 🔄 **Automatic Google Scholar Updates**: Automatically update your citations using Google Scholar crawler and GitHub Actions
- 📊 **Google Analytics Support**: Track your homepage traffic with simple configuration
- 📱 **Fully Responsive**: Automatically adjusts for different screen sizes and viewports
- 🗂️ **Structured Publications**: Manage papers in YAML with topic filters, leading-paper highlights, and compact two-point summaries
- 👥 **Adaptive Author Lists**: Long author lists collapse after one line and expand smoothly without layout jumps
- 📰 **Compact News Feed**: Date badges and an accessible animated disclosure keep long timelines tidy
- 🎯 **Clean & Modern Design**: Lazy-loaded media, WebP-ready examples, and accessible reduced-motion fallbacks
- 🔍 **SEO Optimized**: Search Engine Optimization helps search engines find and rank your content
- 🌐 **Immersive Footer**: Configurable imagery, glass CTA, automatic update date, and optional ICP filing number

## 🎨 Theme Customization

ScholarPages comes with enhanced styling that you can easily customize:

### Color Themes
- **Link Hover Effect**: Smooth color transition with customizable hover color (default: orange #f09228)
- **Heading Colors**: Custom colors for h1 and h2 headings (default: blue rgb(82, 123, 189))
- **Code Highlight**: Custom background and text colors for inline code (default: deep blue #03228d)

### Footer Configuration
- Configurable background, headline, and contact CTA
- Automatic last-updated date
- Optional ICP filing number and custom footer text

### How to Customize

Edit `_sass/_variables.scss` to change theme colors:
```scss
/* theme colors - customizable */
$theme-link-hover-color     : #f09228;           // link hover color
$theme-heading-color        : rgb(82, 123, 189); // heading color
$theme-code-highlight-bg    : #03228d;           // code background
$theme-code-highlight-text  : #fff;              // code text color
```

Configure footer in `_config.yml`:
```yaml
footer:
  background_image  : "images/footer/earth-horizon.webp"
  eyebrow           : "Keep exploring"
  title             : "Your footer statement"
  cta_label         : "Get in touch"
  show_last_updated : true
  icp_number        : "" # optional, for Chinese websites
  custom_text       : "" # optional
```

For detailed customization guide, see [docs/THEME_CUSTOMIZATION.md](docs/THEME_CUSTOMIZATION.md).

## 🚀 Quick Start

### 1. Fork and Rename Repository

Fork this repository and rename it to `USERNAME.github.io`, where `USERNAME` is your GitHub username.

### 2. Configure Google Scholar Citation Crawler

1. Find your Google Scholar ID from your Google Scholar profile URL
   - Example: `https://scholar.google.com/citations?user=SCHOLAR_ID`
   - `SCHOLAR_ID` is your Google Scholar ID
2. Add the Google Scholar ID as a repository secret:
   - Go to `Settings -> Secrets -> Actions -> New repository secret`
   - Set `name=GOOGLE_SCHOLAR_ID` and `value=SCHOLAR_ID`
3. Enable GitHub Actions:
   - Go to `Actions` tab
   - Click "I understand my workflows, go ahead and enable them"
   - This action will generate `gs_data.json` in the `google-scholar-stats` branch
   - The action runs automatically when you update the main branch and daily at 08:00 UTC

### 3. Generate Favicon

1. Use [favicon-generator](https://redketchup.io/favicon-generator) to generate favicon files
2. Download all generated files to `images/` directory

### 4. Configure Your Homepage

Edit `_config.yml` to customize your homepage:

```yaml
# Site Settings
title                    : "Your Name"
description              : "Your description here"
repository               : "USERNAME/USERNAME.github.io"
google_scholar_stats_use_cdn : true

# Google Analytics (optional)
google_analytics_id      : ""

# SEO Related (optional)
google_site_verification : ""
bing_site_verification   : ""
baidu_site_verification  : ""

# Site Author
author:
  name             : "Your Name"
  avatar           : "images/profile.png"
  bio              : "Your Position, Your Institution"
  location         : "City, Country"
  employer         : ""
  googlescholar    : "https://scholar.google.com/citations?user=YOUR_ID"
  email            : "your.email@example.com"
  github           : "your-github-username"
  linkedin         : "your-linkedin-username"
  # ... more social links

# Footer Configuration
footer:
  background_image  : "images/footer/earth-horizon.webp"
  title             : "Your footer statement"
  cta_label         : "Get in touch"
  show_last_updated : true
  icp_number        : ""  # optional, for Chinese websites
  custom_text       : ""  # optional custom footer text

# News Configuration
news:
  visible_items     : 3
```

### 5. Add Your Content

Homepage content is split into focused files:

- Edit `_pages/includes/intro.md`, `honor.md`, and `others.md` for narrative sections.
- Edit `_data/news.yml` for dated news items. The newest items should come first.
- Edit `_data/publications.yml` for topics and publication cards. Set `leading: true` to highlight representative work, and `self: true` on your author entry.
- Put paper thumbnails in `images/`; WebP is recommended for faster loading. Always provide meaningful alternative text and intrinsic width/height.
- Keep highlights concise: two points of roughly two lines each usually fit the card best.

### 6. Publish Your Homepage

Your homepage will be published at `https://USERNAME.github.io`

## 🛠️ Local Development

### Prerequisites

Install Jekyll build environment:
- Ruby
- RubyGems
- GCC
- Make

See [Jekyll installation guide](https://jekyllrb.com/docs/installation/#requirements) for detailed instructions.

### Running Locally

1. Clone your repository:
   ```bash
   git clone https://github.com/USERNAME/USERNAME.github.io.git
   cd USERNAME.github.io
   ```

2. Start Jekyll livereload server:
   ```bash
   bash run_server.sh
   ```

3. Open http://127.0.0.1:4000 in your browser

4. The server will automatically reload when you modify source files

5. Commit and push your changes:
   ```bash
   git add .
   git commit -m "Update homepage"
   git push
   ```

## 📖 Documentation

- [Theme Customization Guide](docs/THEME_CUSTOMIZATION.md) - Detailed guide on customizing colors and styles
- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [Markdown Guide](https://www.markdownguide.org/)

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

ScholarPages is built upon and inspired by excellent open-source projects:

- **[AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)** - The original template that inspired ScholarPages (MIT License)
- **[Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes)** - Jekyll theme that influenced the design (MIT License)
- **[Academic Pages](https://github.com/academicpages/academicpages.github.io)** - Academic homepage template (MIT License)

## 🌟 Star History

If you find this template useful, please consider giving it a star! ⭐

## 📮 Contact & Support

If you have any questions or suggestions, please:
- Open an [Issue](https://github.com/Mubuky/scholarpages/issues)
- Submit a [Pull Request](https://github.com/Mubuky/scholarpages/pulls)

---

<p align="center">Made with ❤️ for the academic community</p>
