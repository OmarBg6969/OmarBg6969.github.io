# Publishing to omar-bougamha.website

Plain steps, in order. Nothing here has been done for you: this branch is
committed locally and nothing has been pushed or deployed.

---

## Read this first — the one thing to check

**Pushing the `portfolio-redesign` branch will not, on its own, change the live
site.** Two things have to be true before the domain shows the new work:

1. The built files have to be copied to the **repository root** (a command does
   this — see step 2 below). GitHub Pages serves the files at the root of a
   branch, not the `dist/` folder.
2. Those files have to land on **the branch GitHub Pages is actually serving**.

Everything in this repository says that branch is **`main`**: the repository is
named `OmarBg6969.github.io` (a user site), there is a `CNAME` at the root,
there are no GitHub Actions workflows, and the root already holds
`index.html`, `work/` and `fr/` — the site as served. But the setting itself
lives on GitHub and cannot be read from this computer, so **confirm it once**:

> On github.com open the repository → **Settings** → **Pages** → look at
> **Build and deployment → Source / Branch**.

It will say a branch name and a folder. The folder should be **`/ (root)`**.
Note the branch name — the rest of this page depends on it.

Right now `main` still holds the **old** site. All of the rebuild is on
`portfolio-redesign`.

---

## Step 1 — Check the site locally first

In a terminal in this folder:

```bash
npm run build
npm run serve
```

Open <http://localhost:4180> and click around: the homepage, Work, a project,
a photography gallery, and the French side. Stop the server with `Ctrl+C`.

Nothing has been published at this point.

---

## Step 2 — Build the files that get published

```bash
npm run release
```

This runs the build and then copies the result into the repository root. It
writes exactly these, and nothing else:

```
assets/  work/  fr/  m/  fonts/  brand/
index.html  404.html  sitemap.xml  robots.txt
favicon.svg  apple-touch-icon.png  site.webmanifest
Gallery.html  pas.html  CNAME  .nojekyll
```

Your source folders — `media/`, `content/`, `app/`, `scripts/`, `docs/` — are
never touched.

> On Windows, if PowerShell refuses to run `npm`, use `npm.cmd run release`.

---

## Step 3 — Commit the published files

In **GitHub Desktop**:

1. Top-left, **Current Repository** → `OmarBg6969.github.io`.
2. Top, **Current Branch** → **`portfolio-redesign`**.
3. You will see the files from step 2 as changes. Type a summary such as
   `Publish site` and click **Commit to portfolio-redesign**.

---

## Step 4 — Get it onto the branch Pages serves

### If Settings → Pages says **`main`** (most likely)

The new site has to be merged into `main`:

1. **Current Branch** → **`main`**.
2. Menu **Branch** → **Merge into current branch…**
3. Choose **`portfolio-redesign`** → **Create a merge commit**.
4. Click **Push origin** (top bar).

That push is what updates the live site.

### If Settings → Pages says **`portfolio-redesign`**

Simpler — you are already on the right branch:

1. Make sure **Current Branch** is `portfolio-redesign`.
2. Click **Push origin**.

### If you would rather not merge yet

You can point Pages at this branch instead: **Settings → Pages → Branch** →
choose `portfolio-redesign`, folder **`/ (root)`** → **Save**. Then push
`portfolio-redesign`. This changes a repository setting, so only do it if you
mean to.

---

## Step 5 — Watch it go out

1. On github.com, the **Actions** tab shows a `pages build and deployment` run.
   Wait for the green tick — usually one to three minutes.
2. Settings → Pages shows **"Your site is live at https://omar-bougamha.website"**.
3. Open <https://omar-bougamha.website> and press **Ctrl+Shift+R** to bypass
   the cache.

If the domain looks unchanged after the green tick, it is almost always the
browser cache — try a private window before assuming anything is wrong.

---

## What is safe, and what to leave alone

* **Do not** change DNS. The domain is already configured and working.
* **Do not** remove the `CNAME` file. It is rewritten from `public/CNAME` on
  every release, which is what keeps the custom domain attached.
* **Do not** switch the Pages folder away from `/ (root)`.
* If you ever change the domain, change `public/CNAME` — not the root copy.

---

## Undoing a release

Every release is an ordinary commit. In GitHub Desktop, **History** →
right-click the commit → **Revert changes in commit**, then push. The previous
version of the site is restored on the next Pages build.
