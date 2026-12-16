import json,re
src=json.load(open("scrape/content.json"))["pages"]
out={}
for slug,p in src.items():
    if slug=="home": continue
    b=[];i=0;bl=p["blocks"]
    while i<len(bl):
        x=bl[i]
        if x["x"].startswith("★★★★★"): i+=1; continue
        if x["t"]=="h2" and x["x"]=="Ready for a clean car?":
            i+=1
            while i<len(bl) and bl[i]["t"]=="p": i+=1
            continue
        b.append([x["t"],x["x"]]); i+=1
    out[slug]={"title":p["title"],"desc":p["desc"],"blocks":b}
json.dump(out,open("web/data/pages.json","w"),ensure_ascii=False,separators=(",",":"))
for s in ["services","pricing","about","contact","book","service-areas","privacy","mobile-car-detailing"]:
    print("==",s)
    for t,x in out[s]["blocks"][:40]: print(t,x[:90])
