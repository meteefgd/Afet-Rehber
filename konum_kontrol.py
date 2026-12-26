"""Her toplanma alanının, yazdığı mahallenin sınırında olup olmadığını denetler.

Kullanım:
    pip install shapely
    python konum_kontrol.py mahalle_sinirlari.geojson

GeoJSON'daki her mahallenin properties alanında "name" veya "display_name" bulunmalıdır.
"""
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

from shapely import STRtree
from shapely.geometry import Point, shape

VERI = Path(__file__).resolve().parent.parent / "docs" / "veri" / "istanbul"
YAKIN_METRE = 300
DERECE_METRE = 95_000  # İstanbul enleminde yaklaşık değer
HARF = str.maketrans("çğıiİöşüâîûÇĞÖŞÜÂÎÛ", "cgiiiosuaiuCGOSUAIU")


def sade(ad):
    """Karşılaştırma için mahalle adını sadeleştirir."""
    ad = re.sub(r"\bmahallesi\b|\bmah\b", "", ad, flags=re.I).translate(HARF).upper()
    return "".join(h for h in ad if h.isalnum())


def main(sinir_dosyasi):
    ogeler = json.loads(Path(sinir_dosyasi).read_text(encoding="utf-8"))["features"]
    adlar, sinirlar, dizin = [], [], defaultdict(list)
    for i, oge in enumerate(ogeler):
        p = oge["properties"]
        ad = sade((p.get("name") or p["display_name"]).split(",")[0])
        adlar.append(ad)
        sinirlar.append(shape(oge["geometry"]).buffer(0))
        dizin[ad].append(i)
    agac = STRtree(sinirlar)

    sayim, incele = Counter(), []
    for dosya in sorted(VERI.glob("*.json")):
        if dosya.name in ("index.json", "noktalar.json"):
            continue
        for alan in json.loads(dosya.read_text(encoding="utf-8"))["areas"]:
            nokta = Point(alan["longitude"], alan["latitude"])
            mahalle = sade(alan["district"]["neighborhood_name"])
            if any(adlar[i] == mahalle for i in agac.query(nokta, predicate="within")):
                sonuc = "mahallenin içinde"
            elif not dizin[mahalle]:
                sonuc = "sınır verisi yok"
            elif min(sinirlar[i].distance(nokta) for i in dizin[mahalle]) * DERECE_METRE < YAKIN_METRE:
                sonuc = "sınıra yakın"
            else:
                sonuc = "elle incele"
                incele.append((dosya.stem, alan["district"]["neighborhood_name"], alan["name"]))
            sayim[sonuc] += 1

    toplam = sum(sayim.values())
    for sonuc, n in sayim.most_common():
        print(f"{sonuc:20} {n:5}  %{n / toplam * 100:.1f}")
    print(f"{'toplam':20} {toplam:5}")
    print("\nElle incelenecekler:")
    for satir in incele:
        print("  " + " | ".join(satir))


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
