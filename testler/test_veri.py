"""Alan verisini ve site dosyalarını denetler. Çalıştırma: python -m unittest discover testler"""
import json
import re
import unittest
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
SITE = KOK / "docs"
VERI = SITE / "veri" / "istanbul"


def oku(yol):
    return json.loads(yol.read_text(encoding="utf-8"))


class VeriTesti(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dizin = oku(VERI / "index.json")
        cls.ilceler = {i["county_name"]: oku(VERI / i["file"])["areas"] for i in cls.dizin["counties"]}
        cls.alanlar = [a for liste in cls.ilceler.values() for a in liste]

    def test_ilce_ve_alan_sayisi(self):
        self.assertEqual(len(self.ilceler), 39)
        self.assertEqual(len(self.alanlar), self.dizin["total"])
        for i in self.dizin["counties"]:
            self.assertEqual(len(self.ilceler[i["county_name"]]), i["count"], i["county_name"])

    def test_numaralar_ve_konumlar_tekrarsiz(self):
        self.assertEqual(len({a["area_id"] for a in self.alanlar}), len(self.alanlar))
        self.assertEqual(len({(a["latitude"], a["longitude"]) for a in self.alanlar}), len(self.alanlar))

    def test_konumlar_istanbul_icinde(self):
        for a in self.alanlar:
            self.assertTrue(40.7 < a["latitude"] < 41.7 and 27.9 < a["longitude"] < 30.0, a["name"])

    def test_dogrulanmamis_bilgi_uydurulmamis(self):
        for a in self.alanlar:
            self.assertTrue(a["name"].strip())
            if a["verified_status"] != "VERIFIED":
                self.assertIsNone(a["capacity"], a["name"])

    def test_harita_noktalari_listeyle_ayni(self):
        noktalar = oku(VERI / "noktalar.json")
        for ilce, liste in self.ilceler.items():
            self.assertEqual({n[0] for n in noktalar[ilce]}, {a["area_id"] for a in liste}, ilce)


    def test_mahalle_listesi_veriyle_ayni(self):
        for ilce, liste in oku(VERI / "mahalleler.json").items():
            sayilar = {}
            for a in self.ilceler[ilce]:
                ad = a["district"]["neighborhood_name"]
                sayilar[ad] = sayilar.get(ad, 0) + 1
            self.assertEqual(liste, sayilar, ilce)


class SiteTesti(unittest.TestCase):
    def test_cevrimdisi_dosyalar_var(self):
        sw = (SITE / "sw.js").read_text(encoding="utf-8")
        for ad in re.findall(r"'([^']+)'", re.search(r"DOSYALAR = \[(.*?)\]", sw, re.S)[1]):
            self.assertTrue((SITE / ad).exists(), ad)

    def test_guncelleme_indirilen_ilceleri_silmiyor(self):
        sw = (SITE / "sw.js").read_text(encoding="utf-8")
        self.assertIn("const VERI = 'veri-v8';", sw)

    def test_cevirilerde_eksik_metin_yok(self):
        metin = (SITE / "metin.js").read_text(encoding="utf-8")
        tr, en = re.split(r"\n  en: ?\{", metin, maxsplit=1)
        for ad in set(re.findall(r'data-t[ahp]?="(\w+)"', (SITE / "index.html").read_text(encoding="utf-8"))):
            for dil in (tr, en):
                self.assertRegex(dil, rf"\b{ad}: '", ad)

    def test_belge_baglantilari_calisiyor(self):
        for md in KOK.rglob("*.md"):
            for ad in re.findall(r"\]\((?!https?:|#)([^)#]+)", md.read_text(encoding="utf-8")):
                self.assertTrue((md.parent / ad).exists(), f"{md.name}: {ad}")


if __name__ == "__main__":
    unittest.main()
