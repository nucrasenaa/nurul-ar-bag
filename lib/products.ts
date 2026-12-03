export type ProductCategory = 'shoulder' | 'backpack' | 'all' | 'anello' | 'utility';

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  color: string;
  image: string;
  source: string;
  category: ProductCategory;
};

export const products: Product[] = [
  {
    "id": "CDS32934489",
    "name": "กระเป๋าสะพายยูนิเซ็กส์ Ninon Tote",
    "brand": "A.P.C.",
    "price": 10900,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3293/APC-UTOTENINONFW26BKTU-CDS32934489-1.webp",
    "source": "https://www.central.co.th/th/apc-unisex-tote-bag-ninon-grcds2609210005",
    "category": "shoulder"
  },
  {
    "id": "CDS27478448",
    "name": "กระเป๋าโท้ทยูนิเซ็กส์ Ninon PS26 สี Cab Camel",
    "brand": "A.P.C.",
    "price": 10900,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2747/APC-UNISEXTOTENINONPS26CABCAMEL-CDS27478448-1.webp",
    "source": "https://www.central.co.th/th/a-p-c-unisex-tote-ninon-ps26-cab-camel-cds27478448",
    "category": "shoulder"
  },
  {
    "id": "CDS22388964",
    "name": "กระเป๋าสะพายไหล่ผู้หญิง Brocle สี Nubuck Brown",
    "brand": "OSOI",
    "price": 12490,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2238/osoi-shoulderbroclenubuckbrown-CDS22388964-1.webp",
    "source": "https://www.central.co.th/th/osoi-women-shoulder-bag-brocle-nubuck-brown-cds22388964",
    "category": "shoulder"
  },
  {
    "id": "MKP1093135824",
    "name": "กระเป๋าสะพายข้างรุ่น Bleecker Bucket Bag 21 สีดำ",
    "brand": "COACH",
    "price": 14500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-BLEECKERBUCKETBAG21BLACK-MKP1093135824-1.webp",
    "source": "https://www.central.co.th/th/coach-bleecker-bucket-bag-21-black-mkp1093135824",
    "category": "shoulder"
  },
  {
    "id": "MKP1093255841",
    "name": "กระเป่าสะพาย THE SCENE MEDIUM SHOULDER BAG สี BLACK",
    "brand": "MARC JACOBS",
    "price": 23500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARCJACOBS-SHOLDERBAGTHESCENEMEDIUMSHOULDERBAGBLACK-MKP1093255841-1.webp",
    "source": "https://www.central.co.th/th/marc-jacobs-sholder-bag-the-scene-medium-shoulder-bag-black-mkp1093255841",
    "category": "shoulder"
  },
  {
    "id": "MKP2007917",
    "name": "กระเป๋าสะพายไหล่รุ่น Swing Zip สีดำ",
    "brand": "COACH",
    "price": 19500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP2007/COACH-SwingZipBlack-MKP2007917-1.webp",
    "source": "https://www.central.co.th/th/coach-swing-zip-black-mkp2007917",
    "category": "shoulder"
  },
  {
    "id": "MKP1093288669",
    "name": "กระเป๋าสะพายข้างรุ่น Tabby Chain Crossbody Bag 19 With Quilting สีดำ",
    "brand": "COACH",
    "price": 15900,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-TABBYCHAINCROSSBODYBAG19WITHQUILTINGBLACK-MKP1093288669-1.webp",
    "source": "https://www.central.co.th/th/coach-tabby-chain-crossbody-bag-19-with-quilting-black-mkp1093288669",
    "category": "shoulder"
  },
  {
    "id": "CDS33072951",
    "name": "กระเป๋าดัฟเฟิล Matin Utility",
    "brand": "MATIN KIM",
    "price": 3890,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3307/MATINKIM-MATINUTILITYSQDUFFELBAGBB-CDS33072951-1.webp",
    "source": "https://www.central.co.th/th/matinkim-matin-utility-square-duffel-bag-grcds2609290064",
    "category": "shoulder"
  },
  {
    "id": "CDS31601641",
    "name": "กระเป๋าสะพาย Belted Volunn Mid Bucket สีดำ",
    "brand": "MATIN KIM",
    "price": 4390,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3160/MATINKIM-BELTEDVOLUNNMIDBUCKETBB-CDS31601641-1.webp",
    "source": "https://www.central.co.th/th/matinkim-belted-volunn-mid-bucket-bag-black-cds31601641",
    "category": "shoulder"
  },
  {
    "id": "MKP1093135828",
    "name": "กระเป๋าสะพายข้างรุ่น Tabby Chain Crossbody Bag 19 สีขาว",
    "brand": "COACH",
    "price": 13500,
    "color": "ขาว",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-TABBYCHAINCROSSBODYBAG19WHITE-MKP1093135828-1.webp",
    "source": "https://www.central.co.th/th/coach-tabby-chain-crossbody-bag-19-white-mkp1093135828",
    "category": "shoulder"
  },
  {
    "id": "CDS33073255",
    "name": "กระเป๋าสะพายไหล่ Side Buckle Biker",
    "brand": "MATIN KIM",
    "price": 4190,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3307/MATINKIM-SIDEBUCKLEBIKERSHLDRBAGBB-CDS33073255-1.webp",
    "source": "https://www.central.co.th/th/matinkim-side-buckle-biker-shoulder-bag-grcds2609290067",
    "category": "shoulder"
  },
  {
    "id": "MKP1093271468",
    "name": "กระเป๋าสะพายข้าง/กระเป๋าสะพายไหล่รุ่น Twin Turnlock Waverly Bag น้ำตาล",
    "brand": "COACH",
    "price": 14500,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-TWINTURNLOCKWAVERLYBAGBROWN-MKP1093271468-1.webp",
    "source": "https://www.central.co.th/th/coach-twin-turnlock-waverly-bag-mkp1093271468",
    "category": "shoulder"
  },
  {
    "id": "CDS33072982",
    "name": "กระเป๋าสะพาย Multi-Pocket Lite",
    "brand": "MATIN KIM",
    "price": 3690,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3307/MATINKIM-MULTIPOCKETLITECROSSBAGBB-CDS33072982-1.webp",
    "source": "https://www.central.co.th/th/matinkim-multi-pocket-lite-cross-bag-grcds2609290065",
    "category": "shoulder"
  },
  {
    "id": "CDS32934502",
    "name": "กระเป๋าสะพายยูนิเซ็กส์ Ninon Small Tote",
    "brand": "A.P.C.",
    "price": 7900,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3293/APC-UTOTENINONSFW26BKTU-CDS32934502-1.webp",
    "source": "https://www.central.co.th/th/apc-unisex-tote-bag-ninon-small-grcds2609210006",
    "category": "shoulder"
  },
  {
    "id": "MKP1093406291",
    "name": "กระเป่าสะพาย THE SCENE MEDIUM SHOULDER BAG IN SUEDE สี COPPER",
    "brand": "MARC JACOBS",
    "price": 23500,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARCJACOBS-SHOLDERBAGTHESCENEMEDIUMSHOULDERBAGINSUEDECOPPER-MKP1093406291-1.webp",
    "source": "https://www.central.co.th/th/marc-jacobs-sholder-bag-the-scene-medium-shoulder-bag-in-suede-copper-mkp1093406291",
    "category": "shoulder"
  },
  {
    "id": "MKP1093288670",
    "name": "กระเป๋าสะพายไหล่รุ่น Brooklyn Shoulder Bag 39 สีน้ำตาล",
    "brand": "COACH",
    "price": 23500,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-BROOKLYNSHOULDERBAG39BROWN-MKP1093288670-1.webp",
    "source": "https://www.central.co.th/th/coach-brooklyn-shoulder-bag-39-brown-mkp1093288670",
    "category": "shoulder"
  },
  {
    "id": "MKP1093257320",
    "name": "กระเป๋า Infinitude Bag สีโอ๊ต ขนาดกลาง",
    "brand": "PIPATCHARA",
    "price": 22900,
    "color": "",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/PIPATCHARA-INFINITUDEBAGOATMEDIUM-MKP1093257320-1.webp",
    "source": "https://www.central.co.th/th/pipatchara-infinitude-bag-oat-medium-mkp1093257320",
    "category": "shoulder"
  },
  {
    "id": "MKP1093257318",
    "name": "กระเป๋า Infinitude Bag สีพีโอนี่ ขนาดกลาง",
    "brand": "PIPATCHARA",
    "price": 22900,
    "color": "ชมพู",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/PIPATCHARA-INFINITUDEBAGPEONYMEDIUM-MKP1093257318-1.webp",
    "source": "https://www.central.co.th/th/pipatchara-infinitude-bag-peony-medium-mkp1093257318",
    "category": "shoulder"
  },
  {
    "id": "MKP1093271461",
    "name": "กระเป๋าสะพายข้าง/กระเป๋าสะพายไหล่รุ่น Waverly Bag In Signature Canvas ครีม",
    "brand": "COACH",
    "price": 12500,
    "color": "เบจ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-WAVERLYBAGINSIGNATURECANVASBEIGE-MKP1093271461-1.webp",
    "source": "https://www.central.co.th/th/coach-waverly-bag-in-signature-canvas-mkp1093271461",
    "category": "shoulder"
  },
  {
    "id": "CDS25566857",
    "name": "กระเป๋าสะพาย Sporty Tote Bag",
    "brand": "MATIN KIM",
    "price": 3990,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2556/MATINKIM-SPORTYTOTEBAG-CDS25566857-1.webp",
    "source": "https://www.central.co.th/th/matinkim-sporty-tote-bag-grcds2510270046",
    "category": "shoulder"
  },
  {
    "id": "CDS30918597",
    "name": "กระเป๋าเป้ Matin Pocket Utility Small Back Pack",
    "brand": "MATIN KIM",
    "price": 4690,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3091/MATINKIM-POCKETUTILSMALLBACKPACKBB-CDS30918597-1.webp",
    "source": "https://www.central.co.th/th/matinkim-cds-grcds2607230243",
    "category": "backpack"
  },
  {
    "id": "MKP1938897",
    "name": "EVOSIGHT กระเป๋าเป้สำหรับแล็ปท็อปขนาด 15.6 นิ้ว สีดำ",
    "brand": "SAMSONITE",
    "price": 6000,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1938/SAMSONITE-EVOSIGHTBACKPACKLAPTOP156BLACK-MKP1938897-1.webp",
    "source": "https://www.central.co.th/th/samsonite-evosight-backpack-laptop-156-black-mkp1938897",
    "category": "backpack"
  },
  {
    "id": "CDS33072975",
    "name": "กระเป๋าเป้ Multi-Pocket Lite สีดำ",
    "brand": "MATIN KIM",
    "price": 4190,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3307/MATINKIM-MULTIPOCKETLITEBACKPACKBB-CDS33072975-1.webp",
    "source": "https://www.central.co.th/th/matin-kim-multi-pocket-lite-backpack-black-black-cds33072975",
    "category": "backpack"
  },
  {
    "id": "MKP1093297806",
    "name": "กระเป๋าเป้ Pacsafe รุ่น V 26L Tour Backpack - Black",
    "brand": "PACSAFE",
    "price": 7970,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/PACSAFE-PACSAFEV26LTOURBACKPACKBLACK-MKP1093297806-1.webp",
    "source": "https://www.central.co.th/th/pacsafe-pacsafe-v-26l-tour-backpack-black-mkp1093297806",
    "category": "backpack"
  },
  {
    "id": "MKP1093270523",
    "name": "กระเป๋า UNISEX EVERYTHING BACKPACK M UNIKKO สีแดง",
    "brand": "MARIMEKKO",
    "price": 10900,
    "color": "แดง",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARIMEKKO-REDUNISEXEVERYTHINGBACKPACKMUNIKKO-MKP1093270523-1.webp",
    "source": "https://www.central.co.th/th/marimekko-red-unisex-everything-backpack-m-unikko-mkp1093270523",
    "category": "backpack"
  },
  {
    "id": "MKP1093471713",
    "name": "กระเป๋าเป้/กระเป๋าสะพายหลังรุ่น Path Backpack In Signature Canvas B4/Walnut Black",
    "brand": "COACH",
    "price": 16900,
    "color": "หลากสี",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COACH-PATHBACKPACKINSIGNATURECANVASB4WALNUTBLACK-MKP1093471713-1.webp",
    "source": "https://www.central.co.th/th/coach-path-backpack-in-signature-canvas-b4-walnut-black-mkp1093471713",
    "category": "backpack"
  },
  {
    "id": "MKP2088394",
    "name": "LITE-GEO กระเป๋าเป้น้ำหนักเบาขนาด 14 นิ้ว สีดำ",
    "brand": "SAMSONITE",
    "price": 3500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP2088/SAMSONITE-LITEGEOLITEBACKPACK14BLACK-MKP2088394-1.webp",
    "source": "https://www.central.co.th/th/samsonite-lite-geo-lite-backpack-14-black-mkp2088394",
    "category": "backpack"
  },
  {
    "id": "CDS32934724",
    "name": "กระเป๋าเป้ยูนิเซ็กส์ Treck สี Dark Navy Blue",
    "brand": "A.P.C.",
    "price": 14900,
    "color": "น้ำเงิน",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3293/APC-MBACKPACKTREKPF26NATU-CDS32934724-1.webp",
    "source": "https://www.central.co.th/th/a-p-c-unisex-backpack-treck-dark-navy-blue-cds32934724",
    "category": "backpack"
  },
  {
    "id": "MKP1809362",
    "name": "URBANIX กระเป๋าเป้สะพายหลัง L-สีดำ",
    "brand": "SAMSONITE",
    "price": 8500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1809/SAMSONITE-URBANIXBACKPACKLBLACK-MKP1809362-1.webp",
    "source": "https://www.central.co.th/th/samsonite-urbanix-backpack-l-black-mkp1809362",
    "category": "backpack"
  },
  {
    "id": "MKP1809359",
    "name": "CARMONT กระเป๋าเป้สะพายหลัง-สีดำ",
    "brand": "SAMSONITE",
    "price": 9000,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1809/SAMSONITE-CARMONTBACKPACKBLACK-MKP1809359-1.webp",
    "source": "https://www.central.co.th/th/samsonite-carmont-backpack-black-mkp1809359",
    "category": "backpack"
  },
  {
    "id": "CDS31601733",
    "name": "กระเป๋าเป้ Draw String Ribbon สีดำ",
    "brand": "MATIN KIM",
    "price": 4390,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3160/MATINKIM-DRAWSTRINGRIBBONBACKPACKBB-CDS31601733-1.webp",
    "source": "https://www.central.co.th/th/matinkim-draw-string-ribbon-back-pack-grcds2611130425",
    "category": "backpack"
  },
  {
    "id": "MKP1093164909",
    "name": "กระเป๋ารุ่น WOMEN IKON NYLON SM FLAP BACKPACK สี BLACK",
    "brand": "KARL LAGERFELD",
    "price": 11500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/KARLLAGERFELD-WOMENIKONNYLONSMFLAPBACKPACKBLACK-MKP1093164909-1.webp",
    "source": "https://www.central.co.th/th/karl-lagerfeld-women-ikon-nylon-sm-flap-backpack-black-mkp1093164909",
    "category": "backpack"
  },
  {
    "id": "MKP1929731",
    "name": "กระเป๋าสะพาย THE CAMO PREPPY NYLON BACKPACK สี CAMO MULTI",
    "brand": "MARC JACOBS",
    "price": 12500,
    "color": "หลากสี",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1929/MARCJACOBS-THECAMOPREPPYNYLONBACKPACKCAMOMULTI-MKP1929731-1.webp",
    "source": "https://www.central.co.th/th/marcjacobs-the-camo-preppy-nylon-backpack-camo-multi-mkp1929731",
    "category": "backpack"
  },
  {
    "id": "MKP1093042137",
    "name": "กระเป๋าเป้/กระเป๋าสะพายหลังรุ่น Tilly Quilted Backpack สีดำ",
    "brand": "KATE SPADE NEW YORK",
    "price": 17500,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/KATESPADENEWYORK-TILLYQUILTEDBACKPACKBLACK-MKP1093042137-1.webp",
    "source": "https://www.central.co.th/th/kate-spade-new-york-tilly-quilted-backpack-black-mkp1093042137",
    "category": "backpack"
  },
  {
    "id": "MKP1093270524",
    "name": "กระเป๋า UNISEX EVERYTHING BACKPACK L UNIKKO สีแดง",
    "brand": "MARIMEKKO",
    "price": 11900,
    "color": "แดง",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARIMEKKO-REDUNISEXEVERYTHINGBACKPACKLUNIKKO-MKP1093270524-1.webp",
    "source": "https://www.central.co.th/th/marimekko-red-unisex-everything-backpack-l-unikko-mkp1093270524",
    "category": "backpack"
  },
  {
    "id": "MKP2052414",
    "name": "SEGNO 2.0 กระเป๋าเป้สะพายหลังแบบมีล้อ ASR สีดำ",
    "brand": "AMERICAN TOURISTER",
    "price": 5250,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP2052/AMERICANTOURISTER-SEGNO20WHEELBACKPACKASRBLACK-MKP2052414-1.webp",
    "source": "https://www.central.co.th/th/americantourister-segno-20-wheel-backpack-asr-black-mkp2052414",
    "category": "backpack"
  },
  {
    "id": "CDS26032580",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Large รุ่น Seek AGB5088 สีเทาเบจ",
    "brand": "ANELLO",
    "price": 4590,
    "color": "เทา",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2603/ANELLO-UNISEXBACKPACKSIZELARGESEEKAGB5088GREYBEIGE-CDS26032580-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-large-seek-agb5088-grey-beige-cds26032580",
    "category": "backpack"
  },
  {
    "id": "MKP2033231",
    "name": "กระเป๋าเป้ SEGNO 2.0 Backpack 1 ASR สีดำ",
    "brand": "AMERICAN TOURISTER",
    "price": 3250,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP2033/AMERICANTOURISTER-SEGNO20BACKPACK1ASRBLACK-MKP2033231-1.webp",
    "source": "https://www.central.co.th/th/americantourister-segno-20-backpack-1-asr-black-mkp2033231",
    "category": "backpack"
  },
  {
    "id": "MKP1093299450",
    "name": "WorkAway Backpack - สีน้ำตาล",
    "brand": "COVECLUB.CO",
    "price": 6580,
    "color": "",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/COVETHAILAND-WORKAWAYBACKPACKASHBROWN-MKP1093299450-1.webp",
    "source": "https://www.central.co.th/th/cove-thailand-workaway-backpack-ash-brown-mkp1093299450",
    "category": "backpack"
  },
  {
    "id": "CDS33104225",
    "name": "กระเป๋าเป้ยูนิเซ็กส์ Winterized Heritage Eugene 2.0 20 ลิตร รุ่น IH7955-010 สี Black/Black/White",
    "brand": "NIKE",
    "price": 2400,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3310/NIKE-UHERTGEEUGENEWNTRDBKF-CDS33104225-1.webp",
    "source": "https://www.central.co.th/th/nike-unisex-backpack-winterized-heritage-eugene-2-0-20l-ih7955-010-black-black-white-cds33104225",
    "category": "backpack"
  },
  {
    "id": "CDS23692985",
    "name": "กระเป๋าโท้ทยูนิเซ็กส์ Ninon สี IAI Indigo",
    "brand": "A.P.C.",
    "price": 10900,
    "color": "น้ำเงิน",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2369/APC-UNISEXTOTEBAGNINONIAIINDIGO-CDS23692985-1.webp",
    "source": "https://www.central.co.th/th/apc-unisex-tote-bag-ninon-iai-indigo-cds23692985",
    "category": "all"
  },
  {
    "id": "CDS33377292",
    "name": "กระเป๋าโท้ทยูนิเซ็กส์ Ninon สีน้ำตาล",
    "brand": "A.P.C.",
    "price": 10900,
    "color": "น้ำตาล",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3337/APC-UTOTENINONFW26BRTU-CDS33377292-1.webp",
    "source": "https://www.central.co.th/th/a-p-c-unisex-tote-bag-ninon-brown-cds33377292",
    "category": "all"
  },
  {
    "id": "MKP2005014",
    "name": "กระเป๋าสะพายผู้หญิง รุ่น Small Soft Bayswater สี Night Sky",
    "brand": "MULBERRY",
    "price": 64000,
    "color": "น้ำเงิน",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP2005/Mulberry-WomenSmallSoftBayswaterNightSky-MKP2005014-1.webp",
    "source": "https://www.central.co.th/th/women-small-soft-bayswater-night-sky-grmkppr000177602",
    "category": "all"
  },
  {
    "id": "CDS33377285",
    "name": "กระเป๋าโท้ทยูนิเซ็กส์ Ninon สีดำ",
    "brand": "A.P.C.",
    "price": 7900,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS3337/APC-UTOTENINONSFW26BKTU-CDS33377285-1.webp",
    "source": "https://www.central.co.th/th/apc-unisex-tote-bag-ninon-grcds2610160088",
    "category": "all"
  },
  {
    "id": "MKP1093255839",
    "name": "กระเป๋าโท้ท THE STRIPE MESH LARGE TOTE BAG สี PURPLE MULTI",
    "brand": "MARC JACOBS",
    "price": 19500,
    "color": "ชมพู",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARCJACOBS-TOTEBAGTHESTRIPEMESHLARGETOTEBAGPURPLEMULTI-MKP1093255839-1.webp",
    "source": "https://www.central.co.th/th/marc-jacobs-tote-bag-the-stripe-mesh-large-tote-bag-purple-multi-mkp1093255839",
    "category": "all"
  },
  {
    "id": "MKP1654595",
    "name": "กระเป๋าโท้ท THE LEATHER LARGE TOTE BAG สี WOLF GREY",
    "brand": "MARC JACOBS",
    "price": 28500,
    "color": "เทา",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1654/MARCJACOBS-THELEATHERLARGETOTEBAGWOLFGREY-MKP1654595-1.webp",
    "source": "https://www.central.co.th/th/marcjacobs-the-leather-large-tote-bag-wolf-grey-mkp1654595",
    "category": "all"
  },
  {
    "id": "MKP1093148702",
    "name": "กระเป๋าโท้ท THE DENIM SUEDE LARGE CARGO TOTE BAG สี DARK WASH INDIGO",
    "brand": "MARC JACOBS",
    "price": 28900,
    "color": "น้ำเงิน",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/MKP1093/MARCJACOBS-THEDENIMSUEDELARGECARGOTOTEBAGDARKWASHINDIGO-MKP1093148702-1.webp",
    "source": "https://www.central.co.th/th/marc-jacobs-the-denim-suede-large-cargo-tote-bag-dark-wash-indigo-mkp1093148702",
    "category": "all"
  },
  {
    "id": "CDS95925899",
    "name": "กระเป๋าเป้สะพายหลัง ไซส์ Regular รุ่น POST ATC1225Z-BE สีเบจ",
    "brand": "ANELLO",
    "price": 2990,
    "color": "เบจ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS9592/BackpackSizeRegularPOSTATC1225ZBEBeige-CDS95925899-1.webp",
    "source": "https://www.central.co.th/th/anello-backpack-size-regular-post-atc1225z-be-beige-cds95925899",
    "category": "anello"
  },
  {
    "id": "CDS95925905",
    "name": "กระเป๋าเป้สะพายหลัง ไซส์ Regular รุ่น POST ATC1225Z-BK สีดำ",
    "brand": "ANELLO",
    "price": 2990,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS9592/BackpackSizeRegularPOSTATC1225ZBKBlack-CDS95925905-1.webp",
    "source": "https://www.central.co.th/th/anello-backpack-size-regular-post-atc1225z-bk-black-cds95925905",
    "category": "anello"
  },
  {
    "id": "CDS26032566",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Seek AGB5087 สีมะกอก",
    "brand": "ANELLO",
    "price": 4190,
    "color": "เขียว",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2603/ANELLO-UNISEXBACKPACKSIZEREGULARSEEKAGB5087OLIVE-CDS26032566-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-seek-agb5087-olive-cds26032566",
    "category": "anello"
  },
  {
    "id": "CDS22475206",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Re:Retro ATB4952 สีเทาเบจ",
    "brand": "ANELLO",
    "price": 3790,
    "color": "เทา",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2247/ANELLO-UNISEXBACKPACKSIZEREGULARRERETROATB4952GREYBEIGE-CDS22475206-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-reretro-atb4952-gray-beige-gray-beige-cds22475206",
    "category": "anello"
  },
  {
    "id": "CDS26032559",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Seek AGB5087 สีเทาเบจ",
    "brand": "ANELLO",
    "price": 4190,
    "color": "เทา",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2603/ANELLO-UNISEXBACKPACKSIZEREGULARSEEKAGB5087GREYBEIGE-CDS26032559-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-seek-agb5087-grey-beige-cds26032559",
    "category": "anello"
  },
  {
    "id": "CDS22475992",
    "name": "กระเป๋าสะพายไหล่ยูนิเซ็กส์ รุ่น Anello X Mustard CD6595B41 สีNatural",
    "brand": "ANELLO",
    "price": 1990,
    "color": "ขาว",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2247/ANELLO-UNISEXSHOULDERBAGANELLOXMUSTARDCD6595B41NATURAL-CDS22475992-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-shoulder-bag-anello-x-mustard-cd6595b41-natural-cds22475992",
    "category": "anello"
  },
  {
    "id": "CDS95926124",
    "name": "กระเป๋าสะพายไหล่ ไซส์ Mini รุ่น MONET ATM0105Z-BE สีเบจ",
    "brand": "ANELLO",
    "price": 1990,
    "color": "เบจ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS9592/ShoulderBagsSizeMiniMONETATM0105ZBEBeige-CDS95926124-1.webp",
    "source": "https://www.central.co.th/th/anello-shoulder-bags-size-mini-monet-atm0105z-be-beige-cds95926124",
    "category": "anello"
  },
  {
    "id": "CDS24734103",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น ALF AIY0135 สีดำ",
    "brand": "ANELLO",
    "price": 3990,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2473/ANELLO-UNISEXBACKPACKSIZEREGULARALFAIY0135BLACK-CDS24734103-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-alf-aiy0135-black-black-cds24734103",
    "category": "anello"
  },
  {
    "id": "CDS27630068",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Share CD6595H7 สีงาช้าง",
    "brand": "ANELLO",
    "price": 3690,
    "color": "ขาว",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2763/ANELLO-UNISEXBACKPACKSIZEREGULARSHARECD6595H7IVORY-CDS27630068-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-share-cd6595h7-ivory-cds27630068",
    "category": "anello"
  },
  {
    "id": "CDS27630044",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Share CD6595H7 สีดำ",
    "brand": "ANELLO",
    "price": 3690,
    "color": "ดำ",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2763/ANELLO-UNISEXBACKPACKSIZEREGULARSHARECD6595H7BLACK-CDS27630044-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-share-cd6595h7-black-cds27630044",
    "category": "anello"
  },
  {
    "id": "CDS26032429",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Regular รุ่น Atelier CD6595B60 สีน้ำเงินเข้ม",
    "brand": "ANELLO",
    "price": 3690,
    "color": "น้ำเงิน",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2603/ANELLO-UNISEXBACKPACKSIZEREGULARATELIERCD6595B60DARKBLUE-CDS26032429-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-regular-atelier-cd6595b60-dark-blue-cds26032429",
    "category": "anello"
  },
  {
    "id": "CDS24734288",
    "name": "กระเป๋าบอสตันยูนิเซ็กส์ ไซส์ Mini รุ่น Cherish AGB5032 สีเทาเบจ",
    "brand": "ANELLO",
    "price": 2390,
    "color": "เทา",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2473/ANELLO-UNISEXBOSTONBAGSIZEMINICHERISHAGB5032GREYBEIGE-CDS24734288-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-boston-bag-size-mini-cherish-agb5032-grey-beige-cds24734288",
    "category": "anello"
  },
  {
    "id": "CDS26032375",
    "name": "กระเป๋าเป้สะพายหลังยูนิเซ็กส์ ไซส์ Small รุ่น Atelier CD6595B59 สีเบจ",
    "brand": "ANELLO",
    "price": 3290,
    "color": "ขาว",
    "image": "https://assets.central.co.th/file-assets/CDSPIM/web/Image/CDS2603/ANELLO-UNISEXBACKPACKSIZESMALLATELIERCD6595B59BEIGE-CDS26032375-1.webp",
    "source": "https://www.central.co.th/th/anello-unisex-backpack-size-small-atelier-cd6595b59-beige-cds26032375",
    "category": "anello"
  }
];
