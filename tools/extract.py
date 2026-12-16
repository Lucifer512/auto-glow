import re,json,glob,os,html
NEW_WHY=("At Auto Glow, we believe professional car care should be as convenient as it is exceptional. We bring our fully equipped mobile detailing service directly to your home or office, eliminating the need for drop-offs or unnecessary waiting. With professional-grade products, attention to detail, and a commitment to quality workmanship, we make it easier to keep your vehicle looking its best. From routine hand washes and complete interior and exterior detailing to professional paint correction and ceramic coatings, Auto Glow delivers a higher standard of vehicle care throughout Greater Houston.")
def clean(s): return html.unescape(re.sub(r'\s+',' ',re.sub(r'<[^>]+>','',s))).strip()
pages={}
for f in sorted(glob.glob("scrape/pages/*.html")):
    h=open(f).read(); slug=os.path.basename(f)[:-5]
    m=re.search(r'<main.*?</main>',h,re.S); main=m.group(0) if m else h
    main=re.sub(r'<script.*?</script>','',main,flags=re.S)
    blocks=[]
    for tag,body in re.findall(r'<(h[1-4]|p|li|summary)[^>]*>(.*?)</\1>',main,re.S):
        t=clean(body)
        if t: blocks.append({"t":tag,"x":t})
    imgs=re.findall(r'<img[^>]*src="\./(img/[^"]+)"[^>]*alt="([^"]*)"',main)
    pages[slug]={"title":clean(re.search(r'<title>(.*?)</title>',h,re.S).group(1)),
      "desc":(re.search(r'name="description" content="([^"]*)"',h) or [0,""])[1],
      "blocks":blocks,"images":[{"src":s,"alt":a} for s,a in imgs]}
# content edits
def drop(slug,pred):
    b=pages[slug]["blocks"]; n=len(b); pages[slug]["blocks"]=[x for x in b if not pred(x)]; return n-len(pages[slug]["blocks"])
log={}
log["tap_removed"]=drop("services",lambda x:x["x"].startswith("Tap a service"))
# find hand-wash block on mobile-car-wash
b=pages["mobile-car-wash"]["blocks"]
i=[k for k,x in enumerate(b) if "HAND WASH THAT COMES" in x["x"].upper()]
log["handwash_idx"]=i
if i:
    j=i[0]; end=j+1
    while end<len(b) and b[end]["t"]=="p": end+=1
    log["handwash_removed"]=[x["x"][:60] for x in b[j:end]]
    del b[j:end]
# why section
for slug,p in pages.items():
    bl=p["blocks"]
    for k,x in enumerate(bl):
        if x["x"].lower().startswith("why houston drivers book"):
            e=k+1
            while e<len(bl) and bl[e]["t"]=="p": e+=1
            bl[k:e]=[{"t":"h2","x":"WHY HOUSTON DRIVERS CHOOSE AUTO GLOW"},{"t":"p","x":NEW_WHY}]
            log.setdefault("why_replaced",[]).append(slug); break
biz={"name":"Auto Glow Mobile Carwash & Detail","phone":"(346) 208-2790","tel":"+13462082790","email":"autoglowmobilewash@gmail.com","hours":"Open 7 days, 9 AM to 5 PM","rating":"4.8 stars from 25 Google reviews","domain":"https://www.autoglowmobilecarwashdetail.com/","prices":{"Basic Wash":125,"Full Detail":199}}
json.dump({"business":biz,"pages":pages},open("scrape/content.json","w"),indent=1,ensure_ascii=False)
print(log,len(pages))
