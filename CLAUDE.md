# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current state

This repo is **greenfield**. The only committed file is `alexfreeme.txt` (a placeholder). There is no build tooling, package manager, framework, or source code yet — so there are no build/lint/test commands to run. Choosing the stack and scaffolding the site is the first task.

## What this repo is for

This repo is the **parent personal landing site for `alexfree.me`** (about / resume / projects / social links). The full handoff spec is `parent_site_design.md` — **read it before doing any work**; it is the source of truth for what to build and why. Key points:

- **Static site, no server runtime.** Plain HTML/CSS/JS, or a static generator (Astro / 11ty / Next static export). Output is a folder of static assets.
- **Hosting:** private S3 bucket + CloudFront (Origin Access Control), deployed via a GitHub Action (`aws s3 sync ./build --delete` then a CloudFront invalidation).
- **`alexfree.me/fantasy` must 301-redirect** to `https://fantasy.alexfree.me`, implemented as a CloudFront viewer-request Function at the edge (sample in `parent_site_design.md` §3.4) — not in app code.

## Architecture context (the two-site split)

`alexfree.me` currently resolves to a **separate** Fantasy Football ML Flask app (in repo `Fantasy_Football_ML_AWS`, not this one). The plan moves that app to `fantasy.alexfree.me` and makes this repo's static site the new root. The reason for subdomain-instead-of-subpath: the Fantasy app emits root-relative `/static`, `/api`, and `/health` paths and assumes it owns a host root, so a true `/fantasy/*` subpath would require invasive changes to that other repo. Hence the clean split + edge redirect.

**DNS is in Route 53** (managed via the AWS CLI; hosted zone delegated from Namecheap 2026-06-07). Namecheap is now only the **registrar** — its nameservers are delegated to Route 53, and it still hosts **Private Email** (MX/SPF/autodiscover) — so add or edit DNS records in **Route 53, not Namecheap**. TLS certs for CloudFront must be issued in **ACM `us-east-1`** regardless of bucket region.

## Design tokens (reuse for visual continuity with the Fantasy app)

Dark-mode only. Mirror these from the Fantasy app's stylesheet so both sites feel like one product:

```css
--bg-primary: #0f1117;  --bg-card: #21242f;  --border: #2e3347;
--text-primary: #e8eaed; --text-secondary: #9aa0b0; --text-muted: #6b7280;
--accent: #22c55e;  /* green */   --accent-secondary: #3b82f6;  /* blue */
--radius: 8px; --radius-lg: 12px;
```

Font stack (no web fonts): `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`. Header pattern: bold accent-green wordmark (`font-weight:700`, `letter-spacing:-0.5px`) + muted subtitle.

## Owner / known content

Alex Free, `alexanderdfree@gmail.com`, GitHub `https://github.com/alexanderdfree`. Featured project is Fantasy Football ML (live: `https://fantasy.alexfree.me`, source: `https://github.com/alexanderdfree/Fantasy_Football_ML_AWS`). Remaining personal content (photo, bio, resume, social URLs) is `<!-- TODO -->` in `parent_site_design.md` §5.
