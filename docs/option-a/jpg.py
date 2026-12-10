# PNG 3200×2000 → JPEG 1600 de large (avant-*.jpg, apres-*.jpg) + planche avant/après par vue
import os
from PIL import Image, ImageDraw
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cap')
for v in ['large', 'proche', 'doree']:
    ims = []
    for m in ['avant', 'apres']:
        p = f'{D}/{m}-{v}.png'
        if not os.path.exists(p): continue
        im = Image.open(p).convert('RGB').resize((1600, 1000), Image.LANCZOS)
        im.save(f'{D}/{m}-{v}.jpg', quality=85); ims.append(im)
    if len(ims) == 2:
        pl = Image.new('RGB', (1600, 2010), 'white'); pl.paste(ims[0], (0, 0)); pl.paste(ims[1], (0, 1010))
        d = ImageDraw.Draw(pl)
        for y, t in [(8, 'AVANT (procedural)'), (1018, 'APRES (modeles Kenney CC0, prototype option A)')]:
            d.rectangle((8, y, 8 + 7 * len(t) + 10, y + 20), fill=(0, 0, 0)); d.text((14, y + 4), t, fill=(255, 255, 255))
        pl.save(f'{D}/comparaison-{v}.jpg', quality=85)
print('ok')
