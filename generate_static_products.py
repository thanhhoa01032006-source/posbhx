import os,re,json,shutil

root=r"D:\BHX"
seed=os.path.join(root,"seed_75_bhx.php")
with open(seed,"r",encoding="utf-8-sig") as f:
    text=f.read()
items=re.findall(r"\['([^']+)','([^']+)','([0-9]{13})',([0-9]+),'([^']+)',([0-9]+),([0-9]+)\]",text)

mapping={
"8935000002001":"5-tui-gao-thom-lai-5kg.webp",
"8935000002002":"gao-deo-thom-gao-oi-tui-2kg.webp",
"8935000002003":"gao-ngon-bach-hoa-xanh-tui-5kg.webp",
"8935000002004":"nuoc-tinh-khiet-aquafina-500ml.jpg",
"8935000002005":"nuoc-khoang-la-vie-500ml.webp",
"8935000002006":"Nước suối Satori 350ml.jpg",
"8935000002007":"coca-cola-zero-1-5-lit.webp",
"8935000002008":"thung-24-lon-nuoc-ngot-pepsi-khong-calo-320ml-202405140932301660.webp",
"8935000002009":"nuoc-ngot-sprite-sleek-330ml.webp",
"8935000002010":"nuoc-c2-tra-xanh-huong-chanh-500-ml.webp",
"8935000002011":"Nước suối number one 500ml.jpg",
"8935000002012":"loc-6-chai-nuoc-tang-luc-sting-huong-dau-500ml.webp",
"8935000002013":"thung-24-lon-nuoc-tang-luc-redbull-thai-kem-va-vitamin-250ml.webp",
"8935000002014":"thung-12-chai-tra-chanh-tea-plus-yuzu-1-lit.webp",
"8935000002015":"thuc-uong-dd-milo-115ml-4.webp",
"8935000002016":"sua-tuoi-tiet-trung-co-duong-th-true-milk-bich-220ml.webp",
"8935000002017":"sua-dinh-duong-co-duong-vinamilk-bich-220ml.webp",
"8935000002018":"sua-dac-co-duong-ong-tho-do-tuyp-165g.webp",
"8935000002019":"loc-4-hop-sua-chua-it-duong-th-true-yogurt-100g-202202162221051862.webp",
"8935000002020":"Lốc 5 chai sửa lên men Yakult.jpg",
"8935000002021":"loc-4-hop-sua-chua-it-duong-th-true-yogurt-100g-202202162221051862.webp",
"8935000002022":"mi-khoai-tay-omachi-tom-chua-cay-thai-ly-66g-202209201008403236.webp",
"8935000002023":"Mì Hảo Hảo vị tôm chua cay gói 75g.webp",
"8935000002024":"mi-kokomi-tom-chua-cay-chanh-ot-goi-75g_202604010932376349.webp",
"8935000002025":"mi-ly-modern-lau-thai-tom-65g_202511211137157691.webp",
"8935000002026":"pho-bo-vifon-goi-90g-co-goi-thit-that_202508211334203532.webp",
"8935000002027":"nuoc-mam-nam-ngu-phu-quoc-dam-dac-32-do-dam-chai-500ml_202608151114475312.webp",
"8935000002028":"nuoc-mam-lien-thanh-nhan-bac-600ml_202512021007571989.webp",
"8935000002029":"tuong-ot-cholimex-chai-270g-202202161408159721.webp",
"8935000002030":"tuong-ot-chinsu-chai-500g-202202161409526384.webp",
"8935000002031":"knorr-hat-nem-tt-xo-t-bo-sung-vita-400g-16-goi_202608241007035712.webp",
"8935000002032":"bot-ngot-ajinomoto-hat-lon-goi-454g_202511031327519972.webp",
"8935000002033":"duong-vang-thien-nhien-bien-hoa-goi-1kg_202611181606382906.webp",
"8935000002034":"muoi-tinh-say-bo-sung-i-ot-sosal-group-goi-1kg-202202160850504901.webp",
"8935000002035":"nuoc-mam-lien-thanh-nhan-bac-600ml_202512021007571989.webp",
"8935000002036":"ngu-coc-vinacafe-bich-25g-20goi_202609231507314534.webp",
"8935000002037":"bot-ngu-coc-an-kieng-viet-dai-goi-525g_202606161112216416.webp",
"8935000002038":"yen-mach-nguyen-chat-yumfood-hu-800g-202010122210485418.webp",
"8935000002039":"Bánh quy nhân kem vani Oreo gói 105g.webp",
"8935000002040":"banh-choco-pie-6p-180g_202609211106594035.webp",
"8935000002041":"banh-cracker-vi-rau-afc-dinh-duong-hop-172g-202407041549243018.webp",
"8935000002042":"keo-mem-huong-trai-cay-alpenliebe-2chew-goi-875g-202211171130397017.webp",
"8935000002043":"keo-ngam-khong-duong-mentos-huong-dao-bac-ha-hu-175g_202609041502446573.webp",
"8935000002044":"thung-12-chai-tra-chanh-tea-plus-yuzu-1-lit.webp",
"8935000002045":"tra-cozy-huong-dao-hop-50g-25-goi-x-2g-202303141613452348.webp",
"8935000002046":"ca-phe-g7-3-in-1-bich-50-sachets-16g_202607141402022251.webp",
"8935000002047":"ca-phe-sua-highlands-235ml-202202251722410625.webp",
"8935000002048":"nuoc-giat-omo-matic-cua-truoc-huong-oai-huong-thu-thai-tui-21kg_202512150952147118.webp",
"8935000002049":"nuoc-giat-ariel-matic-cua-truoc-bung-toa-dam-me-305kg_202603061314595420.webp",
"8935000002050":"nuoc-rua-chen-sunlight-matcha-tra-nhat-tui-21kg_202608171328297375.webp",
"8935000002051":"nuoc-xa-vai-comfort-hoa-trang-tinh-khoi-tui-23-lit_202604171149005846.webp",
"8935000002052":"nuoc-xa-vai-gift-huong-nuoc-hoa-dreamy-tui-32kg_202610291252086448.webp",
"8935000002053":"nuoc-rua-tay-lifebuoy-bac-bao-ve-chai-450g_202606081421112358.webp",
"8935000002054":"sua-tam-dove-huong-hoa-ngot-ngao-hoa-anh-dao-500ml_202609141543549884.webp",
"8935000002055":"Dầu gội hương nước hoa Romano Classic tóc chắc khoẻ 180g.webp",
"8935000002056":"kem-danh-rang-p-s-muoi-hong-va-hoa-cuc-230g_202606171518375120.webp",
"8935000002057":"bo-ban-chai-danh-rang-va-kem-danh-rang-colgate-maxfresh-tinh-chat-than-tre-225g_202606181118200609.webp",
"8935000002058":"bo-dao-cao-gillette-vector-3-1-can-6-luoi-clone_202601291527530958.webp",
"8935000002059":"nuoc-xa-cho-be-comfort-voi-cong-thuc-rieng-diu-nhe-cho-da-nhay-cam-10-goix20ml-202407091448459704.webp",
"8935000002060":"Băng vệ sinh Diana Super Night 4 miếng.webp",
"8935000002061":"10-cuon-giay-ve-sinh-bless-you-a-la-vie-2-lop-202202161537441980.webp",
"8935000002062":"10-goi-khan-giay-bo-tui-pulppy-3-lop-10-to-202401121601320680.webp",
"8935000002063":"vi-4-vien-pin-tieu-aaa-panasonic-alkaline-lr03t-4bpkv-lr03t-4b-v-202012231440164877.webp",
"8935000002064":"thit-dui-heo-1kg_202601080926167241.webp",
"8935000002065":"ba-chi-bo-my-hot-pot-an-gia-food-goi-250g_202510021313330791.webp",
"8935000002066":"ca-basa-phi-le-1kg_202506211128510969.webp",
}

assets=os.path.join(root,"assets","images")
os.makedirs(assets,exist_ok=True)
static=[]
for i,item in enumerate(items,1):
    name,cat,barcode,price,unit,stock,min=[item[0],item[1],item[2],int(item[3]),item[4],int(item[5]),int(item[6])]
    source=mapping.get(barcode)
    image="assets/images/default.svg"
    if source:
        src=os.path.join(root,"images",source)
        if os.path.isfile(src):
            ext=os.path.splitext(src)[1].lower()
            dst=os.path.join(assets,barcode+ext)
            shutil.copy2(src,dst)
            image="assets/images/"+barcode+ext
    static.append({"id":i,"barcode":barcode,"name":name,"category":cat,"price":price,"stock":stock,"min":min,"unit":unit,"status":"Đang bán","image":image})

out=os.path.join(root,"assets","js","static-products.js")
with open(out,"w",encoding="utf-8") as f:
    f.write("window.STATIC_PRODUCTS = "+json.dumps(static,ensure_ascii=False,separators=(",",":"))+";")

print(len(items),sum(x["image"]!="assets/images/default.svg" for x in static))
