import sys, os
sys.path.insert(0, "/home/sandbox/ghorza")
from PIL import Image
from cutout_rembg import cut, to_canvas

SRC = "/home/sandbox/ghorza/public/images/products"
OUT = "/home/sandbox/ghorza/public/images/cutouts"
os.makedirs(OUT, exist_ok=True)

pieces = [
    ("odd", "odd-flat.jpg"),
    ("marigold", "marigold-flat.jpg"),
    ("shadow", "shadow-flat.jpg"),
    ("rouge", "rouge-flat.jpg"),
]

made = []
for name, f in pieces:
    can = to_canvas(cut(os.path.join(SRC, f)))
    p = os.path.join(OUT, name + ".png")
    can.save(p, optimize=True)
    made.append((name, can))
    print(name, can.size, os.path.getsize(p) // 1024, "KB")


def sheet(pair, path, bg=(250, 243, 232)):
    w = 620 * len(pair) + 20 * (len(pair) + 1)
    h = 961 + 40
    sh = Image.new("RGBA", (w, h), bg + (255,))
    for i, (name, im) in enumerate(pair):
        sh.paste(im, (20 + i * 640, 20), im)
    sh.convert("RGB").save(path, quality=92)
    print("sheet", path, sh.size)


sheet(made[0:2], "/tmp/prev/rev-a.jpg")
sheet(made[2:4], "/tmp/prev/rev-b.jpg")
