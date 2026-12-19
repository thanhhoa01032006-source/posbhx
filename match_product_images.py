import os,re,json,unicodedata
from difflib import SequenceMatcher

root=r"D:\BHX"
seed=os.path.join(root,"seed_75_bhx.php")
with open(seed,"r",encoding="utf-8-sig") as f:
    text=f.read()

items=re.findall(r"\['([^']+)','([^']+)','([0-9]{13})',([0-9]+),'([^']+)',([0-9]+),([0-9]+)\]",text)

def norm(s):
    s=unicodedata.normalize("NFKD",s)
    s="".join(c for c in s if not unicodedata.combining(c)).lower()
    s=s.replace("đ","d").replace("Đ","D")
    s=re.sub(r"[^a-z0-9]+"," ",s)
    return " ".join(s.split())

images=os.listdir(os.path.join(root,"images"))
image_files=[x for x in images if x.lower().endswith((".jpg",".jpeg",".png",".webp"))]

for i,item in enumerate(items,1):
    name=item[0]
    candidates=[]
    for img in image_files:
        stem=os.path.splitext(img)[0]
        score=SequenceMatcher(None,norm(name),norm(stem)).ratio()
        candidates.append((score,img))
    candidates.sort(reverse=True)
    safe=name.encode("utf-8","backslashreplace").decode("ascii","ignore")
    print(f"{i:02d}\t{safe}\t{candidates[:3]}")
