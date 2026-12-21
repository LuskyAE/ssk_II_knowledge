"""Vygeneruje dátový JS balík a samostatný offline HTML súbor."""
import json,re
from pathlib import Path
p=Path(__file__).resolve().parent
# Add only reviewed v2 chapters here. Legacy JSON files in the GitHub repo are ignored.
enabled = ("01_video_standardy.json", "02_frame_rate.json", "03_aspect_ratio.json", "04_kompresia.json", "05_formaty_kontajnery.json", "06_farebne_modely.json", "07_sdr_hdr.json", "08_scenar.json", "09_filmove_zabery.json", "10_techniky_strihu.json", "11_filmova_montaz.json", "12_kamery.json")
topics=[json.loads((p/"data"/name).read_text(encoding="utf-8")) for name in enabled]
assert len({t["id"] for t in topics})==len(topics)
assert all(t["version"].startswith("2.") for t in topics)
assert topics
assert len({q["id"] for t in topics for q in t["questions"]})==sum(len(t["questions"]) for t in topics)
for t in topics:
    assert len({q["id"] for q in t["questions"]})==len(t["questions"])
    assert len([q for q in t["questions"] if q["category"]=="master"])==5
    for q in t["questions"]:
        assert len(q["answers"])==4 and len(set(q["answers"]))==4 and 0<=q["correct"]<4
bundle="window.SSK_TOPICS = "+json.dumps(topics,ensure_ascii=False,indent=2).replace("</","<\\/")+";\n"
(p/"data/topics.js").write_text(bundle,encoding="utf-8")
html=(p/"index.html").read_text(encoding="utf-8")
html=html.replace('<link rel="stylesheet" href="style.css">','<style>\n'+(p/"style.css").read_text(encoding="utf-8")+'\n</style>')
html=html.replace('  <script defer src="data/topics.js"></script>\n  <script defer src="app.js"></script>','')
html=html.replace('</body>','<script>\n'+bundle+'\n'+(p/"app.js").read_text(encoding="utf-8")+'\n</script>\n</body>')
out=p.parent/"deliverables"/"SSK_II_Knowledge_v2.0.12_Temy_01_12.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html,encoding="utf-8")
print(out)
