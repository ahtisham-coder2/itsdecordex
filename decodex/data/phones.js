/**
 * DecodeX Phone Dataset
 * DecodeX phone catalogue. Prices are sourced market references, not live quotes.
 * Older entries without a verified price remain searchable but are excluded from budget matching.
 */
const PHONES_DATA = [
  {
    id: "infinix-note-60-pro",
    name: "Infinix Note 60 Pro",
    brand: "Infinix",
    model: "Note 60 Pro",
    image: "https://fdn2.gsmarena.com/vv/bigpic/infinix-note-60-pro.jpg",
    pricePKR: 140999,
    priceChecked: "2026-12-12",
    priceSource: "https://www.whatmobile.com.pk/Infinix_Note-60-Pro",
    sourceUrl: "https://www.whatmobile.com.pk/Infinix_Note-60-Pro",
    availability: "Listed in Pakistan",
    releaseDate: "2026",
    display: { size: "6.78\"", resolution: "1208 x 2644", type: "AMOLED", refreshRate: "144Hz" },
    chipset: "Snapdragon 7s Gen 4",
    gpu: "Adreno 810",
    ram: "8GB",
    storage: "256GB",
    expandability: "No",
    os: "Android 16, XOS 16",
    cameras: { rear: "50MP OIS + 8MP ultrawide", front: "13MP", video: "1080p@120fps" },
    battery: "6500mAh",
    charging: "90W wired, 30W wireless",
    connectivity: { sim: "Dual Nano-SIM", fiveG: true, wifi: "Wi-Fi 6", bluetooth: "5.4", nfc: true, usb: "USB-C" },
    dimensions: "162.4 x 77.2 x 7.4 mm",
    weight: "201g",
    materials: "Glass front, aluminum frame and back",
    colors: ["Mist Titanium", "Deep Ocean Blue", "Solar Orange", "Mocha Brown"],
    waterResistance: "IP64",
    security: "In-display fingerprint",
    sensors: ["Accelerometer", "Gyro", "Compass", "Proximity"],
    features: ["144Hz AMOLED", "Active Matrix rear display", "Wireless charging", "JBL-tuned audio"],
    pros: ["High refresh rate display", "Large battery", "Wireless charging", "OIS main camera"],
    cons: ["No memory card slot", "Large and relatively heavy"],
    verdict: "A feature-packed mid-range phone focused on display, battery and charging.",
    categories: ["mid-range", "gaming", "performance", "display", "battery", "camera"],
    tags: ["infinix", "note 60 pro", "snapdragon", "5g"]
  },
  {
    id: "infinix-smart-20-128gb",
    name: "Infinix Smart 20 (128GB)",
    brand: "Infinix",
    model: "Smart 20",
    image: "https://images.priceoye.pk/infinix-smart-20-pakistan-priceoye-0s4x3.jpg",
    pricePKR: 44999,
    priceChecked: "2026-12-12",
    priceSource: "https://www.whatmobile.com.pk/Infinix_Smart-20-128GB",
    sourceUrl: "https://www.whatmobile.com.pk/Infinix_Smart-20-128GB",
    availability: "Listed in Pakistan",
    releaseDate: "2026",
    display: { size: "6.78\"", resolution: "720 x 1600", type: "IPS LCD", refreshRate: "120Hz" },
    chipset: "MediaTek Helio G81 Ultimate",
    gpu: "Mali-G52 MC2",
    ram: "4GB",
    storage: "128GB",
    expandability: "microSDXC",
    os: "Android 16, XOS 16",
    cameras: { rear: "8MP", front: "8MP", video: "1080p@30fps" },
    battery: "5200mAh",
    charging: "15W wired",
    connectivity: { sim: "Dual Nano-SIM", fiveG: false, wifi: "Dual-band Wi-Fi 5", bluetooth: "5.0", nfc: true, usb: "USB-C" },
    dimensions: "167.7 x 78.8 x 7.7 mm",
    weight: "Not listed",
    materials: "Glass front, plastic back and frame",
    colors: ["Shadow Black", "Cloudline Blue", "Polaris Titanium", "Sunlike Orange"],
    waterResistance: "IP64",
    security: "Side-mounted fingerprint",
    sensors: ["Accelerometer", "Compass", "Proximity"],
    features: ["120Hz display", "Dedicated microSD slot", "3.5mm audio jack"],
    pros: ["Affordable 128GB option", "Large display", "Dedicated memory card slot"],
    cons: ["HD+ display resolution", "Entry-level chipset", "Basic camera hardware"],
    verdict: "A basic everyday phone for calls, messaging and light apps.",
    categories: ["budget", "daily-use", "battery"],
    tags: ["infinix", "smart 20", "budget", "4g"]
  },
  {
    id: "realme-15-pro",
    name: "realme 15 Pro 5G",
    brand: "realme",
    model: "RMX5101",
    image: "https://fdn2.gsmarena.com/vv/bigpic/realme-15-pro.jpg",
    rating: null,
    pricePKR: 159999,
    priceChecked: "2026-12-07",
    priceSource: "https://www.justmobile.com.pk/realme-official-mobile-prices-pakistan-december-2026/",
    sourceUrl: "https://www.realme.com/pk/realme-15-pro-5g/specs",
    availability: "Listed in Pakistan",
    releaseDate: "2025",
    display: { size: "6.8\"", resolution: "1280 x 2800", type: "OLED", refreshRate: "144Hz" },
    chipset: "Snapdragon 7 Gen 4",
    gpu: "Adreno 722",
    ram: "12GB",
    storage: "512GB",
    expandability: "No",
    os: "Android 15, realme UI 6.0",
    cameras: { rear: "50MP OIS + 50MP ultrawide", front: "50MP", video: "4K@60fps" },
    battery: "7000mAh",
    charging: "80W wired",
    connectivity: { sim: "Dual Nano-SIM", fiveG: true, wifi: "Wi-Fi 6", bluetooth: "5.4", nfc: null, usb: "USB-C" },
    dimensions: "162.26 x 76.15 x 7.79 mm",
    weight: "187g",
    materials: "Glass front, model-dependent rear finish",
    colors: ["Flowing Silver", "Velvet Green"],
    waterResistance: "Check regional variant",
    security: "In-display fingerprint",
    sensors: ["Proximity", "Ambient light", "Compass", "Accelerometer", "Gyroscope"],
    features: ["144Hz display", "7000mAh battery", "50MP OIS camera", "80W charging"],
    pros: ["Large battery", "High refresh rate OLED", "OIS main camera", "Fast charging"],
    cons: ["Large display", "Regional specifications can differ"],
    verdict: "A battery-focused upper mid-range phone with a high-refresh OLED screen.",
    categories: ["mid-range", "camera", "performance", "display", "battery", "content-creation"],
    tags: ["realme", "15 pro", "snapdragon", "5g"]
  }

  ,,

  {
    id:"samsung-galaxy-a07",name:"Samsung Galaxy A07",brand:"Samsung",model:"SM-A075",
    image:"https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a07.jpg",pricePKR:38495,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.7\"",type:"PLS LCD",refreshRate:"90Hz"},chipset:"MediaTek Helio G99",ram:"4GB",storage:"64GB / 128GB",
    cameras:{rear:"50MP + 2MP",front:"8MP"},battery:"5000mAh",charging:"25W wired",connectivity:{fiveG:false},
    categories:["budget","daily-use"],tags:["samsung","galaxy","4g"],verdict:"Affordable Samsung option with a capable everyday chipset."
  },
  {
    id:"infinix-smart-20",name:"Infinix Smart 20",brand:"Infinix",model:"Smart 20",
    image:"https://fdn2.gsmarena.com/vv/bigpic/infinix-smart-20.jpg",pricePKR:36495,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.78\"",type:"IPS LCD",refreshRate:"120Hz"},chipset:"MediaTek Helio G81",ram:"4GB",storage:"64GB / 128GB",
    cameras:{rear:"8MP",front:"8MP"},battery:"5200mAh",connectivity:{fiveG:false},
    categories:["budget","daily-use"],tags:["infinix","smart","4g"],verdict:"Entry-level pick with a smooth 120Hz screen."
  },
  {
    id:"vivo-y05",name:"vivo Y05",brand:"vivo",model:"Y05",
    image:"https://images.priceoye.pk/vivo-y05-pakistan-priceoye-035r8.jpg",pricePKR:40995,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.74\"",refreshRate:"120Hz"},chipset:"Unisoc T7225",ram:"4GB",storage:"64GB / 128GB",
    battery:"6500mAh",connectivity:{fiveG:false},categories:["budget","battery"],tags:["vivo","y-series","4g"],
    verdict:"Battery-focused budget phone for everyday use."
  },
  {
    id:"xiaomi-redmi-15c",name:"Xiaomi Redmi 15C",brand:"Xiaomi",model:"Redmi 15C",
    image:"https://images.priceoye.pk/xiaomi-redmi-15c-pakistan-priceoye-c4z95.jpg",pricePKR:43995,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.9\"",refreshRate:"120Hz"},chipset:"MediaTek Helio G81 Ultra",ram:"4GB",storage:"128GB",
    battery:"6000mAh",connectivity:{fiveG:false},categories:["budget","battery","display"],tags:["xiaomi","redmi","4g"],
    verdict:"Large-screen option with a high-capacity battery."
  },
  {
    id:"honor-x6c",name:"HONOR X6c",brand:"HONOR",model:"X6c",
    image:"https://images.priceoye.pk/honor-x6c-pakistan-priceoye-ebn3t-500x500.webp",pricePKR:44995,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.61\"",refreshRate:"120Hz"},chipset:"MediaTek Helio G81 Ultra",ram:"6GB",storage:"128GB",
    battery:"5300mAh",connectivity:{fiveG:false},categories:["budget","daily-use"],tags:["honor","x-series","4g"],
    verdict:"Balanced low-cost option with a 120Hz display."
  },
  {
    id:"oppo-a6c",name:"OPPO A6C",brand:"OPPO",model:"A6C",
    image:"https://www.oppo.com/content/dam/oppo_com/common/mkt/v2-2/a6c-en/navigation/440-440-white.png",pricePKR:44495,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.75\"",refreshRate:"120Hz"},chipset:"Unisoc T7250",ram:"4GB",storage:"128GB",
    battery:"7000mAh",connectivity:{fiveG:false},categories:["budget","battery"],tags:["oppo","a-series","4g"],
    verdict:"Battery-first choice in the entry-level segment."
  },
  {
    id:"tecno-spark-40",name:"Tecno Spark 40",brand:"Tecno",model:"Spark 40",
    image:"https://www.authentico.pk/images/product_gallery/2_fb13e933-4c3c-4d39-882b-43fa7bcfe809.png",pricePKR:49999,priceChecked:"2026-12-15",
    priceSource:"https://www.pakistandiary.pk/tech/best-phones-under-50000-pakistan",availability:"PTA-approved market listing",
    display:{size:"6.67\"",refreshRate:"120Hz"},chipset:"MediaTek Helio G81",ram:"8GB",storage:"128GB",
    battery:"5200mAh",connectivity:{fiveG:false},categories:["budget","daily-use"],tags:["tecno","spark","4g"],
    verdict:"A feature-rich option near the Rs. 50,000 mark."
  },
  {
    id:"realme-c85",name:"realme C85 5G",brand:"realme",model:"C85",
    image:"https://fdn2.gsmarena.com/vv/bigpic/realme-c85.jpg",pricePKR:65000,priceChecked:"2026-12-15",
    priceSource:"https://phonepro.com.pk/best-phones-under-100000",availability:"Market listing; verify variant",
    display:{size:"6.8\""},ram:"8GB",storage:"256GB",battery:"7000mAh",connectivity:{fiveG:true},
    categories:["mid-range","battery","5g"],tags:["realme","c-series","5g"],verdict:"Large-battery 5G option in the mid-range bracket."
  },
  {
    id:"samsung-galaxy-a17-5g",name:"Samsung Galaxy A17 5G",brand:"Samsung",model:"Galaxy A17 5G",
    image:"https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a17-5g.jpg",pricePKR:89995,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{size:"6.7\"",type:"Super AMOLED"},ram:"8GB",storage:"256GB",connectivity:{fiveG:true},
    categories:["mid-range","software","5g"],tags:["samsung","galaxy-a","5g"],verdict:"Samsung mid-ranger for users prioritizing software support."
  },
  {
    id:"redmi-note-15-pro",name:"Xiaomi Redmi Note 15 Pro",brand:"Xiaomi",model:"Redmi Note 15 Pro",
    image:"https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-15-pro.jpg",pricePKR:89749,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{type:"AMOLED"},ram:"8GB",storage:"256GB",connectivity:{fiveG:true},
    categories:["mid-range","camera","display"],tags:["xiaomi","redmi-note","5g"],verdict:"Popular Note-series option with a strong display-focused package."
  },
  {
    id:"infinix-note-edge",name:"Infinix Note Edge",brand:"Infinix",model:"Note Edge",
    image:"https://fdn2.gsmarena.com/vv/bigpic/infinix-note-edge.jpg",pricePKR:99999,priceChecked:"2026-12-15",
    priceSource:"https://phonepro.com.pk/best-phones-under-100000",availability:"Market listing; verify variant",
    display:{size:"6.78\""},ram:"8GB",storage:"256GB",battery:"6500mAh",connectivity:{fiveG:true},
    categories:["mid-range","display","battery","5g"],tags:["infinix","note","5g"],verdict:"Feature-packed option at the top of the Rs. 100,000 budget."
  },
  {
    id:"motorola-moto-g77",name:"Motorola Moto G77",brand:"Motorola",model:"Moto G77 5G",
    image:"https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g77.jpg",pricePKR:89895,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{size:"6.78\""},ram:"8GB",storage:"256GB",battery:"5200mAh",connectivity:{fiveG:true},
    categories:["mid-range","daily-use","5g"],tags:["motorola","moto-g","5g"],verdict:"Clean Android-style alternative with 5G support."
  },
  {
    id:"tecno-camon-50",name:"Tecno Camon 50",brand:"Tecno",model:"Camon 50",
    image:"https://fdn2.gsmarena.com/vv/bigpic/tecno-camon-50.jpg",pricePKR:88949,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{size:"6.78\""},ram:"8GB",storage:"256GB",connectivity:{fiveG:true},
    categories:["mid-range","camera"],tags:["tecno","camon","5g"],verdict:"Camera-oriented Camon family option under Rs. 100,000."
  },
  {
    id:"infinix-hot-70-pro",name:"Infinix Hot 70 Pro",brand:"Infinix",model:"Hot 70 Pro 5G",
    image:"https://fdn2.gsmarena.com/vv/bigpic/infinix-hot-70-pro.jpg",pricePKR:86999,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{size:"6.76\""},ram:"8GB",storage:"128GB",battery:"6000mAh",connectivity:{fiveG:true},
    categories:["mid-range","gaming","battery","5g"],tags:["infinix","hot","5g"],verdict:"Performance and battery focused mid-range option."
  },
  {
    id:"xiaomi-redmi-note-15-pro-plus",name:"Xiaomi Redmi Note 15 Pro+",brand:"Xiaomi",model:"Redmi Note 15 Pro+",
    image:"https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-15-pro-plus.jpg",pricePKR:185000,priceChecked:"2026-12-15",
    priceSource:"https://phonepro.com.pk/best-phones-under-200000",availability:"Market listing; verify variant",
    display:{type:"AMOLED"},ram:"12GB",storage:"512GB",battery:"6500mAh",connectivity:{fiveG:true},
    categories:["upper-midrange","camera","performance","5g"],tags:["xiaomi","redmi-note","5g"],verdict:"Top-end Redmi Note pick within the Rs. 200,000 ceiling."
  },
  {
    id:"honor-x9d",name:"HONOR X9d",brand:"HONOR",model:"X9d",
    image:"https://fdn2.gsmarena.com/vv/bigpic/honor-x9d.jpg",pricePKR:154999,priceChecked:"2026-12-15",
    priceSource:"https://phonepro.com.pk/best-phones-under-200000",availability:"Market listing; verify variant",
    display:{size:"6.79\""},ram:"8GB",storage:"256GB",battery:"8300mAh",connectivity:{fiveG:true},
    categories:["upper-midrange","battery","durability","5g"],tags:["honor","x-series","5g"],verdict:"Standout battery capacity in the upper-midrange category."
  },
  {
    id:"infinix-gt-50-pro",name:"Infinix GT 50 Pro",brand:"Infinix",model:"GT 50 Pro",
    image:"https://fdn2.gsmarena.com/vv/bigpic/infinix-gt-50-pro.jpg",pricePKR:161995,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{type:"AMOLED"},ram:"12GB",storage:"256GB",connectivity:{fiveG:true},
    categories:["gaming","performance","upper-midrange"],tags:["infinix","gt","gaming","5g"],verdict:"Gaming-focused phone under the Rs. 200,000 cap."
  },
  {
    id:"nothing-phone-4a",name:"Nothing Phone (4a)",brand:"Nothing",model:"Phone 4a",
    image:"https://fdn2.gsmarena.com/vv/bigpic/nothing-phone-4a.jpg",pricePKR:165599,priceChecked:"2026-12-15",
    priceSource:"https://pricemart.pk/latest-mobiles",availability:"Multi-store listing",
    display:{type:"AMOLED"},ram:"8GB",storage:"256GB",connectivity:{fiveG:true},
    categories:["upper-midrange","design","camera"],tags:["nothing","phone","5g"],verdict:"Distinctive design alternative under Rs. 200,000."
  }


];

// Export for modules / global
if (typeof window !== 'undefined') {
  window.PHONES_DATA = PHONES_DATA;
}
