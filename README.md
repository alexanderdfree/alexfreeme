# alexfree.me — parent personal site

Static personal landing site for **alexfree.me** (about / resume / projects / contact).
Plain HTML/CSS/JS — no build step, no server runtime. See `parent_site_design.md` for the
full design + infra handoff spec.

## Layout

```
public/                       deployable static site (the S3 sync root)
  index.html                  single page (Hero/About, Resume, Projects, Contact)
  404.html                    not-found page
  assets/css/style.css        styles + design tokens (mirrors the Fantasy app)
  assets/js/main.js           minimal JS (the site works without it)
infra/
  cloudfront-fantasy-redirect.js   CloudFront Function: /fantasy → fantasy.alexfree.me
.github/workflows/deploy.yml  S3 sync + CloudFront invalidation on push to main
```

## Develop locally

No toolchain required. Serve `public/` with any static server, e.g.:

```bash
python3 -m http.server 8000 --directory public
# then open http://localhost:8000
```

## Deploy

Pushing to `main` (changes under `public/**`) runs `.github/workflows/deploy.yml`, which
`aws s3 sync ./public --delete`s to the bucket and invalidates CloudFront. Set the repo
secrets listed at the top of that workflow first.

## TODO before launch

Search the source for `TODO` — profile photo, bio/tagline, resume content, and LinkedIn/X
links are placeholders. See `parent_site_design.md` §5.
