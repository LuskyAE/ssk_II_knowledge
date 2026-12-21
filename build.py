"""Vygeneruje dátový JS balík a samostatný offline HTML súbor."""
import json,re
from pathlib import Path
p=Path(__file__).resolve().parent
topics=[json.loads(f.read_text(encoding="utf-8")) for f in sorted((p/"data").glob("*.json"))]
assert topics
for t in topics:
    assert len({q["id"] for q in t["questions"]})==len(t["questions"])
    for q in t["questions"]:
        assert len(q["answers"])==4 and len(set(q["answers"]))==4 and 0<=q["correct"]<4
bundle="window.SSK_TOPICS = "+json.dumps(topics,ensure_ascii=False,indent=2).replace("</","<\\/")+";\n"
(p/"data/topics.js").write_text(bundle,encoding="utf-8")
html=(p/"index.html").read_text(encoding="utf-8")
html=html.replace('<link rel="stylesheet" href="style.css">','<style>\n'+(p/"style.css").read_text(encoding="utf-8")+'\n</style>')
html=html.replace('  <script defer src="data/topics.js"></script>\n  <script defer src="app.js"></script>','')
html=html.replace('</body>','<script>\n'+bundle+'\n'+(p/"app.js").read_text(encoding="utf-8")+'\n</script>\n</body>')
out=p.parent/"deliverables"/"SSK_II_Knowledge_v2.0_pilot.html"
out.parent.mkdir(exist_ok=True)
out.write_text(html,encoding="utf-8")
print(out)
