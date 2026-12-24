---
tags:
  - render-templates-dir
  - reference
  - nunjucks
  - templates
  - node

summary: |
  The reference for `@fnet/render-templates-dir`: a Flownet node that renders the Nunjucks
  templates of a folder (pattern **/*.njk by default) with a context into an output folder,
  each file without its .njk, and with unmatched copies the other files as they are. It keeps
  a file that is already there unless overwriteExisting. It returns { files, unmatched }, each
  [{ from, to }]. The Flownet CLI uses it for create, project -u, the editor files, play, and
  the docker, pypi and rust deploy targets; the to-* nodes and features.render use it too.
  Covers its limits and the npm name: the old @flownet/lib-render-templates-dir stays on npm
  and gets no updates.

queries:
  # Questions
  - "How does the Flownet CLI render a project template?"
  - "Does render-templates-dir overwrite files that already exist?"
  - "How do I copy the files that are not templates with render-templates-dir?"
  - "Where does a Nunjucks include look in render-templates-dir?"
  - "What is features.render in a node project?"
  - "Should I use @flownet/lib-render-templates-dir or @fnet/render-templates-dir?"

  # Noun/keyword phrases
  - "render-templates-dir dir outDir pattern context unmatched overwriteExisting ignore"
  - "copyUnmatchedAlso"
  - ".njk template folder"

  # Imperative/task forms
  - "Render templates only where the file is not there yet"
---

# `@fnet/render-templates-dir`

## What it is for

A new project, a play file or a deploy package starts from a folder of templates. Each
template is rendered with what the project knows (its name, its features, its parameters).
The result goes into a folder of the same layout. This node does exactly that, for any folder,
so every tool that writes files from templates does it the same way.

## Input

| Field | Default | |
|---|---|---|
| `dir` | required | the folder of templates; it must exist |
| `outDir` | required | where the files go; made if missing |
| `pattern` | `**/*.njk` | which files are templates: a glob or a list of names |
| `context` | `{}` | what the templates read |
| `unmatched` | `false` | also copy every other file as it is |
| `copyUnmatchedAlso` | `false` | the earlier name of `unmatched`; `unmatched` wins when both are given |
| `overwriteExisting` | `false` | replace a file that is already in `outDir` |
| `ignore` | none | globs of files to leave out |

Files are listed with `@fnet/list-files`, dot files included.

## What it returns

```js
import renderTemplatesDir from '@fnet/render-templates-dir';

const { files, unmatched } = await renderTemplatesDir({
  dir: 'templates', outDir: 'out', context: { title: 'Hello' }, unmatched: true
});
// files:     [{ from: 'readme.md.njk', to: 'readme.md' }, ...]   rendered
// unmatched: [{ from: 'style.css', to: 'style.css' }, ...]       copied
```

Both paths are relative: `from` to `dir`, `to` to `outDir`. A file that was kept because it
was already there is in neither list.

When `dir` does not exist it throws `Templates directory does not exist: <dir>`.

## Who composes it

The Flownet CLI (`fnetai/cli`) imports it as `@flownet/lib-render-templates-dir`:

- **`fnode create` / `fnet create`** (`src/fnode-cli/create-cmd.js`, `src/fnet-cli/create-cmd.js`):
  the project template, with `copyUnmatchedAlso: true`.
- **`project -u`** (`src/fnode-cli/project-cmd.js`, `src/fnet-cli/project-cmd.js`): the same,
  on a project that exists. Files that are there are kept.
- **The editor files** (`src/utils/project-files.js`): `.vscode/` with `--vscode-files`.
- **Play** (`src/builder/api/create-play/index.js`): `index.js.njk` of the play template.
- **Deploy targets**: `docker`, `pypi` and `rust` (`src/builder/deploy/*/deployer.js`) render
  their package folders with it.
- **`features.render`**: a node project with `render.dirs` renders those folders when it
  builds (the rollup template). The CLI adds `@flownet/lib-render-templates-dir@0.1.19` to its
  dev dependencies for that.

The build itself renders its own templates with a copy of this logic
(`src/builder/common/render-template.js`), which reports template errors with the file name.

Other nodes: `@flownet/lib-to-docker`, `@flownet/lib-to-electron`, `@flownet/lib-to-macos-app`,
`@flownet/lib-to-webos`, `@fnet/to-pyip`, `@fnet/to-rust` and `lib-create-three-template`.

## The npm name

The node was published as `@flownet/lib-render-templates-dir` (last version 0.1.19). From its
next release it is published as `@fnet/render-templates-dir`. The old name stays on npm and
gets no more updates. The CLI and the nodes above move to the new name in changes of their
own.

The deploy target (`fnet/targets.yaml`, `npm-publish`) carries the version on, from 0.1.19:
the first `@fnet/render-templates-dir` release is 0.1.20. The program it installs is
`fnet-render-templates-dir`.

**`follow`.** The published 0.1.19 also passes a `follow` option to `@fnet/list-files`
(follow symbolic links). The CLI's pypi deploy target and `@fnet/to-pyip` pass `follow: true`.
That change is not in this repository's history yet; it must be added before the first
`@fnet/render-templates-dir` release, or that release will ignore `follow`.

## Build, test and run

```sh
fnode build          # builds .workspace/bun/dist (esm, cjs and the cli)
bun test test        # test/render-templates-dir.test.js
bun .workspace/bun/dist/cli/esm/index.js --dir templates --outDir out --context.title Hello
```

The test makes a template folder in a temporary folder and checks rendering, subfolders, an
include, `unmatched` with a dot file and `ignore`, keeping and overwriting a file, and the
error for a missing `dir`.

The runtime is node (no `runtime:` in `fnode.yml`); a move to bun is step 2 of fnetai/cli#196.

## Limits

- **A partial that matches the pattern is rendered too.** An include named `head.njk` is
  rendered to `head`. Name partials without `.njk`, or put them in `ignore`.
- **Includes are found from `dir`**, not from the template's own folder.
- **A folder can be listed in `unmatched`** when it is copied as a folder.
- **Kept files are silent.** Without `overwriteExisting`, nothing says which files were left
  as they were.
