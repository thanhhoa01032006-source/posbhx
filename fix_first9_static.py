import json,os

root=r"D:\BHX"
path=os.path.join(root,"assets","js","static-products.js")
with open(path,"r",encoding="utf-8") as f:
    text=f.read()
prefix="window.STATIC_PRODUCTS = "
products=json.loads(text[len(prefix):-1])
for p in products[:9]:
    barcode=p["barcode"]
    candidates=[x for x in os.listdir(os.path.join(root,"assets","images")) if x.startswith(barcode+".")]
    if candidates:
        p["image"]="assets/images/"+candidates[0]
with open(path,"w",encoding="utf-8") as f:
    f.write(prefix+json.dumps(products,ensure_ascii=False,separators=(",",":"))+";")
