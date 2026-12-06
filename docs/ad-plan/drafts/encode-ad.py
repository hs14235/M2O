"""Encode a recorded ad timeline into an H.264 MP4 at a steady 30 fps.

Cut ranges (waits for jobs and page loads) are removed; the last frame shown at each
output instant is the newest screencast frame at or before that point. Prints the
caption beats on the output timeline for the voiceover script.

Usage: python encode-ad.py <recording dir> <output.mp4> [--max-seconds N] [--maxrate 3M]
"""

import json
from fractions import Fraction
import sys
from pathlib import Path

import av

FPS = 30


def main():
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    limit = float(sys.argv[sys.argv.index("--max-seconds") + 1]) if "--max-seconds" in sys.argv else None
    maxrate = sys.argv[sys.argv.index("--maxrate") + 1] if "--maxrate" in sys.argv else "3M"
    data = json.loads((src / "timeline.json").read_text())
    frames = sorted(data["frames"], key=lambda f: f["t"])
    cuts = sorted((c["start"], c["end"]) for c in data["cuts"] if c["end"] > c["start"])
    start, end = frames[0]["t"], frames[-1]["t"] + 0.5

    def kept(t):
        """Seconds of output before real time t."""
        total = t - start
        for a, b in cuts:
            if b <= t:
                total -= b - a
            elif a < t:
                total -= t - a
        return total

    def real(o):
        """Real time shown at output second o."""
        t = start + o
        for a, b in cuts:
            if a < t:
                t += b - a
        return t

    duration = kept(end)
    speed = duration / limit if limit and duration > limit else 1.0
    out_duration = duration / speed
    first = av.open(str(src / "frames" / frames[0]["file"]))
    width, height = first.streams.video[0].codec_context.width, first.streams.video[0].codec_context.height
    first.close()
    width, height = width - width % 2, height - height % 2

    container = av.open(str(out), "w", options={"movflags": "+faststart"})
    stream = container.add_stream("libx264", rate=FPS)
    stream.width, stream.height, stream.pix_fmt = width, height, "yuv420p"
    stream.time_base = Fraction(1, FPS)
    bufsize = str(int(maxrate.rstrip("M")) * 2) + "M"
    stream.options = {"crf": "24", "maxrate": maxrate, "bufsize": bufsize, "preset": "slow", "tune": "animation", "profile": "high"}
    cache: dict[str, av.VideoFrame] = {}
    index = 0
    for i in range(int(out_duration * FPS)):
        t = real(i / FPS * speed)
        while index + 1 < len(frames) and frames[index + 1]["t"] <= t:
            index += 1
        name = frames[index]["file"]
        if name not in cache:
            cache.clear()
            with av.open(str(src / "frames" / name)) as image:
                picture = next(image.decode(video=0)).reformat(width=width, height=height, format="yuv420p")
            cache[name] = picture
        frame = cache[name]
        frame.pts = i
        frame.time_base = Fraction(1, FPS)
        for packet in stream.encode(frame):
            container.mux(packet)
    for packet in stream.encode():
        container.mux(packet)
    container.close()

    print(f"{out.name}: {width}x{height}, {out_duration:.1f}s at {FPS} fps (speed x{speed:.2f}), "
          f"{len(cuts)} cuts removed, {out.stat().st_size / 1e6:.1f} MB")
    for beat in data["beats"]:
        print(f"  {kept(beat['t']) / speed:5.1f}s  [{beat['kind']}] {beat['text']}")


if __name__ == "__main__":
    main()
