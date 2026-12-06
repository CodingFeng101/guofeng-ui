"""Finish the promo film after render.mjs: add the music. Upload the result to GitHub as-is (no re-encode).

    python scripts/promo/film/finish.py
Inputs : scripts/promo/out/film/film.mp4 (98.5 s, 1080p60, silent), scripts/promo/film/music/guqin-melody.mp3
Outputs: docs/promo/guofeng-ui-film.mp4 (1080p60 master, git-ignored; uploaded to GitHub as a user-attachment)
Music: "Guqin Melody" by LunarBoomMusic (Pixabay Content License), not committed: download it from Pixabay
(search "guqin melody LunarBoomMusic") into scripts/promo/film/music/guqin-melody.mp3. The film starts at its 5.0 s mark.
"""
import pathlib
import subprocess

here = pathlib.Path(__file__).resolve().parent
root = here.parents[2]
film = root / "scripts/promo/out/film/film.mp4"
music = here / "music/guqin-melody.mp3"
docs = root / "docs/promo"
OFF, LEN = 5.0, 98.5


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *map(str, a)], check=True)


# 1. full film with music (fade in 0.6 s, fade out over the last 3 s)
music_f = f"atrim={OFF}:{OFF + LEN},asetpts=PTS-STARTPTS,afade=t=in:d=0.6,afade=t=out:st={LEN - 3}:d=3,volume=0.9"
full = docs / "guofeng-ui-film.mp4"
ff("-i", film, "-i", music, "-filter_complex", f"[1:a]{music_f}[a]", "-map", "0:v", "-map", "[a]",
   "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", full)

for f in docs.glob("guofeng-ui-film*.mp4"):
    print(f.name, round(f.stat().st_size / 2**20, 1), "MB")
