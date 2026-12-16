---
tags:
  - render-templates-dir
  - flownet
  - index
  - node
  - nunjucks
  - templates

summary: |
  The index for `fnetai/lib-render-templates-dir` (`@fnet/render-templates-dir`, formerly
  `@flownet/lib-render-templates-dir`): a Flownet node that renders every Nunjucks template
  of a folder into another folder, without the .njk, and can copy the other files too. The
  Flownet CLI writes new projects, play files and deploy packages with it.

queries:
  # Questions
  - "What is @fnet/render-templates-dir?"
  - "How does fnode create write a new project from a template?"
  - "What happened to @flownet/lib-render-templates-dir?"

  # Noun/keyword phrases
  - "render-templates-dir"
  - "render a folder of nunjucks templates"

  # Imperative/task forms
  - "Render a template folder into a project folder"
---

# `@fnet/render-templates-dir`

A Flownet node that renders a folder of Nunjucks templates into another folder. `a.md.njk`
becomes `a.md`, with the same subfolders. It can copy the files that are not templates as
they are. It leaves a file that is already there unless told to overwrite it.

| Document | What it answers |
|---|---|
| [reference/render-templates-dir.md](expert/reference/render-templates-dir.md) | The input, what it returns, who uses it, how to build and test it, its limits, and the move from `@flownet/lib-render-templates-dir` to `@fnet/render-templates-dir`. |

Sources synced with it: `src/` (the node) and `fnet/` (the input schema and the how-to).
