/* ============================================================================
   VEDIC PARIWAR — Final Phase 1 Prototype State Store (Local Demo Mode)
   OM SHREE VEDIC PARIWAR FOUNDATION — Strictly Zero-Cost Architecture
   ============================================================================ */

const STORAGE_KEY = 'vedic_pariwar_state_v2';

const DEFAULT_STATE = {
  branding: {
    omText: 'ॐ श्री',
    titleText: 'VEDIC PARIWAR',
    subText: 'FOUNDATION',
    logoUrl: './assets/vedic-logo.jpg',
    tagline: 'स्वस्थ परिवार • समृद्ध संसार | NATURAL • PURE • AUTHENTIC',
    officialWhatsApp: '919800000108',
    youtubeChannelUrl: 'https://www.youtube.com'
  },

  globalSettings: {
    registrationOpen: true,
    maintenanceMode: false,
    strictZeroCostLock: true,
    requireUploadApproval: true,
    maxPhotoUploadKb: 200,
    maxShortClipMb: 5,
    geocodingCacheOnly: true
  },

  platformSections: {
    groupsHub: true,
    listingsAndMap: true,
    youtubeGallery: true,
    mediaGallery: true,
    documents: true,
    digitalIdCard: true,
    browserPushDemo: true
  },

  notifSettings: {
    inAppEnabled: true,
    browserPushEnabled: true,
    groupBroadcasts: true,
    officerAlerts: true,
    memberDirect: true
  },

  videoRolePolicy: {
    submitRole: 'All Verified Members',
    uploadRole: 'Admin & Authorized Officers Only (≤5 MB clip)',
    approveRole: 'Main Admin & District+ Officers',
    publishRole: 'Main Admin Only'
  },

  popupConfig: {
    enabled: true,
    published: true,
    designName: 'Royal Emerald Heritage',
    logoUrl: './assets/vedic-logo.jpg',
    headline: 'WELCOME TO VEDIC PARIWAR',
    message: 'OM SHREE VEDIC PARIWAR FOUNDATION के केंद्रीय डिजिटल मंच में आपका हार्दिक स्वागत है। SHG, Gaushala, JAI GOUMATA, MJKYPPA और अन्य प्रकल्पों से जुड़ें — 100% निःशुल्क और सुरक्षित।',
    primaryBtnText: 'अभी जुड़ें (Join Now)',
    primaryBtnTarget: 'profile',
    secondaryBtnText: 'प्लेटफ़ॉर्म देखें',
    youtubeChannelUrl: 'https://www.youtube.com',
    theme: 'emerald', // emerald | ivory | saffron
    accentColor: '#c9972c',
    fontStyle: 'cinzel', // cinzel | sans
    animation: 'zoom',   // zoom | slide | fade
    frequency: 'once_per_session', // every_visit | once_per_session | once_per_day | once_ever
    introImage: './assets/hero-banner.jpg',
    youtubeUrl: ''
  },

  popupDesigns: [
    {
      id: 'des-emerald',
      name: 'Royal Emerald Heritage',
      published: true,
      theme: 'emerald',
      accentColor: '#c9972c',
      fontStyle: 'cinzel',
      animation: 'zoom',
      headline: 'WELCOME TO VEDIC PARIWAR',
      message: 'OM SHREE VEDIC PARIWAR FOUNDATION के केंद्रीय डिजिटल मंच में आपका हार्दिक स्वागत है। SHG, Gaushala, JAI GOUMATA, MJKYPPA और अन्य प्रकल्पों से जुड़ें।',
      introImage: './assets/hero-banner.jpg',
      youtubeUrl: ''
    },
    {
      id: 'des-ivory',
      name: 'Warm Ivory Classic',
      published: false,
      theme: 'ivory',
      accentColor: '#9f751a',
      fontStyle: 'cinzel',
      animation: 'fade',
      headline: 'स्वागत है — VEDIC PARIWAR',
      message: 'स्वस्थ परिवार • समृद्ध संसार। अपने ग्राम, ब्लॉक व जिले के प्रकल्पों और सेवाओं से सीधे जुड़ें।',
      introImage: './assets/group-jaigoumeta.jpg',
      youtubeUrl: ''
    }
  ],

  currentUser: {
    isLoggedIn: true,
    mainVpId: 'VP-IN-1008',
    fullName: 'आचार्य राघव शर्मा',
    whatsapp: '+919826012345',
    verificationStatus: 'verified',
    verificationCode: 'VP-482910',
    hasPin: true,
    email: 'raghav.sharma@example.org',
    state: 'Madhya Pradesh',
    district: 'Indore',
    block: 'Mhow',
    panchayat: 'Kodariya Panchayat',
    village: 'Kodariya',
    role: 'Main Admin & National Coordinator',
    joinedGroupIds: ['grp-shg', 'grp-gaushala', 'grp-jaigoumeta'],
    groupMemberIds: {
      'grp-shg': 'VPG-SHG-0118',
      'grp-gaushala': 'VPG-GSH-0204',
      'grp-jaigoumeta': 'VPG-JGM-0312'
    },
    profileExtras: {
      occupation: 'आयुर्वेद परामर्शदाता एवं सामाजिक समन्वयक',
      sevaInterest: 'SHG प्रशिक्षण, गौ सेवा व ग्राम स्वास्थ्य शिविर'
    }
  },

  members: [
    {
      id: 'mem-1',
      mainVpId: 'VP-IN-1008',
      fullName: 'आचार्य राघव शर्मा',
      whatsapp: '+919826012345',
      state: 'Madhya Pradesh',
      district: 'Indore',
      village: 'Kodariya',
      verificationStatus: 'verified',
      joinedGroupIds: ['grp-shg', 'grp-gaushala', 'grp-jaigoumeta'],
      role: 'Main Admin'
    },
    {
      id: 'mem-2',
      mainVpId: 'VP-IN-1009',
      fullName: 'श्रीमती कविता वर्मा',
      whatsapp: '+919826055432',
      state: 'Madhya Pradesh',
      district: 'Indore',
      village: 'Rau',
      verificationStatus: 'verified',
      joinedGroupIds: ['grp-shg', 'grp-jaigoumeta'],
      role: 'District Officer'
    },
    {
      id: 'mem-3',
      mainVpId: 'VP-IN-1010',
      fullName: 'श्री महेश पाटीदार',
      whatsapp: '+919425011223',
      state: 'Rajasthan',
      district: 'Udaipur',
      village: 'Badgaon',
      verificationStatus: 'pending_wa',
      joinedGroupIds: ['grp-gaushala', 'grp-mjk'],
      role: 'Member'
    },
    {
      id: 'mem-4',
      mainVpId: 'VP-IN-1011',
      fullName: 'सुश्री अनीता जोशी',
      whatsapp: '+919981234567',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      village: 'Sarnath',
      verificationStatus: 'verified',
      joinedGroupIds: ['grp-mjk', 'grp-ayurveda'],
      role: 'Block Lead'
    }
  ],

  dynamicProfileFields: [
    { id: 'pf-1', key: 'occupation', label: 'व्यवसाय / कार्यक्षेत्र', enabled: true, required: false },
    { id: 'pf-2', key: 'sevaInterest', label: 'रुचि का सेवा क्षेत्र', enabled: true, required: true },
    { id: 'pf-3', key: 'bloodGroup', label: 'रक्त समूह (Blood Group)', enabled: true, required: false },
    { id: 'pf-4', key: 'altContact', label: 'वैकल्पिक संपर्क (केवल आपात स्थिति)', enabled: false, required: false }
  ],

  groups: [
    {
      id: 'grp-shg',
      prefix: 'SHG',
      name: 'SHG Swavalamban Group',
      nameHi: 'स्वयं सहायता समूह (SHG)',
      desc: 'महिला एवं ग्रामीण स्वयं सहायता समूहों का प्रशिक्षण, उत्पाद निर्माण, बचत और सीधे बाज़ार जुड़ाव का स्वतंत्र मंच।',
      image: './assets/group-shg.jpg',
      membersCount: 1240,
      listingsCount: 48,
      requireApproval: true,
      active: true,
      leadOfficer: 'श्रीमती कविता वर्मा (जिला संयोजक)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    },
    {
      id: 'grp-gaushala',
      prefix: 'GSH',
      name: 'Gaushala Network',
      nameHi: 'गौशाला नेटवर्क (Gaushala)',
      desc: 'देशभर की गौशालाओं का प्रबंधन, चारा-पानी व्यवस्था, स्वयंसेवक समन्वय और पंचगव्य उत्पाद केंद्र।',
      image: './assets/group-gauseva.jpg',
      membersCount: 930,
      listingsCount: 39,
      requireApproval: true,
      active: true,
      leadOfficer: 'श्री महेश पाटीदार (प्रदेश प्रभारी)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    },
    {
      id: 'grp-jaigoumeta',
      prefix: 'JGM',
      name: 'JAI GOUMATA',
      nameHi: 'जय गौमाता अभियान (JAI GOUMATA)',
      desc: 'देसी गौवंश संरक्षण, जागरूकता यात्राएँ, ग्राम संपर्क और गो-आधारित परिवार संकल्प अभियान।',
      image: './assets/group-jaigoumeta.jpg',
      membersCount: 1580,
      listingsCount: 52,
      requireApproval: true,
      active: true,
      leadOfficer: 'आचार्य राघव शर्मा (राष्ट्रीय संयोजक)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    },
    {
      id: 'grp-mjk',
      prefix: 'MJK',
      name: 'MJKYPPA',
      nameHi: 'MJKYPPA संगठन',
      desc: 'युवा, परिवार एवं ग्रामीण विकास प्रकल्पों का स्वतंत्र समन्वय, सदस्य प्रबंधन और क्षेत्रीय गतिविधि रिपोर्टिंग।',
      image: './assets/group-sanskar.jpg',
      membersCount: 845,
      listingsCount: 29,
      requireApproval: false,
      active: true,
      leadOfficer: 'सुश्री अनीता जोशी (प्रमुख)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    },
    {
      id: 'grp-ayurveda',
      prefix: 'AYU',
      name: 'Ayurveda & Swasthya Parivar',
      nameHi: 'आयुर्वेद एवं स्वास्थ्य परिवार',
      desc: 'शुद्ध जड़ी-बूटी, घरेलू उपचार, वैद्य मार्गदर्शन और निःशुल्क ग्राम स्वास्थ्य शिविरों का केंद्रीय समूह।',
      image: './assets/group-ayurveda.jpg',
      membersCount: 1420,
      listingsCount: 68,
      requireApproval: true,
      active: true,
      leadOfficer: 'वैद्य देवेंद्र जोशी (संयोजक)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    },
    {
      id: 'grp-organic',
      prefix: 'ORG',
      name: 'Vedic Organic Farming',
      nameHi: 'वैदिक जैविक कृषि संघ',
      desc: 'देसी बीज बैंक, प्राकृतिक खाद, गो-आधारित खेती और किसानों को सीधे परिवारों से जोड़ने वाला मंच।',
      image: './assets/group-organic.jpg',
      membersCount: 980,
      listingsCount: 54,
      requireApproval: true,
      active: true,
      leadOfficer: 'श्री घनश्याम धाकड़ (कृषि प्रमुख)',
      sections: { listings: true, videos: true, media: true, notifications: true, reports: true }
    }
  ],

  locations: [
    { id: 'loc-in', level: 'National', depth: 0, name: 'संपूर्ण भारत (India)', code: 'IN', verified: true },
    { id: 'loc-mp', level: 'State', depth: 1, name: 'मध्य प्रदेश (Madhya Pradesh)', code: 'IN/MP', verified: true },
    { id: 'loc-ind', level: 'District', depth: 2, name: 'इंदौर जिला (Indore)', code: 'IN/MP/IND', verified: true },
    { id: 'loc-mhw', level: 'Block', depth: 3, name: 'महू ब्लॉक (Mhow)', code: 'IN/MP/IND/MHW', verified: true },
    { id: 'loc-kdrp', level: 'Panchayat', depth: 4, name: 'कोदरिया पंचायत (Kodariya Panchayat)', code: 'IN/MP/IND/MHW/KDR', verified: true },
    { id: 'loc-kdrv', level: 'Village', depth: 5, name: 'कोदरिया ग्राम (Kodariya)', code: 'IN/MP/IND/MHW/KDR/KDR', verified: true },
    { id: 'loc-rj', level: 'State', depth: 1, name: 'राजस्थान (Rajasthan)', code: 'IN/RJ', verified: true },
    { id: 'loc-udr', level: 'District', depth: 2, name: 'उदयपुर जिला (Udaipur)', code: 'IN/RJ/UDR', verified: true }
  ],

  listingCategories: ['SHG उत्पाद', 'गौशाला केंद्र', 'गौ सेवा अभियान', 'स्वास्थ्य शिविर', 'जैविक खेती', 'प्रशिक्षण / युवा'],

  dynamicListingFields: [
    { id: 'fld-1', groupId: 'all', key: 'providerName', label: 'संस्था / सेवाकर्ता का नाम', type: 'text', required: true },
    { id: 'fld-2', groupId: 'all', key: 'availability', label: 'उपलब्धता समय', type: 'text', required: true },
    { id: 'fld-3', groupId: 'all', key: 'sevaType', label: 'सेवा प्रकार', type: 'select', options: ['निःशुल्क सेवा', 'लागत मूल्य पर', 'प्रशिक्षण / शिविर', 'परामर्श'], required: true },
    { id: 'fld-4', groupId: 'all', key: 'photoNote', label: 'फोटो विवरण (Max 200 KB)', type: 'photo', required: false },
    { id: 'fld-5', groupId: 'grp-gaushala', key: 'cowCount', label: 'गौवंश संख्या (Gaushala)', type: 'number', required: false }
  ],

  listings: [
    {
      id: 'lst-1',
      order: 1,
      active: true,
      groupId: 'grp-shg',
      title: 'माँ नर्मदा महिला SHG शुद्ध मसाला एवं हर्बल इकाई',
      category: 'SHG उत्पाद',
      state: 'Madhya Pradesh',
      district: 'Indore',
      block: 'Mhow',
      village: 'Kodariya',
      lat: 22.5521,
      lng: 75.7565,
      locationVerified: true,
      status: 'approved',
      description: '35 ग्रामीण महिलाओं द्वारा निर्मित हाथ-कुटे मसाले, हर्बल चाय और प्राकृतिक धूपबत्ती।',
      custom: { providerName: 'माँ नर्मदा SHG', availability: 'सोम–शनि 9 AM – 5 PM', sevaType: 'लागत मूल्य पर' }
    },
    {
      id: 'lst-2',
      order: 2,
      active: true,
      groupId: 'grp-gaushala',
      title: 'श्री नंदीग्राम देसी गौशाला एवं पंचगव्य इकाई',
      category: 'गौशाला केंद्र',
      state: 'Gujarat',
      district: 'Rajkot',
      block: 'Jasdan',
      village: 'Aatkot',
      lat: 22.0285,
      lng: 71.1636,
      locationVerified: true,
      status: 'approved',
      description: '120+ गिर गायों का संरक्षण, शुद्ध देसी घी व पंचगव्य निर्माण और स्वयंसेवक प्रशिक्षण।',
      custom: { providerName: 'नंदीग्राम गौशाला समिति', availability: 'प्रतिदिन 6 AM – 7 PM', sevaType: 'लागत मूल्य पर', cowCount: '128' }
    },
    {
      id: 'lst-3',
      order: 3,
      active: true,
      groupId: 'grp-jaigoumeta',
      title: 'जय गौमाता ग्राम जागरूकता एवं चिकित्सा रथ',
      category: 'गौ सेवा अभियान',
      state: 'Rajasthan',
      district: 'Udaipur',
      block: 'Girwa',
      village: 'Badgaon',
      lat: 24.6248,
      lng: 73.6817,
      locationVerified: true,
      status: 'approved',
      description: 'प्रति सप्ताह 5 ग्रामों में गौ-आधारित खेती, गौ संरक्षण एवं निःशुल्क पशु सेवा संवाद।',
      custom: { providerName: 'उदयपुर JAI GOUMATA दल', availability: 'बुध–रवि 8 AM – 2 PM', sevaType: 'निःशुल्क सेवा' }
    },
    {
      id: 'lst-4',
      order: 4,
      active: true,
      groupId: 'grp-mjk',
      title: 'MJKYPPA प्रातःकालीन योग एवं युवा नेतृत्व केंद्र',
      category: 'प्रशिक्षण / युवा',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      block: 'Kashi Vidyapeeth',
      village: 'Sarnath',
      lat: 25.3763,
      lng: 83.0227,
      locationVerified: true,
      status: 'approved',
      description: 'युवाओं और बच्चों के लिए योग, प्राणायाम, श्लोक उच्चारण और ग्राम विकास प्रशिक्षण सत्र।',
      custom: { providerName: 'काशी MJKYPPA मंच', availability: 'प्रतिदिन 5:45 AM – 7:15 AM', sevaType: 'निःशुल्क सेवा' }
    },
    {
      id: 'lst-5',
      order: 5,
      active: true,
      groupId: 'grp-ayurveda',
      title: 'जड़ी-बूटी पौध नर्सरी (तुलसी, अश्वगंधा, शतावरी)',
      category: 'स्वास्थ्य शिविर',
      state: 'Maharashtra',
      district: 'Pune',
      block: 'Haveli',
      village: 'Hadapsar',
      lat: 18.5089,
      lng: 73.9259,
      locationVerified: false,
      status: 'pending',
      description: 'घरेलू औषधीय वाटिका के लिए प्रमाणित जैविक पौधों का वितरण। (Admin अनुमोदन प्रतीक्षित)',
      custom: { providerName: 'सह्याद्रि हर्बल ग्रुप', availability: 'मंगल–रवि 8 AM – 4 PM', sevaType: 'लागत मूल्य पर' }
    }
  ],

  officers: [
    {
      id: 'off-1',
      name: 'आचार्य राघव शर्मा',
      title: 'National Main Admin',
      level: 'National',
      depth: 0,
      area: 'संपूर्ण भारत (National)',
      groupName: 'All Groups',
      perms: { members: true, posts: true, listings: true, approval: true, media: true, videos: true, notifications: true, reports: true, regional: true }
    },
    {
      id: 'off-2',
      name: 'श्री महेश पाटीदार',
      title: 'State Coordinator',
      level: 'State',
      depth: 1,
      area: 'मध्य प्रदेश (MP)',
      groupName: 'Gaushala Network',
      perms: { members: true, posts: true, listings: true, approval: true, media: true, videos: false, notifications: true, reports: true, regional: true }
    },
    {
      id: 'off-3',
      name: 'श्रीमती कविता वर्मा',
      title: 'District Officer',
      level: 'District',
      depth: 2,
      area: 'इंदौर जिला (Indore)',
      groupName: 'SHG Swavalamban Group',
      perms: { members: true, posts: true, listings: true, approval: true, media: false, videos: false, notifications: true, reports: true, regional: true }
    },
    {
      id: 'off-4',
      name: 'श्री पंकज मालवीय',
      title: 'Block Officer',
      level: 'Block',
      depth: 3,
      area: 'महू ब्लॉक (Mhow)',
      groupName: 'JAI GOUMATA',
      perms: { members: false, posts: true, listings: true, approval: false, media: false, videos: false, notifications: false, reports: true, regional: true }
    },
    {
      id: 'off-5',
      name: 'श्रीमती रेखा बाई',
      title: 'Panchayat Coordinator',
      level: 'Panchayat',
      depth: 4,
      area: 'कोदरिया पंचायत',
      groupName: 'SHG Swavalamban Group',
      perms: { members: false, posts: true, listings: true, approval: false, media: false, videos: false, notifications: false, reports: false, regional: true }
    },
    {
      id: 'off-6',
      name: 'श्री दिलीप वर्मा',
      title: 'Village Volunteer Lead',
      level: 'Village',
      depth: 5,
      area: 'कोदरिया ग्राम',
      groupName: 'MJKYPPA',
      perms: { members: false, posts: true, listings: false, approval: false, media: false, videos: false, notifications: false, reports: false, regional: true }
    }
  ],

  videos: [
    {
      id: 'vid-1',
      order: 1,
      groupId: 'grp-jaigoumeta',
      playlist: 'जय गौमाता अभियान',
      youtubeId: 'ScMzIvxBSi4',
      title: 'देसी गौशाला प्रबंधन और पंचगव्य स्वावलंबन मॉडल',
      desc: 'ग्रामीण स्तर पर आत्मनिर्भर गौशाला संचालन की सरल मार्गदर्शिका।',
      thumb: './assets/group-jaigoumeta.jpg',
      status: 'approved',
      active: true
    },
    {
      id: 'vid-2',
      order: 2,
      groupId: 'grp-shg',
      playlist: 'SHG स्वावलंबन',
      youtubeId: 'inpok4MKVLM',
      title: 'ग्रामीण महिला SHG के लिए पैकेजिंग व गुणवत्ता प्रशिक्षण',
      desc: 'अपने उत्पादों को सीधे परिवारों और बाज़ार तक पहुँचाने की सरल विधि।',
      thumb: './assets/group-shg.jpg',
      status: 'approved',
      active: true
    },
    {
      id: 'vid-3',
      order: 3,
      groupId: 'grp-mjk',
      playlist: 'MJKYPPA संस्कार सत्र',
      youtubeId: 'tgbNymZ7vqY',
      title: 'स्वस्थ परिवार के लिए दैनिक प्राणायाम एवं युवा नेतृत्व',
      desc: 'पूरे परिवार के साथ प्रातःकालीन स्वास्थ्य और संस्कार अभ्यास।',
      thumb: './assets/group-sanskar.jpg',
      status: 'approved',
      active: true
    }
  ],

  mediaAlbums: [
    { id: 'med-1', groupId: 'grp-shg', album: 'SHG कार्यशाला 2026', title: 'महिला स्वावलंबन उत्पाद पैकेजिंग', image: './assets/group-shg.jpg', sizeKb: 162, status: 'approved' },
    { id: 'med-2', groupId: 'grp-jaigoumeta', album: 'जय गौमाता दर्शन', title: 'देसी गिर गौमाता व प्रातः पूजन', image: './assets/group-jaigoumeta.jpg', sizeKb: 148, status: 'approved' },
    { id: 'med-3', groupId: 'grp-gaushala', album: 'गौशाला नेटवर्क', title: 'प्रातःकालीन गौशाला सेवा केंद्र', image: './assets/group-gauseva.jpg', sizeKb: 174, status: 'approved' },
    { id: 'med-4', groupId: 'grp-ayurveda', album: 'स्वास्थ्य शिविर', title: 'औषधीय जड़ी-बूटी तैयारी कार्यशाला', image: './assets/group-ayurveda.jpg', sizeKb: 155, status: 'approved' }
  ],

  documents: [
    { id: 'doc-1', groupId: 'grp-shg', title: 'SHG समूह गठन एवं संचालन मार्गदर्शिका (PDF)', size: '680 KB', type: 'PDF', status: 'approved' },
    { id: 'doc-2', groupId: 'grp-gaushala', title: 'गौशाला प्रबंधन एवं पंचगव्य प्रशिक्षण पुस्तिका (PDF)', size: '940 KB', type: 'PDF', status: 'approved' },
    { id: 'doc-3', groupId: 'grp-jaigoumeta', title: 'जय गौमाता अभियान ग्राम संकल्प पत्र (PDF)', size: '420 KB', type: 'PDF', status: 'approved' },
    { id: 'doc-4', groupId: 'grp-mjk', title: 'MJKYPPA नियमावली एवं क्षेत्रीय रिपोर्ट फ़ॉर्मेट (PDF)', size: '510 KB', type: 'PDF', status: 'approved' }
  ],

  notifications: [
    { id: 'ntf-1', target: 'Admin', title: 'नया Listing अनुमोदन प्रतीक्षित', body: 'सह्याद्रि हर्बल ग्रुप (पुणे) की नई जड़ी-बूटी नर्सरी पोस्ट जांच हेतु प्रतीक्षित है।', time: '10 मिनट पहले', read: false },
    { id: 'ntf-2', target: 'SHG Swavalamban Group', title: 'SHG मासिक बैठक सूचना', body: 'इंदौर (महू) ब्लॉक में रविवार प्रातः 10 बजे SHG उत्पाद गुणवत्ता बैठक है।', time: '2 घंटे पहले', read: false },
    { id: 'ntf-3', target: 'All Members', title: 'Strict Zero-Cost सुरक्षा स्थिति', body: 'कोई Paid Billing या Card जुड़ा नहीं है। सभी सेवाएँ Phase 1 Local Demo मोड में सुरक्षित हैं।', time: 'आज', read: true }
  ],

  auditLogs: [
    { time: 'आज 16:38', actor: 'System', action: 'Loaded Final Phase 1 Spec: SHG, Gaushala, JAI GOUMATA, MJKYPPA' },
    { time: 'आज 16:20', actor: 'Main Admin', action: 'Verified ZERO paid API keys, ZERO credit card / billing attached' },
    { time: 'आज 15:45', actor: 'District Officer (Indore)', action: 'Approved listing: माँ नर्मदा महिला SHG इकाई' }
  ],

  providerLimits: [
    {
      provider: 'Supabase Free (PostgreSQL)',
      metric: 'Database Size',
      planLimit: '500 MB / project (No Card — confirm before Phase 2)',
      actualLiveUsage: 'NOT CONNECTED (Phase 1 Local Demo)',
      estimateLabel: 'Estimated Demo Size: < 1 MB localStorage',
      pct: 0,
      note: '7 दिन inactivity पर Pause हो सकता है (Phase 2 में live test आवश्यक)'
    },
    {
      provider: 'Supabase Free (Storage)',
      metric: 'Photos & PDFs',
      planLimit: '1 GB कुल (50 MB max/file, No Card)',
      actualLiveUsage: 'NOT CONNECTED (Phase 1 Local Demo)',
      estimateLabel: 'Plan Reference Only — Auto compress ≤ 200 KB लागू',
      pct: 0,
      note: 'Unlimited Storage नहीं है; लिमिट पर नया upload रोका जाएगा'
    },
    {
      provider: 'Supabase Free (Auth & Egress)',
      metric: 'MAU / Monthly Egress',
      planLimit: '50,000 MAU • 5 GB egress/mo (+ 5 GB cached)',
      actualLiveUsage: 'NOT CONNECTED (0 Live API Calls)',
      estimateLabel: 'No live telemetry available yet',
      pct: 0,
      note: 'लिमिट पार होने पर Fair Use Stop (₹0 Auto-Bill)'
    },
    {
      provider: 'Cloudflare Pages Free',
      metric: 'Static Hosting & CDN',
      planLimit: 'Unlimited Bandwidth • 500 builds/mo (No Card)',
      actualLiveUsage: 'NOT DEPLOYED (0 Live Hosting Calls)',
      estimateLabel: 'Phase 1 Local Preview Only',
      pct: 0,
      note: 'Cloudflare R2 (Card required) जानबूझकर Excluded'
    },
    {
      provider: 'GitHub Actions Free',
      metric: 'Optional Automation',
      planLimit: 'Public Repo Free • Private: 2,000 min/mo',
      actualLiveUsage: 'NOT CONFIGURED (0 Runs)',
      estimateLabel: 'Draft YAML Only — Not guaranteed keepalive SLA',
      pct: 0,
      note: 'Phase 2 में वास्तविक परीक्षण के बिना भरोसा न करें'
    },
    {
      provider: 'Firebase Spark (Ref Only)',
      metric: 'Firestore / Storage',
      planLimit: '1 GiB DB • 50K reads/day • Storage: Blaze Only',
      actualLiveUsage: 'NOT USED (Reference Only)',
      estimateLabel: 'Excluded for Storage — Primary stack: Supabase Free',
      pct: 0,
      note: 'बिना लिखित अनुमति कोई Blaze Upgrade नहीं'
    }
  ],

  feasibilityMatrix: [
    { feature: 'Central Platform + SHG, Gaushala, JAI GOUMATA, MJKYPPA', status: 'FREE', note: 'Modular PWA + Supabase Free PostgreSQL' },
    { feature: 'Exact Branding + Welcome Popup Studio + Saved Designs', status: 'FREE', note: 'JSON config + Publish/Unpublish + Desktop/Mobile preview' },
    { feature: 'National → State → District → Block → Panchayat → Village', status: 'FREE', note: 'PostgreSQL path_code + RLS prefix check' },
    { feature: '9 Granular Officer Permissions (DB-enforced RLS)', status: 'FREE', note: 'Phase 2 में live Supabase RLS से जुड़ेगा' },
    { feature: 'WhatsApp Identity + Duplicate Check', status: 'FREE', note: 'E.164 normalization + DB UNIQUE constraint' },
    { feature: 'Free Verification (wa.me link + Human Review / Email Auth)', status: 'LIMITED FREE', note: 'wa.me ऑटोमैटिक OTP नहीं है — Officer approval आवश्यक' },
    { feature: 'Automatic SMS OTP / Official WhatsApp Business API', status: 'NOT POSSIBLE FREE', note: 'प्रति संदेश शुल्क — बिना लिखित अनुमति बंद' },
    { feature: 'OpenStreetMap + Leaflet + GPS Nearby Search', status: 'FREE', note: 'Google Maps Paid API की बिल्कुल आवश्यकता नहीं' },
    { feature: 'Nominatim Address Geocoding', status: 'LIMITED FREE', note: 'अधिकतम 1 req/sec — DB coordinate caching अनिवार्य' },
    { feature: 'YouTube Video Embeds, Playlists & Approval', status: 'FREE', note: 'Embed restrictions व copyright नियमों का पालन' },
    { feature: 'Direct Raw HD Video Hosting', status: 'NOT POSSIBLE FREE', note: '1 GB सीमा तुरंत भर जाएगी — केवल ≤5 MB clip demo' },
    { feature: 'Photo Gallery, Albums & PDF Documents', status: 'LIMITED FREE', note: 'Supabase Free 1 GB (No Card) + Canvas compressor' },
    { feature: 'In-App Notifications + Browser Web Push', status: 'FREE', note: 'VAPID / Service Worker Push (Phase 2 live)' },
    { feature: 'Automated Bulk WhatsApp / SMS / High-Vol Email', status: 'NOT POSSIBLE FREE', note: 'Paid provider आवश्यक — स्वतः शामिल नहीं' },
    { feature: 'Backup & Recovery (JSON / CSV Export + Restore)', status: 'LIMITED FREE', note: 'Free tier में Auto Cloud Backup नहीं मिलता' },
    { feature: 'Cloudflare R2 Object Storage', status: 'NOT POSSIBLE FREE', note: 'Free quota होने पर भी Credit Card अनिवार्य — Excluded!' }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const parsed = JSON.parse(raw);
    return {
      ...JSON.parse(JSON.stringify(DEFAULT_STATE)),
      ...parsed,
      branding: { ...DEFAULT_STATE.branding, ...(parsed.branding || {}) },
      globalSettings: { ...DEFAULT_STATE.globalSettings, ...(parsed.globalSettings || {}) },
      platformSections: { ...DEFAULT_STATE.platformSections, ...(parsed.platformSections || {}) },
      notifSettings: { ...DEFAULT_STATE.notifSettings, ...(parsed.notifSettings || {}) },
      popupConfig: { ...DEFAULT_STATE.popupConfig, ...(parsed.popupConfig || {}) },
      currentUser: { ...DEFAULT_STATE.currentUser, ...(parsed.currentUser || {}) }
    };
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn('localStorage save skipped:', e);
  }
}

function addAudit(state, action, actor) {
  const now = new Date();
  const timeStr = `आज ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  state.auditLogs.unshift({
    time: timeStr,
    actor: actor || state.currentUser.fullName || 'Main Admin',
    action
  });
  state.auditLogs = state.auditLogs.slice(0, 60);
}

function maskWhatsApp(num) {
  const d = String(num || '').replace(/\D/g, '');
  if (d.length < 6) return 'Hidden';
  return `+${d.slice(0, 2)} ${d.slice(2, 4)}••• ••${d.slice(-3)}`;
}
