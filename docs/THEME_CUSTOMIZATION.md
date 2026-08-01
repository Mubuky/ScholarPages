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
  background_image  : "images/footer/earth-horizon.webp"
  background_width  : 3071
  background_height : 793
  eyebrow            : "Keep exploring"
  title              : "Your footer statement"
  cta_label          : "Get in touch"
  cta_url            : "" # defaults to author.email
  show_last_updated  : true
  icp_number         : "" # optional, for Chinese websites
  custom_text        : "" # optional
```

### Footer Options

1. **`background_image`, `background_width`, and `background_height`**
   - Control the footer artwork and reserve its intrinsic aspect ratio
   - Remove `background_image` to use the dark gradient without an image

2. **`eyebrow`, `title`, `cta_label`, and `cta_url`**
   - Define the footer message and call to action
   - When `cta_url` is empty, the button uses `author.email`

3. **`show_last_updated`**
   - Displays the latest Jekyll build date automatically

4. **`icp_number`**
   - Required for websites hosted in China
   - Leave empty if not applicable
   - Will display as a link to https://beian.miit.gov.cn

5. **`custom_text`**
   - Optional custom text in the footer
   - Can include any additional information you want to display

## Style Improvements Included

This template includes several style improvements:

### 1. Immersive Footer
- A full-width image fades in gradually from a transparent page edge
- The hollow glass CTA includes subtle motion and keyboard focus states
- Build date and ICP information remain compact and configurable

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

### 6. Structured Publication Cards
- Topic filters and counts are generated from `_data/publications.yml`
- Long author lists collapse after one line with a stable ellipsis and smooth height animation
- Representative papers can be highlighted with `leading: true`

### 7. Compact News Feed
- Date badges and content are generated from `_data/news.yml`
- `news.visible_items` controls how many entries appear before the disclosure
- Extra entries remain available without JavaScript and honor reduced-motion preferences

### 8. Responsive Foundations
- Navigation, profile links, images, and card text can shrink without forcing horizontal scrolling
- Images reserve their dimensions and load lazily to reduce layout shift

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
- ScholarPages repository: [Mubuky/ScholarPages](https://github.com/Mubuky/ScholarPages)
