import re,json
root=r"D:\BHX"
with open(root+r"\seed_75_bhx.php","r",encoding="utf-8-sig") as f:
    text=f.read()
seed=re.findall(r"\['([^']+)','([^']+)','([0-9]{13})',([0-9]+),'([^']+)',([0-9]+),([0-9]+)\]",text)
with open(root+r"\assets\js\static-products.js","r",encoding="utf-8") as f:
    static=f.read()
prefix="window.STATIC_PRODUCTS = "
products=json.loads(static[len(prefix):-1])
for i,(s,p) in enumerate(zip(seed,products),1):
    if s[0]!=p["name"] or s[2]!=p["barcode"]:
        print("MISMATCH",i,s[0],p["name"],s[2],p["barcode"])
print("products",len(seed),len(products),"default",sum(p["image"].endswith("default.svg") for p in products))
