# Publishing this pack

Confirm the intended readership and approval to share St Vincent's Health Australia material before publishing. Keep the pack synthetic even in a private copy. A private repository does not by itself make a Pages site private.

This copy publishes from [`gaojimmyMS/SVHA-dataeng-pack`](https://github.com/gaojimmyMS/SVHA-dataeng-pack) to <https://gaojimmyms.github.io/SVHA-dataeng-pack/> with GitHub Actions as the Pages source. The practice lab lives in [`gaojimmyMS/svha-dataeng-demo`](https://github.com/gaojimmyMS/svha-dataeng-demo).

## Create a repository copy
Run these PowerShell commands only in a separate, approved copy without an existing `origin`. Replace `<approved-org>` with the authorised organisation. Do not paste credentials into commands or files.

If the folder has not yet been committed:

```powershell
git init -b main
git add -- .
git commit -m "Prepare SVHA data engineering reference pack"
```

Once the local commit exists:

```powershell
gh auth status
$owner = '<approved-org>'
gh repo create "$owner/SVHA-dataeng-pack" --private --source . --remote origin
git push -u origin main
```

Confirm the authenticated account can create a private repo in that organisation. These commands create and push a repository; they do not enable Pages or run a pipeline.

## Enable public GitHub Pages
1. **Before publishing**, confirm that all repository content and published guides are approved for public access. GitHub Free supports Pages from public repositories; never change a private repo to public without the owner's approval.
2. In repository **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source. Do not choose branch-based publishing or a `/docs` folder source. With the GitHub CLI: `gh api -X POST "repos/$owner/SVHA-dataeng-pack/pages" -f build_type=workflow`.
3. Check **Settings → Actions → General** permits the actions used in `.github/workflows/pages.yml`, and that any `github-pages` environment restrictions permit `main`. The workflow requests its own `contents: read`, `pages: write` and `id-token: write` permissions; do not grant blanket write permissions.
4. After setup, run the workflow manually or push to `main`. The first push may fail if Pages was not enabled yet; rerun after configuring it:

```powershell
gh workflow run pages.yml --ref main --repo "$owner/SVHA-dataeng-pack"
```

Every push to `main` builds **only `docs/`** with Jekyll, uploads `_site/` and deploys through the `github-pages` environment. Markdown links are rewritten by `jekyll-relative-links`; `jekyll-optional-front-matter` includes guides without YAML headers.

5. Copy the actual site URL from **Settings → Pages** after a successful deployment. Follow **Start learning**, check the practice download and open the answer keys before sharing.

## Private organisation alternative
Private Pages requires an eligible organisation-owned repository on GitHub Enterprise Cloud. A private repo alone does **not** make its Pages site private. For a private organisation copy, choose **Private** under **GitHub Pages visibility** before running the workflow. Access follows repository read access, not automatic access for all organisation members.

Private sites have a unique hostname; copy the actual URL from **Settings → Pages** rather than constructing one. If private publishing is unavailable, keep the copy private and use the repo-only guides instead.

See GitHub's [private Pages requirements](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites) and [visibility settings](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site). Confirm policy and entitlement with your organisation administrator.

## Optional template
In **Settings → General**, enable **Template repository** if wanted. This creates copies of the reference pack, not a working pipeline. For an existing data repository, [merge selected customisations](00-bring-your-customisations.md) instead of copying the whole `.github/` folder.

[Guide index](index.md)
