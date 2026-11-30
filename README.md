# sebastiankerben.com

Personal site: photography portfolio and writing. Built with Jekyll and served by GitHub Pages
(no build step of your own needed, GitHub builds on every push to `master`).
sebastianerben.com redirects here via the separate `sebastianerben.com` repo.

## Write a post

Create `_posts/YYYY-MM-DD-short-title.md`:

```markdown
---
title: "My essay"
subtitle: "Optional one-line teaser"
lang: de        # optional, for German posts
tags: [essay, travel]   # optional, posts can be filtered by tag on /writing/
---

Text in Markdown…
```

It shows up at `/writing/short-title/` and in the RSS feed (`/writing/feed.xml`).

## Add photos

One-time setup:

```bash
python3 -m venv .venv && .venv/bin/pip install pillow
```

Then export your photos as JPEG and run:

```bash
.venv/bin/python scripts/add_photos.py <album-slug> <folder or files> --title "Album title"
```

The script resizes for the web (2400 px + 900 px thumbnails), strips all metadata including GPS,
and writes:

- `assets/photos/<album>/` – the images
- `_data/photos/<album>.json` – order, captions and alt texts (edit these by hand; re-running keeps them)
- `_albums/<album>.md` – album title, year, location, cover and intro text (created once)

To reorder photos, reorder the entries in the JSON file. To remove an album, delete those three things.
The `sample-*` albums and sample posts are placeholders, delete them once real content is in.

## Run locally

Needs Ruby 3.3 (Homebrew: `brew install ruby@3.3`):

```bash
/opt/homebrew/opt/ruby@3.3/bin/bundle install
LC_ALL=en_US.UTF-8 /opt/homebrew/opt/ruby@3.3/bin/bundle exec jekyll serve
```

Then open http://localhost:4000.

## Contact, Imprint, Privacy

Your e-mail, address and federal state live under `contact:` in `_config.yml`. The Contact, Imprint and Privacy pages read them from there. Empty fields show up as red `[placeholders]`, so fill them in before publishing. After changing `_config.yml`, restart `jekyll serve`.
