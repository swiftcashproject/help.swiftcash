# SwiftCash Help

A static help center for SwiftCash, built with [Astro](https://astro.build). The theme matches
[swiftcash.cc](https://swiftcash.cc/) (Oxanium font, dark navy background, sky-blue accents), and
the content mirrors [help.swiftcash.cc](https://help.swiftcash.cc/).

## Adding a new guide

Create a new Markdown file in `src/content/docs/`, for example `src/content/docs/my-new-guide.md`:

```markdown
---
title: "Your Guide Title"
description: "One sentence shown on the home page card and in search results."
pubDate: "2026-11-01"
---

Your guide content goes here, in plain Markdown.
```

That's it. The guide automatically appears on the home page (sorted by date, newest first), gets
its own page at `/guides/my-new-guide/`, is included in the site search, and shows up in the RSS
feed at `/rss.xml`. No other files need to be touched.

You can use headings (`##`), lists, bold/italic text, links, code, images, and quotes. For images,
you can link to any hosted image URL, or place the file in `public/images/` and reference it as
`/images/your-file.png`.

## Commands

| Command           | Action                                    |
| :---------------- | :---------------------------------------- |
| `npm run dev`     | Start a local preview server              |
| `npm run build`   | Build the static site to `./dist/`        |
| `npm run preview` | Preview the built site locally            |
