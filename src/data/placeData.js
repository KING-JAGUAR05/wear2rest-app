export const ALL_PLACES = [
  // 🏔️ HILL STATIONS
  {
    id: '1', title: 'Manali, HP', type: 'HillStation',
    coordinates: { latitude: 32.2396, longitude: 77.1887 },
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=3000&q=80',
    desc: 'Snowy peaks & adventure',
    historical_places: [
      { 
        name: 'Hadimba Devi Temple', 
        desc: 'An ancient cave temple dedicated to Hidimbi Devi, built in 1553.',
        desc_hi: '1553 में निर्मित, हिडिम्बा देवी को समर्पित एक प्राचीन गुफा मंदिर।'
      },
      { 
        name: 'Manu Temple', 
        desc: 'Dedicated to Sage Manu, believed to be the creator of the world in Hindu mythology.',
        desc_hi: 'ऋषि मनु को समर्पित, जिन्हें हिंदू पौराणिक कथाओं में दुनिया का निर्माता माना जाता है।'
      },
      { 
        name: 'Naggar Castle', 
        desc: 'A medieval castle built in 1460 by Raja Sidh Singh of Kullu.',
        desc_hi: 'लगभग 1460 ईस्वी में कुल्लू के राजा सिद्ध सिंह द्वारा निर्मित एक मध्ययुगीन महल।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Backpacker Nest', price: '₹800/night', phone: '+91-9876543210', address: 'Old Manali, Near Bridge', link: '#' },
        { name: 'Snow View Lodge', price: '₹1200/night', phone: '+91-9876543211', address: 'Mall Road, Manali', link: '#' }
      ],
      luxury: [
        { name: 'The Himalayan Resort', price: '₹12,000/night', phone: '+91-9999988888', address: 'Hadimba Road, Manali', link: '#' },
        { name: 'Span Resort & Spa', price: '₹18,000/night', phone: '+91-9999977777', address: 'Kullu-Manali Highway', link: '#' }
      ]
    }
  },
  {
    id: '2', title: 'Shimla, HP', type: 'HillStation',
    coordinates: { latitude: 31.1048, longitude: 77.1734 },
    image: 'https://images.unsplash.com/photo-1562649846-ab413c9dd225?w=3000&q=80',
    desc: 'Queen of Hills',
    historical_places: [
      { 
        name: 'Viceregal Lodge', 
        desc: 'Also known as Rashtrapati Niwas, formerly the residence of the British Viceroy of India.',
        desc_hi: 'इसे राष्ट्रपति निवास के नाम से भी जाना जाता है, जो पहले भारत के ब्रिटिश वायसराय का निवास था।'
      },
      { 
        name: 'Christ Church', 
        desc: 'The second oldest church in North India, built in 1857 in neo-Gothic style.',
        desc_hi: 'उत्तर भारत का दूसरा सबसे पुराना चर्च, जो 1857 में नव-गोथिक शैली में बनाया गया था।'
      },
      { 
        name: 'Gaiety Theatre', 
        desc: 'A historic Victorian-style theatre opened in 1887.',
        desc_hi: '1887 में खोला गया एक ऐतिहासिक विक्टोरियन शैली का थिएटर।'
      }
    ],
    hotels: {
      budget: [
        { name: 'YMCA Shimla', price: '₹950/night', phone: '+91-1122334455', address: 'The Ridge, Shimla', link: '#' },
        { name: 'Hotel Gulmarg', price: '₹1500/night', phone: '+91-2233445566', address: 'Mall Road Extension', link: '#' }
      ],
      luxury: [
        { name: 'Wildflower Hall', price: '₹22,000/night', phone: '+91-9988776655', address: 'Chharabra, Shimla', link: '#' },
        { name: 'The Oberoi Cecil', price: '₹18,000/night', phone: '+91-8877665544', address: 'Chaura Maidan, Shimla', link: '#' }
      ]
    }
  },
  {
    id: '3', title: 'Leh Ladakh', type: 'HillStation',
    coordinates: { latitude: 34.1526, longitude: 77.5771 },
    image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=3000&q=80',
    desc: 'High passes & lakes',
    historical_places: [
      { 
        name: 'Leh Palace', 
        desc: 'A former royal palace overlooking the town of Leh, modeled on the Potala Palace in Lhasa.',
        desc_hi: 'लेह शहर के ऊपर स्थित एक पूर्व शाही महल, जिसे ल्हासा के पोटाला पैलेस की तर्ज पर बनाया गया है।'
      },
      { 
        name: 'Shanti Stupa', 
        desc: 'A white-domed Buddhist stupa on a hilltop in Chanspa, built in 1991.',
        desc_hi: 'चांसपा में एक पहाड़ी की चोटी पर स्थित एक सफेद गुंबद वाला बौद्ध स्तूप, जिसे 1991 में बनाया गया था।'
      },
      { 
        name: 'Thiksey Monastery', 
        desc: 'A gompa affiliated with the Gelug sect of Tibetan Buddhism, noted for its resemblance to the Potala Palace.',
        desc_hi: 'तिब्बती बौद्ध धर्म के गेलुग संप्रदाय से संबद्ध एक गोम्पा, जो पोटाला पैलेस से अपनी समानता के लिए जाना जाता है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Zostel Leh', price: '₹800/night', phone: '+91-9876500001', address: 'Karzoo, Leh', link: '#' },
        { name: 'Peace Guest House', price: '₹1200/night', phone: '+91-9876500002', address: 'Changspa Road', link: '#' }
      ],
      luxury: [
        { name: 'The Grand Dragon', price: '₹15,000/night', phone: '+91-9988000011', address: 'Old Road, Sheynam', link: '#' },
        { name: 'Dolkhar Resort', price: '₹18,500/night', phone: '+91-9988000022', address: 'Lower Tukcha Road', link: '#' }
      ]
    }
  },
  {
    id: '4', title: 'Gulmarg, Kashmir', type: 'HillStation',
    coordinates: { latitude: 34.0484, longitude: 74.3805 },
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?w=3000&q=80',
    desc: 'Skiing paradise',
    historical_places: [
      { 
        name: 'Maharani Temple', 
        desc: 'Built by Mohini Bai Sisodhia, wife of Maharaja Hari Singh in 1915.',
        desc_hi: '1915 में महाराजा हरि सिंह की पत्नी मोहिनी बाई सिसोदिया द्वारा निर्मित।'
      },
      { 
        name: 'St. Mary’s Church', 
        desc: 'A Victorian architectural wonder built in 1902 during British rule.',
        desc_hi: 'ब्रिटिश शासन के दौरान 1902 में निर्मित एक विक्टोरियन स्थापत्य चमत्कार।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Pine View Hotel', price: '₹2000/night', phone: '+91-7006000001', address: 'Near Gondola', link: '#' }
      ],
      luxury: [
        { name: 'The Khyber Resort', price: '₹30,000/night', phone: '+91-7006009999', address: 'Forest Block, Gulmarg', link: '#' }
      ]
    }
  },
  {
    id: '5', title: 'Munnar, Kerala', type: 'HillStation',
    coordinates: { latitude: 10.0889, longitude: 77.0595 },
    image: 'https://images.unsplash.com/photo-1596396440263-127e90e768e9?w=3000&q=80',
    desc: 'Tea gardens & mist',
    historical_places: [
      { 
        name: 'Tea Museum', 
        desc: 'Showcases the history of tea plantations in the Idukki district.',
        desc_hi: 'इडुक्की जिले में चाय बागानों के इतिहास को प्रदर्शित करता है।'
      },
      { 
        name: 'Mount Carmel Church', 
        desc: 'The first Catholic church in the high ranges, established in 1898.',
        desc_hi: 'उच्च पर्वतमाला में पहला कैथोलिक चर्च, 1898 में स्थापित।'
      },
      { 
        name: 'Marayoor Dolmens', 
        desc: 'Prehistoric megalithic burial chambers dating back to the Stone Age.',
        desc_hi: 'पाषाण युग के प्रागैतिहासिक महापाषाण दफन कक्ष।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Green View Stay', price: '₹1100/night', phone: '+91-4840001111', address: 'Tea Garden Road', link: '#' }
      ],
      luxury: [
        { name: 'Elixir Hills', price: '₹14,000/night', phone: '+91-4840009999', address: 'Mankulam, Munnar', link: '#' }
      ]
    }
  },

  // ... (Following same pattern for brevity, assuming user wants full file updated. 
  // I will update the rest of the file content in the actual tool call to match the pattern)
  {
    id: '6', title: 'Ooty, Tamil Nadu', type: 'HillStation',
    image: 'https://images.unsplash.com/photo-1548685124-747f485055b3?w=3000&q=80',
    desc: 'Blue mountains',
    historical_places: [
      { 
        name: 'Stone House', 
        desc: 'The first bungalow constructed in Ooty by John Sullivan in 1822.',
        desc_hi: '1822 में जॉन सुलिवन द्वारा ऊटी में निर्मित पहला बंगला।'
      },
      { 
        name: 'St. Stephen’s Church', 
        desc: 'One of the oldest churches in the Nilgiris, dating back to the 19th century.',
        desc_hi: 'नीलगिरी के सबसे पुराने चर्चों में से एक, जो 19वीं शताब्दी का है।'
      },
      { 
        name: 'Fernhill Palace', 
        desc: 'The erstwhile summer residence of the Maharaja of Mysore, built in 1844.',
        desc_hi: 'मैसूर के महाराजा का पूर्व ग्रीष्मकालीन निवास, 1844 में निर्मित।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Zostel Ooty', price: '₹900/night', phone: '+91-9944000001', address: 'Near Boat House', link: '#' }
      ],
      luxury: [
        { name: 'Savoy - IHCL', price: '₹16,000/night', phone: '+91-9944009999', address: 'Sylks Road, Ooty', link: '#' }
      ]
    }
  },
  {
    id: '7', title: 'Darjeeling, WB', type: 'HillStation',
    image: 'https://images.unsplash.com/photo-1544835825-9922e39c4a79?w=3000&q=80',
    desc: 'Himalayan railway',
    historical_places: [
      { 
        name: 'Ghoom Monastery', 
        desc: 'Built in 1850, it is the oldest Tibetan Buddhist monastery in Darjeeling.',
        desc_hi: '1850 में निर्मित, यह दार्जिलिंग का सबसे पुराना तिब्बती बौद्ध मठ है।'
      },
      { 
        name: 'Darjeeling Himalayan Railway', 
        desc: 'A UNESCO World Heritage Site, this toy train system was built between 1879 and 1881.',
        desc_hi: 'यूनेस्को की विश्व धरोहर स्थल, यह टॉय ट्रेन सिस्टम 1879 और 1881 के बीच बनाया गया था।'
      },
      { 
        name: 'St. Andrew’s Church', 
        desc: 'An old Anglican church built in 1843, showcasing colonial architecture.',
        desc_hi: '1843 में निर्मित एक पुराना एंग्लिकन चर्च, जो औपनिवेशिक वास्तुकला को प्रदर्शित करता है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Hideout Backpackers', price: '₹700/night', phone: '+91-3322001111', address: 'Mall Road', link: '#' }
      ],
      luxury: [
        { name: 'Mayfair Darjeeling', price: '₹13,000/night', phone: '+91-3322009999', address: 'The Mall, Darjeeling', link: '#' }
      ]
    }
  },
  {
    id: '8', title: 'Nainital, Uttarakhand', type: 'HillStation',
    image: 'https://images.unsplash.com/photo-1579603058864-7c5c080b0673?w=3000&q=80',
    desc: 'City of lakes',
    historical_places: [
      { 
        name: 'Gurney House', 
        desc: 'The historic former residence of hunter-conservationist Jim Corbett.',
        desc_hi: 'शिकारी-संरक्षणवादी जिम कॉर्बेट का ऐतिहासिक पूर्व निवास।'
      },
      { 
        name: 'Raj Bhawan', 
        desc: 'Built in 1899 as the summer residence of the Governor of North West Province.',
        desc_hi: '1899 में उत्तर पश्चिम प्रांत के गवर्नर के ग्रीष्मकालीन निवास के रूप में बनाया गया।'
      },
      { 
        name: 'Naina Devi Temple', 
        desc: 'An ancient Shakti Peeth located on the northern shore of Naini Lake.',
        desc_hi: 'नैनी झील के उत्तरी किनारे पर स्थित एक प्राचीन शक्ति पीठ।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Lakeside Inn', price: '₹1500/night', phone: '+91-5942001111', address: 'Mall Road', link: '#' }
      ],
      luxury: [
        { name: 'The Naini Retreat', price: '₹11,000/night', phone: '+91-5942009999', address: 'Ayarpatta Slopes', link: '#' }
      ]
    }
  },
  {
    id: '9', title: 'Gangtok, Sikkim', type: 'HillStation',
    image: 'https://images.unsplash.com/photo-1563806460395-5851457492c0?w=3000&q=80',
    desc: 'Gateway to Northeast',
    historical_places: [
      { 
        name: 'Rumtek Monastery', 
        desc: 'A significant Tibetan Buddhist monastery, originally built in the mid-1700s.',
        desc_hi: 'एक महत्वपूर्ण तिब्बती बौद्ध मठ, मूल रूप से 1700 के दशक के मध्य में बनाया गया था।'
      },
      { 
        name: 'Enchey Monastery', 
        desc: 'Established in 1909, meant to be the solitary temple of the protecting deities.',
        desc_hi: '1909 में स्थापित, रक्षा करने वाले देवताओं का एकांत मंदिर माना जाता है।'
      },
      { 
        name: 'Namgyal Institute of Tibetology', 
        desc: 'A museum and research center established in 1958 dedicated to Tibetan culture.',
        desc_hi: 'तिब्बती संस्कृति को समर्पित 1958 में स्थापित एक संग्रहालय और अनुसंधान केंद्र।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Tag Along Backpackers', price: '₹900/night', phone: '+91-3592001111', address: 'Development Area', link: '#' }
      ],
      luxury: [
        { name: 'Mayfair Spa Resort', price: '₹14,500/night', phone: '+91-3592009999', address: 'Ranipool', link: '#' }
      ]
    }
  },
  {
    id: '10', title: 'Mussoorie', type: 'HillStation',
    image: 'https://images.unsplash.com/photo-1626127027581-28562473456c?w=3000&q=80',
    desc: 'Queen of mountains',
    historical_places: [
      { 
        name: 'Sir George Everest’s House', 
        desc: 'The former home of the Surveyor General of India, built in 1832.',
        desc_hi: 'भारत के सर्वेक्षणकर्ता जनरल का पूर्व घर, 1832 में निर्मित।'
      },
      { 
        name: 'Christ Church', 
        desc: 'Built in 1836, it is the oldest church in the Himalayan region.',
        desc_hi: '1836 में निर्मित, यह हिमालय क्षेत्र का सबसे पुराना चर्च है।'
      },
      { 
        name: 'Landour Clock Tower', 
        desc: 'A historic landmark located in the cantonment town of Landour.',
        desc_hi: 'लैंडौर के छावनी शहर में स्थित एक ऐतिहासिक लैंडमार्क।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Bunkotel', price: '₹1200/night', phone: '+91-1350001111', address: 'Mall Road', link: '#' }
      ],
      luxury: [
        { name: 'JW Marriott', price: '₹28,000/night', phone: '+91-1350009999', address: 'Kempty Fall Road', link: '#' }
      ]
    }
  },

  // 🏖️ BEACHES
  {
    id: '11', title: 'Goa Beaches', type: 'Beach',
    coordinates: { latitude: 15.2993, longitude: 74.1240 },
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=3000&q=80',
    desc: 'Sun, sand & parties',
    historical_places: [
      { 
        name: 'Basilica of Bom Jesus', 
        desc: 'A UNESCO World Heritage Site holding the mortal remains of St. Francis Xavier.',
        desc_hi: 'एक यूनेस्को विश्व धरोहर स्थल जिसमें सेंट फ्रांसिस जेवियर के अवशेष हैं।'
      },
      { 
        name: 'Fort Aguada', 
        desc: 'A 17th-century Portuguese fort and lighthouse overlooking the Arabian Sea.',
        desc_hi: 'अरब सागर को देखता 17वीं शताब्दी का पुर्तगाली किला और लाइटहाउस।'
      },
      { 
        name: 'Chapora Fort', 
        desc: 'A ruined fort rising high above the Chapora River, built by Adil Shah.',
        desc_hi: 'आदिल शाह द्वारा निर्मित, चापोरा नदी के ऊपर एक खंडहर किला।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Zostel Goa', price: '₹900/night', phone: '+91-8888811111', address: 'Calangute Beach Road', link: '#' }
      ],
      luxury: [
        { name: 'Taj Exotica', price: '₹25,000/night', phone: '+91-7777722222', address: 'Benaulim, South Goa', link: '#' }
      ]
    }
  },
  {
    id: '12', title: 'Andaman Islands', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1599587440406-8c9d44322e72?w=3000&q=80',
    desc: 'Coral reefs & diving',
    historical_places: [
      { 
        name: 'Cellular Jail', 
        desc: 'A colonial prison used by the British to exile political prisoners, now a national memorial.',
        desc_hi: 'ब्रिटिश द्वारा राजनीतिक कैदियों को निर्वासित करने के लिए इस्तेमाल की जाने वाली एक औपनिवेशिक जेल, अब एक राष्ट्रीय स्मारक।'
      },
      { 
        name: 'Ross Island', 
        desc: 'Contains the ruins of the British administrative headquarters.',
        desc_hi: 'ब्रिटिश प्रशासनिक मुख्यालय के खंडहर शामिल हैं।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Blue Bridge Home', price: '₹2000/night', phone: '+91-3192001111', address: 'Port Blair', link: '#' }
      ],
      luxury: [
        { name: 'Taj Exotica Havelock', price: '₹35,000/night', phone: '+91-3192009999', address: 'Radhanagar Beach', link: '#' }
      ]
    }
  },
  {
    id: '13', title: 'Varkala, Kerala', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=3000&q=80',
    desc: 'Cliffs & ocean views',
    historical_places: [
      { 
        name: 'Janardanaswamy Temple', 
        desc: 'A 2000-year-old temple dedicated to Lord Vishnu.',
        desc_hi: 'भगवान विष्णु को समर्पित 2000 साल पुराना मंदिर।'
      },
      { 
        name: 'Anjengo Fort', 
        desc: 'A fort established by the British East India Company in 1684.',
        desc_hi: '1684 में ब्रिटिश ईस्ट इंडिया कंपनी द्वारा स्थापित एक किला।'
      },
      { 
        name: 'Sivagiri Mutt', 
        desc: 'The headquarters of the Sree Narayana Dharma Sangham, built in 1904.',
        desc_hi: 'श्री नारायण धर्म संघम का मुख्यालय, 1904 में निर्मित।'
      }
    ],
    hotels: {
      budget: [
        { name: 'The Lost Hostel', price: '₹800/night', phone: '+91-4700001111', address: 'North Cliff', link: '#' }
      ],
      luxury: [
        { name: 'Gateway Varkala', price: '₹9,000/night', phone: '+91-4700009999', address: 'Janardhanapuram', link: '#' }
      ]
    }
  },
  {
    id: '14', title: 'Pondicherry', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1596700862085-3037207c7423?w=3000&q=80',
    desc: 'French colony vibes',
    historical_places: [
      { 
        name: 'Aurobindo Ashram', 
        desc: 'Founded in 1926 by Sri Aurobindo and Mirra Alfassa (The Mother).',
        desc_hi: '1926 में श्री अरबिंदो और मीरा अल्फासा (द मदर) द्वारा स्थापित।'
      },
      { 
        name: 'Basilica of the Sacred Heart', 
        desc: 'A Gothic-style Catholic church situated on the south boulevard.',
        desc_hi: 'दक्षिण बुलेवार्ड पर स्थित एक गोथिक शैली का कैथोलिक चर्च।'
      },
      { 
        name: 'French War Memorial', 
        desc: 'Built in 1971 to honor the soldiers who died during WWI.',
        desc_hi: 'प्रथम विश्व युद्ध के दौरान मारे गए सैनिकों के सम्मान में 1971 में बनाया गया।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Micasa Hostel', price: '₹900/night', phone: '+91-4130001111', address: 'MG Road', link: '#' }
      ],
      luxury: [
        { name: 'Palais de Mahe', price: '₹14,000/night', phone: '+91-4130009999', address: 'White Town', link: '#' }
      ]
    }
  },
  {
    id: '15', title: 'Gokarna, Karnataka', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1598462057796-03f19114b771?w=3000&q=80',
    desc: 'Peaceful paradise',
    historical_places: [
      { 
        name: 'Mahabaleshwar Temple', 
        desc: 'A 4th-century CE Hindu temple built in the classical Dravidian style.',
        desc_hi: 'शास्त्रीय द्रविड़ शैली में निर्मित चौथी शताब्दी ईस्वी का हिंदू मंदिर।'
      },
      { 
        name: 'Mirjan Fort', 
        desc: 'A 16th-century fort known for its architectural elegance and history of battles.',
        desc_hi: '16वीं शताब्दी का किला जो अपनी स्थापत्य कला और युद्धों के इतिहास के लिए जाना जाता है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Zostel Gokarna', price: '₹1100/night', phone: '+91-8386001111', address: 'Kudle Beach View', link: '#' }
      ],
      luxury: [
        { name: 'Kahani Paradise', price: '₹18,000/night', phone: '+91-8386009999', address: 'Belehittal Road', link: '#' }
      ]
    }
  },
  {
    id: '16', title: 'Alibaug, Maharashtra', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1564495584-6338b007076a?w=3000&q=80',
    desc: 'Coastal getaway',
    historical_places: [
      { 
        name: 'Kolaba Fort', 
        desc: 'A sea fort built by Chhatrapati Shivaji Maharaj in 1680.',
        desc_hi: '1680 में छत्रपति शिवाजी महाराज द्वारा निर्मित एक समुद्री किला।'
      },
      { 
        name: 'Murud Janjira Fort', 
        desc: 'An impregnable island fort located nearby, famous for its cannons.',
        desc_hi: 'पास में स्थित एक अभेद्य द्वीप किला, जो अपनी तोपों के लिए प्रसिद्ध है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Coastal Stays', price: '₹1500/night', phone: '+91-2141001111', address: 'Nagaon Beach', link: '#' }
      ],
      luxury: [
        { name: 'Radisson Blu', price: '₹12,000/night', phone: '+91-2141009999', address: 'Alibaug Main Rd', link: '#' }
      ]
    }
  },
  {
    id: '17', title: 'Puri, Odisha', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1589552192750-f7d0c3c86141?w=3000&q=80',
    desc: 'Temple & beach',
    historical_places: [
      { 
        name: 'Jagannath Temple', 
        desc: 'A major Hindu temple dedicated to Jagannath, built in the 12th century.',
        desc_hi: 'भगवान जगन्नाथ को समर्पित एक प्रमुख हिंदू मंदिर, 12वीं शताब्दी में निर्मित।'
      },
      { 
        name: 'Konark Sun Temple', 
        desc: 'A 13th-century UNESCO World Heritage Site located nearby, shaped like a giant chariot.',
        desc_hi: 'पास में स्थित 13वीं शताब्दी का यूनेस्को विश्व धरोहर स्थल, जिसे एक विशाल रथ के आकार में बनाया गया है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Puri Beach Resort', price: '₹1200/night', phone: '+91-6752001111', address: 'Marine Drive', link: '#' }
      ],
      luxury: [
        { name: 'Mayfair Waves', price: '₹11,000/night', phone: '+91-6752009999', address: 'Chakratirtha Road', link: '#' }
      ]
    }
  },

  // 🏕️ ADVENTURE
  {
    id: '18', title: 'Rishikesh', type: 'Adventure',
    coordinates: { latitude: 30.0869, longitude: 78.2676 },
    image: 'https://images.unsplash.com/photo-1591206369811-4eeb2f03bc95?w=3000&q=80',
    desc: 'Rafting & Yoga',
    historical_places: [
      { 
        name: 'The Beatles Ashram', 
        desc: 'The abandoned ashram where The Beatles stayed in 1968.',
        desc_hi: 'वह परित्यक्त आश्रम जहाँ 1968 में द बीटल्स रुके थे।'
      },
      { 
        name: 'Lakshman Jhula', 
        desc: 'A historic suspension bridge across the Ganges, originally built in 1929.',
        desc_hi: 'गंगा के पार एक ऐतिहासिक झूला पुल, मूल रूप से 1929 में बनाया गया था।'
      },
      { 
        name: 'Triveni Ghat', 
        desc: 'An ancient ghat mentioned in Hindu epics where three rivers converge.',
        desc_hi: 'हिंदू महाकाव्यों में वर्णित एक प्राचीन घाट जहाँ तीन नदियाँ मिलती हैं।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Shiv Shakti Hostel', price: '₹600/night', phone: '+91-1352001111', address: 'Laxman Jhula', link: '#' },
        { name: 'Zostel Rishikesh', price: '₹900/night', phone: '+91-1352002222', address: 'Tapovan', link: '#' }
      ],
      luxury: [
        { name: 'Aloha On The Ganges', price: '₹12,000/night', phone: '+91-1352009999', address: 'Tapovan Road', link: '#' },
        { name: 'Taj Rishikesh', price: '₹35,000/night', phone: '+91-1352008888', address: 'Singthali', link: '#' }
      ]
    }
  },
  {
    id: '19', title: 'Jim Corbett', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1590425713437-0c7f2010884d?w=3000&q=80',
    desc: 'Tiger safari',
    historical_places: [
      { 
        name: 'Garjia Devi Temple', 
        desc: 'A sacred Shakti shrine located on a large rock in the Kosi River.',
        desc_hi: 'कोसी नदी में स्थित एक बड़ी चट्टान पर एक पवित्र शक्ति मंदिर।'
      },
      { 
        name: 'Corbett Museum', 
        desc: 'The heritage bungalow of Jim Corbett, now a museum showcasing his life.',
        desc_hi: 'जिम कॉर्बेट का विरासती बंगला, अब उनके जीवन को प्रदर्शित करने वाला संग्रहालय।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Jungle Homestay', price: '₹2000/night', phone: '+91-5947001111', address: 'Ramnagar', link: '#' }
      ],
      luxury: [
        { name: 'Taj Corbett Resort', price: '₹18,000/night', phone: '+91-5947009999', address: 'Dhikinai', link: '#' }
      ]
    }
  },
  {
    id: '20', title: 'Coorg, Karnataka', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1542111584-8898124d9b4b?w=3000&q=80',
    desc: 'Coffee plantations',
    historical_places: [
      { 
        name: 'Madikeri Fort', 
        desc: 'Originally built of mud in the 17th century, later rebuilt in granite by Tipu Sultan.',
        desc_hi: 'मूल रूप से 17वीं शताब्दी में मिट्टी से बनाया गया, बाद में टीपू सुल्तान द्वारा ग्रेनाइट में पुनर्निर्माण किया गया।'
      },
      { 
        name: 'Omkareshwara Temple', 
        desc: 'Built in 1820, this temple features a unique mix of Gothic and Islamic styles.',
        desc_hi: '1820 में निर्मित, यह मंदिर गोथिक और इस्लामी शैलियों का अनूठा मिश्रण है।'
      },
      { 
        name: 'Raja’s Seat', 
        desc: 'A garden where the kings of Kodagu used to watch the sunset.',
        desc_hi: 'एक बगीचा जहाँ कोडागु के राजा सूर्यास्त देखते थे।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Coffee Hills Stay', price: '₹1500/night', phone: '+91-8272001111', address: 'Madikeri', link: '#' }
      ],
      luxury: [
        { name: 'Evolve Back', price: '₹30,000/night', phone: '+91-8272009999', address: 'Siddapura', link: '#' }
      ]
    }
  },
  {
    id: '21', title: 'Wayanad, Kerala', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1605625441712-16782500c283?w=3000&q=80',
    desc: 'Nature trails',
    historical_places: [
      { 
        name: 'Edakkal Caves', 
        desc: 'Two natural caves known for prehistoric petroglyphs dating back to 6000 BC.',
        desc_hi: 'दो प्राकृतिक गुफाएँ जो 6000 ईसा पूर्व के प्रागैतिहासिक पेट्रोग्लिफ्स के लिए जानी जाती हैं।'
      },
      { 
        name: 'Jain Temple (Sulthan Bathery)', 
        desc: 'A 13th-century temple that was used as an ammunition battery by Tipu Sultan.',
        desc_hi: '13वीं शताब्दी का मंदिर जिसे टीपू सुल्तान द्वारा गोला-बारूद के लिए इस्तेमाल किया गया था।'
      },
      { 
        name: 'Thirunelli Temple', 
        desc: 'An ancient temple dedicated to Lord Maha Vishnu, often referred to as the Kashi of the South.',
        desc_hi: 'भगवान महाविष्णु को समर्पित एक प्राचीन मंदिर, जिसे अक्सर दक्षिण की काशी कहा जाता है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Green Mount Cottage', price: '₹1200/night', phone: '+91-4936001111', address: 'Kalpetta', link: '#' }
      ],
      luxury: [
        { name: 'Vythiri Resort', price: '₹16,000/night', phone: '+91-4936009999', address: 'Lakkidi', link: '#' }
      ]
    }
  },
  {
    id: '22', title: 'Meghalaya', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1566417711201-949437e42d76?w=3000&q=80',
    desc: 'Living root bridges',
    historical_places: [
      { 
        name: 'Nartiang Monoliths', 
        desc: 'A collection of massive monoliths believed to be erected by the Jaintia Kings.',
        desc_hi: 'विशाल अखंड पत्थरों का एक संग्रह जिसे जयंतिया राजाओं द्वारा खड़ा किया गया माना जाता है।'
      },
      { 
        name: 'Don Bosco Museum', 
        desc: 'A major center for indigenous cultures of the North East, showcasing history and heritage.',
        desc_hi: 'पूर्वोत्तर की स्वदेशी संस्कृतियों के लिए एक प्रमुख केंद्र, इतिहास और विरासत का प्रदर्शन।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Backpackers Shillong', price: '₹1000/night', phone: '+91-3642001111', address: 'Police Bazar', link: '#' }
      ],
      luxury: [
        { name: 'Ri Kynjai', price: '₹15,000/night', phone: '+91-3642009999', address: 'Umiam Lake', link: '#' }
      ]
    }
  },

  // 🕌 CULTURE / CITY / DESERT
  {
    id: '23', title: 'Jaipur, Rajasthan', type: 'Desert',
    coordinates: { latitude: 26.9124, longitude: 75.7873 },
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=3000&q=80',
    desc: 'The Pink City',
    historical_places: [
      { 
        name: 'Amber Fort', 
        desc: 'A UNESCO World Heritage Site known for its artistic style elements, built in 1592.',
        desc_hi: 'एक यूनेस्को विश्व धरोहर स्थल जो अपने कलात्मक शैली तत्वों के लिए जाना जाता है, 1592 में निर्मित।'
      },
      { 
        name: 'Hawa Mahal', 
        desc: 'The Palace of Winds, built in 1799 with 953 small windows called jharokhas.',
        desc_hi: 'हवाओं का महल, 1799 में बनाया गया जिसमें 953 छोटी खिड़कियाँ हैं जिन्हें झरोखा कहा जाता है।'
      },
      { 
        name: 'City Palace', 
        desc: 'A vast complex founded in 1727, housing museums and royal residences.',
        desc_hi: '1727 में स्थापित एक विशाल परिसर, जिसमें संग्रहालय और शाही निवास हैं।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Moustache Hostel', price: '₹600/night', phone: '+91-1410001111', address: 'MI Road', link: '#' }
      ],
      luxury: [
        { name: 'Rambagh Palace', price: '₹45,000/night', phone: '+91-1410009999', address: 'Bhawani Singh Rd', link: '#' }
      ]
    }
  },
  {
    id: '24', title: 'Udaipur, Rajasthan', type: 'Desert',
    image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?w=3000&q=80',
    desc: 'City of Lakes',
    historical_places: [
      { 
        name: 'City Palace Udaipur', 
        desc: 'A monumental complex built over 400 years, offering panoramic views of the city.',
        desc_hi: '400 वर्षों में निर्मित एक विशाल परिसर, जो शहर के मनोरम दृश्य प्रस्तुत करता है।'
      },
      { 
        name: 'Jag Mandir', 
        desc: 'A palace built on an island in Lake Pichola, also known as the Lake Garden Palace.',
        desc_hi: 'पिछोला झील में एक द्वीप पर बना महली, जिसे लेक गार्डन पैलेस भी कहा जाता है।'
      },
      { 
        name: 'Bagore Ki Haveli', 
        desc: 'A historic haveli built in the 18th century featuring a museum and cultural displays.',
        desc_hi: '18वीं शताब्दी में बनी एक ऐतिहासिक हवेली जिसमें संग्रहालय और सांस्कृतिक प्रदर्शन हैं।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Lake View Guest House', price: '₹1200/night', phone: '+91-2940001111', address: 'Lal Ghat', link: '#' }
      ],
      luxury: [
        { name: 'The Oberoi Udaivilas', price: '₹60,000/night', phone: '+91-2940009999', address: 'Lake Pichola', link: '#' }
      ]
    }
  },
  {
    id: '25', title: 'Jaisalmer', type: 'Desert',
    image: 'https://images.unsplash.com/photo-1588665792900-205318fb4851?w=3000&q=80',
    desc: 'Golden Desert',
    historical_places: [
      { 
        name: 'Jaisalmer Fort', 
        desc: 'One of the few "living forts" in the world, built in 1156 AD.',
        desc_hi: 'दुनिया के उन कुछ "जीवित किलों" में से एक, जो 1156 ईस्वी में बनाया गया था।'
      },
      { 
        name: 'Patwon Ki Haveli', 
        desc: 'A cluster of five havelis built in the 19th century, known for intricate carvings.',
        desc_hi: '19वीं शताब्दी में बनी पाँच हवेलियों का एक समूह, जो अपनी जटिल नक्काशी के लिए जाना जाता है।'
      },
      { 
        name: 'Gadisar Lake', 
        desc: 'A historic rainwater lake built by Maharaja Gadsi Singh in 1367.',
        desc_hi: '1367 में महाराजा गडसी सिंह द्वारा निर्मित एक ऐतिहासिक वर्षा जल झील।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Desert Camp', price: '₹1500/night', phone: '+91-2992001111', address: 'Sam Sand Dunes', link: '#' }
      ],
      luxury: [
        { name: 'Suryagarh', price: '₹22,000/night', phone: '+91-2992009999', address: 'Sam Road', link: '#' }
      ]
    }
  },
  {
    id: '26', title: 'Varanasi', type: 'City',
    coordinates: { latitude: 25.3176, longitude: 82.9739 },
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=3000&q=80',
    desc: 'Spiritual capital',
    historical_places: [
      { 
        name: 'Kashi Vishwanath Temple', 
        desc: 'One of the most famous Hindu temples dedicated to Lord Shiva.',
        desc_hi: 'भगवान शिव को समर्पित सबसे प्रसिद्ध हिंदू मंदिरों में से एक।'
      },
      { 
        name: 'Dashashwamedh Ghat', 
        desc: 'The main ghat in Varanasi on the Ganga River, famous for the Ganga Aarti.',
        desc_hi: 'गंगा नदी पर वाराणसी का मुख्य घाट, जो गंगा आरती के लिए प्रसिद्ध है।'
      },
      { 
        name: 'Ramnagar Fort', 
        desc: 'A sandstone fortification built in the 18th century, housing a vintage museum.',
        desc_hi: '18वीं शताब्दी में निर्मित एक बलुआ पत्थर का किला, जिसमें एक विंटेज संग्रहालय है।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Ghat Homestay', price: '₹800/night', phone: '+91-5420001111', address: 'Assi Ghat', link: '#' }
      ],
      luxury: [
        { name: 'Taj Ganges', price: '₹14,000/night', phone: '+91-5420009999', address: 'Nadesar Palace', link: '#' }
      ]
    }
  },
  {
    id: '27', title: 'Agra, UP', type: 'City',
    coordinates: { latitude: 27.1767, longitude: 78.0081 },
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=3000&q=80',
    desc: 'Taj Mahal',
    historical_places: [
      { 
        name: 'Taj Mahal', 
        desc: 'An ivory-white marble mausoleum commissioned in 1632 by Mughal emperor Shah Jahan.',
        desc_hi: '1632 में मुगल सम्राट शाहजहाँ द्वारा बनवाया गया एक हाथीदांत-सफेद संगमरमर का मकबरा।'
      },
      { 
        name: 'Agra Fort', 
        desc: 'A historic fort which was the main residence of the emperors of the Mughal Dynasty.',
        desc_hi: 'एक ऐतिहासिक किला जो मुगल वंश के सम्राटों का मुख्य निवास था।'
      },
      { 
        name: 'Fatehpur Sikri', 
        desc: 'A city founded by Mughal Emperor Akbar in 1571, serving as the capital of the Mughal Empire.',
        desc_hi: '1571 में मुगल सम्राट अकबर द्वारा स्थापित एक शहर, जो मुगल साम्राज्य की राजधानी थी।'
      }
    ],
    hotels: {
      budget: [
        { name: 'Backpacker Panda', price: '₹700/night', phone: '+91-5620001111', address: 'Fatehabad Road', link: '#' }
      ],
      luxury: [
        { name: 'The Oberoi Amarvilas', price: '₹50,000/night', phone: '+91-5620009999', address: 'Taj East Gate', link: '#' }
      ]
    }
  }
];