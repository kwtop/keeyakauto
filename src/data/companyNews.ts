export type CompanyEventPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  original?: string;
  kind?: "document";
};

type CompanyEventSection = {
  title: string;
  body: string[];
  photoSources?: string[];
  // Supplemental city imagery stays separate from the original event photographs.
  locationViews?: CompanyEventPhoto[];
};

export type CompanyEvent = {
  slug: string;
  title: string;
  date: string;
  endDate?: string;
  listedOn?: string;
  modified?: string;
  dateLabel: string;
  type: string;
  location: string;
  stage: string;
  summary: string;
  sections: CompanyEventSection[];
  panoramicCover?: boolean;
  coverMedia?: string;
  scope: string;
  images: CompanyEventPhoto[];
  citations?: string[];
};

const yunnanPhotos = "/images/company/yunnan-2026/";

const lijiangLuguSections: CompanyEventSection[] = [
  {
    title: "Jade Dragon Snow Mountain and Blue Moon Valley",
    body: [
      "For the group photo, we lined up on the stone steps by the 3,356-metre marker. The orange and blue jackets stood out against the grey sky and dark trees. Higher up, snow was falling around the 4,680-metre marker. It had settled in the cracks along the dark ridge, too.",
      "In Blue Moon Valley, the trees on the far bank had turned gold. Their reflection showed up clearly in the blue-green water, all the way to the rocks along the shore.",
    ],
    photoSources: [
      yunnanPhotos + "jade-dragon-snow-ridge.webp",
      yunnanPhotos + "jade-dragon-4680-marker.webp",
      yunnanPhotos + "blue-moon-valley-golden-trees.webp",
    ],
  },
  {
    title: "Lige Peninsula and the shores of Lugu Lake",
    body: [
      "From above Lugu Lake, you can see how little land connects Lige Peninsula to the shore. The houses are built right up to the water. Beyond their tiled roofs, the lake stretches out to the hills on the opposite bank.",
      "In a close-up from the trip, a gull spreads its wings above the others and you can see the pebbles through the ripples. Another photo looks out past strings of prayer flags, with the sun catching on the lake behind them.",
    ],
    photoSources: [
      yunnanPhotos + "lugu-lake-lige-peninsula.webp",
      yunnanPhotos + "lugu-lake-gulls.webp",
      yunnanPhotos + "lugu-lake-prayer-flags.webp",
    ],
  },
];

const kunmingDaliSections: CompanyEventSection[] = [
  {
    title: "Dounan Flower Market and Dianchi Lake",
    body: [
      "One stall at Dounan Flower Market was almost entirely roses. Bunches in cream, pink and deep red went right up to the edge of the counter. Tucked among them was a handwritten sign offering roses at 10 yuan a bunch.",
      "At another stall, purple hydrangeas in clear sleeves sat beside bunches of bright blue flowers, with tall stems of red berries behind them. We took a close-up of the blueberries, too. They came in little white baskets, some topped with a green leaf.",
      "Dounan sits near the eastern shore of Dianchi Lake. We spent some time together at the water’s edge, looking out over the lake below Kunming’s Western Hills.",
    ],
    photoSources: [
      yunnanPhotos + "dounan-flower-market.webp",
      yunnanPhotos + "dounan-roses.webp",
      yunnanPhotos + "baskets-of-blueberries.webp",
    ],
  },
  {
    title: "Dali Ancient Town and Erhai Lake",
    body: [
      "We walked through Dali’s old town and visited Erhai Lake. The stone-paved streets form a grid, with the west gate facing the Cangshan Mountains and the east gate pointing towards the lake.",
      "Rows of crops alternate with bare plots in our photo of the countryside. Beyond the pale buildings, a long band of cloud sits just below the snow on the ridge.",
      "For the group photo by the water, the front row crouched on the wet paving so the rest of us could fit in behind. A few people flashed peace signs. There’s a red-and-white boat behind the group and a small bunch of flowers in the bottom left corner.",
    ],
    photoSources: [yunnanPhotos + "fields-and-mountains.webp"],
  },
];

// Dates describe the events, not publication dates. Original source references remain in the project archive.
export const companyEvents:CompanyEvent[]=[
  {
    slug: "lijiang-lugu-lake-team-trip-2026",
    title: "KEEYAK team trip to Lijiang and Lugu Lake",
    date: "2026-11-13",
    endDate: "2026-11-16",
    dateLabel: "13 to 16 November 2026",
    listedOn: "2026-11-24",
    modified: "2026-11-24",
    type: "Team activity",
    location: "Yunnan, China",
    stage: "Company team trip",
    summary: "We bundled up for a group photo at Jade Dragon Snow Mountain on our November trip through Yunnan. We also visited Blue Moon Valley and Lugu Lake.",
    sections: lijiangLuguSections,
    scope: "Company team trip to Lijiang and Lugu Lake.",
    citations: [
      "https://www.ynxc.gov.cn/html/2025/dongtailunbo_0910/3029646.html",
      "https://www.lijiang.cn/index.php?s=Home%2FTourismContest%2Findex%2Fformid%2F18%2F",
    ],
    images: [
      {
        src: yunnanPhotos + "lijiang-team-at-snow-mountain.webp",
        width: 1080,
        height: 810,
        alt: "The KEEYAK team on the steps at the 3,356-metre marker on Jade Dragon Snow Mountain",
        caption: "",
      },
      {
        src: yunnanPhotos + "jade-dragon-snow-ridge.webp",
        width: 1080,
        height: 1440,
        alt: "A dark ridge streaked with snow below clouds on Jade Dragon Snow Mountain",
        caption: "",
      },
      {
        src: yunnanPhotos + "jade-dragon-4680-marker.webp",
        width: 900,
        height: 1200,
        alt: "Snow falling around the 4,680-metre stone marker on Jade Dragon Snow Mountain",
        caption: "",
      },
      {
        src: yunnanPhotos + "blue-moon-valley-golden-trees.webp",
        width: 900,
        height: 1350,
        alt: "Golden trees reflected in blue-green water in Blue Moon Valley",
        caption: "",
      },
      {
        src: yunnanPhotos + "lugu-lake-lige-peninsula.webp",
        width: 1080,
        height: 1440,
        alt: "Tiled rooftops on Lige Peninsula with the blue waters of Lugu Lake on either side",
        caption: "",
      },
      {
        src: yunnanPhotos + "lugu-lake-gulls.webp",
        width: 900,
        height: 1200,
        alt: "A gull with its wings spread above others near a pebbled shore",
        caption: "",
      },
      {
        src: yunnanPhotos + "lugu-lake-prayer-flags.webp",
        width: 900,
        height: 1200,
        alt: "Colourful prayer flags overlooking sunlit water at Lugu Lake",
        caption: "",
      },
    ],
  },
  {
    slug: "kunming-dali-team-trip-2026",
    title: "KEEYAK team trip to Kunming and Dali",
    date: "2026-11-09",
    endDate: "2026-11-12",
    modified: "2026-11-24",
    dateLabel: "9 to 12 November 2026",
    type: "Team activity",
    location: "Yunnan, China",
    stage: "Company team trip",
    summary: "Our whole team spent four days in Yunnan. We visited Dounan Flower Market and Dianchi Lake in Kunming, and the old town and Erhai Lake in Dali.",
    sections: kunmingDaliSections,
    panoramicCover: true,
    scope: "Company team trip to Kunming and Dali.",
    citations: [
      "https://en.www.km.gov.cn/2021-06/02/c_629372.htm",
      "https://en.www.km.gov.cn/2021-09/24/c_663298.htm",
      "https://ynmz.yn.gov.cn/index.php/cms/dimingfengcai/10523.html",
    ],
    images: [
      {
        src: yunnanPhotos + "team-by-the-lake.webp",
        width: 1620,
        height: 1080,
        alt: "KEEYAK colleagues posing by the water with a red-and-white boat behind them",
        caption: "",
      },
      {
        src: yunnanPhotos + "dounan-flower-market.webp",
        width: 900,
        height: 1200,
        alt: "Blue and purple flowers beside stems of red berries at Dounan Flower Market",
        caption: "",
      },
      {
        src: yunnanPhotos + "dounan-roses.webp",
        width: 900,
        height: 1200,
        alt: "Bunches of roses with a handwritten price sign at Dounan Flower Market",
        caption: "",
      },
      {
        src: yunnanPhotos + "baskets-of-blueberries.webp",
        width: 900,
        height: 1200,
        alt: "Blueberries piled in small white baskets",
        caption: "",
      },
      {
        src: yunnanPhotos + "fields-and-mountains.webp",
        width: 1200,
        height: 900,
        alt: "Rows of green fields below a snow-dusted mountain range in Yunnan",
        caption: "",
      },
    ],
  },
  {
    "slug": "vietnam-exhibition-2026",
    "title": "KEEYAK at the 2026 Vietnam exhibition",
    "date": "2026-05",
    "modified": "2026-11-24",
    "dateLabel": "May 2026",
    "type": "Exhibition",
    "location": "Vietnam",
    "stage": "Buyer discussions and follow-up",
    "summary": "At our stand in Vietnam, visitors used the vehicle displays to explain the work their trucks needed to do. We talked through the body and chassis with them.",
    "scope": "Special-vehicle exhibition and buyer discussions.",
    "images": [
      {
        "src": "/images/company/records/vietnam-2026-01.webp",
        "width": 1280,
        "height": 1706,
        "alt": "Category displays and meeting table at the Vietnam exhibition",
        "caption": "Special-vehicle category displays"
      },
      {
        "src": "/images/company/news-archive/vietnam-2026-stand-visitors.webp",
        "width": 1125,
        "height": 1500,
        "alt": "Three people at the Vietnam stand with brochures and vehicle panels behind them",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/vietnam-2026-catalogue.webp",
        "width": 1125,
        "height": 1500,
        "alt": "Visitors looking through printed vehicle material at the KEEYAK booth in Vietnam",
        "caption": ""
      },
      {
        "src": "/images/company/about-selected/vietnam-discussion-2026-wide.webp",
        "width": 2400,
        "height": 1800,
        "alt": "Two people reviewing a laptop and catalogue at the Vietnam exhibition booth",
        "caption": ""
      },
      {
        "src": "/images/company/records/vietnam-2026-03.webp",
        "width": 1280,
        "height": 1706,
        "alt": "Printed special-vehicle materials at the Vietnam booth",
        "caption": "Exhibition materials"
      }
    ],
    "sections": [
      {
        "title": "What visitors needed their trucks to do",
        "body": [
          "A blue sign above the stand read Zhejiang Jingyan Technology Co., Ltd. On the walls below it were pictures of cargo bodies, tankers, sanitation trucks, recovery vehicles and aerial platforms. Visitors at the May show used those pictures to start the conversation.",
          "With the job in mind, we could talk about the chassis and body together. A cargo truck that has to turn through a narrow entrance or manoeuvre in a small yard, for example, may need a shorter body."
        ],
        "photoSources": [
          "/images/company/records/vietnam-2026-01.webp",
          "/images/company/news-archive/vietnam-2026-stand-visitors.webp",
          "/images/company/news-archive/vietnam-2026-catalogue.webp"
        ]
      },
      {
        "title": "The details we needed for a quote",
        "body": [
          "When we followed up, we asked where the truck would work and where it had to be delivered. We also needed to know the quantity and capacity, any chassis preference and the buyer’s target date.",
          "We asked for drawings when buyers had them. A drawing might show which way a door needed to open or where the body needed clearance. We wrote those details down with the overall size limits to review before pricing the truck."
        ],
        "photoSources": [
          "/images/company/about-selected/vietnam-discussion-2026-wide.webp",
          "/images/company/records/vietnam-2026-03.webp"
        ]
      }
    ]
  },
  {
    "slug": "algeria-exhibition-2026",
    "title": "KEEYAK at the 2026 Algeria exhibition",
    "date": "2026-04",
    "modified": "2026-11-24",
    "dateLabel": "April 2026",
    "type": "Exhibition",
    "location": "Algeria",
    "stage": "Discussing vehicle requirements",
    "summary": "At the show in Algeria, visitors talked with us about tanker compartments, the vehicles their recovery trucks had to move and how maintenance crews would reach their tools.",
    "scope": "Special-vehicle exhibition and buyer discussions.",
    "images": [
      {
        "src": "/images/company/records/algeria-2026-01.webp",
        "width": 1800,
        "height": 2400,
        "alt": "KEEYAK colleague and visitor beside special-vehicle booth panels in Algeria",
        "caption": "Algeria exhibition · Booth photograph"
      },
      {
        "src": "/images/company/records/algeria-2026-02.webp",
        "width": 1800,
        "height": 2400,
        "alt": "Colleague and visitors in the Algeria event photo archive",
        "caption": "Company event archive · Visitor photograph"
      },
      {
        "src": "/images/company/news-archive/algeria-2026-wide-booth.webp",
        "width": 1500,
        "height": 1125,
        "alt": "Visitors seated at the KEEYAK exhibition booth beneath a red company sign in Algeria",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/algeria-2026-table-discussion.webp",
        "width": 1125,
        "height": 1500,
        "alt": "Visitors and KEEYAK colleagues gathered around a round table at the Algeria exhibition",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/algeria-2026-booth-conversation.webp",
        "width": 1125,
        "height": 1500,
        "alt": "Visitors seated in front of special-vehicle display panels at the KEEYAK stand in Algeria",
        "caption": ""
      }
    ],
    "sections": [
      {
        "title": "Tankers, recovery and workshop trucks",
        "body": [
          "When visitors asked about tankers at the April show, we started with the liquid and how much of it the truck would carry. From there we could talk about the tank material, the compartments they needed and how the crew would discharge the liquid.",
          "For recovery work, we asked which vehicles they needed to move so we could discuss the equipment ratings. With maintenance trucks, we talked about the tools the crew carried and which ones they needed to reach from outside."
        ],
        "photoSources": [
          "/images/company/records/algeria-2026-01.webp",
          "/images/company/news-archive/algeria-2026-table-discussion.webp",
          "/images/company/news-archive/algeria-2026-booth-conversation.webp"
        ]
      },
      {
        "title": "When two tanks have the same capacity",
        "body": [
          "Two tanks can hold the same volume and still differ in price. Extra compartments or a different discharge system mean more or different work for the body builder. Those choices can also affect which chassis can take the body.",
          "After the show we asked buyers where the truck was going, how many units they needed and what conditions it would work in. We kept the equipment list separate from the capacity and noted any chassis preference. That made it easier to see what each quote covered."
        ],
        "photoSources": [
          "/images/company/records/algeria-2026-02.webp"
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/algiers-mediterranean-waterfront.webp",
            "width": 1200,
            "height": 800,
            "alt": "Pale arcaded buildings rising above the Mediterranean waterfront in Algiers",
            "caption": "Algiers waterfront"
          }
        ]
      }
    ],
    "coverMedia": "algeria-wide-booth-2026"
  },
  {
    "slug": "annual-gathering-2026",
    "title": "KEEYAK annual gathering, 2026",
    "date": "2026-01",
    "modified": "2026-11-24",
    "dateLabel": "January 2026",
    "type": "Team activity",
    "location": "Company gathering",
    "stage": "Looking back on the year",
    "summary": "At our January gathering, we caught up with colleagues and heard how the previous year’s work had gone. We took a group photo with the gifts spread out in front.",
    "scope": "Company team gathering · January 2026.",
    "images": [
      {
        "src": "/images/company/records/annual-gathering-2026.webp",
        "width": 1800,
        "height": 1350,
        "alt": "KEEYAK colleagues at the 2026 annual gathering",
        "caption": "KEEYAK annual gathering · January 2026"
      }
    ],
    "sections": [
      {
        "title": "Looking back on 2025",
        "body": [
          "We spent part of our January gathering hearing from colleagues about the work they’d done in 2025.",
          "For the group photo, some of us sat on the carpet while the rest stood in front of the red screens. A few held up their gifts, and there were more red boxes spread out on the floor."
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/hangzhou-west-lake.webp",
            "width": 1200,
            "height": 800,
            "alt": "Willow branches over West Lake with a small boat and wooded hills in the distance",
            "caption": "West Lake, Hangzhou"
          }
        ]
      },
      {
        "title": "Around West Lake",
        "body": [
          "A stone bridge on one of West Lake’s causeways looks out across the water to the hills. Closer to the bank there’s a low timber pavilion, and ducks swim past the reeds."
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/hangzhou-west-lake-causeway.webp",
            "width": 1200,
            "height": 800,
            "alt": "A stone arch bridge along a willow-lined causeway at West Lake",
            "caption": ""
          },
          {
            "src": "/images/company/news-location-views/hangzhou-west-lake-pavilion.webp",
            "width": 1024,
            "height": 1280,
            "alt": "A dark timber pavilion beside West Lake in Hangzhou",
            "caption": ""
          },
          {
            "src": "/images/company/news-location-views/hangzhou-west-lake-ducks.webp",
            "width": 1200,
            "height": 800,
            "alt": "Ducks swimming past dry reeds near the shore of West Lake",
            "caption": ""
          }
        ]
      }
    ]
  },
  {
    "slug": "indonesia-exhibition-2024",
    "title": "KEEYAK at INAPA Indonesia 2024",
    "date": "2024-05",
    "modified": "2026-11-24",
    "dateLabel": "May 2024",
    "type": "Exhibition",
    "location": "Indonesia",
    "stage": "Choosing chassis and equipment",
    "summary": "Visitors sat down with us at INAPA in Jakarta to go through the brochures and discuss which chassis could take the equipment they needed.",
    "scope": "Special-vehicle exhibition · May 2024.",
    "images": [
      {
        "src": "/images/company/records/indonesia-2024-01.webp",
        "width": 1800,
        "height": 2400,
        "alt": "KEEYAK colleague discussing printed materials with visitors at the Indonesia booth",
        "caption": "Indonesia exhibition · Buyer discussion"
      },
      {
        "src": "/images/company/records/indonesia-2024-02.webp",
        "width": 1800,
        "height": 2400,
        "alt": "KEEYAK colleagues and a visitor beside the exhibition display",
        "caption": "Company exhibition photograph"
      },
      {
        "src": "/images/company/records/indonesia-2024-03.webp",
        "width": 1800,
        "height": 1350,
        "alt": "KEEYAK booth with a table and special-vehicle posters",
        "caption": "Indonesia exhibition · Booth view"
      },
      {
        "src": "/images/company/news-archive/indonesia-2024-booth-visitors.webp",
        "width": 1500,
        "height": 1125,
        "alt": "Two people standing by the vehicle displays at the INAPA booth",
        "caption": ""
      },
      {
        "src": "/images/company/records/inapa-2024.webp",
        "original": "/images/company/records/inapa-2024-original.jpg",
        "width": 1100,
        "height": 769,
        "alt": "INAPA 2024 participation certificate for Zhejiang Jingyan Technology Co., Ltd.",
        "caption": "",
        "kind": "document"
      }
    ],
    "sections": [
      {
        "title": "Picking a chassis for the equipment",
        "body": [
          "The panels around our booth table at INAPA showed cargo bodies, tankers, cranes, aerial platforms and sanitation trucks. We went through the brochures with visitors and talked about what they needed to fit before looking at chassis options.",
          "A truck-mounted crane is a good example. The chassis has to carry the weight of the crane before the first load goes on. How the buyer plans to load and use the truck helps determine whether their preferred chassis is a good fit."
        ],
        "photoSources": [
          "/images/company/news-archive/indonesia-2024-booth-visitors.webp",
          "/images/company/records/indonesia-2024-01.webp",
          "/images/company/records/indonesia-2024-02.webp"
        ]
      },
      {
        "title": "The details we took down at INAPA",
        "body": [
          "We wrote down the destination, the kind of vehicle and what the buyer intended to use it for. When someone had a chassis in mind, we added it to the notes so we could check it against the body and equipment before proposing a configuration.",
          "Our participation record for the May 2024 show in Jakarta lists the company as Zhejiang Jingyan Technology Co., Ltd."
        ],
        "photoSources": ["/images/company/records/inapa-2024.webp"],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/jakarta-kota-tua.webp",
            "width": 1200,
            "height": 800,
            "alt": "Pale façades and bicycles beside a cobbled plaza in Jakarta’s old town",
            "caption": "Kota Tua, Jakarta"
          }
        ]
      }
    ]
  },
  {
    "slug": "mexico-exhibition-2026",
    "title": "KEEYAK at the 2026 Mexico exhibition",
    "date": "2026-02",
    "modified": "2026-11-24",
    "dateLabel": "February 2026",
    "type": "Exhibition",
    "location": "Mexico",
    "stage": "Vehicle requirements and follow-up",
    "summary": "At stand M1602 in Mexico, buyers told us what their crews load onto their trucks and how they do it. We used those details to discuss custom bodies.",
    "scope": "Special-vehicle exhibition · February 2026.",
    "images": [
      {
        "src": "/images/company/about-selected/mexico-exhibition-01.webp",
        "width": 1706,
        "height": 1279,
        "alt": "KEEYAK colleagues and visitors at the Mexico exhibition booth",
        "caption": "Mexico exhibition · Company booth"
      },
      {
        "src": "/images/company/about-selected/mexico-exhibition-02.webp",
        "width": 1279,
        "height": 1706,
        "alt": "A KEEYAK colleague discussing printed vehicle information with visitors at the Mexico exhibition",
        "caption": "Mexico exhibition · Buyer discussion"
      },
      {
        "src": "/images/company/news-archive/mexico-2026-stand-visitors.webp",
        "width": 1500,
        "height": 1125,
        "alt": "Three people under the M1602 sign at the KEEYAK stand in Mexico",
        "caption": ""
      }
    ],
    "sections": [
      {
        "title": "How crews load their trucks",
        "body": [
          "The yellow panels at stand M1602 showed several truck bodies side by side. In February, we went through catalogues and reference photos with buyers from Latin America, talking about what their crews needed to carry and how they loaded a truck on a normal day.",
          "How a crew loads the truck can decide where a door goes and how much room they’ll need alongside it. It also helps us see what space the body should leave for the equipment the buyer wants."
        ],
        "photoSources": [
          "/images/company/news-archive/mexico-2026-stand-visitors.webp",
          "/images/company/about-selected/mexico-exhibition-02.webp"
        ]
      },
      {
        "title": "What went into the vehicle proposal",
        "body": [
          "We asked where the truck was going, how many units the buyer wanted and what dimensions and equipment the body called for. Buyers could name a preferred chassis or describe how the truck needed to perform.",
          "When buyers had drawings, a target date or electrical and hydraulic specifications, those details went into the request. We drew up a description of the proposed vehicle and noted what still needed to be decided before pricing."
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/central-mexico-highland-road.webp",
            "width": 1200,
            "height": 800,
            "alt": "A winding road between stone walls and agaves in the central Mexican highlands",
            "caption": "Central Mexican highlands"
          },
          {
            "src": "/images/company/news-location-views/central-mexico-maguey-fields.webp",
            "width": 1200,
            "height": 800,
            "alt": "Maguey plants on a hillside above fields in central Mexico",
            "caption": ""
          }
        ]
      }
    ]
  },
  {
    "slug": "chongqing-team-day-2025",
    "title": "KEEYAK team trip to Chongqing, 2025",
    "date": "2025-09",
    "modified": "2026-11-24",
    "dateLabel": "September 2025",
    "type": "Team activity",
    "location": "Chongqing, China",
    "stage": "Company team trip",
    "summary": "Our September team trip included Wulong’s Three Natural Bridges, a stop above the Chongqing skyline and a meal together.",
    "scope": "Company team trip · September 2025.",
    "images": [
      {
        "src": "/images/company/team-chongqing-2025.webp",
        "width": 2400,
        "height": 1800,
        "alt": "KEEYAK colleagues together above the Chongqing skyline",
        "caption": "Chongqing team trip · September 2025"
      },
      {
        "src": "/images/company/news-archive/chongqing-2025-tiansheng-bridge.webp",
        "width": 1500,
        "height": 1125,
        "alt": "KEEYAK colleagues on the entrance steps at Wulong’s Three Natural Bridges",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/chongqing-2025-elevator-group.webp",
        "width": 1125,
        "height": 1500,
        "alt": "The team with a yellow flag at the foot of a lift built against a rock face in Chongqing",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/chongqing-2025-restaurant.webp",
        "width": 1280,
        "height": 960,
        "alt": "KEEYAK colleagues gathered outside the restaurant in Chongqing",
        "caption": ""
      }
    ],
    "sections": [
      {
        "title": "The yellow flag at Wulong",
        "body": [
          "At the entrance to Wulong’s Three Natural Bridges, we lined up on the steps under the big gold sign. The yellow flag is off to the right. It’s there again in the photo at the foot of the lift, with the rock face rising behind us."
        ],
        "photoSources": [
          "/images/company/news-archive/chongqing-2025-tiansheng-bridge.webp",
          "/images/company/news-archive/chongqing-2025-elevator-group.webp"
        ]
      },
      {
        "title": "A view over Chongqing and a meal together",
        "body": [
          "At the lookout over Chongqing, there’s a red-and-cream cabin to one side and a line of cables above the group. We also shared a meal during the trip. In the photo outside the restaurant, someone is holding our yellow flag high enough for it to show above us."
        ],
        "photoSources": [
          "/images/company/news-archive/chongqing-2025-restaurant.webp"
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/chongqing-chaotianmen.webp",
            "width": 1200,
            "height": 800,
            "alt": "Chongqing’s riverside towers reflected in the water at dusk",
            "caption": "Chongqing riverfront"
          }
        ]
      }
    ]
  },
  {
    "slug": "spring-festival-2025",
    "title": "Spring Festival at KEEYAK, 2025",
    "date": "2025-01",
    "modified": "2026-11-24",
    "dateLabel": "January 2025",
    "type": "Team activity",
    "location": "Company office",
    "stage": "Spring Festival gathering",
    "summary": "We celebrated Spring Festival at the office in January 2025 and took a group photo with the gifts piled in front of us.",
    "scope": "Company team gathering · January 2025.",
    "images": [
      {
        "src": "/images/company/about-selected/spring-festival-2025.webp",
        "width": 2400,
        "height": 1730,
        "alt": "KEEYAK colleagues with Spring Festival gifts at the company office in 2025",
        "caption": "Spring Festival at the office · January 2025"
      }
    ],
    "sections": [
      {
        "title": "A group photo with the gifts",
        "body": [
          "We lined up in front of the glass partitions for the Spring Festival photo. The red cartons took up most of the space in front of us. Lower down, we set out smaller yellow and blue packages, including a row of round tins.",
          "Some stacks came almost up to shoulder height. A few of us leaned into the gaps between them to fit into the picture."
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/hangzhou-grand-canal.webp",
            "width": 1200,
            "height": 800,
            "alt": "A three-arch stone bridge crossing a canal beside traditional buildings in Hangzhou",
            "caption": "Grand Canal, Hangzhou"
          }
        ]
      },
      {
        "title": "Along Hangzhou’s Grand Canal",
        "body": [
          "In the older streets along Hangzhou’s Grand Canal, whitewashed houses come right down to the water. Worn stone steps lead to the canal in places. In the narrow lanes, red lanterns hang from the tiled eaves."
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/hangzhou-grand-canal-houses.webp",
            "width": 1200,
            "height": 800,
            "alt": "Whitewashed houses with tiled roofs along a canal in Hangzhou",
            "caption": ""
          },
          {
            "src": "/images/company/news-location-views/hangzhou-grand-canal-lanterns.webp",
            "width": 1024,
            "height": 1280,
            "alt": "Red lanterns hanging above a narrow stone lane beside the canal",
            "caption": ""
          },
          {
            "src": "/images/company/news-location-views/hangzhou-grand-canal-steps.webp",
            "width": 1200,
            "height": 800,
            "alt": "Worn stone steps descending to the canal beside a whitewashed wall",
            "caption": ""
          }
        ]
      }
    ]
  },
  {
    "slug": "spring-festival-2023",
    "title": "Spring Festival at KEEYAK, 2023",
    "date": "2023-01",
    "modified": "2026-11-24",
    "dateLabel": "January 2023",
    "type": "Team activity",
    "location": "Company office",
    "stage": "Spring Festival gathering",
    "summary": "Colleagues and visitors got together for Spring Festival in January 2023. We lined up for a photo at the office and shared a meal around a round table.",
    "scope": "Company team gathering · January 2023.",
    "images": [
      {
        "src": "/images/company/about-selected/spring-festival-2023.webp",
        "width": 1800,
        "height": 1350,
        "alt": "KEEYAK colleagues and visitors with Spring Festival gifts at the office in 2023",
        "caption": "Spring Festival gathering · January 2023"
      },
      {
        "src": "/images/company/news-archive/spring-festival-2023-gift-exchange.webp",
        "width": 1500,
        "height": 1125,
        "alt": "Two people holding Spring Festival gifts in front of the KEEYAK office sign",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/spring-festival-2023-office-visit.webp",
        "width": 1500,
        "height": 1125,
        "alt": "Two people posing beside red gift packages at the KEEYAK office",
        "caption": ""
      },
      {
        "src": "/images/company/news-archive/spring-festival-2023-shared-table.webp",
        "width": 1500,
        "height": 1013,
        "alt": "Colleagues seated around a round table covered with shared dishes",
        "caption": ""
      }
    ],
    "sections": [
      {
        "title": "New Year greetings at the office",
        "body": [
          "We exchanged gifts and New Year greetings at the office. When it was time for a photo, colleagues and visitors squeezed into the corner by the KEEYAK sign.",
          "Some of us sat on the floor. One colleague in green stretched out across the front, and everyone else fitted in behind. The red and gold packages are lined up beneath the company name on the glass wall."
        ],
        "photoSources": [
          "/images/company/news-archive/spring-festival-2023-gift-exchange.webp",
          "/images/company/news-archive/spring-festival-2023-office-visit.webp"
        ]
      },
      {
        "title": "Around the table",
        "body": [
          "The dishes covered most of the centre of the round table. When someone took the photo, people leaned in from both sides. A few were still looking down at their plates."
        ],
        "photoSources": [
          "/images/company/news-archive/spring-festival-2023-shared-table.webp"
        ],
        "locationViews": [
          {
            "src": "/images/company/news-location-views/hangzhou-longjing-tea-hills.webp",
            "width": 1200,
            "height": 800,
            "alt": "Curving rows of tea bushes under trees in the Longjing area of Hangzhou",
            "caption": "Longjing tea hills, Hangzhou"
          }
        ]
      }
    ]
  }
];

// Use the listing date for archive order when it is recorded.
export const companyEventsByRecency = [...companyEvents].sort((a, b) =>
  (b.listedOn ?? b.date).localeCompare(a.listedOn ?? a.date),
);
export const eventHref=(event:CompanyEvent)=>`/about/news/${event.slug}/`;
