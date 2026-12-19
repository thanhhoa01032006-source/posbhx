import os,re,json,unicodedata
from difflib import SequenceMatcher

root=r"D:\BHX"
with open(os.path.join(root,"seed_75_bhx.php"),"r",encoding="utf-8-sig") as f:
    text=f.read()

items=re.findall(r"\['([^']+)','([^']+)','([0-9]{13})',([0-9]+),'([^']+)',([0-9]+),([0-9]+)\]",text)

def norm(s):
    s=unicodedata.normalize("NFKD",s)
    s="".join(c for c in s if not unicodedata.combining(c)).lower()
    s=s.replace("đ","d").replace("Đ","D")
    s=re.sub(r"[^a-z0-9]+"," ",s)
    return " ".join(s.split())

files=[x for x in os.listdir(os.path.join(root,"images")) if x.lower().endswith((".jpg",".jpeg",".png",".webp"))]
mapping={}
for i,item in enumerate(items,1):
    name=item[0]
    candidates=sorted(((SequenceMatcher(None,norm(name),norm(os.path.splitext(x)[0])).ratio(),x) for x in files),reverse=True)
    mapping[item[2]]={"index":i,"name":name,"top":candidates[:5],"barcode":item[2]}

with open(os.path.join(root,"image_mapping_report.json"),"w",encoding="utf-8") as f:
    json.dump(mapping,f,ensure_ascii=False,indent=2)
