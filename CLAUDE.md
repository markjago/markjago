# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a Hugo-based personal academic website for philosopher Mark Jago (www.markjago.net). The site showcases books, articles, teaching materials, research projects, and educational videos.

The git remote is `markjago/markjago` on GitHub. `main` holds the site source. Pushing to `main` runs [.github/workflows/hugo.yml](.github/workflows/hugo.yml), which builds with Hugo and publishes via GitHub Pages (Pages source: GitHub Actions). Never commit `public/`.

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

Push to `main`. The GitHub Action builds the site with Hugo 0.140.2 and deploys it to GitHub Pages (custom domain www.markjago.net, set in the repo's Pages settings). Check progress in the repo's Actions tab. There is no manual deploy step; the old `html` branch is no longer used.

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
- **[books.yaml](data/books.yaml)**: Books (title, publisher/year, cover image, description)
- **[articles.yaml](data/articles.yaml)**: Articles with topic tags, used by the filterable Articles page

### Layout System
Hugo templates in [layouts/](layouts/):
- **[baseof.html](layouts/_default/baseof.html)**: Base template (fonts, site CSS, KaTeX when `math: true`)
- **[index.html](layouts/index.html)**: Homepage: hero with portrait, research blurb, books panel, section cards (ordered by section `weight`) plus a hard-coded Tutoring card
- **[list.html](layouts/_default/list.html)** / **single.html**: page header partial + `.prose` body; `wide: true` in front matter removes the 70ch text width
- Partials: nav, footer, page-head, mark (MJ monogram + wordmark), arrow, video-grid

### Shortcodes
Custom Hugo shortcodes in [layouts/shortcodes/](layouts/shortcodes/):
- **glossary**: Renders glossary entries from [glossary.yaml](data/glossary.yaml) as YouTube embeds
- **projects**: Displays research projects from [projects.yaml](data/projects.yaml)
- **videos**: Renders video listings from [videos.yaml](data/videos.yaml)
- **books**: Renders [books.yaml](data/books.yaml)
- **articles**: Filterable article list from [articles.yaml](data/articles.yaml)

Usage in content files:
```
{{< glossary >}}
{{< projects >}}
```

### Styling
- Same design as the tutoring page (Attic Philosophy design system): bone paper, ink text, one deep-teal accent; Newsreader / Geist / Geist Mono.
- Site CSS: [assets/css/site.css](assets/css/site.css) (fingerprinted by Hugo). No Bootstrap or Font Awesome.
- Fonts are self-hosted with the tutoring site and shared via `/tutoring/styles/fonts.css`; the home portrait also comes from `static/tutoring/assets/`.
- Menu labels come from each section's `linkTitle`.

## Key Features

### Math Support
Pages with `math: true` in front matter include KaTeX for LaTeX math rendering via [layouts/partials/helpers/katex.html](layouts/partials/helpers/katex.html).

### Responsive Navigation
[static/js/site.js](static/js/site.js) adds the scrolled-nav background and the mobile menu toggle.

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
To add a book, put its cover in [static/img/](static/img/) and add an entry to [data/books.yaml](data/books.yaml). Also update the books list in the home page panel ([layouts/index.html](layouts/index.html)).

## Configuration

Main site config: [config.yaml](config.yaml)
- `baseURL`: Site deployment URL
- `title`: Site title (appears in header)
- Theme: Custom (no external theme dependency)

## Hugo Version

This site uses Hugo v0.140.2+extended (as of last check). The extended version is required for advanced features.
