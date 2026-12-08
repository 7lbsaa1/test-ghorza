"""Background removal for the hero rail cut-outs.

Uses rembg (u2net) — a matting model — not a colour key, because two of the
pieces are burgundy on a burgundy backdrop. Output is a 620 x 961 transparent
PNG (the 200 x 310 portrait canvas the rail expects), garment trimmed and
centred, ~93% of the canvas height.
"""

import sys
import numpy as np
from PIL import Image
from rembg import remove, new_session

SESSION = new_session("u2net")


def cut(path: str) -> Image.Image:
    im = Image.open(path).convert("RGB")
    out = remove(im, session=SESSION, post_process_mask=True).convert("RGBA")
    a = np.asarray(out)[:, :, 3]
    ys, xs = np.where(a > 18)
    if len(xs) == 0:
        raise SystemExit("empty mask for " + path)
    box = (int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1)
    return out.crop(box)


def to_canvas(img: Image.Image, cw: int = 620, ch: int = 961, top: int = 22, fill: float = 0.94) -> Image.Image:
    aw, ah = img.size
    s = min((ch * fill) / ah, (cw * 0.97) / aw)
    nw, nh = max(1, int(aw * s)), max(1, int(ah * s))
    im2 = img.resize((nw, nh), Image.LANCZOS)
    canvas = Image.new("RGBA", (cw, ch), (0, 0, 0, 0))
    canvas.paste(im2, ((cw - nw) // 2, top), im2)
    return canvas


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    can = to_canvas(cut(src))
    can.save(dst, optimize=True)
    print("ok", dst, can.size)
