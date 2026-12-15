const SKIN_TONES = [
  { id: 'porcelain', name: 'Porselen', hex: '#FFE7D9' },
  { id: 'ivory', name: 'Fildişi', hex: '#FCD6C1' },
  { id: 'warm_peach', name: 'Şeftali', hex: '#F6C1A3' },
  { id: 'honey', name: 'Bal', hex: '#E5A882' },
  { id: 'olive', name: 'Buğday', hex: '#D4956E' },
  { id: 'caramel', name: 'Karamel', hex: '#B97852' },
  { id: 'mocha', name: 'Moka', hex: '#8F5638' },
  { id: 'espresso', name: 'Espresso', hex: '#633924' }
];

const HEAD_SHAPES = [
  { id: 'round', name: 'Yuvarlak Tatlı' },
  { id: 'oval', name: 'Yumuşak Oval' },
  { id: 'heart', name: 'Kalp Yüz' },
  { id: 'square', name: 'Belirgin Çene' },
  { id: 'chubby', name: 'Dolgun Yanaklı' },
  { id: 'slim', name: 'İnce Minyon' }
];

const HAIR_STYLES = [
  { id: 0, name: '01. Küt Kesim (Bob)' },
  { id: 1, name: '02. Uzun Dalgalı' },
  { id: 2, name: '03. Yüksek At Kuyruğu' },
  { id: 3, name: '04. İkili Topuz (Space Buns)' },
  { id: 4, name: '05. Kısa Pixie' },
  { id: 5, name: '06. Yan Örgü' },
  { id: 6, name: '07. Perçemli Uzun Düz' },
  { id: 7, name: '08. Kabarık Kıvırcık' },
  { id: 8, name: '09. Yandan Ayrık Kısa' },
  { id: 9, name: '10. Dağınık Dalgalı' },
  { id: 10, name: '11. Yarım Toplu Kurdeleli' },
  { id: 11, name: '12. İki Yandan Örgü' },
  { id: 12, name: '13. Tek Dağınık Topuz' },
  { id: 13, name: '14. Çok Kısa (Buzz Cut)' },
  { id: 14, name: '15. Katlı Omuz Hizası' },
  { id: 15, name: '16. Arkaya Taralı Klasik' },
  { id: 16, name: '17. Kısa Kıvırcık Perçem' },
  { id: 17, name: '18. Uzun At Kuyruğu + Perçem' },
  { id: 18, name: '19. Orta Boy Dalgalı' },
  { id: 19, name: '20. Pastel Bereli Kesim' }
];

const HAIR_COLORS = [
  { id: 'black', name: 'Gece Siyahı', hex: '#262128' },
  { id: 'dark_brown', name: 'Koyu Kahve', hex: '#4A3224' },
  { id: 'chestnut', name: 'Kestane', hex: '#6E422C' },
  { id: 'auburn', name: 'Kızıl Kahve', hex: '#8F3E2B' },
  { id: 'copper', name: 'Bakır Kızıl', hex: '#C85A32' },
  { id: 'caramel', name: 'Karamel', hex: '#B87B4B' },
  { id: 'honey_blonde', name: 'Bal Sarısı', hex: '#D9A75A' },
  { id: 'blonde', name: 'Altın Sarısı', hex: '#F2CE74' },
  { id: 'platinum', name: 'Platin Sarı', hex: '#F7EBC8' },
  { id: 'sakura_pink', name: 'Sakura Pembe', hex: '#F48FB1' },
  { id: 'rose_gold', name: 'Gül Kurusu', hex: '#D46A84' },
  { id: 'lavender', name: 'Lavanta Mor', hex: '#A48AD4' },
  { id: 'midnight_blue', name: 'Gece Mavisi', hex: '#39558A' },
  { id: 'mint_teal', name: 'Su Yeşili', hex: '#4BA392' },
  { id: 'silver', name: 'Gümüş Gri', hex: '#A8B0BC' },
  { id: 'burgundy', name: 'Bordo', hex: '#78283C' }
];

const EYE_STYLES = [
  { id: 0, name: 'Büyük Işıltılı Chibi' },
  { id: 1, name: 'Badem Göz' },
  { id: 2, name: 'Yumuşak Kedi Gözü' },
  { id: 3, name: 'Neşeli Kavisli' },
  { id: 4, name: 'Uzun Kirpikli' },
  { id: 5, name: 'Sakin / Huzurlu' },
  { id: 6, name: 'Yıldızlı Parlak' },
  { id: 7, name: 'Yuvarlak Masum' }
];

const EYE_COLORS = [
  { id: 'dark_brown', name: 'Koyu Kahve', hex: '#3D261C' },
  { id: 'hazel', name: 'Ela', hex: '#7C6236' },
  { id: 'amber', name: 'Kehribar', hex: '#B87428' },
  { id: 'emerald', name: 'Zümrüt Yeşili', hex: '#2E8555' },
  { id: 'forest', name: 'Orman Yeşili', hex: '#467848' },
  { id: 'sapphire', name: 'Safir Mavisi', hex: '#2B6CB0' },
  { id: 'sky_blue', name: 'Gök Mavisi', hex: '#5AA9E6' },
  { id: 'turquoise', name: 'Turkuaz', hex: '#319795' },
  { id: 'violet', name: 'Menekşe Moru', hex: '#7B5EA7' },
  { id: 'rose', name: 'Pembe Kuvars', hex: '#D55D82' },
  { id: 'charcoal', name: 'Kömür Siyahı', hex: '#1F2024' },
  { id: 'silver_grey', name: 'Gümüş Gri', hex: '#718096' },
  { id: 'crimson', name: 'Yakut Kızılı', hex: '#A83244' },
  { id: 'heterochromia', name: 'Heterokromi (Mavi & Yeşil)', hex: '#2A6BB1', hex2: '#2E8555' }
];

const MOUTH_STYLES = [
  { id: 0, name: 'Tatlı Gülümseme' },
  { id: 1, name: 'Kedi Tebessümü (:3)' },
  { id: 2, name: 'Neşeli Açık Gülüş' },
  { id: 3, name: 'Hafif Zarif Gülüş' },
  { id: 4, name: 'Şaşkın Minik (o)' },
  { id: 5, name: 'Dudak Büzme / Öpücük' },
  { id: 6, name: 'Utangaç Tebessüm' },
  { id: 7, name: 'Havalı Yan Gülüş' }
];

const BEARD_STYLES = [
  { id: 0, name: 'Sakalsız' },
  { id: 1, name: 'Hafif Kirli Sakal' },
  { id: 2, name: 'Kısa Top Sakal' },
  { id: 3, name: 'Klasik Tam Sakal' },
  { id: 4, name: 'İnce Bıyık' },
  { id: 5, name: 'Bıyık + Kirli Sakal' },
  { id: 6, name: 'Çene Sakalı' },
  { id: 7, name: 'Gür Sakal' }
];

const CLOTHING_CATALOG = {
  female: {
    tops: [
      { id: 'f_top_1', name: 'Sakura Atölye Önlüğü', color: '#FFB3C6', accent: '#FFFDFB', style: 'apron' },
      { id: 'f_top_2', name: 'Pastel Lavanta Kazak', color: '#DCD2FF', accent: '#B8A8F8', style: 'sweater' },
      { id: 'f_top_3', name: 'Krem Triko Hırka', color: '#FFF3E6', accent: '#E88D9E', style: 'cardigan' },
      { id: 'f_top_4', name: 'Nane Yeşili Oversize Hoodie', color: '#BCEAD5', accent: '#7BC4A4', style: 'hoodie' },
      { id: 'f_top_5', name: 'Denim Kot Ceket', color: '#7FA8D6', accent: '#FFFDFB', style: 'jacket' },
      { id: 'f_top_6', name: 'Fiyonklu Beyaz Bluz', color: '#FFFFFF', accent: '#FF8FAB', style: 'blouse' },
      { id: 'f_top_7', name: 'Çizgili Denizci Tişört', color: '#FFFFFF', accent: '#4A6FA5', style: 'striped' },
      { id: 'f_top_8', name: 'Gül Kurusu Crop Kazak', color: '#F29CB3', accent: '#FFE5EC', style: 'crop' },
      { id: 'f_top_9', name: 'Karamel Trençkot Üst', color: '#D8A47F', accent: '#8C5A3C', style: 'jacket' },
      { id: 'f_top_10', name: 'Siyah Şık Blazer', color: '#3A3540', accent: '#FFD6E0', style: 'jacket' },
      { id: 'f_top_11', name: 'Sarı Papatya Tişört', color: '#FFE699', accent: '#F4A261', style: 'tee' },
      { id: 'f_top_12', name: 'Gömlek Üstü Süveter', color: '#C5B4E3', accent: '#FFFFFF', style: 'vest' },
      { id: 'f_top_13', name: 'Bordo Kadife Üst', color: '#9E3B56', accent: '#FFD6E0', style: 'blouse' },
      { id: 'f_top_14', name: 'Gökyüzü Mavisi Sweatshirt', color: '#BDE0FE', accent: '#72A9E1', style: 'sweater' },
      { id: 'f_top_15', name: 'Geleneksel Sakura Kimono', color: '#FFCCD5', accent: '#E85D84', style: 'kimono' }
    ],
    bottoms: [
      { id: 'f_bot_1', name: 'Pembe Pileli Etek', color: '#FF9EB5', type: 'skirt' },
      { id: 'f_bot_2', name: 'Açık Mavi Yüksek Bel Jean', color: '#7FA8D6', type: 'pants' },
      { id: 'f_bot_3', name: 'Krem Bol Paça Pantolon', color: '#F5E6DA', type: 'wide' },
      { id: 'f_bot_4', name: 'Kareli Okul Eteği', color: '#9E7BB5', type: 'skirt' },
      { id: 'f_bot_5', name: 'Siyah Kalem / Mini Etek', color: '#3A3540', type: 'skirt' },
      { id: 'f_bot_6', name: 'Nane Yeşili Şort Etek', color: '#9ED8BE', type: 'shorts' },
      { id: 'f_bot_7', name: 'Koyu Lacivert Jean', color: '#3D5275', type: 'pants' },
      { id: 'f_bot_8', name: 'Uzun Çiçekli Etek', color: '#F7C6D4', type: 'longskirt' },
      { id: 'f_bot_9', name: 'Gri Rahat Eşofman Altı', color: '#CBD2D9', type: 'wide' },
      { id: 'f_bot_10', name: 'Kahverengi Kumaş Pantolon', color: '#8C6246', type: 'pants' }
    ],
    shoes: [
      { id: 'f_sho_1', name: 'Beyaz Platform Sneaker', color: '#FFFFFF', sole: '#FFD6E0', type: 'sneaker' },
      { id: 'f_sho_2', name: 'Pembe Mary Jane Babet', color: '#FF8FAB', sole: '#5D4351', type: 'maryjane' },
      { id: 'f_sho_3', name: 'Krem Kısa Bot', color: '#E8D5C4', sole: '#6E5361', type: 'boot' },
      { id: 'f_sho_4', name: 'Siyah Rugan Loafer', color: '#2E2933', sole: '#5D4351', type: 'loafer' },
      { id: 'f_sho_5', name: 'Lavanta Kanvas Ayakkabı', color: '#B8A8F8', sole: '#FFFFFF', type: 'sneaker' },
      { id: 'f_sho_6', name: 'Kahverengi Süet Bot', color: '#8C5A3C', sole: '#4A3222', type: 'boot' },
      { id: 'f_sho_7', name: 'Nane Yeşili Spor Ayakkabı', color: '#88CFAF', sole: '#FFFFFF', type: 'sneaker' },
      { id: 'f_sho_8', name: 'Kırmızı Kurdeleli Babet', color: '#E05A75', sole: '#3D2C35', type: 'maryjane' }
    ]
  },
  male: {
    tops: [
      { id: 'm_top_1', name: 'Şef & Atölye Önlüğü', color: '#BCEAD5', accent: '#FFFDFB', style: 'apron' },
      { id: 'm_top_2', name: 'Lacivert Bisiklet Yaka Kazak', color: '#3D5A80', accent: '#98C1D9', style: 'sweater' },
      { id: 'm_top_3', name: 'Antrasit Oversize Hoodie', color: '#4A4E59', accent: '#E0E1DD', style: 'hoodie' },
      { id: 'm_top_4', name: 'Oduncu Kareli Gömlek', color: '#C85A53', accent: '#3D2C35', style: 'jacket' },
      { id: 'm_top_5', name: 'Klasik Kot Ceket', color: '#5C85B8', accent: '#F5E6DA', style: 'jacket' },
      { id: 'm_top_6', name: 'Bej Triko Süveter + Gömlek', color: '#E6CCB2', accent: '#FFFFFF', style: 'vest' },
      { id: 'm_top_7', name: 'Zeytin Yeşili Bomber Ceket', color: '#6B8E6E', accent: '#F5E6DA', style: 'jacket' },
      { id: 'm_top_8', name: 'Beyaz Minimal Tişört', color: '#FFFFFF', accent: '#6E5361', style: 'tee' },
      { id: 'm_top_9', name: 'Çizgili Casual Tişört', color: '#E3F2FD', accent: '#3D5A80', style: 'striped' },
      { id: 'm_top_10', name: 'Siyah Deri Ceket', color: '#2B2B33', accent: '#8D99AE', style: 'jacket' },
      { id: 'm_top_11', name: 'Bordo Kolej Ceketi', color: '#8D3B4C', accent: '#FFF3E6', style: 'jacket' },
      { id: 'm_top_12', name: 'Açık Mavi Oxford Gömlek', color: '#A9D6E5', accent: '#FFFFFF', style: 'blouse' },
      { id: 'm_top_13', name: 'Hardal Sarısı Sweatshirt', color: '#E9C46A', accent: '#5D4351', style: 'sweater' },
      { id: 'm_top_14', name: 'Krem Balıkçı Yaka Kazak', color: '#F5EBE0', accent: '#D5BDAF', style: 'sweater' },
      { id: 'm_top_15', name: 'Koyu Gri Blazer Ceket', color: '#495057', accent: '#DEE2E6', style: 'jacket' }
    ],
    bottoms: [
      { id: 'm_bot_1', name: 'Koyu Mavi Kot Pantolon', color: '#3D5A80', type: 'pants' },
      { id: 'm_bot_2', name: 'Bej Chino Pantolon', color: '#DDB892', type: 'pants' },
      { id: 'm_bot_3', name: 'Siyah Slim Pantolon', color: '#2F323A', type: 'pants' },
      { id: 'm_bot_4', name: 'Haki Kargo Pantolon', color: '#6B7D65', type: 'wide' },
      { id: 'm_bot_5', name: 'Açık Buz Mavisi Jean', color: '#8AB4D8', type: 'pants' },
      { id: 'm_bot_6', name: 'Gri Eşofman Altı', color: '#ADB5BD', type: 'wide' },
      { id: 'm_bot_7', name: 'Lacivert Kumaş Pantolon', color: '#2B3A55', type: 'pants' },
      { id: 'm_bot_8', name: 'Kahverengi Kadife Pantolon', color: '#7F5539', type: 'pants' },
      { id: 'm_bot_9', name: 'Kot Şort', color: '#6893C2', type: 'shorts' },
      { id: 'm_bot_10', name: 'Krem Keten Pantolon', color: '#EDE0D4', type: 'wide' }
    ],
    shoes: [
      { id: 'm_sho_1', name: 'Beyaz Klasik Sneaker', color: '#FFFFFF', sole: '#CED4DA', type: 'sneaker' },
      { id: 'm_sho_2', name: 'Siyah Yüksek Bilek Sneaker', color: '#2B2D42', sole: '#FFFFFF', type: 'sneaker' },
      { id: 'm_sho_3', name: 'Taba Chelsea Bot', color: '#B06A3B', sole: '#3D2C35', type: 'boot' },
      { id: 'm_sho_4', name: 'Lacivert Kanvas Ayakkabı', color: '#3D5A80', sole: '#FFFFFF', type: 'sneaker' },
      { id: 'm_sho_5', name: 'Koyu Kahve Deri Bot', color: '#58311E', sole: '#2B1910', type: 'boot' },
      { id: 'm_sho_6', name: 'Gri Koşu Ayakkabısı', color: '#8D99AE', sole: '#EDF2F4', type: 'sneaker' },
      { id: 'm_sho_7', name: 'Siyah Klasik Loafer', color: '#212529', sole: '#495057', type: 'loafer' },
      { id: 'm_sho_8', name: 'Zeytin Yeşili Outdoor Bot', color: '#586F55', sole: '#3D2C35', type: 'boot' }
    ]
  }
};

const USAGE_TIPS = [
  "İpucu: Bilet koçanını yırtarak rezervasyonunu onaylayabilirsin! 🎟️",
  "Yeni bir atölye planlamak için '+ Atölye ekle' butonunu kullan! 🎨",
  "Check-In yaptığında dijital pasaportuna yeni bir damga eklenir! 🛂",
  "Üst menüden 'Karakterim' ile kıyafetini istediğin an yenileyebilirsin! 👕",
  "QR koda tıklayarak biletteki gizli mesajı okuyabilirsin! 💌",
  "Etkinlik sonrası Anı Defterine fotoğraf yükleyip PDF alabilirsin! 📸",
  "Müzik kutusuna ikinize özel şarkı bağlantısı kaydedebilirsin! 🎶",
  "Sürpriz modu açık atölyeler bilet kesilene kadar gizli kalır! 🎁"
];

function toAsciiSafe(str) {
  const map = { 'ç':'c','Ç':'C','ğ':'g','Ğ':'G','ı':'i','İ':'I','ö':'o','Ö':'O','ş':'s','Ş':'S','ü':'u','Ü':'U' };
  return String(str || '').replace(/[çÇğĞıİöÖşŞüÜ]/g, m => map[m] || m).replace(/[^\x20-\x7E]/g, '');
}
function sanitizeUserKey(name) {
  const ascii = toAsciiSafe(name).toLowerCase().replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  return ascii || 'misafir_' + Array.from(name, c => c.codePointAt(0).toString(16)).join('_');
}

function createDefaultCharacter(name, role, gender = 'male') {
  const cat = CLOTHING_CATALOG[gender];
  return {
    id: sanitizeUserKey(name),
    name,
    role,
    gender,
    headShape: 'oval',
    skinTone: '#FCD6C1',
    hairStyle: gender === 'female' ? 1 : 9,
    hairColor: '#4A3224',
    eyeStyle: 0,
    eyeColor: '#3D261C',
    mouthStyle: 0,
    beardStyle: 0,
    topId: cat.tops[0].id,
    bottomId: cat.bottoms[0].id,
    shoeId: cat.shoes[0].id,
    updatedAt: Date.now()
  };
}

// ==================== CHIBI SVG KARAKTER ÇİZİM MOTORU ====================
function buildChibiSVG(charData, width = 92, height = 114) {
  const c = { ...charData };
  for (const key of ['hairColor','skinTone','eyeColor']) {
    if (typeof c[key] !== 'string' || !/^#[0-9a-f]{6}$/i.test(c[key])) delete c[key];
  }
  const gender = c.gender === 'female' ? 'female' : 'male';
  const catalog = CLOTHING_CATALOG[gender];

  const top = catalog.tops.find(t => t.id === c.topId) || catalog.tops[0];
  const bot = catalog.bottoms.find(b => b.id === c.bottomId) || catalog.bottoms[0];
  const shoe = catalog.shoes.find(s => s.id === c.shoeId) || catalog.shoes[0];
  const eyeColorObj = EYE_COLORS.find(e => e.hex === c.eyeColor) || EYE_COLORS[0];
  const eyeRightHex = eyeColorObj.hex2 || c.eyeColor || '#3D261C';
  const eyeLeftHex = c.eyeColor || '#3D261C';

  const skin = c.skinTone || '#FCD6C1';
  const hair = c.hairColor || '#4A3224';
  const hs = parseInt(c.hairStyle, 10) || 0;
  const es = parseInt(c.eyeStyle, 10) || 0;
  const ms = parseInt(c.mouthStyle, 10) || 0;
  const bs = parseInt(c.beardStyle, 10) || 0;

  let backHairSVG = '';
  if (hs === 1 || hs === 6 || hs === 14 || hs === 18) {
    const lenY = hs === 14 ? 86 : 104;
    backHairSVG = `<path d="M26,46 Q20,74 24,${lenY} Q36,${lenY + 5} 50,${lenY + 2} Q64,${lenY + 5} 76,${lenY} Q80,74 74,46 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" />`;
  } else if (hs === 2 || hs === 17) {
    backHairSVG = `<path d="M58,24 Q82,18 84,48 Q84,68 72,74 Q68,54 62,36 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" /><circle cx="64" cy="25" r="4" fill="#FF8FAB" stroke="#3D2C35" stroke-width="1.2" />`;
  } else if (hs === 3) {
    backHairSVG = `<circle cx="27" cy="24" r="10.5" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" /><circle cx="73" cy="24" r="10.5" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" /><path d="M27,32 Q31,35 34,31" fill="none" stroke="#FF8FAB" stroke-width="2.2" stroke-linecap="round" /><path d="M73,32 Q69,35 66,31" fill="none" stroke="#FF8FAB" stroke-width="2.2" stroke-linecap="round" />`;
  } else if (hs === 5) {
    backHairSVG = `<path d="M28,52 Q22,74 26,98 Q32,102 35,95 Q32,74 36,56 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><circle cx="29" cy="96" r="3" fill="#FF8FAB" />`;
  } else if (hs === 11) {
    backHairSVG = `<path d="M28,50 Q21,74 25,96 Q31,99 34,93 Q31,74 35,54 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><path d="M72,50 Q79,74 75,96 Q69,99 66,93 Q69,74 65,54 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" />`;
  } else if (hs === 12) {
    backHairSVG = `<circle cx="50" cy="14" r="11" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" /><path d="M42,22 Q50,25 58,22" fill="none" stroke="#FFD6E0" stroke-width="2.4" stroke-linecap="round" />`;
  } else if (hs === 7) {
    backHairSVG = `<circle cx="30" cy="36" r="13" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><circle cx="70" cy="36" r="13" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><circle cx="26" cy="52" r="11" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><circle cx="74" cy="52" r="11" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" />`;
  } else if (hs === 0 || hs === 10 || hs === 19) {
    backHairSVG = `<path d="M26,44 Q23,66 30,74 L70,74 Q77,66 74,44 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" />${hs === 10 ? `<path d="M44,24 L50,28 L56,24 L54,31 L46,31 Z" fill="#FF8FAB" stroke="#3D2C35" stroke-width="1" />` : ''}`;
  } else if (hs === 4) {
    backHairSVG = `<path d="M27,44 Q25,58 32,63 L68,63 Q75,58 73,44 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" />`;
  }

  const legsAndShoesSVG = `
    <rect x="39" y="96" width="8" height="16" rx="3" fill="${skin}" stroke="#3D2C35" stroke-width="1.5" />
    <rect x="53" y="96" width="8" height="16" rx="3" fill="${skin}" stroke="#3D2C35" stroke-width="1.5" />
    <g>
      <path d="M36,110 Q36,105 43,105 Q49,105 49,110 L49,116 L35,116 Z" fill="${shoe.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />
      <rect x="35" y="114" width="14" height="3" rx="1.2" fill="${shoe.sole}" stroke="#3D2C35" stroke-width="1.1" />
      <path d="M51,110 Q51,105 57,105 Q64,105 64,110 L65,116 L51,116 Z" fill="${shoe.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />
      <rect x="51" y="114" width="14" height="3" rx="1.2" fill="${shoe.sole}" stroke="#3D2C35" stroke-width="1.1" />
      ${shoe.type === 'maryjane' ? `<line x1="37" y1="109" x2="48" y2="109" stroke="#3D2C35" stroke-width="1.3" /><line x1="52" y1="109" x2="63" y2="109" stroke="#3D2C35" stroke-width="1.3" />` : ''}
    </g>
  `;

  let bottomSVG = '';
  if (bot.type === 'skirt' || bot.type === 'longskirt') {
    const skirtH = bot.type === 'longskirt' ? 108 : 101;
    bottomSVG = `
      <path d="M36,88 L64,88 L69,${skirtH} Q50,${skirtH + 3} 31,${skirtH} Z" fill="${bot.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />
      <line x1="44" y1="90" x2="42" y2="${skirtH}" stroke="#3D2C35" stroke-width="1" opacity="0.35" />
      <line x1="56" y1="90" x2="58" y2="${skirtH}" stroke="#3D2C35" stroke-width="1" opacity="0.35" />
    `;
  } else if (bot.type === 'shorts') {
    bottomSVG = `<path d="M36,88 L64,88 L65,100 L52,100 L50,95 L48,100 L35,100 Z" fill="${bot.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />`;
  } else {
    const legW = bot.type === 'wide' ? 11 : 9.5;
    bottomSVG = `<path d="M36,88 L64,88 L${54 + legW},109 L52,109 L50,96 L48,109 L${46 - legW},109 Z" fill="${bot.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />`;
  }

  const topSVG = `
    <path d="M34,72 Q25,80 27,91 Q30,93 33,90 L37,78 Z" fill="${top.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />
    <path d="M66,72 Q75,80 73,91 Q70,93 67,90 L63,78 Z" fill="${top.color}" stroke="#3D2C35" stroke-width="1.5" stroke-linejoin="round" />
    <circle cx="29" cy="91" r="3" fill="${skin}" stroke="#3D2C35" stroke-width="1.2" />
    <circle cx="71" cy="91" r="3" fill="${skin}" stroke="#3D2C35" stroke-width="1.2" />
    <path d="M35,70 Q50,67 65,70 L66,90 Q50,92 34,90 Z" fill="${top.color}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" />
    ${top.style === 'apron' ? `<path d="M40,73 L60,73 L62,92 L38,92 Z" fill="${top.accent}" stroke="#3D2C35" stroke-width="1.3" /><line x1="42" y1="69" x2="42" y2="73" stroke="#3D2C35" stroke-width="1.5" /><line x1="58" y1="69" x2="58" y2="73" stroke="#3D2C35" stroke-width="1.5" /><circle cx="50" cy="82" r="2.2" fill="#FF8FAB" />` : ''}
    ${top.style === 'jacket' || top.style === 'cardigan' ? `<line x1="50" y1="70" x2="50" y2="90" stroke="#3D2C35" stroke-width="1.4" /><circle cx="47" cy="76" r="1.2" fill="${top.accent}" /><circle cx="47" cy="83" r="1.2" fill="${top.accent}" />` : ''}
    ${top.style === 'striped' ? `<line x1="35" y1="76" x2="65" y2="76" stroke="${top.accent}" stroke-width="2.2" /><line x1="35" y1="83" x2="65" y2="83" stroke="${top.accent}" stroke-width="2.2" />` : ''}
    ${top.style === 'blouse' || top.style === 'vest' ? `<polygon points="44,69 50,75 56,69" fill="${top.accent}" stroke="#3D2C35" stroke-width="1.1" />` : ''}
    ${top.style === 'hoodie' ? `<path d="M42,70 Q50,76 58,70" fill="none" stroke="#3D2C35" stroke-width="1.4" /><line x1="46" y1="73" x2="46" y2="80" stroke="${top.accent}" stroke-width="1.5" stroke-linecap="round" /><line x1="54" y1="73" x2="54" y2="80" stroke="${top.accent}" stroke-width="1.5" stroke-linecap="round" />` : ''}
    ${top.style === 'kimono' ? `<path d="M42,69 L54,84 M58,69 L48,80" stroke="${top.accent}" stroke-width="2.2" /><rect x="35" y="83" width="30" height="4.5" fill="${top.accent}" stroke="#3D2C35" stroke-width="1" />` : ''}
  `;

  let headPath = '';
  switch (c.headShape) {
    case 'round': headPath = `M25,42 C25,24 75,24 75,42 C75,58 65,67 50,67 C35,67 25,58 25,42 Z`; break;
    case 'heart': headPath = `M25,40 C25,23 75,23 75,40 C75,54 61,66 50,68 C39,66 25,54 25,40 Z`; break;
    case 'square': headPath = `M26,40 C26,24 74,24 74,40 L73,56 C73,63 63,67 50,67 C37,67 27,63 27,56 Z`; break;
    case 'chubby': headPath = `M24,43 C24,24 76,24 76,43 C77,60 66,67 50,67 C34,67 23,60 24,43 Z`; break;
    case 'slim': headPath = `M28,41 C28,23 72,23 72,41 C72,58 62,68 50,68 C38,68 28,58 28,41 Z`; break;
    default: headPath = `M26,41 C26,23 74,23 74,41 C74,58 63,67 50,67 C37,67 26,58 26,41 Z`;
  }

  let eyesSVG = '';
  if (es === 3) {
    eyesSVG = `<path d="M34,47 Q39,41 44,47" fill="none" stroke="#3D2C35" stroke-width="2.3" stroke-linecap="round" /><path d="M56,47 Q61,41 66,47" fill="none" stroke="#3D2C35" stroke-width="2.3" stroke-linecap="round" />`;
  } else if (es === 5) {
    eyesSVG = `<path d="M34,46 Q39,49 44,46" fill="none" stroke="#3D2C35" stroke-width="2.1" stroke-linecap="round" /><path d="M56,46 Q61,49 66,46" fill="none" stroke="#3D2C35" stroke-width="2.1" stroke-linecap="round" />`;
  } else {
    const ry = es === 1 ? 3.6 : (es === 7 ? 5.2 : 4.8);
    const rx = es === 1 ? 4.4 : 4.0;
    eyesSVG = `
      <ellipse cx="39" cy="46" rx="${rx}" ry="${ry}" fill="${eyeLeftHex}" stroke="#3D2C35" stroke-width="1.3" />
      <circle cx="37.6" cy="44.3" r="1.5" fill="#FFFFFF" />
      ${es === 6 ? `<circle cx="40.5" cy="47.5" r="0.9" fill="#FFF3B0" />` : ''}
      ${(es === 4 || gender === 'female') ? `<path d="M34,43 L32,41 M36,41.5 L35,39.5" stroke="#3D2C35" stroke-width="1.2" stroke-linecap="round" />` : ''}
      <ellipse cx="61" cy="46" rx="${rx}" ry="${ry}" fill="${eyeRightHex}" stroke="#3D2C35" stroke-width="1.3" />
      <circle cx="59.6" cy="44.3" r="1.5" fill="#FFFFFF" />
      ${es === 6 ? `<circle cx="62.5" cy="47.5" r="0.9" fill="#FFF3B0" />` : ''}
      ${(es === 4 || gender === 'female') ? `<path d="M66,43 L68,41 M64,41.5 L65,39.5" stroke="#3D2C35" stroke-width="1.2" stroke-linecap="round" />` : ''}
    `;
  }

  let mouthSVG = '';
  switch (ms) {
    case 1: mouthSVG = `<path d="M46,56 Q48,58.5 50,56 Q52,58.5 54,56" fill="none" stroke="#3D2C35" stroke-width="1.6" stroke-linecap="round" />`; break;
    case 2: mouthSVG = `<path d="M45,55 Q50,62 55,55 Z" fill="#E85D84" stroke="#3D2C35" stroke-width="1.4" stroke-linejoin="round" />`; break;
    case 3: mouthSVG = `<path d="M47,56.5 Q50,58.5 53,56.5" fill="none" stroke="#3D2C35" stroke-width="1.6" stroke-linecap="round" />`; break;
    case 4: mouthSVG = `<circle cx="50" cy="57" r="2.3" fill="#E85D84" stroke="#3D2C35" stroke-width="1.3" />`; break;
    case 5: mouthSVG = `<path d="M48,55.5 Q51,56.5 48,57.5 Q51,58.5 48,59.5" fill="none" stroke="#E85D84" stroke-width="1.7" stroke-linecap="round" />`; break;
    case 6: mouthSVG = `<path d="M46,56 Q50,59 54,56" fill="none" stroke="#3D2C35" stroke-width="1.6" stroke-linecap="round" /><ellipse cx="34" cy="52" rx="4.2" ry="2.2" fill="#FF8FAB" opacity="0.65" /><ellipse cx="66" cy="52" rx="4.2" ry="2.2" fill="#FF8FAB" opacity="0.65" />`; break;
    case 7: mouthSVG = `<path d="M46,57 Q51,58 55,55" fill="none" stroke="#3D2C35" stroke-width="1.6" stroke-linecap="round" />`; break;
    default: mouthSVG = `<path d="M45.5,55.5 Q50,60 54.5,55.5" fill="none" stroke="#3D2C35" stroke-width="1.7" stroke-linecap="round" />`;
  }

  let beardSVG = '';
  if (bs === 1) {
    beardSVG = `<path d="M32,53 Q50,68 68,53 Q66,66 50,67 Q34,66 32,53 Z" fill="${hair}" opacity="0.32" />`;
  } else if (bs === 2) {
    beardSVG = `<path d="M43,54 Q50,52 57,54 L56,64 Q50,67 44,64 Z" fill="none" stroke="${hair}" stroke-width="2.4" stroke-linejoin="round" />`;
  } else if (bs === 3) {
    beardSVG = `<path d="M30,49 Q33,67 50,68 Q67,67 70,49 Q64,56 50,54 Q36,56 30,49 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.3" />`;
  } else if (bs === 4) {
    beardSVG = `<path d="M43,53.5 Q47,51.5 50,53.5 Q53,51.5 57,53.5" fill="none" stroke="${hair}" stroke-width="2.6" stroke-linecap="round" />`;
  } else if (bs === 5) {
    beardSVG = `<path d="M32,53 Q50,68 68,53 Q66,66 50,67 Q34,66 32,53 Z" fill="${hair}" opacity="0.3" /><path d="M43,53.5 Q47,51.5 50,53.5 Q53,51.5 57,53.5" fill="none" stroke="${hair}" stroke-width="2.5" stroke-linecap="round" />`;
  } else if (bs === 6) {
    beardSVG = `<path d="M45,60 L55,60 L52,67 L48,67 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.1" />`;
  } else if (bs === 7) {
    beardSVG = `<path d="M29,48 Q31,71 50,72 Q69,71 71,48 Q64,56 50,54 Q36,56 29,48 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.4" />`;
  }

  let frontHairSVG = '';
  if (hs === 13) {
    frontHairSVG = `<path d="M27,36 Q50,22 73,36 Q66,26 50,26 Q34,26 27,36 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.4" />`;
  } else if (hs === 15) {
    frontHairSVG = `<path d="M26,40 Q27,21 50,20 Q73,21 74,40 Q66,28 50,28 Q34,28 26,40 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" />`;
  } else if (hs === 8) {
    frontHairSVG = `<path d="M26,42 Q26,21 50,20 Q74,21 74,42 Q64,29 44,35 L38,29 Q32,34 26,42 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" />`;
  } else if (hs === 9 || hs === 16) {
    frontHairSVG = `<path d="M25,43 Q24,21 50,20 Q76,21 75,43 L68,35 L62,40 L55,33 L48,40 L41,33 L34,39 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" />`;
  } else if (hs === 19) {
    frontHairSVG = `<path d="M26,42 Q27,24 50,23 Q73,24 74,42 L65,35 L50,37 L35,35 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.5" /><path d="M25,31 Q50,14 77,29 Q74,36 50,33 Q28,36 25,31 Z" fill="#FFB3C6" stroke="#3D2C35" stroke-width="1.5" />`;
  } else {
    frontHairSVG = `<path d="M25,45 Q24,20 50,20 Q76,20 75,45 Q71,36 66,35 L62,41 L54,34 L48,41 L40,34 L34,40 Q29,36 25,45 Z" fill="${hair}" stroke="#3D2C35" stroke-width="1.6" stroke-linejoin="round" />`;
  }

  return `
    <svg width="${width}" height="${height}" viewBox="0 0 100 120" class="overflow-visible select-none">
      <ellipse cx="50" cy="116" rx="22" ry="3.8" fill="#3D2C35" opacity="0.22" />
      ${backHairSVG}
      ${legsAndShoesSVG}
      ${bottomSVG}
      ${topSVG}
      <rect x="46" y="64" width="8" height="7" rx="2" fill="${skin}" stroke="#3D2C35" stroke-width="1.3" />
      <path d="${headPath}" fill="${skin}" stroke="#3D2C35" stroke-width="1.6" />
      <ellipse cx="33" cy="51.5" rx="3.5" ry="1.8" fill="#FF8FAB" opacity="0.45" />
      <ellipse cx="67" cy="51.5" rx="3.5" ry="1.8" fill="#FF8FAB" opacity="0.45" />
      ${eyesSVG}
      ${beardSVG}
      ${mouthSVG}
      ${frontHairSVG}
    </svg>
  `;
}

function getAstronomicalMoonData(date = new Date()) {
  const knownNewMoonMs = Date.UTC(2000, 0, 6, 18, 14, 0);
  const synodicMonthDays = 29.530588853;
  const synodicMonthMs = synodicMonthDays * 86400000;
  let phase = ((date.getTime() - knownNewMoonMs) % synodicMonthMs) / synodicMonthMs;
  if (phase < 0) phase += 1;
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100);

  let name = 'Hilal', icon = '🌒';
  if (phase < 0.03 || phase >= 0.97) { name = 'Yeni Ay'; icon = '🌑'; }
  else if (phase < 0.22) { name = 'Hilal (Büyüyen)'; icon = '🌒'; }
  else if (phase < 0.28) { name = 'İlk Dördün'; icon = '🌓'; }
  else if (phase < 0.47) { name = 'Şişkin Ay'; icon = '🌔'; }
  else if (phase < 0.53) { name = 'Dolunay'; icon = '🌕'; }
  else if (phase < 0.72) { name = 'Şişkin Ay'; icon = '🌖'; }
  else if (phase < 0.78) { name = 'Son Dördün'; icon = '🌗'; }
  else { name = 'Hilal (Küçülen)'; icon = '🌘'; }
  return { phase, illumination, name, icon };
}
