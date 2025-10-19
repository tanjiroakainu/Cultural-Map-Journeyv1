export interface CulturalLocation {
  id: string;
  name: string;
  country: 'Japan' | 'Korea' | 'Myanmar' | 'China' | 'Thailand' | 'Vietnam';
  province: string;
  coordinates: [number, number];
  type: 'folklore' | 'myth' | 'historical' | 'cultural';
  description: string;
  folklore: string;
  image: string;
  significance: string;
  year?: number;
  category: string;
}

export const culturalLocations: CulturalLocation[] = [
  // Japan
  {
    id: 'japan-1',
    name: 'Mount Fuji',
    country: 'Japan',
    province: 'Shizuoka',
    coordinates: [35.3606, 138.7274],
    type: 'myth',
    description: 'Sacred mountain and symbol of Japan',
    folklore: 'According to Japanese mythology, Mount Fuji was created in a single night by a goddess who descended from heaven. The mountain is home to Konohanasakuya-hime, the goddess of Mount Fuji and all volcanoes.',
    image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=400',
    significance: 'Spiritual center and UNESCO World Heritage Site',
    year: 1600,
    category: 'Sacred Mountains'
  },
  {
    id: 'japan-2',
    name: 'Itsukushima Shrine',
    country: 'Japan',
    province: 'Hiroshima',
    coordinates: [34.2958, 132.3194],
    type: 'folklore',
    description: 'Floating torii gate shrine',
    folklore: 'The shrine is dedicated to the three daughters of Susano-o no Mikoto, the Shinto god of seas and storms. The floating torii gate appears to float on water during high tide, creating a mystical appearance.',
    image: 'https://images.unsplash.com/photo-1542640244-a8b2b2b2b2b2?w=400',
    significance: 'UNESCO World Heritage Site and spiritual landmark',
    year: 593,
    category: 'Shinto Shrines'
  },
  {
    id: 'japan-3',
    name: 'Aokigahara Forest',
    country: 'Japan',
    province: 'Yamanashi',
    coordinates: [35.4722, 138.6081],
    type: 'folklore',
    description: 'Mysterious forest at the base of Mount Fuji',
    folklore: 'Known as the "Sea of Trees," this forest is steeped in Japanese folklore. It is said to be inhabited by yūrei (ghosts) and is considered one of the most haunted places in Japan. The forest is so dense that compasses often malfunction.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400',
    significance: 'Natural wonder with deep cultural significance',
    category: 'Mystical Forests'
  },
  {
    id: 'japan-4',
    name: 'Kiyomizu-dera Temple',
    country: 'Japan',
    province: 'Kyoto',
    coordinates: [34.9949, 135.7850],
    type: 'historical',
    description: 'Ancient wooden temple in Kyoto',
    folklore: 'The temple is famous for its "love stones." Legend says that if you can walk from one stone to another with your eyes closed, you will find true love. The temple\'s wooden stage was built without nails.',
    image: 'https://images.unsplash.com/photo-1542640244-a8b2b2b2b2b2?w=400',
    significance: 'UNESCO World Heritage Site and cultural treasure',
    year: 778,
    category: 'Buddhist Temples'
  },
  {
    id: 'japan-5',
    name: 'Takachiho Gorge',
    country: 'Japan',
    province: 'Miyazaki',
    coordinates: [32.7078, 131.3014],
    type: 'myth',
    description: 'Sacred gorge in Kyushu',
    folklore: 'According to Japanese mythology, this is where Amaterasu, the sun goddess, hid in a cave, plunging the world into darkness. The gorge is said to be the place where the gods descended to earth.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'Sacred site in Japanese mythology',
    category: 'Mythological Sites'
  },
  {
    id: 'japan-6',
    name: 'Yakushima Island',
    country: 'Japan',
    province: 'Kagoshima',
    coordinates: [30.3333, 130.5000],
    type: 'myth',
    description: 'Ancient cedar forest island',
    folklore: 'This mystical island is said to be the inspiration for Studio Ghibli\'s "Princess Mononoke." According to legend, the ancient cedars are inhabited by forest spirits called kodama. The island is considered a gateway between the human world and the spirit realm.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'UNESCO World Heritage Site and spiritual forest',
    year: 1993,
    category: 'Sacred Forests'
  },
  {
    id: 'japan-7',
    name: 'Nachi Falls',
    country: 'Japan',
    province: 'Wakayama',
    coordinates: [33.6700, 135.8900],
    type: 'myth',
    description: 'Sacred waterfall in Kumano',
    folklore: 'This 133-meter waterfall is considered one of Japan\'s most sacred sites. According to legend, it is home to a dragon deity who guards the Kumano region. The waterfall is said to have healing powers and is visited by pilgrims seeking spiritual purification.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'Sacred waterfall and pilgrimage site',
    category: 'Sacred Waterfalls'
  },
  {
    id: 'japan-8',
    name: 'Osorezan',
    country: 'Japan',
    province: 'Aomori',
    coordinates: [41.3333, 141.1667],
    type: 'folklore',
    description: 'Mountain of Dread - gateway to the underworld',
    folklore: 'Osorezan, meaning "Mountain of Dread," is believed to be the gateway to the Japanese underworld. According to legend, the souls of the dead gather here before crossing to the other side. The mountain is said to be guarded by Jizo, the protector of children and travelers.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'Sacred mountain and spiritual gateway',
    category: 'Sacred Mountains'
  },
  {
    id: 'japan-9',
    name: 'Togakushi Shrine',
    country: 'Japan',
    province: 'Nagano',
    coordinates: [36.7500, 138.0833],
    type: 'myth',
    description: 'Hidden door shrine in the mountains',
    folklore: 'According to legend, when Amaterasu hid in a cave, the other gods tried to lure her out. One god threw a door (togakushi) into the cave, creating this sacred site. The shrine is famous for its ninja connections and is said to be where the art of ninjutsu was perfected.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'Sacred shrine and ninja heritage site',
    year: 850,
    category: 'Shinto Shrines'
  },
  {
    id: 'japan-10',
    name: 'Mount Osore',
    country: 'Japan',
    province: 'Aomori',
    coordinates: [41.3333, 141.1667],
    type: 'folklore',
    description: 'Volcanic mountain with spiritual significance',
    folklore: 'This active volcano is considered one of Japan\'s most haunted places. According to legend, it is where the boundary between the living and dead worlds is thinnest. The mountain is said to be inhabited by spirits and is a place where people can communicate with the deceased.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
    significance: 'Sacred volcanic mountain and spiritual site',
    category: 'Sacred Mountains'
  },

  // Korea
  {
    id: 'korea-1',
    name: 'Gyeongju',
    country: 'Korea',
    province: 'Gyeongsangbuk-do',
    coordinates: [35.8562, 129.2247],
    type: 'historical',
    description: 'Ancient capital of Silla Kingdom',
    folklore: 'Gyeongju is known as the "Museum Without Walls" and is home to countless legends. The city is said to be protected by the spirit of King Munmu, who wished to become a dragon to protect Korea from Japanese pirates.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and cultural capital',
    year: 57,
    category: 'Ancient Capitals'
  },
  {
    id: 'korea-2',
    name: 'Jeju Island',
    country: 'Korea',
    province: 'Jeju',
    coordinates: [33.4996, 126.5312],
    type: 'folklore',
    description: 'Volcanic island with unique culture',
    folklore: 'Jeju is home to the legend of Seolmundae Halmang, a giant goddess who created the island. The island\'s famous haenyeo (female divers) are said to be descendants of the goddess and possess supernatural diving abilities.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and natural wonder',
    category: 'Volcanic Islands'
  },
  {
    id: 'korea-3',
    name: 'Haeinsa Temple',
    country: 'Korea',
    province: 'Gyeongsangnam-do',
    coordinates: [35.8014, 128.0981],
    type: 'historical',
    description: 'Temple housing the Tripitaka Koreana',
    folklore: 'The temple is said to have been founded by two monks who were guided by a white rabbit. The Tripitaka Koreana, the complete Buddhist scriptures carved on wooden blocks, is believed to have been created to ward off Mongol invasions.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and Buddhist treasure',
    year: 802,
    category: 'Buddhist Temples'
  },
  {
    id: 'korea-4',
    name: 'Ganghwa Island',
    country: 'Korea',
    province: 'Incheon',
    coordinates: [37.7472, 126.4853],
    type: 'folklore',
    description: 'Island with ancient dolmens and legends',
    folklore: 'The island is famous for its dolmens, ancient stone tombs. According to legend, these were created by giants who once lived on the island. The island is also home to the legend of Dangun, the mythical founder of Korea.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and archaeological treasure',
    category: 'Ancient Sites'
  },
  {
    id: 'korea-5',
    name: 'Seoraksan National Park',
    country: 'Korea',
    province: 'Gangwon-do',
    coordinates: [38.1466, 128.4222],
    type: 'folklore',
    description: 'Mountain range with spiritual significance',
    folklore: 'The mountains are said to be home to mountain spirits and are considered sacred. According to legend, the peaks were created by dragons who fought for control of the land. The area is known for its unique rock formations.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'National park and spiritual sanctuary',
    category: 'Sacred Mountains'
  },

  // Myanmar
  {
    id: 'myanmar-1',
    name: 'Bagan',
    country: 'Myanmar',
    province: 'Mandalay',
    coordinates: [21.1722, 94.8586],
    type: 'historical',
    description: 'Ancient city with thousands of pagodas',
    folklore: 'Bagan is said to have been built by King Anawrahta in the 11th century. According to legend, he built 4,446 pagodas in a single day with the help of supernatural beings. The city is considered the spiritual heart of Myanmar.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and Buddhist center',
    year: 1044,
    category: 'Ancient Cities'
  },
  {
    id: 'myanmar-2',
    name: 'Inle Lake',
    country: 'Myanmar',
    province: 'Shan State',
    coordinates: [20.5581, 96.9172],
    type: 'folklore',
    description: 'Highland lake with floating villages',
    folklore: 'The lake is home to the Intha people who live in stilt houses. According to legend, the lake was created when a dragon\'s tears filled a valley. The lake is famous for its leg-rowing fishermen who use a unique technique.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Cultural heritage and natural wonder',
    category: 'Sacred Lakes'
  },
  {
    id: 'myanmar-3',
    name: 'Golden Rock (Kyaiktiyo)',
    country: 'Myanmar',
    province: 'Mon State',
    coordinates: [17.4842, 97.0964],
    type: 'myth',
    description: 'Precariously balanced golden boulder',
    folklore: 'According to legend, the rock is balanced on a single hair of the Buddha. It is said that the rock will fall when the Buddha\'s teachings are forgotten. The rock appears to defy gravity and is considered one of Myanmar\'s most sacred sites.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Most sacred Buddhist site in Myanmar',
    category: 'Sacred Rocks'
  },
  {
    id: 'myanmar-4',
    name: 'Mandalay Palace',
    country: 'Myanmar',
    province: 'Mandalay',
    coordinates: [21.9960, 96.1080],
    type: 'historical',
    description: 'Last royal palace of Myanmar',
    folklore: 'The palace was built by King Mindon in the 19th century. According to legend, the palace was constructed in accordance with ancient astrological principles and is said to be protected by guardian spirits.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Cultural heritage and royal residence',
    year: 1857,
    category: 'Royal Palaces'
  },
  {
    id: 'myanmar-5',
    name: 'Hpa-An Caves',
    country: 'Myanmar',
    province: 'Kayin State',
    coordinates: [16.8892, 97.6342],
    type: 'folklore',
    description: 'Sacred caves with Buddhist temples',
    folklore: 'The caves are said to be home to nats (spirits) and are considered sacred. According to legend, the caves were created by a giant who dug them with his fingernails. The caves contain ancient Buddhist art and are pilgrimage sites.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Sacred caves and Buddhist art',
    category: 'Sacred Caves'
  },

  // China
  {
    id: 'china-1',
    name: 'Mount Tai',
    country: 'China',
    province: 'Shandong',
    coordinates: [36.2667, 117.1000],
    type: 'myth',
    description: 'Sacred mountain of the East',
    folklore: 'Mount Tai is considered the most sacred of China\'s Five Great Mountains. According to legend, it is where the Jade Emperor, ruler of heaven, holds court. The mountain is said to be the dwelling place of immortals and the gateway between heaven and earth.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and spiritual center',
    year: 1987,
    category: 'Sacred Mountains'
  },
  {
    id: 'china-2',
    name: 'Terracotta Army',
    country: 'China',
    province: 'Shaanxi',
    coordinates: [34.3833, 109.2667],
    type: 'myth',
    description: 'Ancient army of clay warriors',
    folklore: 'According to legend, Emperor Qin Shi Huang created this army to protect him in the afterlife. The terracotta warriors are said to be imbued with the spirits of real soldiers, and legend tells that they will come to life to defend the emperor\'s tomb.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and archaeological wonder',
    year: 1974,
    category: 'Ancient Tombs'
  },
  {
    id: 'china-3',
    name: 'Yellow Mountain',
    country: 'China',
    province: 'Anhui',
    coordinates: [30.1333, 118.1667],
    type: 'folklore',
    description: 'Mystical mountain with cloud seas',
    folklore: 'Huangshan is famous for its "cloud seas" and twisted pine trees. According to legend, the mountain is home to immortals who live in the clouds. The famous "Welcoming Pine" is said to be over 1,000 years old and possesses magical properties.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and natural wonder',
    year: 1990,
    category: 'Sacred Mountains'
  },
  {
    id: 'china-4',
    name: 'Forbidden City',
    country: 'China',
    province: 'Beijing',
    coordinates: [39.9167, 116.3833],
    type: 'historical',
    description: 'Imperial palace complex',
    folklore: 'The Forbidden City is said to be protected by dragons and phoenixes. According to legend, the palace was built according to cosmic principles, with the emperor\'s throne positioned at the center of the universe. The city is believed to be a microcosm of heaven.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and imperial residence',
    year: 1420,
    category: 'Imperial Palaces'
  },
  {
    id: 'china-5',
    name: 'Zhangjiajie',
    country: 'China',
    province: 'Hunan',
    coordinates: [29.1333, 110.4833],
    type: 'folklore',
    description: 'Avatar mountains and pillar formations',
    folklore: 'These towering sandstone pillars inspired the floating mountains in "Avatar." According to legend, the pillars are the remains of ancient trees that reached to heaven. The area is said to be inhabited by mountain spirits and is considered a gateway to other dimensions.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and natural wonder',
    year: 1992,
    category: 'Sacred Mountains'
  },

  // Thailand
  {
    id: 'thailand-1',
    name: 'Wat Phra Kaew',
    country: 'Thailand',
    province: 'Bangkok',
    coordinates: [13.7500, 100.5000],
    type: 'myth',
    description: 'Temple of the Emerald Buddha',
    folklore: 'The Emerald Buddha is Thailand\'s most sacred religious icon. According to legend, it was created by the gods themselves and possesses magical powers. The statue is said to bring prosperity and protection to the kingdom, and only the king is allowed to touch it.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Most sacred Buddhist temple in Thailand',
    year: 1782,
    category: 'Buddhist Temples'
  },
  {
    id: 'thailand-2',
    name: 'Ayutthaya',
    country: 'Thailand',
    province: 'Ayutthaya',
    coordinates: [14.3500, 100.5500],
    type: 'historical',
    description: 'Ancient capital with temple ruins',
    folklore: 'Ayutthaya was once the most powerful city in Southeast Asia. According to legend, the city was protected by guardian spirits and was considered the center of the universe. The ruins are said to be haunted by the spirits of ancient kings and warriors.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and ancient capital',
    year: 1350,
    category: 'Ancient Cities'
  },
  {
    id: 'thailand-3',
    name: 'Phi Phi Islands',
    country: 'Thailand',
    province: 'Krabi',
    coordinates: [7.7333, 98.7667],
    type: 'folklore',
    description: 'Tropical paradise islands',
    folklore: 'The Phi Phi Islands are said to be protected by sea spirits and mermaids. According to legend, the islands were created when a giant dropped pearls into the sea. The waters are believed to have healing properties and are home to mystical sea creatures.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Natural wonder and spiritual sanctuary',
    category: 'Sacred Islands'
  },
  {
    id: 'thailand-4',
    name: 'Sukhothai',
    country: 'Thailand',
    province: 'Sukhothai',
    coordinates: [17.0167, 99.8167],
    type: 'historical',
    description: 'First Thai kingdom capital',
    folklore: 'Sukhothai was the first independent Thai kingdom. According to legend, the city was founded by a prince who was guided by a white elephant. The ancient temples are said to be protected by guardian spirits and contain powerful Buddhist relics.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and cultural heritage',
    year: 1238,
    category: 'Ancient Cities'
  },
  {
    id: 'thailand-5',
    name: 'Erawan Falls',
    country: 'Thailand',
    province: 'Kanchanaburi',
    coordinates: [14.3667, 99.1333],
    type: 'folklore',
    description: 'Seven-tiered waterfall',
    folklore: 'Erawan Falls is named after the three-headed elephant from Hindu mythology. According to legend, each tier of the waterfall represents a different level of heaven. The falls are said to be inhabited by water spirits and are considered a place of spiritual purification.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Sacred waterfall and natural wonder',
    category: 'Sacred Waterfalls'
  },

  // Vietnam
  {
    id: 'vietnam-1',
    name: 'Ha Long Bay',
    country: 'Vietnam',
    province: 'Quang Ninh',
    coordinates: [20.9167, 107.0833],
    type: 'myth',
    description: 'Bay of descending dragons',
    folklore: 'Ha Long Bay is said to have been created when dragons descended from heaven to help the Vietnamese fight invaders. According to legend, the dragons spat out jewels and jade that became the islands and islets. The bay is protected by dragon spirits.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and natural wonder',
    year: 1994,
    category: 'Sacred Bays'
  },
  {
    id: 'vietnam-2',
    name: 'Hue Imperial City',
    country: 'Vietnam',
    province: 'Thua Thien Hue',
    coordinates: [16.4667, 107.5833],
    type: 'historical',
    description: 'Ancient imperial capital',
    folklore: 'Hue was the capital of Vietnam for over 140 years. According to legend, the city was built according to feng shui principles and is protected by the Perfume River dragon. The imperial tombs are said to be guarded by the spirits of past emperors.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and imperial heritage',
    year: 1802,
    category: 'Imperial Cities'
  },
  {
    id: 'vietnam-3',
    name: 'Hoi An',
    country: 'Vietnam',
    province: 'Quang Nam',
    coordinates: [15.8833, 108.3333],
    type: 'cultural',
    description: 'Ancient trading port town',
    folklore: 'Hoi An was once a major trading port. According to legend, the town is protected by the spirit of a merchant who became a guardian deity. The ancient houses are said to be inhabited by the spirits of past merchants and traders.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and cultural heritage',
    year: 1999,
    category: 'Trading Ports'
  },
  {
    id: 'vietnam-4',
    name: 'Phong Nha Caves',
    country: 'Vietnam',
    province: 'Quang Binh',
    coordinates: [17.5833, 106.2833],
    type: 'folklore',
    description: 'Underground river cave system',
    folklore: 'The Phong Nha caves are said to be the dwelling place of mountain spirits and dragons. According to legend, the caves were created by a giant dragon who carved them with its claws. The underground rivers are believed to lead to the underworld.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'UNESCO World Heritage Site and natural wonder',
    year: 2003,
    category: 'Sacred Caves'
  },
  {
    id: 'vietnam-5',
    name: 'Sapa Terraces',
    country: 'Vietnam',
    province: 'Lao Cai',
    coordinates: [22.3333, 103.8333],
    type: 'cultural',
    description: 'Rice terraces in the mountains',
    folklore: 'The Sapa terraces are said to be the work of mountain spirits who taught the local people how to farm. According to legend, the terraces follow the contours of sleeping dragons, and the rice fields are blessed by the spirits of the mountains.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    significance: 'Cultural heritage and natural wonder',
    category: 'Sacred Landscapes'
  }
];

export const provinces = {
  Japan: [
    'Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima',
    'Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa',
    'Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu',
    'Shizuoka', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara',
    'Wakayama', 'Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi',
    'Tokushima', 'Kagawa', 'Ehime', 'Kochi', 'Fukuoka', 'Saga', 'Nagasaki',
    'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima', 'Okinawa'
  ],
  Korea: [
    'Seoul', 'Busan', 'Daegu', 'Incheon', 'Gwangju', 'Daejeon', 'Ulsan',
    'Sejong', 'Gyeonggi', 'Gangwon', 'Chungbuk', 'Chungnam', 'Jeonbuk',
    'Jeonnam', 'Gyeongbuk', 'Gyeongnam', 'Jeju'
  ],
  Myanmar: [
    'Kachin', 'Kayah', 'Kayin', 'Chin', 'Sagaing', 'Tanintharyi', 'Bago',
    'Magway', 'Mandalay', 'Mon', 'Rakhine', 'Yangon', 'Shan', 'Ayeyarwady',
    'Naypyidaw'
  ],
  China: [
    'Beijing', 'Shanghai', 'Tianjin', 'Chongqing', 'Hebei', 'Shanxi', 'Liaoning',
    'Jilin', 'Heilongjiang', 'Jiangsu', 'Zhejiang', 'Anhui', 'Fujian', 'Jiangxi',
    'Shandong', 'Henan', 'Hubei', 'Hunan', 'Guangdong', 'Guangxi', 'Hainan',
    'Sichuan', 'Guizhou', 'Yunnan', 'Tibet', 'Shaanxi', 'Gansu', 'Qinghai',
    'Ningxia', 'Xinjiang', 'Hong Kong', 'Macau', 'Taiwan'
  ],
  Thailand: [
    'Bangkok', 'Chiang Mai', 'Chiang Rai', 'Phuket', 'Krabi', 'Pattaya',
    'Ayutthaya', 'Sukhothai', 'Kanchanaburi', 'Hua Hin', 'Koh Samui',
    'Koh Phi Phi', 'Pai', 'Mae Hong Son', 'Lampang', 'Nan', 'Udon Thani',
    'Khon Kaen', 'Nakhon Ratchasima', 'Surat Thani', 'Hat Yai', 'Trang'
  ],
  Vietnam: [
    'Hanoi', 'Ho Chi Minh City', 'Da Nang', 'Hai Phong', 'Can Tho', 'Hue',
    'Nha Trang', 'Da Lat', 'Vung Tau', 'Quang Ninh', 'Quang Binh', 'Quang Nam',
    'Thua Thien Hue', 'Lao Cai', 'Sapa', 'Hoi An', 'Phu Quoc', 'Mui Ne',
    'Ha Long', 'Tam Dao', 'Ba Vi', 'Cat Ba', 'Con Dao'
  ]
};

export const folkloreCategories = {
  Japan: [
    'Shinto Mythology', 'Yokai Stories', 'Samurai Legends', 'Ghost Stories',
    'Nature Spirits', 'Temple Legends', 'Mountain Folklore', 'Sea Legends',
    'Ninja Tales', 'Dragon Myths', 'Forest Spirits', 'Volcano Legends'
  ],
  Korea: [
    'Dangun Mythology', 'Dragon Legends', 'Shamanism', 'Buddhist Folklore',
    'Mountain Spirits', 'Village Tales', 'Royal Legends', 'Nature Myths',
    'Tiger Stories', 'Sea Spirits', 'Temple Guardians', 'Ancestor Worship'
  ],
  Myanmar: [
    'Buddhist Legends', 'Nat Spirits', 'Royal Chronicles', 'Mountain Folklore',
    'River Stories', 'Temple Tales', 'Village Legends', 'Dragon Myths',
    'Spirit Mediums', 'Cave Guardians', 'Forest Deities', 'Water Spirits'
  ],
  China: [
    'Dragon Mythology', 'Immortal Legends', 'Feng Shui Tales', 'Emperor Stories',
    'Mountain Spirits', 'River Gods', 'Temple Legends', 'Nature Myths',
    'Panda Folklore', 'Cloud Immortals', 'Sacred Mountains', 'Ancient Wisdom'
  ],
  Thailand: [
    'Buddhist Mythology', 'Elephant Legends', 'Spirit Houses', 'Temple Tales',
    'Sea Spirits', 'Mountain Folklore', 'Royal Chronicles', 'Nature Myths',
    'Guardian Spirits', 'Water Deities', 'Forest Guardians', 'Island Legends'
  ],
  Vietnam: [
    'Dragon Mythology', 'Ancestor Worship', 'Spirit Mediums', 'Temple Tales',
    'Mountain Spirits', 'River Gods', 'Village Legends', 'Nature Myths',
    'Warrior Spirits', 'Sea Deities', 'Cave Guardians', 'Rice Field Spirits'
  ]
};
