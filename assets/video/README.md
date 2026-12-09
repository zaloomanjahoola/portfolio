# Game videos

Drop one video per game into this folder, named exactly as below. The site picks it up automatically, with no code changes.
Until a file exists, the popup shows the game's cover art with a "Gameplay video coming soon" tag.

| Game | File name |
|---|---|
| The White Demon (big box) | `white-demon.mp4` ✓ |
| Protect The Lab (big box) | `protect-the-lab.mp4` ✓ |
| Terraform It | `terraform-it.mp4` ✓ |
| Dokhan | `dokhan.mp4` ✓ |
| School but lovely / The Virtual School (big box) | `school-but-lovely.mp4` ✓ |
| Fiqh of business / Muhtasib (big box) | `fiqh-of-business.mp4` ✓ |

itch.io, Roblox and App Store games don't use videos: their cartridges open the store page (the `url` field in `main.js`).

## Format tips

- MP4 (H.264 video, AAC audio), 16:9, 1280×720 or 1920×1080.
- Keep each one under ~15 MB so the popup starts quickly (full trailers are fine; the files are fetched only when a popup opens). Videos autoplay muted and loop; visitors can unmute.
- Optional: also add a `.webm` copy with the same name (e.g. `bullets.webm`). Browsers that support it will use it first because it's smaller.
