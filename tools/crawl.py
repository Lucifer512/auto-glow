import re,sys,os,urllib.request,urllib.parse
B="https://autoglow1.github.io/auto-glow-site/"
out=sys.argv[1]
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"Mozilla/5.0"})).read()
seen={};q=[B]
while q:
    u=q.pop()
    if u in seen: continue
    try: h=get(u).decode("utf8")
    except Exception as e: print("ERR",u,e); continue
    seen[u]=h
    for l in re.findall(r'href="([^"#]+)"',h):
        n=urllib.parse.urljoin(u,l)
        if n.startswith(B) and not re.search(r'\.(css|png|jpg|ico|woff2|xml|txt)$',n) and n not in seen: q.append(n)
for u,h in seen.items():
    p=u[len(B):].strip("/") or "home"
    f=os.path.join(out,"pages",p.replace("/","__")+".html"); open(f,"w").write(h)
print(len(seen),"pages")
imgs=set()
for h in seen.values(): imgs|=set(re.findall(r'(?:src|srcset|content)="[^"]*?(?:\./)?(img/[\w.-]+\.\w+)',h)); imgs|=set(re.findall(r'(img/[\w.-]+\.(?:jpg|png|webp))',h))
for f in ["favicon.png","style.css","fonts/orbitron-latin-700-normal.woff2"]: imgs.add(f)
for i in sorted(imgs):
    d=os.path.join(out,i if i.startswith("img/") else ("fonts/"+os.path.basename(i) if i.startswith("fonts") else os.path.basename(i)))
    try: open(d,"wb").write(get(B+i))
    except Exception as e: print("ERR",i,e)
print(len(imgs),"assets")
