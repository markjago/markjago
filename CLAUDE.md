# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Hugo-based personal academic website for philosopher Mark Jago (www.markjago.net). The site showcases books, articles, teaching materials, research projects, and educational videos.

**Important**: This repository's git remote currently points to `truthmakersemantics/truthmakersemantics.github.io`. The actual target repository should be `markjago/markjago` on GitHub. Update the remote before pushing changes.

## Build and Development Commands

### Build the site
```bash
hugo
```
Generates static files in the `public/` directory.

### Development server
```bash
hugo server
```
Runs a local development server with live reload at http://localhost:1313/

### Clean build
```bash
rm -rf public/ && hugo
```

## Deployment

The site is deployed to GitHub Pages from the `html` branch. After building:
1. Build the site with `hugo`
2. The `public/` directory contains the generated HTML
3. Deploy by pushing the `public/` contents to the `html` branch

## Site Architecture

### Content Structure
- **[content/](content/)**: Markdown and HTML content files
  - Sections include: books, articles, teaching, projects, videos, glossary, tutoring
  - Each section has an `_index.md` or `_index.html` file
  - Front matter includes `title`, `weight`, `about`, and optional `menu` fields

### Data-Driven Content
Several features use YAML data files in [data/](data/):
- **[glossary.yaml](data/glossary.yaml)**: Philosophy glossary videos (YouTube embeds)
- **[projects.yaml](data/projects.yaml)**: Research project descriptions with date ranges
- **[videos.yaml](data/videos.yaml)**: Video content metadata
- **[people.yaml](data/people.yaml)**: Contributor/researcher information

### Layout System
Hugo templates in [layouts/](layouts/):
- **[baseof.html](layouts/_default/baseof.html)**: Base template with Bootstrap 5.2, Font Awesome icons, and KaTeX math support
- **[index.html](layouts/index.html)**: Homepage layout showing content preview cards
- **[preview.html](layouts/_default/preview.html)**: Card preview component used on homepage
- **[single.html](layouts/_default/single.html)**: Individual page layout
- **[list.html](layouts/_default/list.html)**: Section listing layout

### Shortcodes
Custom Hugo shortcodes in [layouts/shortcodes/](layouts/shortcodes/):
- **glossary**: Renders glossary entries from [glossary.yaml](data/glossary.yaml) as YouTube embeds
- **projects**: Displays research projects from [projects.yaml](data/projects.yaml)
- **videos**: Renders video listings from [videos.yaml](data/videos.yaml)
- **researchers**: Shows researcher profiles from [people.yaml](data/people.yaml)

Usage in content files:
```
{{< glossary >}}
{{< projects >}}
```

### Styling
- Bootstrap 5.2 (CDN)
- Custom CSS: [static/css/custom.css](static/css/custom.css)
- Responsive design with mobile-specific footer layout
- Font Awesome icons for UI elements

## Key Features

### Math Support
Pages with `math: true` in front matter include KaTeX for LaTeX math rendering via [layouts/partials/helpers/katex.html](layouts/partials/helpers/katex.html).

### Responsive Navigation
JavaScript in [baseof.html](layouts/_default/baseof.html) handles mobile overlay navigation with `openNav()` and `closeNav()` functions.

### Section Weights
Homepage preview cards are ordered by the `weight` parameter in section front matter. Lower weights appear first.

## Content Editing Guidelines

### Adding a New Section
1. Create [content/newsection/_index.md](content/newsection/_index.md) with front matter:
   ```yaml
   ---
   title: Section Title
   weight: 40
   about: Brief description for preview card
   menu: main
   ---
   ```
2. Section automatically appears on homepage if weight is set

### Adding Data-Driven Content
Edit the relevant YAML file in [data/](data/):
- Use consistent field names (`title`, `link`, `YTID` for glossary)
- For projects, include `begin_date`, `end_date`, and `description`
- YAML supports multiline strings with `|` for descriptions

### Book Information
Books are hardcoded in [content/books/_index.html](content/books/_index.html). To add a book:
1. Add book cover image to [static/img/](static/img/)
2. Add a new column div with book details
3. Follow the existing Bootstrap grid structure (`col-xs-12 col-sm-12 col-md-6 col-lg-4`)

## Configuration

Main site config: [config.yaml](config.yaml)
- `baseURL`: Site deployment URL
- `title`: Site title (appears in header)
- Theme: Custom (no external theme dependency)

## Hugo Version

This site uses Hugo v0.140.2+extended (as of last check). The extended version is required for advanced features.
