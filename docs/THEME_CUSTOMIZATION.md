# Theme Customization Guide

This template includes several customizable theme options to help you personalize your academic homepage.

## Color Customization

### Customizing Theme Colors

You can customize the theme colors by editing the variables in `_sass/_variables.scss`. Look for the "theme colors - customizable" section:

```scss
/* theme colors - customizable */
$theme-link-hover-color     : #f09228;      // orange hover effect for links
$theme-heading-color        : rgb(82, 123, 189);  // blue color for headings (h1, h2)
$theme-code-highlight-bg    : #03228d;      // background color for inline code
$theme-code-highlight-text  : #fff;         // text color for inline code
```

### Available Theme Variables

1. **`$theme-link-hover-color`** (Default: `#f09228`)
   - Controls the color of links when you hover over them
   - Example values:
     - `#f09228` - Orange (default)
     - `#e74c3c` - Red
     - `#3498db` - Blue
     - `#2ecc71` - Green

2. **`$theme-heading-color`** (Default: `rgb(82, 123, 189)`)
   - Controls the color of h1 and h2 headings
   - Also affects the h1 bottom border color
   - Example values:
     - `rgb(82, 123, 189)` - Blue (default)
     - `#2c3e50` - Dark blue-gray
     - `#34495e` - Charcoal
     - `#c0392b` - Dark red

3. **`$theme-code-highlight-bg`** (Default: `#03228d`)
   - Background color for inline code snippets
   - Example values:
     - `#03228d` - Deep blue (default)
     - `#2c3e50` - Dark gray-blue
     - `#7f8c8d` - Gray
     - `#f39c12` - Orange

4. **`$theme-code-highlight-text`** (Default: `#fff`)
   - Text color for inline code snippets
   - Usually white or light color for contrast
   - Example values:
     - `#fff` - White (default)
     - `#ecf0f1` - Light gray
     - `#f1c40f` - Yellow

## Footer Configuration

### Configuring Footer Content

Edit `_config.yml` to customize your footer:

```yaml
# Footer Configuration
footer:
  # ICP number (for Chinese websites, leave empty if not needed)
  icp_number       : "津ICP备2023005601号-1"
  # Custom footer text (optional)
  custom_text      : "Powered by Jekyll & Minimal Mistakes"
```

### Footer Options

1. **`icp_number`**
   - Required for websites hosted in China
   - Leave empty if not applicable
   - Will display as a link to https://beian.miit.gov.cn

2. **`custom_text`**
   - Optional custom text in the footer
   - Can include any additional information you want to display

## Style Improvements Included

This template includes several style improvements:

### 1. Simplified Footer
- Cleaner, more compact footer design
- Reduced padding and margins for better space usage
- Better typography and alignment

### 2. Enhanced Link Interaction
- Smooth color transition on hover (0.3s ease-in-out)
- Customizable hover color

### 3. Distinctive Headings
- Custom color for h1 and h2 headings
- Matching border color for h1

### 4. Improved Code Highlighting
- Custom background and text colors for inline code
- Better readability and visual distinction

### 5. Better Page Spacing
- Added bottom margin to main content area
- Improved overall page flow

## How to Apply Changes

After editing `_sass/_variables.scss` or `_config.yml`:

1. Save your changes
2. Restart your Jekyll server if running locally:
   ```bash
   bundle exec jekyll serve
   ```
3. Refresh your browser to see the changes

## Inspiration Credits

- Link hover effect inspired by [codegoat24](https://github.com/codegoat24)
- Heading color style inspired by [ZrrSkywalker](https://github.com/ZrrSkywalker)

## Need Help?

If you encounter any issues or have questions about customization, please refer to:
- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [Sass/SCSS Documentation](https://sass-lang.com/documentation)
- Original template: [ScholarPages](https://github.com/RayeRen/acad-homepage.github.io)
