import type { Property } from '../types';

export const atlasProperties: Property[] = [
  {
    id: 'atlas-bouskoura-villa',
    slug: 'villa-contemporaine-bouskoura',
    clientSlug: 'client1',
    title: {
      fr: 'Villa d’architecte avec piscine miroir à Bouskoura',
      ar: 'فيلا معمارية مع مسبح لا متناهي في بوسكورة',
    },
    subtitle: {
      fr: 'Travertin clair, cèdre foncé et parc paysager privé en lisière de forêt',
      ar: 'حجر الترافرتين وخشب الأرز وحديقة خاصة محاذية للغابة',
    },
    editorialTag: {
      fr: 'Mandat exclusif',
      ar: 'تفويض حصري',
    },
    location: {
      fr: 'Bouskoura, Casablanca',
      ar: 'بوسكورة، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Bouskoura',
      ar: 'بوسكورة',
    },
    priceMAD: 8900000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 5,
    bathrooms: 5,
    areaSqm: 540,
    landSqm: 1150,
    reference: 'ATL-BSK-01',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Façade sud en pierre naturelle et bassin à débordement',
        ar: 'الواجهة الجنوبية بالحجر الطبيعي والمسبح اللامتناهي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Vue extérieure et terrasse en pierre au coucher du soleil',
          ar: 'إطلالة خارجية وشرفة حجرية عند الغروب',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud-Ouest · 1 150 m²',
        referenceCode: 'ATL-BSK-01',
        caption: {
          fr: 'Plan masse, distribution des suites et orientation solaire',
          ar: 'مخطط المساحة وتوزيع الأجنحة والتوجيه الشمسي',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Note de matérialité intérieure : chêne, pierre calcaire et lin',
          ar: 'تفاصيل المواد الداخلية: خشب البلوط والحجر الجيري والكتان',
        },
      },
    ],
    description: {
      fr: 'Implantée au cœur d’un domaine résidentiel calme à Bouskoura, cette villa contemporaine articule des volumes épurés autour d’un jardin d’oliviers et d’un couloir de nage chauffé. Le rez-de-chaussée offre une double réception baignée de lumière grâce aux baies vitrées toute hauteur, une cuisine équipée en chêne fumé et une suite d’invités ouvrant sur le jardin.',
      ar: 'تقع هذه الفيلا المعاصرة في قلب مجمع سكني هادئ ببوسكورة، وتتميز بأحجام معمارية أنيقة تحيط بحديقة زيتون ومسبح مدفأ. يضم الطابق الأرضي صالوناً مزدوجاً مشرقاً بواجهات زجاجية كاملة الارتفاع ومطبخاً مجهزاً وجناحاً للضيوف يطل على الحديقة.',
    },
    neighborhoodNote: {
      fr: 'À vingt minutes du centre financier de Casablanca, Bouskoura offre un microclimat boisé unique autour de sa forêt d’eucalyptus, de ses golfs et de ses écoles internationales.',
      ar: 'على بعد عشرين دقيقة من المركز المالي للدار البيضاء، توفر بوسكورة بيئة خضراء هادئة محيطة بالغابة وملاعب الغولف والمدارس الدولية.',
    },
    features: {
      fr: [
        'Piscine à débordement chauffée 16 m',
        'Domotique intégrée & climatisation gainable',
        'Cuisine principale et cuisine de service',
        'Suite parentale avec double dressing et terrasse',
        'Logement de personnel indépendant & garage 3 véhicules',
      ],
      ar: [
        'مسبح لا متناهي مدفأ بطول 16 متراً',
        'نظام منزل ذكي وتكييف مركزي مدمج',
        'مطبخ رئيسي ومطبخ خدمات منفصل',
        'جناح رئيسي مع غرفتي ملابس وشرفة خاصة',
        'سكن مستقل للموظفين ومرآب لـ 3 سيارات',
      ],
    },
  },
  {
    id: 'atlas-anfa-apartment',
    slug: 'appartement-lumineux-anfa-sup',
    clientSlug: 'client1',
    title: {
      fr: 'Appartement de réception à Anfa Supérieur',
      ar: 'شقة فاخرة للاستقبال في أنفا العليا',
    },
    subtitle: {
      fr: 'Double hauteur sous plafond, boiseries en chêne clair et vue dégagée',
      ar: 'سقف مزدوج الارتفاع وأعمال خشبية من البلوط وإطلالة مفتوحة',
    },
    editorialTag: {
      fr: 'Sélection éditoriale',
      ar: 'اختيار تحريري',
    },
    location: {
      fr: 'Anfa, Casablanca',
      ar: 'أنفا، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Anfa',
      ar: 'أنفا',
    },
    priceMAD: 4450000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 235,
    reference: 'ATL-ANF-02',
    yearBuilt: 2023,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Salon cathédrale et menuiserie sur mesure en chêne',
        ar: 'صالون بارتفاع مزدوج وتصميم خشبي مخصص',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Espace de vie principal baigné de lumière naturelle',
          ar: 'فضاء المعيشة الرئيسي المضاء طبيعياً',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 235 m²',
        referenceCode: 'ATL-ANF-02',
        caption: {
          fr: 'Schéma d’aménagement intérieur et répartition jour / nuit',
          ar: 'مخطط التوزيع الداخلي وفصل جناح الاستقبال عن الغرف',
        },
      },
    ],
    description: {
      fr: 'Situé dans une résidence confidentielle d’Anfa, cet appartement duplex séduit par ses proportions architecturales rares, son sol en pierre calcaire beige et ses menuiseries intégrées. Une terrasse filante prolonge la salle à manger vers l’horizon atlantique.',
      ar: 'تقع هذه الشقة الدوبلكس في إقامة خاصة بأنفا، وتتميز بأبعاد معمارية نادرة وأرضيات من الحجر الجيري الفاتح وتصاميم خشبية مدمجة، مع شرفة ممتدة تطل نحو الأفق الأطلسي.',
    },
    neighborhoodNote: {
      fr: 'Quartier historique d’Anfa Supérieur, reconnu pour ses avenues arborées, son calme résidentiel et sa proximité avec la Corniche.',
      ar: 'حي أنفا العليا التاريخي المعروف بشوارعه المشجرة وهدوئه السكني وقربه من الكورنيش.',
    },
    features: {
      fr: [
        'Double hauteur de 5,4 m dans le séjour',
        'Menuiserie et bibliothèque en chêne massif',
        'Terrasse panoramique de 32 m²',
        'Deux places de parking titrées en sous-sol',
        'Résidence sécurisée avec conciergerie 24/7',
      ],
      ar: [
        'ارتفاع مزدوج للسقف بـ 5.4 متر في الصالون',
        'أعمال خشبية ومكتبة من البلوط الطبيعي',
        'شرفة بانورامية بمساحة 32 م²',
        'موقفان مخصصان للسيارات تحت الأرض',
        'إقامة مؤمنة مع خدمة استقبال على مدار الساعة',
      ],
    },
  },
  {
    id: 'atlas-cfc-apartment',
    slug: 'residence-signature-cfc',
    clientSlug: 'client1',
    title: {
      fr: 'Appartement signature à Casablanca Finance City',
      ar: 'شقة مميزة في القطب المالي للدار البيضاء',
    },
    subtitle: {
      fr: 'Prestations contemporaines face au parc central, prêt à habiter',
      ar: 'تشطيبات معاصرة مقابل الحديقة المركزية، جاهزة للسكن',
    },
    editorialTag: {
      fr: 'Vue parc',
      ar: 'إطلالة على الحديقة',
    },
    location: {
      fr: 'CFC, Casablanca',
      ar: 'القطب المالي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'CFC',
      ar: 'القطب المالي',
    },
    priceMAD: 26000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 158,
    reference: 'ATL-CFC-03',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Séjour et salle à manger en travertin face au parc d’Anfa',
        ar: 'صالون وغرفة طعام من الترافرتين مقابل حديقة أنفا',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Baies vitrées toute hauteur donnant sur la canopée du parc',
          ar: 'واجهات زجاجية كاملة تطل على المساحات الخضراء',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud-Est · 158 m²',
        referenceCode: 'ATL-CFC-03',
        caption: {
          fr: 'Plan architectural de distribution intérieure — 158 m²',
          ar: 'المخطط المعماري للتوزيع الداخلي — 158 م²',
        },
      },
    ],
    description: {
      fr: 'À quelques pas des tours financières et du parc d’Anfa, cet appartement traversant en étage élevé propose un séjour lumineux, une cuisine îlot minimaliste et deux suites complètes avec vue directe sur les jardins urbains.',
      ar: 'على بعد خطوات من الأبراج المالية وحديقة أنفا، توفر هذه الشقة في طابق علوي صالوناً مشرقاً ومطبخاً بجزيرة وسطية وجناحين كاملين بإطلالة مباشرة على الحدائق.',
    },
    neighborhoodNote: {
      fr: 'Casablanca Finance City réunit architecture contemporaine, mobilité douce, galeries commerciales et parc central de 50 hectares.',
      ar: 'يجمع القطب المالي للدار البيضاء بين العمارة المعاصرة والحديقة المركزية والخدمات الحضرية الحديثة.',
    },
    features: {
      fr: [
        'Vue directe sur le parc central CFC',
        'Isolation acoustique et vitrage double contrôle solaire',
        'Cuisine entièrement équipée haut de gamme',
        'Accès salle de sport privée de la résidence',
        'Box de rangement & place parking privative',
      ],
      ar: [
        'إطلالة مباشرة على الحديقة المركزية',
        'عزل صوتي وزجاج مزدوج عازل للحرارة',
        'مطبخ مجهز بالكامل بمعدات عالية الجودة',
        'ولوج لقاعة الرياضة الخاصة بالإقامة',
        'مخزن خاص وموقف سيارات مغطى',
      ],
    },
  },
  {
    id: 'atlas-dar-bouazza-villa',
    slug: 'villa-familiale-dar-bouazza',
    clientSlug: 'client1',
    title: {
      fr: 'Villa familiale à deux minutes de l’océan à Dar Bouazza',
      ar: 'فيلا عائلية على بعد دقيقتين من المحيط في دار بوعزة',
    },
    subtitle: {
      fr: 'Jardin clos arboré, pergola en cèdre et architecture balnéaire sobre',
      ar: 'حديقة خاصة مشجرة وبرغولا من خشب الأرز وهندسة ساحلية هادئة',
    },
    editorialTag: {
      fr: 'Bord de mer',
      ar: 'قرب البحر',
    },
    location: {
      fr: 'Dar Bouazza, Casablanca',
      ar: 'دار بوعزة، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Dar Bouazza',
      ar: 'دار بوعزة',
    },
    priceMAD: 6800000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 410,
    landSqm: 780,
    reference: 'ATL-DBZ-04',
    yearBuilt: 2022,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Terrasse pergola, piscine en pierre et vue sur le littoral atlantique',
        ar: 'شرفة مع برغولا ومسبح حجري وإطلالة على الساحل الأطلسي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Jardin côtier et couloir de nage baigné de lumière matinale',
          ar: 'حديقة ساحلية ومسبح بإضاءة صباحية طبيعية',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Nord-Ouest · 780 m²',
        referenceCode: 'ATL-DBZ-04',
        caption: {
          fr: 'Plan d’implantation et espaces extérieurs',
          ar: 'مخطط التموضع والفضاءات الخارجية',
        },
      },
    ],
    description: {
      fr: 'Pensée pour la vie de famille au bord de l’Atlantique, cette villa déploie quatre chambres à l’étage, un espace bureau calme et un salon ouvrant largement sur la pergola et le jardin.',
      ar: 'صُممت هذه الفيلا للحياة العائلية قرب المحيط الأطلسي، وتضم أربع غرف نوم في الطابق العلوي ومكتباً هادئاً وصالوناً يفتح بسلاسة على الحديقة والشرفة.',
    },
    neighborhoodNote: {
      fr: 'Secteur prisé de la côte ouest casablancaise, apprécié pour son air marin, ses plages préservées et ses campus scolaires internationaux.',
      ar: 'منطقة ساحلية مفضلة غرب الدار البيضاء، تتميز بالهواء البحري والشواطئ والمدارس الدولية.',
    },
    features: {
      fr: [
        'Proximité immédiate des écoles internationales et plages',
        'Piscine sécurisée avec volet immergé',
        'Cheminée contemporaine au bois',
        'Panneaux solaires pour eau chaude sanitaire',
        'Arrosage automatique & puits privé',
      ],
      ar: [
        'قرب مباشر من المدارس الدولية والشواطئ',
        'مسبح آمن بغطاء مدمج',
        'مدفأة خشبية معاصرة',
        'ألواح شمسية لتسخين المياه',
        'سقي أوتوماتيكي وبئر خاص',
      ],
    },
  },
  {
    id: 'atlas-maarif-apartment',
    slug: 'duplex-urbain-maarif',
    clientSlug: 'client1',
    title: {
      fr: 'Maison de ville & Duplex contemporain au Maarif',
      ar: 'منزل حضري ودوبلكس معاصر في المعاريف',
    },
    subtitle: {
      fr: 'Terrasse arborée en dernier étage, calme absolu en cœur de ville',
      ar: 'شرفة مشجرة في الطابق الأخير، هدوء تام في قلب المدينة',
    },
    editorialTag: {
      fr: 'Terrasse plein ciel',
      ar: 'شرفة علوية',
    },
    location: {
      fr: 'Maarif, Casablanca',
      ar: 'المعاريف، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Maarif',
      ar: 'المعاريف',
    },
    priceMAD: 18500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison / Duplex',
      ar: 'منزل / دوبلكس',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 185,
    reference: 'ATL-MRF-05',
    yearBuilt: 2023,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Terrasse suspendue au crépuscule avec vue sur Casablanca',
        ar: 'شرفة علوية عند الغسق بإطلالة على مدينة الدار البيضاء',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Salon extérieur en bois de cèdre et éclairage architectural',
          ar: 'صالون خارجي من خشب الأرز وإضاءة معمارية دافئة',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 185 m²',
        referenceCode: 'ATL-MRF-05',
        caption: {
          fr: 'Organisation des deux niveaux et terrasse suspendue',
          ar: 'تنظيم الطابقين والشرفة المعلقة',
        },
      },
    ],
    description: {
      fr: 'Rare bien citadin au cœur du Triangle d’Or du Maarif, ce duplex aux allures de maison sur le toit propose un séjour vitré prolongé par une terrasse de 45 m² sans vis-à-vis.',
      ar: 'عقار حضري نادر في قلب المعاريف، يتميز هذا الدوبلكس المصمم كمنزل فوق السطح بصالون زجاجي يمتد إلى شرفة بمساحة 45 م² بدون إطلالة مقابلة.',
    },
    neighborhoodNote: {
      fr: 'Vie urbaine dynamique au Triangle d’Or : librairies, galeries, tables gastronomiques et accès immédiat aux axes principaux.',
      ar: 'حياة حضرية راقية في قلب المعاريف بالقرب من المقاهي والمعارض والمحاور الرئيسية.',
    },
    features: {
      fr: [
        'Terrasse privative de 45 m² plein sud',
        'Parquet massif dans les chambres',
        'Ascenseur privatif avec code d’accès',
        'Climatisation réversible centralisée',
        'Proximité commerces, cafés et tramway',
      ],
      ar: [
        'شرفة خاصة بمساحة 45 م² باتجاه الجنوب',
        'أرضية خشبية طبيعية في غرف النوم',
        'مصعد خاص برمز سري',
        'تكييف مركزي قابل للتعديل',
        'قريب من المتاجر والمقاهي والترامواي',
      ],
    },
  },
  {
    id: 'atlas-ain-diab-penthouse',
    slug: 'penthouse-corniche-ain-diab',
    clientSlug: 'client1',
    title: {
      fr: 'Penthouse panoramique face à l’Atlantique à Ain Diab',
      ar: 'بنتهاوس بانورامي مقابل المحيط الأطلسي في عين الذئاب',
    },
    subtitle: {
      fr: 'Terrasse d’angle de 140 m², vue mer à 270° et prestations sur mesure',
      ar: 'شرفة زاوية بمساحة 140 م² وإطلالة بحرية بزاوية 270 درجة',
    },
    editorialTag: {
      fr: 'Pièce rare',
      ar: 'عقار نادر',
    },
    location: {
      fr: 'Ain Diab, Casablanca',
      ar: 'عين الذئاب، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Ain Diab',
      ar: 'عين الذئاب',
    },
    priceMAD: 11200000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Penthouse',
      ar: 'بنتهاوس',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 390,
    reference: 'ATL-ADB-06',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Terrasse nocturne sur l’océan et foyer extérieur',
        ar: 'شرفة ليلية مطلة على المحيط مع موقد خارجي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Vue panoramique sur la côte atlantique au crépuscule',
          ar: 'إطلالة بانورامية على الساحل الأطلسي عند الغسق',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest-Océan · 390 m²',
        referenceCode: 'ATL-ADB-06',
        caption: {
          fr: 'Plan complet du penthouse et terrasse panoramique',
          ar: 'المخطط الكامل للبنتهاوس والشرفة البانورامية',
        },
      },
    ],
    description: {
      fr: 'Occupant seul le dernier niveau d’une résidence confidentielle de la Corniche, ce penthouse conjugue lignes architecturales contemporaines, matériaux nobles et vue ininterrompue sur l’océan.',
      ar: 'يشغل هذا البنتهاوس الطابق الأخير بالكامل من إقامة خاصة على الكورنيش، ويجمع بين الخطوط المعمارية المعاصرة والمواد الفاخرة وإطلالة متواصلة على المحيط.',
    },
    neighborhoodNote: {
      fr: 'Première ligne sur la Corniche d’Ain Diab, entre promenades océaniques, clubs nautiques et hôtellerie de bord de mer.',
      ar: 'موقع مباشر على كورنيش عين الذئاب بين الممشى البحري والنوادي والفنادق الساحلية.',
    },
    features: {
      fr: [
        'Accès direct par ascenseur privatif',
        'Terrasse d’angle de 140 m² avec foyer extérieur',
        'Baignoire îlot face à l’océan dans la suite master',
        'Vitrage acoustique qualité marine',
        'Trois emplacements de garage fermés',
      ],
      ar: [
        'ولوج مباشر عبر مصعد خاص',
        'شرفة زاوية بمساحة 140 م² مع موقد خارجي',
        'حوض استحمام مواجه للمحيط في الجناح الرئيسي',
        'زجاج عازل للصوت مقاوم للبيئة الساحلية',
        'ثلاثة مواقف سيارات مغلقة',
      ],
    },
  },
];

export const prestigeProperties: Property[] = [
  {
    id: 'prestige-palmeraie-villa',
    slug: 'domaine-palmeraie-marrakech',
    clientSlug: 'client2',
    title: {
      fr: 'Domaine contemporain face à l’Atlas à la Palmeraie',
      ar: 'ضيعة معاصرة مطلة على جبال الأطلس في النخيل',
    },
    subtitle: {
      fr: 'Architecture en pisé ocre, miroir d’eau et parc d’un hectare',
      ar: 'عمارة من التراب المدكوك، حوض مائي عاكس وحديقة بمساحة هكتار',
    },
    editorialTag: {
      fr: 'Collection privée',
      ar: 'مجموعة خاصة',
    },
    location: {
      fr: 'Palmeraie, Marrakech',
      ar: 'النخيل، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Palmeraie',
      ar: 'النخيل',
    },
    priceMAD: 18500000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 6,
    bathrooms: 7,
    areaSqm: 820,
    landSqm: 10000,
    reference: 'PRS-PLM-01',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
      caption: {
        fr: 'Bassin miroir et vue dégagée sur les sommets de l’Atlas',
        ar: 'حوض مائي عاكس وإطلالة مفتوحة على قمم الأطلس',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
        caption: {
          fr: 'Pavillon principal en terre banchée et palmeraie privée',
          ar: 'الجناح الرئيسي من التراب الطبيعي وحديقة النخيل الخاصة',
        },
      },
      {
        kind: 'plate',
        plateType: 'estate-domain',
        orientation: 'Sud-Atlas · 10 000 m²',
        referenceCode: 'PRS-PLM-01',
        caption: {
          fr: 'Plan général du domaine, pavillon d’invités et spa',
          ar: 'المخطط العام للضيعة، جناح الضيوف والسبا',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_hivernage_salon_1796907768217.jpg',
        caption: {
          fr: 'Esprit des réceptions intérieures et cheminée sculptée',
          ar: 'أجواء الاستقبال الداخلية والمدفأة الحجرية',
        },
      },
    ],
    description: {
      fr: 'Conçue comme un sanctuaire architectural au milieu de palmiers centenaires, cette propriété d’exception mêle terre banchée traditionnelle et porte-à-faux contemporains. Le bassin de 28 mètres aligne son axe directement sur les cimes enneigées de l’Atlas.',
      ar: 'صُممت هذه الضيعة الاستثنائية كملاذ معماري وسط أشجار النخيل، وتجمع بين التراب المدكوك التقليدي والأسقف المعلقة الحديثة مع مسبح بطول 28 متراً يواجه قمم الأطلس.',
    },
    neighborhoodNote: {
      fr: 'Au cœur du secteur historique de la Palmeraie, à quinze minutes de Guéliz tout en préservant une confidentialité absolue au milieu des jardins.',
      ar: 'في قلب واحة النخيل التاريخية، على بعد خمس عشرة دقيقة من جليز مع خصوصية تامة وسط الحدائق.',
    },
    features: {
      fr: [
        'Parc paysager d’un hectare avec oliveraie',
        'Pavillon d’invités indépendant (2 suites)',
        'Hammam en marbre, salle de massage & fitness',
        'Cheminée suspendue et salon d’hiver',
        'Cuisine professionnelle & logements de personnel',
      ],
      ar: [
        'حديقة بمساحة هكتار مع بستان زيتون',
        'جناح ضيوف مستقل (جناحان)',
        'حمام تقليدي بالرخام وقاعة رياضية',
        'مدفأة معلقة وصالون شتوي',
        'مطبخ احترافي وسكن خاص للموظفين',
      ],
    },
  },
  {
    id: 'prestige-route-casa-villa',
    slug: 'villa-contemporaine-route-casablanca',
    clientSlug: 'client2',
    title: {
      fr: 'Villa minimaliste sur la Route de Casablanca',
      ar: 'فيلا مينيمالية على طريق الدار البيضاء',
    },
    subtitle: {
      fr: 'Colonnade en pierre de Taza, jardin sec et accès golf à 10 minutes',
      ar: 'رواق من حجر تازة وحديقة نباتية وقرب من ملاعب الغولف',
    },
    editorialTag: {
      fr: 'Architecture épurée',
      ar: 'هندسة معاصرة',
    },
    location: {
      fr: 'Route de Casablanca, Marrakech',
      ar: 'طريق الدار البيضاء، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Route de Casablanca',
      ar: 'طريق الدار البيضاء',
    },
    priceMAD: 9400000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 480,
    landSqm: 1650,
    reference: 'PRS-RCS-02',
    yearBuilt: 2023,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
      caption: {
        fr: 'Colonnade ombragée et bassin en pierre au coucher du soleil',
        ar: 'رواق مظلل ومسبح حجري عند الغروب',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        caption: {
          fr: 'Architecture de plain-pied en pierre de Taza et jardin d’agaves',
          ar: 'عمارة من طابق واحد بحجر تازة وحديقة الصبار',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Est-Sud · 1 650 m²',
        referenceCode: 'PRS-RCS-02',
        caption: {
          fr: 'Organisation spatiale et circulation intérieure',
          ar: 'التنظيم الفضائي والانسيابية الداخلية',
        },
      },
    ],
    description: {
      fr: 'À l’entrée nord de Marrakech, cette villa de plain-pied organise ses réceptions autour d’un jardin minéral et d’une piscine chauffée bordée de pierre de Taza.',
      ar: 'عند المدخل الشمالي لمراكش، تنظم هذه الفيلا ذات الطابق الواحد فضاءات الاستقبال حول حديقة صخرية ومسبح مدفأ محاط بحجر تازة.',
    },
    neighborhoodNote: {
      fr: 'Axe recherché offrant un accès fluide au centre de Guéliz tout en profitant de vastes parcelles arborées tournées vers les montagnes.',
      ar: 'محور سكني مطلوب يتيح وصولاً سهلاً لوسط جليز مع مساحات خضراء واسعة وإطلالات جبلية.',
    },
    features: {
      fr: [
        'Architecture de plain-pied accessible et fluide',
        'Pierre de Taza bouchardée et tadelakt mat',
        'Pool-house avec pergola ombragée',
        'Panneaux photovoltaïques discrets en toiture',
        'Système de sécurité périphérique',
      ],
      ar: [
        'هندسة من طابق واحد بانسيابية تامة',
        'حجر تازة وتادلاكت غير لامع',
        'بيت مسبح مع برغولا مظللة',
        'ألواح شمسية مدمجة في السطح',
        'نظام أمني محيطي متكامل',
      ],
    },
  },
  {
    id: 'prestige-medina-riad',
    slug: 'riad-restaure-medina-marrakech',
    clientSlug: 'client2',
    title: {
      fr: 'Riad historique restauré au cœur de la Médina',
      ar: 'رياض تاريخي مرمم في قلب المدينة العتيقة',
    },
    subtitle: {
      fr: 'Patio aux orangers, bassin en zellige émeraude et cèdre sculpté',
      ar: 'فناء بأشجار البرتقال، حوض بالزليج الزمردي وخشب الأرز المنحوت',
    },
    editorialTag: {
      fr: 'Patrimoine restauré',
      ar: 'تراث مرمم',
    },
    location: {
      fr: 'Médina, Marrakech',
      ar: 'المدينة العتيقة، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Médina',
      ar: 'المدينة العتيقة',
    },
    priceMAD: 7600000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Riad / Maison',
      ar: 'رياض / منزل',
    },
    bedrooms: 5,
    bathrooms: 5,
    areaSqm: 380,
    landSqm: 270,
    reference: 'PRS-MED-03',
    yearBuilt: 2022,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
      caption: {
        fr: 'Patio central en tadelakt ivoire et bassin en zellige',
        ar: 'الفناء المركزي بالتادلاكت العاجي وحوض الزليج',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        caption: {
          fr: 'Arcades restaurées et bois de cèdre artisanal',
          ar: 'أقواس مرممة وخشب أرز تقليدي متقن',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Zénithal · 380 m²',
        referenceCode: 'PRS-MED-03',
        caption: {
          fr: 'Plan des coursives, patio et terrasse panoramique Koutoubia',
          ar: 'مخطط الأروقة والفناء والسطح المطل على الكتبية',
        },
      },
    ],
    description: {
      fr: 'Niché dans un derb paisible et accessible en voiture à deux minutes de la Koutoubia, ce riad titré a bénéficié d’une restauration muséale respectant l’artisanat marocain tout en offrant le confort contemporain le plus exigeant.',
      ar: 'يقع هذا الرياض المحفظ في درب هادئ على بعد دقيقتين من الكتبية، وقد حظي بترميم رفيع المستوى يحترم الحرفية المغربية الأصيلة مع توفير أرقى معايير الراحة المعاصرة.',
    },
    neighborhoodNote: {
      fr: 'Emplacement privilégié à proximité de la Koutoubia et des palais historiques, avec accès voiture et dépose immédiate.',
      ar: 'موقع متميز قرب الكتبية والقصور التاريخية مع سهولة الولوج بالسيارة.',
    },
    features: {
      fr: [
        'Titre foncier individuel (Melkia convertie)',
        'Bassin chauffé en zellige de Fès',
        'Terrasse solarium avec vue sur la Koutoubia et l’Atlas',
        'Plafonds peints Zouak et portes en cèdre d’époque',
        'Bhou ouvert et salon cheminée',
      ],
      ar: [
        'رسم عقاري محفظ ومستقل',
        'حوض مسبح مدفأ بالزليج الفاسي',
        'سطح للتشمس بإطلالة على الكتبية والأطلس',
        'أسقف مزوقة وأبواب تاريخية من خشب الأرز',
        'بهو مفتوح وصالون بمدفأة',
      ],
    },
  },
  {
    id: 'prestige-hivernage-apartment',
    slug: 'appartement-prestige-hivernage',
    clientSlug: 'client2',
    title: {
      fr: 'Appartement d’apparat à louer dans l’Hivernage',
      ar: 'شقة فاخرة للكراء في الحي الشتوي (إيفرناج)',
    },
    subtitle: {
      fr: 'Salon double hauteur, cheminée en pierre et boiseries en noyer',
      ar: 'صالون بارتفاع مزدوج، مدفأة حجرية وأعمال خشبية من الجوز',
    },
    editorialTag: {
      fr: 'Location prestige',
      ar: 'كراء فاخر',
    },
    location: {
      fr: 'Hivernage, Marrakech',
      ar: 'إيفرناج، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Hivernage',
      ar: 'إيفرناج',
    },
    priceMAD: 32000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 260,
    reference: 'PRS-HIV-04',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_hivernage_salon_1796907768217.jpg',
      caption: {
        fr: 'Salon cathédrale baigné de lumière filtrée par des brise-soleil',
        ar: 'صالون مرتفع السقف تتخلله إضاءة طبيعية دافئة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_hivernage_salon_1796907768217.jpg',
        caption: {
          fr: 'Grand salon avec cheminée en pierre sculptée',
          ar: 'الصالون الكبير مع مدفأة من الحجر المنحوت',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud-Est · 260 m²',
        referenceCode: 'PRS-HIV-04',
        caption: {
          fr: 'Plan du duplex et distribution des suites',
          ar: 'مخطط الدوبلكس وتوزيع الأجنحة',
        },
      },
    ],
    description: {
      fr: 'Au sein de l’avenue la plus prisée de l’Hivernage, cet appartement de 260 m² offre un cadre de vie feutré mêlant mobilier sur mesure, plâtre ciselé à la main et grande terrasse donnant sur les jardins de la résidence.',
      ar: 'في أرقى شوارع إيفرناج، توفر هذه الشقة بمساحة 260 م² إطار عيش هادئ يجمع بين الأثاث المصمم خصيصاً والجبس المنحوت يدوياً وشرفة واسعة مطلة على حدائق الإقامة.',
    },
    neighborhoodNote: {
      fr: 'Cœur élégant de Marrakech bordé de jardins historiques, de palaces emblématiques et d’allées ombragées d’orangers.',
      ar: 'قلب مراكش الأنيق المحاط بالحدائق التاريخية والفنادق الراقية والممرات المشجرة.',
    },
    features: {
      fr: [
        'Loué entièrement meublé avec pièces d’artisanat',
        'Double hauteur sous plafond avec mezzanine bibliothèque',
        'Climatisation réversible silencieuse',
        'Piscine et jardins privés au sein de la résidence',
        'Conciergerie et sécurité 24h/24',
      ],
      ar: [
        'تُكترى مفروشة بالكامل بقطع فنية وتقليدية',
        'سقف مزدوج الارتفاع مع ميزانين ومكتبة',
        'تكييف مركزي هادئ',
        'مسبح وحدائق خاصة داخل الإقامة',
        'خدمة استقبال وحراسة على مدار الساعة',
      ],
    },
  },
  {
    id: 'prestige-targa-villa',
    slug: 'villa-contemporaine-targa',
    clientSlug: 'client2',
    title: {
      fr: 'Villa contemporaine à louer à Targa',
      ar: 'فيلا معاصرة للكراء في حي تاركة',
    },
    subtitle: {
      fr: 'Quartier résidentiel arboré, piscine chauffée et volumes généreux',
      ar: 'حي سكني هادئ ومشجر مع مسبح مدفأ ومساحات رحبة',
    },
    editorialTag: {
      fr: 'Résidence longue durée',
      ar: 'إقامة عائلية',
    },
    location: {
      fr: 'Targa, Marrakech',
      ar: 'تاركة، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Targa',
      ar: 'تاركة',
    },
    priceMAD: 45000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 430,
    landSqm: 950,
    reference: 'PRS-TRG-05',
    yearBuilt: 2023,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_targa_garden_1796908501361.jpg',
      caption: {
        fr: 'Jardin d’agrumes, piscine en pierre et salon d’été sous pergola',
        ar: 'حديقة الحمضيات ومسبح حجري وصالون صيفي تحت البرغولا',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_targa_garden_1796908501361.jpg',
        caption: {
          fr: 'Façade ocre et terrasse de pierre calcaire baignée de soleil',
          ar: 'واجهة بلون التراب المراكشي وشرفة من الحجر الجيري',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud · 950 m²',
        referenceCode: 'PRS-TRG-05',
        caption: {
          fr: 'Distribution des niveaux et espaces de jardin',
          ar: 'توزيع الطوابق ومساحات الحديقة',
        },
      },
    ],
    description: {
      fr: 'Idéale pour une résidence principale longue durée à Marrakech, cette villa lumineuse de Targa propose quatre suites indépendantes, un espace bureau et une belle terrasse couverte bordant le jardin.',
      ar: 'مثالية للإقامة العائلية الطويلة في مراكش، تضم هذه الفيلا المشرقة في تاركة أربعة أجنحة مستقلة ومكتباً وشرفة مغطاة تطل على الحديقة.',
    },
    neighborhoodNote: {
      fr: 'Targa séduit les familles par son atmosphère paisible, ses larges rues plantées et sa proximité des établissements scolaires français.',
      ar: 'يجذب حي تاركة العائلات بأجوائه الهادئة وشوارعه الواسعة المشجرة وقربه من المؤسسات التعليمية.',
    },
    features: {
      fr: [
        '4 suites avec salles d’eau privatives',
        'Jardin entretenu avec agrumes et oliviers',
        'Piscine chauffée toute l’année',
        'Proche lycée français et commodités',
        'Entretien jardin & piscine inclus (option démo)',
      ],
      ar: [
        '4 أجنحة مع حمامات خاصة',
        'حديقة مزروعة بأشجار الحمضيات والزيتون',
        'مسبح مدفأ على مدار السنة',
        'قريبة من المؤسسات التعليمية والمرافق',
        'صيانة الحديقة والمسبح متوفرة',
      ],
    },
  },
  {
    id: 'prestige-agdal-property',
    slug: 'terrain-domaine-agdal-marrakech',
    clientSlug: 'client2',
    title: {
      fr: 'Propriété & Domaine face à l’Atlas à l’Agdal',
      ar: 'ضيعة وعقار استثنائي مقابل الأطلس في أكدال',
    },
    subtitle: {
      fr: 'Oliveraie d’un demi-hectare, pavillon de pierre et vue Atlas plein sud',
      ar: 'بستان زيتون بنصف هكتار وجناح حجري بإطلالة جنوبية على الأطلس',
    },
    editorialTag: {
      fr: 'Opportunité foncière',
      ar: 'فرصة عقارية',
    },
    location: {
      fr: 'Agdal, Marrakech',
      ar: 'أكدال، مراكش',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    district: {
      fr: 'Agdal',
      ar: 'أكدال',
    },
    priceMAD: 14200000,
    transactionType: 'buy',
    propertyType: 'land',
    typeLabel: {
      fr: 'Propriété / Domaine',
      ar: 'عقار / ضيعة',
    },
    bedrooms: 0,
    bathrooms: 0,
    areaSqm: 5200,
    landSqm: 5200,
    reference: 'PRS-AGD-06',
    yearBuilt: 2024,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
      caption: {
        fr: 'Oliveraie privée, mur en pisé et perspective vers l’Atlas',
        ar: 'بستان زيتون خاص وسور من التراب المدكوك وإطلالة نحو الأطلس',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
        caption: {
          fr: 'Pavillon de réception existant et bassin miroir dans l’oliveraie',
          ar: 'جناح استقبال قائم وحوض مائي وسط أشجار الزيتون',
        },
      },
      {
        kind: 'plate',
        plateType: 'estate-domain',
        orientation: 'Plein Sud · 5 200 m²',
        referenceCode: 'PRS-AGD-06',
        caption: {
          fr: 'Plan topographique et implantation suggérée du domaine',
          ar: 'المخطط الطبوغرافي والتموضع المقترح للضيعة',
        },
      },
    ],
    description: {
      fr: 'Rare opportunité foncière sur l’axe de l’Agdal, cette parcelle plate et arborée bénéficie d’un mur d’enceinte existant en pisé, d’un pavillon de réception et d’une vue dégagée plein sud sur les sommets de l’Atlas.',
      ar: 'فرصة عقارية نادرة على محور أكدال، تتميز هذه البقعة المستوية والمشجرة بسور محيط قائم من التراب المدكوك وجناح استقبال وإطلالة مفتوحة جنوباً نحو جبال الأطلس.',
    },
    neighborhoodNote: {
      fr: 'Prolongement historique des Jardins de l’Agdal, offrant une perspective ininterrompue sur les cimes enneigées à dix minutes de l’aéroport.',
      ar: 'امتداد تاريخي لحدائق أكدال مع إطلالة متواصلة على القمم الجبلية على بعد عشر دقائق من المطار.',
    },
    features: {
      fr: [
        'Titre foncier urbain / zone villa isolée',
        'Raccordement eau, électricité et fibre en bordure',
        'Exposition plein sud face à la chaîne de l’Atlas',
        'Dossier d’avant-projet architectural disponible',
        'À 8 minutes du centre de Guéliz et de l’aéroport',
      ],
      ar: [
        'رسم عقاري في منطقة الفيلات المنفردة',
        'ربط جاهز بالماء والكهرباء والألياف البصرية',
        'توجيه جنوبي كامل مقابل سلسلة جبال الأطلس',
        'ملف مشروع معماري أولي متاح للمعاينة',
        'على بعد 8 دقائق من وسط جليز والمطار',
      ],
    },
  },
];

export const zannaneProperties: Property[] = [
  {
    id: 'zannane-firdaous-residence',
    slug: 'residence-firdaous-ain-sebaa',
    clientSlug: 'zannane',
    title: {
      fr: 'Résidence Firdaous — appartements neufs à Aïn Sebaa',
      ar: 'إقامة فردوس — شقق جديدة في عين السبع',
    },
    subtitle: {
      fr: 'Programme neuf livrable 2026, à deux pas de la Route de Rabat',
      ar: 'مشروع جديد تسليمه 2026 على بعد خطوات من طريق الرباط',
    },
    editorialTag: {
      fr: 'Programme neuf',
      ar: 'مشروع جديد',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 2850000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement neuf',
      ar: 'شقة جديدة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 112,
    reference: 'ZAN-AIS-01',
    yearBuilt: 2026,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Terrasse lumineuse de la Résidence Firdaous, orientation sud',
        ar: 'شرفة مضيئة في إقامة فردوس، توجيه جنوبي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Vue de la terrasse et du salon traversant',
          ar: 'إطلالة الشرفة والصالون المضيء',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud · 112 m²',
        referenceCode: 'ZAN-AIS-01',
        caption: {
          fr: 'Plan de la typologie T3, distribution des chambres et orientation',
          ar: 'مخطط النمط T3 وتوزيع الغرف والتوجيه',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Note de matérialité : chêne clair, céramique grand format et lin',
          ar: 'تفاصيل المواد: البلوط الفاتح والسيراميك كبير المقاس والكتان',
        },
      },
    ],
    description: {
      fr: 'Situé Route de Rabat à Aïn Sebaa, le programme Firdaous propose des appartements neufs du T2 au T4, tous traversants et disposant de grandes terrasses. Livraison prévue fin 2026, avec ascenseur, parking privatif et gardiennage. Les intérieurs livrés intègrent cuisine équipée, double vitrage et chauffage individuel.',
      ar: 'يقع مشروع فردوس على طريق الرباط بعين السبع ويقدم شققًا جديدة من T2 إلى T4، جميعها مضيئة من الجهتين ومزينة بشرفات واسعة. التسليم متوقع نهاية 2026 مع مصعد وموقف خاص وحراسة. التشطيبات تشمل مطبخًا مجهزًا ونوافذ مزدوجة وتدفئة فردية.',
    },
    neighborhoodNote: {
      fr: 'Aïn Sebaa profite de l’axe Route de Rabat — commerces, écoles et gare Casa-Voyageurs à quelques minutes — tout en restant à proximité directe du front de mer d’Ain Diab.',
      ar: 'تستفيد عين السبع من محور طريق الرباط — المحلات والمدارس ومحطة قطار الدار البيضاء على بعد دقائق — مع قربها المباشر من ساحل عين الذئاب.',
    },
    features: {
      fr: [
        'Livraison prévue fin 2026',
        'Ascenseur, gardiennage et parking privatif',
        'Cuisine équipée et double vitrage',
        'Grandes terrasses exposées sud',
        'Crédit immobilier partenaire disponible',
      ],
      ar: [
        'التسليم متوقع نهاية 2026',
        'مصعد وحراسة وموقف خاص',
        'مطبخ مجهز ونوافذ مزدوجة',
        'شرفات واسعة موجهة جنوباً',
        'تمويل عقاري مع شريك بنكي متاح',
      ],
    },
  },
  {
    id: 'zannane-cfc-towers',
    slug: 'towers-casa-finance-city',
    clientSlug: 'zannane',
    title: {
      fr: 'CFC Towers — appartements d’exception au cœur du quartier d’affaires',
      ar: 'أبراج قلب المال — شقق استثنائية في قلب الحي المالي',
    },
    subtitle: {
      fr: 'Haute résidence avec services, face au parc paysager du CFC',
      ar: 'إقامة راقية بخدمات متكاملة مقابل الحديقة الحضرية',
    },
    editorialTag: {
      fr: 'Programme neuf',
      ar: 'مشروع جديد',
    },
    location: {
      fr: 'Casablanca Finance City, Casablanca',
      ar: 'القطب المالي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Casa Finance City',
      ar: 'القطب المالي',
    },
    priceMAD: 5400000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement de standing',
      ar: 'شقة راقية',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 168,
    reference: 'ZAN-CFC-02',
    yearBuilt: 2026,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Façade de la résidence et hall d’entrée paysager',
        ar: 'واجهة الإقامة والمدخل المؤبد بالنباتات',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Architecture contemporaine face au parc du CFC',
          ar: 'عمارة معاصرة مقابل حديقة القطب المالي',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Nord-Est · 168 m²',
        referenceCode: 'ZAN-CFC-02',
        caption: {
          fr: 'Plan masse, cœurs de bâtiment et vues sur le parc',
          ar: 'مخطط المساحة ونوى المبنى والإطلالات على الحديقة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour double hauteur et cuisine ouverte en îlot',
          ar: 'صالون مزدوج الارتفاع ومطبخ مفتوح بجزيرة',
        },
      },
    ],
    description: {
      fr: 'Au sein du premier quartier d’affaires certifié de Casablanca, CFC Towers signe des appartements du T3 au T5 avec services d’hôtel : conciergerie, salle de sport, piscine et espaces de coworking. Les volumes généreux, les terrasses d’angle et les vues dégagées sur le parc répondent aux exigences des investisseurs comme des résidents.',
      ar: 'في أول حي مالي معتمد بالدار البيضاء، تقدم أبراج قلب المال شققًا من T3 إلى T5 بخدمات فندقية: استقبال، صالة رياضية، مسبح ومساحات عمل مشتركة. الأحجام الكبيرة والشرفات الزاوية والإطلالات المفتوحة على الحديقة تلبي متطلبات المستثمرين والساكنين معاً.',
    },
    neighborhoodNote: {
      fr: 'Le CFC concentre sièges internationaux, hôtels de luxe, cliniques et écoles premium, avec un accès direct au tramway et à l’autoroute A3.',
      ar: 'يركز القطب المالي المقرات الدولية والفنادق الفاخرة والمدارس والمراكز الطبية، مع وصول مباشر للترامواي والطريق السيار A3.',
    },
    features: {
      fr: [
        'Services d’hôtel : conciergerie 24/7',
        'Salle de sport, piscine et coworking',
        'Terrasses d’angle panoramiques',
        'Parking double et cave inclus',
        'Rendement locatif estimé 6 à 7 %',
      ],
      ar: [
        'خدمات فندقية واستقبال 24/7',
        'صالة رياضية ومسبح وأعمال مشتركة',
        'شرفات زاوية بانورامية',
        'مرآب مزدوج وقبو مشمول',
        'عائد استثماري مقدر 6 إلى 7٪',
      ],
    },
  },
  {
    id: 'zannane-bouskoura-villas',
    slug: 'villa-programme-bouskoura',
    clientSlug: 'zannane',
    title: {
      fr: 'Domaine des Oliviers — villa neuve avec piscine à Bouskoura',
      ar: 'ضيعة الزيتون — فيلا جديدة مع مسبح في بوسكورة',
    },
    subtitle: {
      fr: 'Villas d’architecte livrées clés en main dans un domaine privatif',
      ar: 'فيلات معمارية تُسلَّم جاهزة في ضيعة خاصة',
    },
    editorialTag: {
      fr: 'Programme neuf',
      ar: 'مشروع جديد',
    },
    location: {
      fr: 'Bouskoura, Casablanca',
      ar: 'بوسكورة، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Bouskoura',
      ar: 'بوسكورة',
    },
    priceMAD: 11500000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa neuve',
      ar: 'فيلا جديدة',
    },
    bedrooms: 5,
    bathrooms: 5,
    areaSqm: 420,
    landSqm: 850,
    reference: 'ZAN-BSK-03',
    yearBuilt: 2026,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa du domaine avec piscine à débordement au coucher du soleil',
        ar: 'فيلا من الضيعة مع مسبح لامتناهي عند الغروب',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Façade sud et bassin à débordement',
          ar: 'الواجهة الجنوبية والمسبح اللامتناهي',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud-Ouest · 850 m²',
        referenceCode: 'ZAN-BSK-03',
        caption: {
          fr: 'Plan du domaine, implantation des villas et parc paysager',
          ar: 'مخطط الضيعة وتموضع الفيلات والحديقة المعممة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Espaces extérieurs, allée paysagée et terrasse d’été',
          ar: 'المساحات الخارجية والممر المؤبد وشرفة الصيف',
        },
      },
    ],
    description: {
      fr: 'Neuf villas contemporaines d’un seul niveau architectural, livrées clés en main dans un domaine privatif sécurisé de Bouskoura. Chaque villa dispose d’une piscine chauffée, d’un jardin d’oliviers, d’un espace détente et d’un garage double. Les prestations incluent domotique, cuisine équipée et finitions en pierre naturelle.',
      ar: 'تسع فيلات معاصرة بتصميم موحّد تُسلَّم جاهزة في ضيعة خاصة مؤمّنة ببوسكورة. تضم كل فيلا مسبحًا مدفأً وحديقة زيتون ومجلسًا خارجيًا ومرآبًا مزدوجًا. التجهيزات تشمل المنزل الذكي والمطبخ المجهز والتشطيبات بالحجر الطبيعي.',
    },
    neighborhoodNote: {
      fr: 'Bouskoura reste l’un des secteurs les plus recherchés de Casablanca : forêt d’eucalyptus, golfs, écoles internationales et centres commerciaux à moins de vingt minutes du cœur de ville.',
      ar: 'تظل بوسكورة من أكثر أحياء الدار البيضاء طلباً: غابة الكافور وملاعب الغولف والمدارس الدولية ومراكز التسوق على بعد أقل من عشرين دقيقة من وسط المدينة.',
    },
    features: {
      fr: [
        'Livre clés en main fin 2026',
        'Piscine chauffée et jardin d’oliviers privatif',
        'Domotique intégrée et cuisine équipée',
        'Domaine privatif avec accès contrôlé',
        'Paiement échelonné sur chantier',
      ],
      ar: [
        'تسليم جاهز نهاية 2026',
        'مسبح مدفأ وحديقة زيتون خاصة',
        'منزل ذكي ومطبخ مجهز',
        'ضيعة خاصة بوصول محكوم',
        'دفع مقسط على مراحل البناء',
      ],
    },
  },
  {
    id: 'zannane-aindiab-penthouse',
    slug: 'penthouse-neuf-ain-diab',
    clientSlug: 'zannane',
    title: {
      fr: 'Penthouse Corniche — dernier niveau face à l’Atlantique à Aïn Diab',
      ar: 'بنتهاوس الكورنيش — الطابق الأخير أمام المحيط في عين الذئاب',
    },
    subtitle: {
      fr: 'Duplex panoramique de 240 m² avec terrasse privée de 90 m²',
      ar: 'دوبلكس بانورامي بمساحة 240 م² وشرفة خاصة 90 م²',
    },
    editorialTag: {
      fr: 'Livraison 2025',
      ar: 'تسليم 2025',
    },
    location: {
      fr: 'Ain Diab Corniche, Casablanca',
      ar: 'كورنيش عين الذئاب، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Ain Diab',
      ar: 'عين الذئاب',
    },
    priceMAD: 8900000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Penthouse neuf',
      ar: 'بنتهاوس جديد',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 240,
    reference: 'ZAN-AIN-04',
    yearBuilt: 2025,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Terrasse panoramique du penthouse face à l’océan',
        ar: 'الشرفة البانورامية للبنتهاوس أمام المحيط',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Salon d’angle et baies vitrées plein ouest',
          ar: 'صالون زاوي وواجهات زجاجية غربية',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 240 m²',
        referenceCode: 'ZAN-AIN-04',
        caption: {
          fr: 'Plan du duplex, mezzanine et terrasse privée',
          ar: 'مخطط الدوبلكس والميزونيت والشرفة الخاصة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine ouverte et salle à manger face à la mer',
          ar: 'مطبخ مفتوح وغرفة طعام تطل على البحر',
        },
      },
    ],
    description: {
      fr: 'Ce penthouse neuf occupe les deux derniers niveaux d’une résidence confidentielle de la Corniche. Le niveau bas accueille une réception de 90 m² en enfilade sur la terrasse, le niveau haut réserve quatre suites avec dressing. Prestations haut de gamme : domotique, chauffage sous plancher, cuisine équipée et vinotéque.',
      ar: 'يحتل هذا البنتهاوس الجديد الطابقين الأخيرين في إقامة خاصة بالكورنيش. يستقبل الطابق السفلي صالة استقبال بمساحة 90 م² تتصل بالشرفة، ويخصص الطابق العلوي أربع أجنحة بخزانات. تجهيزات فاخرة: منزل ذكي، تدفئة أرضية، مطبخ مجهز وخزانة نبيذ.',
    },
    neighborhoodNote: {
      fr: 'La Corniche d’Ain Diab réunit front de mer, restaurants, complexes sportifs et campus universitaires, à cinq minutes du CFC et du Stade Mohammed V.',
      ar: 'يجمع كورنيش عين الذئاب الواجهة البحرية والمطاعم والمجمعات الرياضية والحرم الجامعي، على خمس دقائق من القطب المالي وملعب محمد الخامس.',
    },
    features: {
      fr: [
        'Duplex sur les deux derniers niveaux',
        'Terrasse privée de 90 m² plein ouest',
        'Quatre suites avec dressing',
        'Chauffage sous plancher et domotique',
        'Vinotéque et cellier',
      ],
      ar: [
        'دوبلكس على الطابقين الأخيرين',
        'شرفة خاصة 90 م² غربية',
        'أربع أجنحة بخزانات ملابس',
        'تدفئة أرضية ومنزل ذكي',
        'خزانة نبيذ ومخزن',
      ],
    },
  },
  {
    id: 'zannane-darbouazza-townhouse',
    slug: 'maisonettes-dar-bouazza',
    clientSlug: 'zannane',
    title: {
      fr: 'Les Maisonettes de Dar Bouazza — maisons jumelées neuves',
      ar: 'مساكن دار بوعزة — منازل مزدوجة جديدة',
    },
    subtitle: {
      fr: 'Trois chambres, jardins privés et toitures-terrasses, proche de la plage',
      ar: 'ثلاث غرف وحدائق خاصة وأسطح مرققة، قريبة من الشاطئ',
    },
    editorialTag: {
      fr: 'Programme neuf',
      ar: 'مشروع جديد',
    },
    location: {
      fr: 'Dar Bouazza, Casablanca',
      ar: 'دار بوعزة، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Dar Bouazza',
      ar: 'دار بوعزة',
    },
    priceMAD: 4750000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison jumelée',
      ar: 'منزل مزدوج',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 185,
    landSqm: 260,
    reference: 'ZAN-DBZ-05',
    yearBuilt: 2026,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Façade des maisonettes et jardin privatif',
        ar: 'واجهة المساكن والحديقة الخاصة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Allée privée et terrasse d’entrée paysagée',
          ar: 'الممر الخاص وشرفة الدخول المؤبدة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Sud · 260 m²',
        referenceCode: 'ZAN-DBZ-05',
        caption: {
          fr: 'Plan de la maison jumelée, jardin et toiture-terrasse',
          ar: 'مخطط المنزل المزدوج والحديقة والسطح',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Toiture-terrasse aménagée avec vue dégagée',
          ar: 'سطح مجهز بإطلالة مفتوحة',
        },
      },
    ],
    description: {
      fr: 'Programme de vingt maisonettes jumelées à Dar Bouazza, à cinq minutes de la plage. Chaque maison s’organise sur deux niveaux : séjour ouvert sur le jardin, cuisine équipée, trois chambres dont une suite, et une toiture-terrasse privée aménageable. Garage individuel et raccordement fibre inclus.',
      ar: 'مشروع من عشرين وحدة سكنية مزدوجة في دار بوعزة على خمس دقائق من الشاطئ. تنظم كل منزل على مستويين: صالة مفتوحة على الحديقة ومطبخ مجهز وثلاث غرف بينها جناح وسطح خاص قابل للتهيئة. مرآب فردي وربط بالألياف البصرية مشمولان.',
    },
    neighborhoodNote: {
      fr: 'Dar Bouazza combine plages, restos branchés et nouveaux programmes résidentiels, avec un accès rapide à la Route de l’Ourika et à l’autoroute.',
      ar: 'تجمع دار بوعزة الشواطئ والمطاعم العصرية والمشاريع السكنية الجديدة، مع وصول سريع إلى طريق أوريكا والطريق السيار.',
    },
    features: {
      fr: [
        'Livraison prévue début 2026',
        'Jardin privatif et toiture-terrasse',
        'Cuisine équipée et garage individuel',
        'Fibre optique et raccordements complets',
        'À 5 minutes de la plage',
      ],
      ar: [
        'التسليم متوقع بداية 2026',
        'حديقة خاصة وسطح مرقق',
        'مطبخ مجهز ومرآب فردي',
        'ألياف بصرية وربط كامل',
        'على بعد 5 دقائق من الشاطئ',
      ],
    },
  },
  {
    id: 'zannane-maarif-duplex',
    slug: 'duplex-neuf-maarif',
    clientSlug: 'zannane',
    title: {
      fr: 'Duplex neuf au Maârif — deux niveaux et terrasse dans le Triangle d’Or',
      ar: 'دوبلكس جديد في المعاريف — مستويان وشرفة في المثلث الذهبي',
    },
    subtitle: {
      fr: 'Architecture contemporaine, ascenseur privatif et prestations soignées',
      ar: 'عمارة معاصرة ومصعد خاص وتشطيبات متقنة',
    },
    editorialTag: {
      fr: 'Programme neuf',
      ar: 'مشروع جديد',
    },
    location: {
      fr: 'Maârif, Casablanca',
      ar: 'المعاريف، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Maârif',
      ar: 'المعاريف',
    },
    priceMAD: 3950000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Duplex neuf',
      ar: 'دوبلكس جديد',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 195,
    reference: 'ZAN-MAA-06',
    yearBuilt: 2026,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour lumineux du duplex sur double hauteur',
        ar: 'صالون مضيء في الدوبلكس بسقف مزدوج',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Double hauteur et escalier sculptural',
          ar: 'الارتفاع المزدوج والسلّم المعماري',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 195 m²',
        referenceCode: 'ZAN-MAA-06',
        caption: {
          fr: 'Plan sur deux niveaux, escalier et terrasse',
          ar: 'مخطط على مستويين وسلّم وشرفة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse privée de 35 m² sur le niveau supérieur',
          ar: 'شرفة خاصة 35 م² على المستوى العلوي',
        },
      },
    ],
    description: {
      fr: 'Dans le Triangle d’Or du Maârif, ce duplex neuf s’élève sur deux niveaux reliés par un escalier sculptural. Le bas offre une réception traversante de 60 m², le haut réserve quatre chambres et une terrasse de 35 m². Résidence de six units seulement, avec ascenseur privatif, conciergerie et matériaux nobles.',
      ar: 'في المثلث الذهبي بال المعاريف، يرتفع هذا الدوبلكس الجديد على مستويين يربطهما سلم معماري. يوفر المستوى السفلي صالة استقبال مضيئة بمساحة 60 م²، ويخصص المستوى العلوي أربع غرف وشرفة 35 م². إقامة من ست وحدات فقط مع مصعد خاص واستقبال ومواد فاخرة.',
    },
    neighborhoodNote: {
      fr: 'Le Maârif concentre lycées prestigieux, cliniques, boutiques et axes majeurs vers Anfa et l’aéroport, au cœur du marché résidentiel casablancais.',
      ar: 'يركز المعاريف المدارس الفاخرة والمراكز الطبية والمحلات والمحاور الرئيسية نحو أنفا والمطار، في قلب السوق السكني بالدار البيضاء.',
    },
    features: {
      fr: [
        'Résidence de seulement 6 units',
        'Ascenseur privatif et conciergerie',
        'Terrasse de 35 m² sur le dernier niveau',
        'Matériaux nobles et domotique',
        'Livraison prévue mi-2026',
      ],
      ar: [
        'إقامة من 6 وحدات فقط',
        'مصعد خاص واستقبال',
        'شرفة 35 م² على المستوى الأخير',
        'مواد فاخرة ومنزل ذكي',
        'التسليم متوقع منتصف 2026',
      ],
    },
  },
];

export const alamaniProperties: Property[] = [
  {
    id: 'alamani-ain-sebaa-apartment',
    slug: 'appartement-t3-ain-sebaa',
    clientSlug: 'alamani',
    title: {
      fr: 'Appartement T3 lumineux à Aïn Sebaa',
      ar: 'شقة T3 مضيئة في عين السبع',
    },
    subtitle: {
      fr: 'Cuisine équipée, double exposition et résidence avec ascenseur',
      ar: 'مطبخ مجهز وإضاءة من الجهتين وإقامة بمصعد',
    },
    editorialTag: {
      fr: 'Mandat exclusif',
      ar: 'تفويض حصري',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 2950000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 105,
    reference: 'ALM-AIS-01',
    yearBuilt: 2019,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Séjour traversant avec terrasse exposée sud',
        ar: 'صالون مضيء مع شرفة موجهة جنوباً',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse et salon en enfilade',
          ar: 'الشرفة والصالون المتصلان',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud · 105 m²',
        referenceCode: 'ALM-AIS-01',
        caption: {
          fr: 'Plan de la typologie T3 et orientation',
          ar: 'مخطط النمط T3 والتوجيه',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine équipée et salle à manger',
          ar: 'مطبخ مجهز وغرفة طعام',
        },
      },
    ],
    description: {
      fr: 'Dans une résidence calme d’Aïn Sebaa à deux minutes de la Route de Rabat, cet appartement T3 du deuxième étage offre un séjour traversant ouvrant sur une terrasse sud, une cuisine équipée et trois chambres avec rangements. Parking privatif en sous-sol et copropriété entretenue.',
      ar: 'في إقامة هادئة بعين السبع على بعد دقيقتين من طريق الرباط، تقدم هذه الشقة T3 من الطابق الثاني صالوناً مضيئاً يفتح على شرفة جنوبية ومطبخاً مجهزاً وثلاث غرف بخزانات. موقف خاص بالطابق السفلي وشركة تملك مشتركة مُصانة.',
    },
    neighborhoodNote: {
      fr: 'Aïn Sebaa reste l’un des secteurs les plus actifs de Casablanca : commerces de la Route de Rabat, écoles, cliniques et gare Casa-Voyageurs à quelques minutes.',
      ar: 'تظل عين السبع من أكثر أحياء الدار البيضاء نشاطاً: محلات طريق الرباط ومدارس ومراكز طبية ومحطة قطار الدار البيضاء على بعد دقائق.',
    },
    features: {
      fr: [
        'Terrasse sud de 12 m²',
        'Cuisine équipée et rangements intégrés',
        'Parking privatif en sous-sol',
        'Ascenseur et gardiennage',
        'Dossier de diagnostic complet disponible',
      ],
      ar: [
        'شرفة جنوبية 12 م²',
        'مطبخ مجهز وخزانات مدمجة',
        'موقف خاص بالطابق السفلي',
        'مصعد وحراسة',
        'ملف تشخيص كامل متاح',
      ],
    },
  },
  {
    id: 'alamani-sidi-bernous-rental',
    slug: 'appartement-t2-location-sidi-bernous',
    clientSlug: 'alamani',
    title: {
      fr: 'Appartement T2 meublé à Sidi Bernous',
      ar: 'شقة T2 مفروشة في سيدي بورنو',
    },
    subtitle: {
      fr: 'Disponible immédiatement, proche des commerces et du tramway',
      ar: 'متاحة فوراً، قريبة من المحلات والترامواي',
    },
    editorialTag: {
      fr: 'Gestion locative',
      ar: 'تدبير الكراء',
    },
    location: {
      fr: 'Sidi Bernous, Casablanca',
      ar: 'سيدي بورنو، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Sidi Bernous',
      ar: 'سيدي بورنو',
    },
    priceMAD: 7500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement meublé',
      ar: 'شقة مفروشة',
    },
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 68,
    reference: 'ALM-SBN-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour meublé prêt à vivre',
        ar: 'صالون مفروش جاهز للسكن',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour et coin repas',
          ar: 'الصالون وركن الطعام',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 68 m²',
        referenceCode: 'ALM-SBN-02',
        caption: {
          fr: 'Plan du T2 meublé',
          ar: 'مخطط T2 المفروش',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence et abords entretenus',
          ar: 'الإقامة والمحيط المُصان',
        },
      },
    ],
    description: {
      fr: 'Appartement T2 entièrement meublé et équipé, disponible immédiatement à Sidi Bernous. Séjour lumineux, cuisine avec électroménagers, chambre avec dressing et salle de bain moderne. Gestion locative assurée par l’agence Alamani : quittances, états des lieux et suivi des interventions.',
      ar: 'شقة T2 مفروشة ومجهزة بالكامل، متاحة فوراً في سيدي بورنو. صالون مضيء ومطبخ بأجهزة منزلية وغرفة بخزانة ملابس وحماماً عصرياً. تتكفل وكالة ألماني بالتدبير الكرائي: وصولات ومحاضر حالات ومتابعة التدخلات.',
    },
    neighborhoodNote: {
      fr: 'Sidi Bernous profite d’un environnement familial avec écoles, marchés et commerces de proximité, desservi par les axes Route de Rabat et Bd Zerktouni.',
      ar: 'تستفيد سيدي بورنو من محيط عائلي بمدارس وأسواق ومحلات قريبة، موصولة بمحوري طريق الرباط وزروكتوني.',
    },
    features: {
      fr: [
        'Entièrement meublé et équipé',
        'Disponible immédiatement',
        'Chauffe-eau neuf et climatisation',
        'Gestion locative par l’agence',
        'Loyer hors charges',
      ],
      ar: [
        'مفروش ومجهز بالكامل',
        'متاح فوراً',
        'سخان مياه جديد وتكييف',
        'تدبير الكراء عبر الوكالة',
        'الكراء دون مصاريف',
      ],
    },
  },
  {
    id: 'alamani-ain-diab-villa-rental',
    slug: 'villa-location-front-de-mer-ain-diab',
    clientSlug: 'alamani',
    title: {
      fr: 'Villa avec piscine en location à la Corniche d’Ain Diab',
      ar: 'فيلا بمسبح للكراء على كورنيش عين الذئاب',
    },
    subtitle: {
      fr: 'Jardin privatif, piscine et garage, à deux pas de la plage',
      ar: 'حديقة خاصة ومسبح ومرآب، على بعد خطوات من الشاطئ',
    },
    editorialTag: {
      fr: 'Gestion locative',
      ar: 'تدبير الكراء',
    },
    location: {
      fr: 'Ain Diab Corniche, Casablanca',
      ar: 'كورنيش عين الذئاب، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Ain Diab',
      ar: 'عين الذئاب',
    },
    priceMAD: 18000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 320,
    landSqm: 600,
    reference: 'ALM-AIN-03',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa avec piscine et jardin paysager',
        ar: 'فيلا بمسبح وحديقة منسقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Piscine et terrasse d’été',
          ar: 'المسبح وشرفة الصيف',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud · 600 m²',
        referenceCode: 'ALM-AIN-03',
        caption: {
          fr: 'Plan du jardin, piscine et villa',
          ar: 'مخطط الحديقة والمسبح والفيلة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Terrasse ouverte sur l’océan',
          ar: 'شرفة مفتوحة على المحيط',
        },
      },
    ],
    description: {
      fr: 'Villa de standing en location saisonnière ou longue durée à la Corniche d’Ain Diab : quatre suites, séjour de 80 m², piscine chauffée, jardin privatif et garage double. Mobilier haut de gamme, climatisation intégrée et service de gardiennage inclus dans la gestion locative Alamani.',
      ar: 'فيلا راقية للكراء الموسمي أو طويل المدى على كورنيش عين الذئاب: أربع أجنحة وصالون 80 م² ومسبح مدفأ وحديقة خاصة ومرآب مزدوج. أثاث فاخر وتكييف مركزي وحراسة مشمولة في تدبير الكراء لدى ألماني.',
    },
    neighborhoodNote: {
      fr: 'La Corniche réunit plages, complexes sportifs, restaurants et campus universitaires, à cinq minutes du CFC et du Stade Mohammed V.',
      ar: 'يجمع الكورنيش الشواطئ والمجمعات الرياضية والمطاعم والحرم الجامعي، على خمس دقائق من القطب المالي وملعب محمد الخامس.',
    },
    features: {
      fr: [
        'Piscine chauffée et jardin de 600 m²',
        'Quatre suites avec salles de bain',
        'Mobilier haut de gamme inclus',
        'Gardiennage et entretien du jardin',
        'Location longue durée ou saisonnière',
      ],
      ar: [
        'مسبح مدفأ وحديقة 600 م²',
        'أربع أجنحة بحمامات',
        'أثاث فاخر مشمول',
        'حراسة وصيانة الحديقة',
        'كراء طويل أو موسمي',
      ],
    },
  },
  {
    id: 'alamani-route-rabat-duplex',
    slug: 'duplex-vente-route-de-rabat',
    clientSlug: 'alamani',
    title: {
      fr: 'Duplex de famille à vendre sur la Route de Rabat',
      ar: 'دوبلكس عائلي للبيع على طريق الرباط',
    },
    subtitle: {
      fr: 'Deux niveaux, terrasse de 40 m² et cave, proche de tout',
      ar: 'مستويان وشرفة 40 م² وقبو، قريب من كل شيء',
    },
    editorialTag: {
      fr: 'Nouveau mandat',
      ar: 'تفويض جديد',
    },
    location: {
      fr: 'Route de Rabat, Aïn Sebaa, Casablanca',
      ar: 'طريق الرباط، عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 4200000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Duplex',
      ar: 'دوبلكس',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 190,
    reference: 'ALM-RRB-04',
    yearBuilt: 2018,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Façade du duplex et entrée privative',
        ar: 'واجهة الدوبلكس والمدخل الخاص',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Entrée privative et allée',
          ar: 'المدخل الخاص والممر',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Est · 190 m²',
        referenceCode: 'ALM-RRB-04',
        caption: {
          fr: 'Plan sur deux niveaux et terrasse',
          ar: 'مخطط على مستويين والشرفة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse aménagée de 40 m²',
          ar: 'الشرفة المجهزة 40 م²',
        },
      },
    ],
    description: {
      fr: 'Duplex familial de quatre chambres sur la Route de Rabat, organisé en deux niveaux : réception avec cuisine ouverte en bas, chambres et terrasse de 40 m² en haut. Bon état général, double vitrage, cave et garage pour deux véhicules. Dossier de propriété complet chez l’agent.',
      ar: 'دوبلكس عائلي بأربع غرف على طريق الرباط، منظم على مستويين: استقبال ومطبخ مفتوح في الأسفل وغرف وشرفة 40 م² في الأعلى. حالة عامة جيدة ونوافذ مزدوجة وقبو ومرآب لسيارتين. ملف الملكية الكامل لدى الوكيل.',
    },
    neighborhoodNote: {
      fr: 'Emplacement prisé de la Route de Rabat : commerces, écoles, transports et accès direct au front de mer d’Ain Diab comme au centre-ville.',
      ar: 'موقع مطلوب على طريق الرباط: محلات ومدارس ونقل ووصول مباشر إلى ساحل عين الذئاب ووسط المدينة.',
    },
    features: {
      fr: [
        'Quatre chambres dont une suite',
        'Terrasse aménagée de 40 m²',
        'Cave et garage deux véhicules',
        'Double vitrage et chauffage',
        'Titre foncier disponible',
      ],
      ar: [
        'أربع غرف بينها جناح',
        'شرفة مجهزة 40 م²',
        'قبو ومرآب لسيارتين',
        'نوافذ مزدوجة وتدفئة',
        'رسم عقاري متاح',
      ],
    },
  },
  {
    id: 'alamani-sidi-bernous-house',
    slug: 'maison-vente-sidi-bernous',
    clientSlug: 'alamani',
    title: {
      fr: 'Maison de ville avec jardin à vendre à Sidi Bernous',
      ar: 'منزل حضي بحديقة للبيع في سيدي بورنو',
    },
    subtitle: {
      fr: 'Trois chambres, cuisine marocaine et dépendance',
      ar: 'ثلاث غرف ومطبخ مغربي وملحق',
    },
    editorialTag: {
      fr: 'Mandat exclusif',
      ar: 'تفويض حصري',
    },
    location: {
      fr: 'Sidi Bernous, Casablanca',
      ar: 'سيدي بورنو، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Sidi Bernous',
      ar: 'سيدي بورنو',
    },
    priceMAD: 5300000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison',
      ar: 'منزل',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 165,
    landSqm: 220,
    reference: 'ALM-SBN-05',
    yearBuilt: 2015,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
      caption: {
        fr: 'Façade de la maison et jardin d’agrément',
        ar: 'واجهة المنزل والحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        caption: {
          fr: 'Vue extérieure et terrasse',
          ar: 'الإطلالة الخارجية والشرفة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Nord · 220 m²',
        referenceCode: 'ALM-SBN-05',
        caption: {
          fr: 'Plan de la maison, jardin et dépendance',
          ar: 'مخطط المنزل والحديقة والملحق',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour traditionnel et cheminée',
          ar: 'صالون تقليدي ومدفأة',
        },
      },
    ],
    description: {
      fr: 'Maison de ville familiale de trois chambres à Sidi Bernous, avec séjour traditionnel, cuisine marocaine indépendante, dépendance en rez-de-jardin et jardin d’agrément de 60 m². Quartier calme, titre foncier urbain et raccordements complets. Visite organisée par l’agence Alamani.',
      ar: 'منزل حضي عائلي بثلاث غرف في سيدي بورنو، بصالة تقليدية ومطبخ مغربي مستقل وملحق بالطابق الأرضي وحديقة 60 م². حي هادئ ورسم عقاري حضري وربط كامل. تنظم الوكالة زيارة معاينة.',
    },
    neighborhoodNote: {
      fr: 'Sidi Bernous offre une vie de quartier authentique : marchés, boulangeries, écoles et transports vers le centre de Casablanca.',
      ar: 'توفر سيدي بورنو حياة حي أصيلة: أسواق ومحلات خبز ومدارس ونقل نحو وسط الدار البيضاء.',
    },
    features: {
      fr: [
        'Jardin d’agrément de 60 m²',
        'Cuisine marocaine indépendante',
        'Dépendance en rez-de-jardin',
        'Titre foncier urbain',
        'Quartier calme et familial',
      ],
      ar: [
        'حديقة 60 م²',
        'مطبخ مغربي مستقل',
        'ملحق بالطابق الأرضي',
        'رسم عقاري حضري',
        'حي هادئ وعائلي',
      ],
    },
  },
  {
    id: 'alamani-ain-sebaa-studio-rental',
    slug: 'studio-location-gestion-ain-sebaa',
    clientSlug: 'alamani',
    title: {
      fr: 'Studio sous gestion locative à Aïn Sebaa',
      ar: 'استوديو تحت التدبير الكرائي في عين السبع',
    },
    subtitle: {
      fr: 'Rendement optimisé, géré de A à Z par l’agence Alamani',
      ar: 'عائد محسّن، مُدار من الألف إلى الياء بواسطة ألماني',
    },
    editorialTag: {
      fr: 'Gestion locative',
      ar: 'تدبير الكراء',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 4500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Studio',
      ar: 'استوديو',
    },
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 32,
    reference: 'ALM-AIS-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Résidence entretenue avec ascenseur',
        ar: 'إقامة مُصانة بمصعد',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Façade de la résidence',
          ar: 'واجهة الإقامة',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 32 m²',
        referenceCode: 'ALM-AIS-06',
        caption: {
          fr: 'Plan du studio optimisé',
          ar: 'مخطط الاستوديو الأمثل',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Espace de vie optimisé et lumineux',
          ar: 'مساحة عيش مضيئة وأمثّل',
        },
      },
    ],
    description: {
      fr: 'Studio de 32 m² idéal pour investisseur, proposé sous mandat de gestion locative complète : recherche locataire, état des lieux, encaissement des loyers, révisions et coordination des réparations. Proche des commerces et des transports d’Aïn Sebaa, taux de rotation locatif faible sur le secteur.',
      ar: 'استوديو 32 م² مثالي للمستثمر، معروض بتفويض تدبير كرائي كامل: بحث عن مستأجر ومحاضر وتحصيل الإيجارات ومراجعة العقود وتنسيق الإصلاحات. قريب من المحلات والنقل في عين السبع، ومعدل دوران كرائي منخفض في المنطقة.',
    },
    neighborhoodNote: {
      fr: 'Secteur très demandé en location courte et longue durée grâce à la proximité de la Route de Rabat, des universités et des zones d’emploi.',
      ar: 'منطقة مطلوبة جداً في الكراء القصير والطويل بفضل قرب طريق الرباط والجامعات ومناطق الشغل.',
    },
    features: {
      fr: [
        'Mandat de gestion locative complet',
        'Recherche et sélection du locataire',
        'Encaissement et révisions inclus',
        'Proche commerces et transports',
        'Rendement estimé 6 % (démo)',
      ],
      ar: [
        'تفويض تدبير كرائي كامل',
        'البحث واختيار المستأجر',
        'التحصيل والمراجعة مشمولان',
        'قريب من المحلات والنقل',
        'عائد مقدر 6٪ (تجريبي)',
      ],
    },
  },
];

export const sunbrokersProperties: Property[] = [
  {
    id: 'sun-ghandi-t2',
    slug: 'appartement-t2-meuble-ghandi',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Appartement T2 meublé au Boulevard Ghandi',
      ar: 'شقة T2 مفروشة بشارع غاندي',
    },
    subtitle: {
      fr: 'Résidence Ghandimall, services inclus, idéal cadre',
      ar: 'إقامة غاندي مول، خدمات مشمولة، مثالية للسكن المهني',
    },
    editorialTag: {
      fr: 'Location longue durée',
      ar: 'كراء طويل المدى',
    },
    location: {
      fr: 'Boulevard Ghandi, Casablanca',
      ar: 'شارع غاندي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Ghandi',
      ar: 'غاندي',
    },
    priceMAD: 9500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement meublé',
      ar: 'شقة مفروشة',
    },
    bedrooms: 2,
    bathrooms: 2,
    areaSqm: 95,
    reference: 'SUN-GHM-01',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour meublé avec cuisine ouverte',
        ar: 'صالون مفروش بمطبخ مفتوح',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Espace de vie et coin repas',
          ar: 'مساحة العيش وركن الطعام',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 95 m²',
        referenceCode: 'SUN-GHM-01',
        caption: {
          fr: 'Plan du T2 et circulation intérieure',
          ar: 'مخطط T2 والتنقل الداخلي',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence Ghandimall et abords',
          ar: 'إقامة غاندي مول والمحيط',
        },
      },
    ],
    description: {
      fr: 'Appartement T2 entièrement meublé au sein de la Résidence Ghandimall, Boulevard Ghandi. Deux chambres, deux salles de bain, cuisine équipée et séjour lumineux. Charges de copropriété, gardiennage et ascenseur inclus dans la location gérée par Sun Brokers.',
      ar: 'شقة T2 مفروشة بالكامل داخل إقامة غاندي مول بشارع غاندي. غرفتان وحمامان ومطبخ مجهز وصالون مضيء. مصاريف الشركة والحراسة والمصعد مشمولة في الكراء المُدار من طرف صن بروكرز.',
    },
    neighborhoodNote: {
      fr: 'Le Boulevard Ghandi concentre sièges d’entreprises, commerces et restaurants, à proximité du SIEGE SUEZ et du tramway.',
      ar: 'يركز شارع غاندي مقرات الشركات والمحلات والمطاعم، قرب مقر سويز والترامواي.',
    },
    features: {
      fr: [
        'Entièrement meublé et équipé',
        'Gardiennage et ascenseur inclus',
        'Deux salles de bain',
        'Charges de copropriété comprises',
        'Gestion locative complète Sun Brokers',
      ],
      ar: [
        'مفروش ومجهز بالكامل',
        'حراسة ومصعد مشمولان',
        'حمامان',
        'مصاريف الشركة مشمولة',
        'تدبير كرائي كامل من صن بروكرز',
      ],
    },
  },
  {
    id: 'sun-cfc-t3',
    slug: 'appartement-t3-casa-finance-city',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Appartement T3 avec terrasse à Casa Finance City',
      ar: 'شقة T3 بشرفة في القطب المالي',
    },
    subtitle: {
      fr: 'Vue parc, finitions haut de gamme et services d’hôtel',
      ar: 'إطلالة على الحديقة وتشطيبات فاخرة وخدمات فندقية',
    },
    editorialTag: {
      fr: 'Exclusivité location',
      ar: 'كراء حصري',
    },
    location: {
      fr: 'Casablanca Finance City, Casablanca',
      ar: 'القطب المالي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'CFC',
      ar: 'القطب المالي',
    },
    priceMAD: 14000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 145,
    reference: 'SUN-CFC-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Résidence face au parc du CFC',
        ar: 'إقامة مقابلة لحديقة القطب المالي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Façade et hall paysager',
          ar: 'الواجهة والمدخل المؤبد',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Nord · 145 m²',
        referenceCode: 'SUN-CFC-02',
        caption: {
          fr: 'Plan du T3 et terrasse',
          ar: 'مخطط T3 والشرفة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour et cuisine en îlot',
          ar: 'الصالون والمطبخ بجزيرة',
        },
      },
    ],
    description: {
      fr: 'T3 de standing au cœur du CFC avec terrasse de 20 m² dominant le parc. Trois chambres, cuisine ouverte équipée, domotique et climatisation. Résidence avec conciergerie, salle de sport et parking. Location longue durée proposée en exclusivité par Sun Brokers.',
      ar: 'T3 راقية في قلب القطب المالي بشرفة 20 م² تطل على الحديقة. ثلاث غرف ومطبخ مفتوح مجهز ونظام منزل ذكي وتكييف. إقامة باستقبال وصالة رياضية وموقف. كراء طويل المدى معروض حصرياً من صن بروكرز.',
    },
    neighborhoodNote: {
      fr: 'Le CFC offre un cadre paysager unique avec tramway, hôtels internationaux et parcs, à minutes du Boulevard Ghandi.',
      ar: 'يوفر القطب المالي محيطاً فريداً بالترامواي والفنادق الدولية والحدائق، على بعد دقائق من شارع غاندي.',
    },
    features: {
      fr: [
        'Terrasse de 20 m² sur le parc',
        'Conciergerie et salle de sport',
        'Domotique et climatisation',
        'Parking privatif',
        'Mandat de location exclusif',
      ],
      ar: [
        'شرفة 20 م² على الحديقة',
        'استقبال وصالة رياضية',
        'منزل ذكي وتكييف',
        'موقف خاص',
        'تفويض كراء حصري',
      ],
    },
  },
  {
    id: 'sun-maarif-duplex',
    slug: 'duplex-t4-maarif',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Duplex T4 avec terrasse au Maârif',
      ar: 'دوبلكس T4 بشرفة في المعاريف',
    },
    subtitle: {
      fr: 'Deux niveaux, quatre chambres et toiture aménagée',
      ar: 'مستويان وأربع غرف وسطح مجهز',
    },
    editorialTag: {
      fr: 'Location longue durée',
      ar: 'كراء طويل المدى',
    },
    location: {
      fr: 'Maârif, Casablanca',
      ar: 'المعاريف، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Maârif',
      ar: 'المعاريف',
    },
    priceMAD: 12500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Duplex',
      ar: 'دوبلكس',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 180,
    reference: 'SUN-MAR-03',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Terrasse privée du duplex au Maârif',
        ar: 'الشرفة الخاصة للدوبلكس في المعاريف',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse aménagée et salon',
          ar: 'الشرفة المجهزة والصالون',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 180 m²',
        referenceCode: 'SUN-MAR-03',
        caption: {
          fr: 'Plan sur deux niveaux',
          ar: 'مخطط على مستويين',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour traversant du niveau bas',
          ar: 'الصالون المضيء في المستوى السفلي',
        },
      },
    ],
    description: {
      fr: 'Duplex spacieux de quatre chambres au Maârif, organisé sur deux niveaux avec séjour traversant, cuisine équipée et toiture privée aménagée de 40 m². Résidence calme avec gardiennage, proche des écoles et des grands axes.',
      ar: 'دوبلكس واسع بأربع غرف في المعاريف، منظم على مستويين بصالة مضيئة ومطبخ مجهز وسطح خاص مجهز 40 م². إقامة هادئة بحراسة قريبة من المدارس والمحاور الرئيسية.',
    },
    neighborhoodNote: {
      fr: 'Le Maârif, quartier prisé des familles : écoles, cliniques, commerces et accès direct vers Anfa et la Corniche.',
      ar: 'المعاريف، حي محبوب لدى العائلات: مدارس ومراكز طبية ومحلات ووصول مباشر إلى أنفا والكورنيش.',
    },
    features: {
      fr: [
        'Quatre chambres sur deux niveaux',
        'Toiture privée de 40 m²',
        'Cuisine équipée',
        'Gardiennage de la résidence',
        'Proche écoles et transports',
      ],
      ar: [
        'أربع غرف على مستويين',
        'سطح خاص 40 م²',
        'مطبخ مجهز',
        'حراسة الإقامة',
        'قريب من المدارس والنقل',
      ],
    },
  },
  {
    id: 'sun-ain-diab-villa',
    slug: 'villa-piscine-ain-diab',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Villa avec piscine en location à Aïn Diab',
      ar: 'فيلا بمسبح للكراء في عين الذئاب',
    },
    subtitle: {
      fr: 'Jardin de 500 m², quatre suites et garage double',
      ar: 'حديقة 500 م² وأربع أجنحة ومرآب مزدوج',
    },
    editorialTag: {
      fr: 'Exclusivité location',
      ar: 'كراء حصري',
    },
    location: {
      fr: 'Ain Diab, Casablanca',
      ar: 'عين الذئاب، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Ain Diab',
      ar: 'عين الذئاب',
    },
    priceMAD: 22000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 300,
    landSqm: 500,
    reference: 'SUN-AIN-04',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Villa avec jardin et terrasse d’été',
        ar: 'فيلا بحديقة وشرفة صيفية',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Façade et allée paysagée',
          ar: 'الواجهة والممر المؤبد',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud · 500 m²',
        referenceCode: 'SUN-AIN-04',
        caption: {
          fr: 'Plan du jardin et de la piscine',
          ar: 'مخطط الحديقة والمسبح',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Piscine et bassin de nage',
          ar: 'المسبح وحوض السباحة',
        },
      },
    ],
    description: {
      fr: 'Villa familiale en longue durée à Aïn Diab : quatre suites avec dressings, séjour de 70 m², cuisine marocaine et moderne, piscine et jardin de 500 m². Entretien du jardin et gardiennage inclus dans le mandat de gestion Sun Brokers.',
      ar: 'فيلا عائلية كراء طويل المدى في عين الذئاب: أربع أجنحة بخزانات وصالون 70 م² ومطبخ مغربي ومعاصر ومسبح وحديقة 500 م². صيانة الحديقة والحراسة مشمولتان في تفويض التدبير لدى صن بروكرز.',
    },
    neighborhoodNote: {
      fr: 'Aïn Diab : plages, complexes sportifs, restaurants et campus universitaires, à cinq minutes de la Corniche.',
      ar: 'عين الذئاب: شواطئ ومجمعات رياضية ومطاعم وحرم جامعي، على خمس دقائق من الكورنيش.',
    },
    features: {
      fr: [
        'Piscine et jardin de 500 m²',
        'Quatre suites avec dressings',
        'Cuisine marocaine et moderne',
        'Entretien du jardin inclus',
        'Gardiennage 24/7',
      ],
      ar: [
        'مسبح وحديقة 500 م²',
        'أربع أجنحة بخزانات',
        'مطبخ مغربي ومعاصر',
        'صيانة الحديقة مشمولة',
        'حراسة 24/7',
      ],
    },
  },
  {
    id: 'sun-bouskoura-villa',
    slug: 'villa-domaine-bouskoura',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Villa de domaine en location à Bouskoura',
      ar: 'فيلا ضيعة للكراء في بوسكورة',
    },
    subtitle: {
      fr: 'Domaine privé, piscine chauffée et vue forêt',
      ar: 'ضيعة خاصة ومسبح مدفأ وإطلالة على الغابة',
    },
    editorialTag: {
      fr: 'Location longue durée',
      ar: 'كراء طويل المدى',
    },
    location: {
      fr: 'Bouskoura, Casablanca',
      ar: 'بوسكورة، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Bouskoura',
      ar: 'بوسكورة',
    },
    priceMAD: 25000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa de domaine',
      ar: 'فيلا ضيعة',
    },
    bedrooms: 5,
    bathrooms: 5,
    areaSqm: 450,
    landSqm: 1200,
    reference: 'SUN-BSK-05',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa de domaine avec piscine à débordement',
        ar: 'فيلا ضيعة بمسبح لامتناهي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Façade et piscine au coucher du soleil',
          ar: 'الواجهة والمسبح عند الغروب',
        },
      },
      {
        kind: 'plate',
        plateType: 'estate-domain',
        orientation: 'Sud-Ouest · 1 200 m²',
        referenceCode: 'SUN-BSK-05',
        caption: {
          fr: 'Plan du domaine et des jardins',
          ar: 'مخطط الضيعة والحدائق',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Terrasse d’été et espace détente',
          ar: 'شرفة الصيف وركن الراحة',
        },
      },
    ],
    description: {
      fr: 'Villa de prestige au cœur d’un domaine privé de Bouskoura, en location longue durée : cinq suites, piscine chauffée, dépendance de personnel et parc paysager de 1 200 m² face à la forêt. Entretien complet assuré par Sun Brokers.',
      ar: 'فيلا فاخرة في قلب ضيعة خاصة ببوسكورة، كراء طويل المدى: خمس أجنحة ومسبح مدفأ وسكن للموظفين وحديقة 1 200 م² أمام الغابة. صيانة كاملة يتولاها صن بروكرز.',
    },
    neighborhoodNote: {
      fr: 'Bouskoura : forêt, golfs, écoles internationales et centres commerciaux à vingt minutes du cœur de Casablanca.',
      ar: 'بوسكورة: الغابة وملاعب الغولف والمدارس الدولية ومراكز التسوق على عشرين دقيقة من وسط الدار البيضاء.',
    },
    features: {
      fr: [
        'Domaine privé de 1 200 m²',
        'Piscine chauffée',
        'Dépendance de personnel',
        'Parc paysager face forêt',
        'Entretien complet inclus',
      ],
      ar: [
        'ضيعة خاصة 1 200 م²',
        'مسبح مدفأ',
        'سكن للموظفين',
        'حديقة أمام الغابة',
        'صيانة كاملة مشمولة',
      ],
    },
  },
  {
    id: 'sun-triangle-penthouse',
    slug: 'penthouse-triangle-dor',
    clientSlug: 'sun-brokers',
    title: {
      fr: 'Penthouse au Triangle d’Or avec toit-terrasse',
      ar: 'بنتهاوس في المثلث الذهبي بسطح مرقق',
    },
    subtitle: {
      fr: 'Dernier niveau, 270 m² et terrasse panoramique',
      ar: 'الطابق الأخير 270 م² وشرفة بانورامية',
    },
    editorialTag: {
      fr: 'Exclusivité location',
      ar: 'كراء حصري',
    },
    location: {
      fr: 'Triangle d’Or, Casablanca',
      ar: 'المثلث الذهبي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Triangle d’Or',
      ar: 'المثلث الذهبي',
    },
    priceMAD: 18000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Penthouse',
      ar: 'بنتهاوس',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 270,
    reference: 'SUN-TRI-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Terrasse panoramique du penthouse',
        ar: 'الشرفة البانورامية للبنتهاوس',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Salon d’angle et vues dégagées',
          ar: 'صالون زاوي وإطلالات مفتوحة',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 270 m²',
        referenceCode: 'SUN-TRI-06',
        caption: {
          fr: 'Plan du dernier niveau et terrasse',
          ar: 'مخطط الطابق الأخير والشرفة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence premium avec services',
          ar: 'إقامة مميزة بخدمات',
        },
      },
    ],
    description: {
      fr: 'Penthouse d’exception sur le dernier niveau du Triangle d’Or : quatre suites, réception de 100 m² et terrasse panoramique de 80 m². Prestations premium — domotique, vinotéque, cave et double parking. Gestion locative déléguée à Sun Brokers.',
      ar: 'بنتهاوس استثنائي على الطابق الأخير في المثلث الذهبي: أربع أجنحة واستقبال 100 م² وشرفة بانورامية 80 م². تجهيزات فاخرة: منزل ذكي وخزانة نبيذ وقبو وموقف مزدوج. تدبير كرائي موكل لصن بروكرز.',
    },
    neighborhoodNote: {
      fr: 'Le Triangle d’Or réunit l’élite résidentielle casablancaise : grandes écoles, cliniques et axes majeurs.',
      ar: 'يجمع المثلث الذهبي النخبة السكنية بالدار البيضاء: كبرى المدارس والمراكز الطبية والمحاور الرئيسية.',
    },
    features: {
      fr: [
        'Terrasse panoramique de 80 m²',
        'Quatre suites avec dressings',
        'Domotique et vinotéque',
        'Double parking et cave',
        'Gestion déléguée Sun Brokers',
      ],
      ar: [
        'شرفة بانورامية 80 م²',
        'أربع أجنحة بخزانات',
        'منزل ذكي وخزانة نبيذ',
        'موقف مزدوج وقبو',
        'تدبير موكل لصن بروكرز',
      ],
    },
  },
];

export const capitalProperties: Property[] = [
  {
    id: 'capital-route-rabat-t3',
    slug: 'appartement-t3-route-de-rabat',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Appartement T3 familial Route de Rabat',
      ar: 'شقة T3 عائلية بطريق الرباط',
    },
    subtitle: {
      fr: 'Proche commerces, école et tramway, titre foncier net',
      ar: 'قريبة من المحلات والمدرسة والترامواي ورسم عقاري سليم',
    },
    editorialTag: {
      fr: 'Bon prix',
      ar: 'سعر جيد',
    },
    location: {
      fr: 'Route de Rabat, Aïn Sebaa, Casablanca',
      ar: 'طريق الرباط، عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 3100000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 110,
    reference: 'CAP-AIS-01',
    yearBuilt: 2017,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Séjour lumineux avec terrasse',
        ar: 'صالون مضيء بشرفة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse et salon ouverts',
          ar: 'الشرفة والصالون المفتوحان',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud · 110 m²',
        referenceCode: 'CAP-AIS-01',
        caption: {
          fr: 'Plan du T3 et orientation',
          ar: 'مخطط T3 والتوجيه',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine équipée et salle à manger',
          ar: 'مطبخ مجهز وغرفة طعام',
        },
      },
    ],
    description: {
      fr: 'Appartement T3 en bon état Route de Rabat à Aïn Sebaa : séjour avec terrasse, cuisine équipée, trois chambres avec rangements. Résidence avec ascenseur et gardiennage, à deux minutes des commerces et du tramway. Dossier foncier complet vérifié par Capital Transaction.',
      ar: 'شقة T3 بحالة جيدة بطريق الرباط بعين السبع: صالون بشرفة ومطبخ مجهز وثلاث غرف بخزانات. إقامة بمصعد وحراسة على دقيقتين من المحلات والترامواي. ملف عقاري كامل دُقّقه كابيتال ترانزاكشن.',
    },
    neighborhoodNote: {
      fr: 'La Route de Rabat offre une vie pratique : commerces, banques, écoles et transports en commun sur tout l’axe.',
      ar: 'يوفر طريق الرباط حيات عملية: محلات وبنوك ومدارس ونقل عام على طول المحور.',
    },
    features: {
      fr: [
        'Ascenseur et gardiennage',
        'Cuisine équipée',
        'Titre foncier vérifié',
        'Proche tramway et commerces',
        'Charges de copropriété maîtrisées',
      ],
      ar: [
        'مصعد وحراسة',
        'مطبخ مجهز',
        'رسم عقاري مدقق',
        'قريب من الترامواي والمحلات',
        'مصاريف شركاء محكومة',
      ],
    },
  },
  {
    id: 'capital-sidi-bernous-rental',
    slug: 'appartement-t2-location-capital',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Appartement T2 à louer, prêt à vivre',
      ar: 'شقة T2 للكراء جاهزة للسكن',
    },
    subtitle: {
      fr: 'Chauffé, meublé optionnel, gestion incluse',
      ar: 'مدفأ، مفروشة اختيارياً، تدبير مشمول',
    },
    editorialTag: {
      fr: 'Disponible immédiatement',
      ar: 'متاحة فوراً',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 6800,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 75,
    reference: 'CAP-AIS-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour clair prêt à vivre',
        ar: 'صالون مضيء جاهز للسكن',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour et coin repas',
          ar: 'الصالون وركن الطعام',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 75 m²',
        referenceCode: 'CAP-AIS-02',
        caption: {
          fr: 'Plan du T2',
          ar: 'مخطط T2',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence entretenue',
          ar: 'إقامة مُصانة',
        },
      },
    ],
    description: {
      fr: 'T2 disponible immédiatement à Aïn Sebaa, chauffé et climatisé, avec possibilité de location meublée. Option gestion locative Capital Transaction : sélection du locataire, état des lieux et encaissement des loyers.',
      ar: 'T2 متاح فوراً في عين السبع، مدفأ ومكيّف، مع إمكانية الكراء المفروش. خيار التدبير لدى كابيتال ترانزاكشن: اختيار المستأجر ومحاضر وتحصيل الإيجارات.',
    },
    neighborhoodNote: {
      fr: 'Secteur très recherché en location : commerces de proximité, écoles et accès rapide à la corniche.',
      ar: 'منطقة مطلوبة جداً في الكراء: محلات قريبة ومدارس ووصول سريع للكورنيش.',
    },
    features: {
      fr: [
        'Disponible immédiatement',
        'Chauffage et climatisation',
        'Option location meublée',
        'Gestion locative optionnelle',
        'Proche commerces et écoles',
      ],
      ar: [
        'متاح فوراً',
        'تدفئة وتكييف',
        'خيار كراء مفروش',
        'تدبير كرائي اختياري',
        'قريب من المحلات والمدارس',
      ],
    },
  },
  {
    id: 'capital-villa-route-rabat',
    slug: 'villa-route-de-rabat-capital',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Villa contemporaine avec jardin Route de Rabat',
      ar: 'فيلا معاصرة بحديقة بطريق الرباط',
    },
    subtitle: {
      fr: 'Trois niveaux, quatre chambres et terrasse',
      ar: 'ثلاثة مستويات وأربع غرف وشرفة',
    },
    editorialTag: {
      fr: 'Sélection Capital',
      ar: 'اختيار كابيتال',
    },
    location: {
      fr: 'Route de Rabat, Casablanca',
      ar: 'طريق الرباط، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Route de Rabat',
      ar: 'طريق الرباط',
    },
    priceMAD: 7500000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 340,
    landSqm: 550,
    reference: 'CAP-RRB-03',
    yearBuilt: 2020,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Façade contemporaine et jardin privatif',
        ar: 'واجهة معاصرة وحديقة خاصة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Entrée et terrasse d’été',
          ar: 'الدخول وشرفة الصيف',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Nord · 550 m²',
        referenceCode: 'CAP-RRB-03',
        caption: {
          fr: 'Plan de la villa et du jardin',
          ar: 'مخطط الفيلة والحديقة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Espace extérieur et piscine',
          ar: 'المساحة الخارجية والمسبح',
        },
      },
    ],
    description: {
      fr: 'Villa contemporaine sur trois niveaux Route de Rabat : séjour de 60 m², cuisine équipée, quatre chambres dont une suite parentale, bureau et terrasse de 45 m². Jardin de 550 m² avec bassin et garage triple. Construite en 2020, garantie décennale active.',
      ar: 'فيلا معاصرة على ثلاثة مستويات بطريق الرباط: صالون 60 م² ومطبخ مجهز وأربع غرف بينها جناح رئيسي ومكتب وشرفة 45 م². حديقة 550 م² بحوض ومرآب لثلاث سيارات. بُنيت عام 2020 بضمان عشر سنوات ساري.',
    },
    neighborhoodNote: {
      fr: 'Axe prisé de la Route de Rabat avec accès direct au front de mer comme au centre des affaires.',
      ar: 'محور مطلوب بطريق الرباط مع وصول مباشر إلى الواجهة البحرية ووسط الأعمال.',
    },
    features: {
      fr: [
        'Construction de 2020',
        'Garantie décennale active',
        'Jardin de 550 m² avec bassin',
        'Garage triple',
        'Bureau indépendant',
      ],
      ar: [
        'بناء 2020',
        'ضمان عشر سنوات ساري',
        'حديقة 550 م² بحوض',
        'مرآب لثلاث سيارات',
        'مكتب مستقل',
      ],
    },
  },
  {
    id: 'capital-sidi-bernous-house',
    slug: 'maison-sidi-bernous-capital',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Maison de ville avec dépendance à Sidi Bernous',
      ar: 'منزل حضي بملحق في سيدي بورنو',
    },
    subtitle: {
      fr: 'Jardin, cuisine marocaine et titre foncier',
      ar: 'حديقة ومطبخ مغربي ورسم عقاري',
    },
    editorialTag: {
      fr: 'Bon prix',
      ar: 'سعر جيد',
    },
    location: {
      fr: 'Sidi Bernous, Casablanca',
      ar: 'سيدي بورنو، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Sidi Bernous',
      ar: 'سيدي بورنو',
    },
    priceMAD: 4800000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison',
      ar: 'منزل',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 150,
    landSqm: 200,
    reference: 'CAP-SBN-04',
    yearBuilt: 2014,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
      caption: {
        fr: 'Façade de la maison et jardin',
        ar: 'واجهة المنزل والحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        caption: {
          fr: 'Vue extérieure et terrasse',
          ar: 'الإطلالة الخارجية والشرفة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Est · 200 m²',
        referenceCode: 'CAP-SBN-04',
        caption: {
          fr: 'Plan de la maison et dépendance',
          ar: 'مخطط المنزل والملحق',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour traditionnel',
          ar: 'صالون تقليدي',
        },
      },
    ],
    description: {
      fr: 'Maison familiale de trois chambres à Sidi Bernous avec séjour traditionnel, cuisine marocaine indépendante, dépendance aménageable et jardin de 45 m². Quartier calme, raccordements complets, titre foncier disponible — dossier vérifié par Capital Transaction.',
      ar: 'منزل عائلي بثلاث غرف في سيدي بورنو بصالة تقليدية ومطبخ مغربي مستقل وملحق قابل للتهيئة وحديقة 45 م². حي هادئ وربط كامل ورسم عقاري متاح — ملف مدقق من كابيتال ترانزاكشن.',
    },
    neighborhoodNote: {
      fr: 'Sidi Bernous, vie de quartier authentique : marchés, boulangeries, écoles et transports vers le centre.',
      ar: 'سيدي بورنو، حياة حي أصيلة: أسواق ومحلات خبز ومدارس ونقل نحو الوسط.',
    },
    features: {
      fr: [
        'Jardin de 45 m²',
        'Cuisine marocaine indépendante',
        'Dépendance aménageable',
        'Titre foncier disponible',
        'Quartier calme',
      ],
      ar: [
        'حديقة 45 م²',
        'مطبخ مغربي مستقل',
        'ملحق قابل للتهيئة',
        'رسم عقاري متاح',
        'حي هادئ',
      ],
    },
  },
  {
    id: 'capital-cfc-t4',
    slug: 'appartement-t4-cfc-capital',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Appartement T4 de standing au CFC',
      ar: 'شقة T4 راقية بالقطب المالي',
    },
    subtitle: {
      fr: 'Trois balcons, vue parc et finitions soignées',
      ar: 'ثلاث شرفات وإطلالة على الحديقة وتشطيبات متقنة',
    },
    editorialTag: {
      fr: 'Sélection Capital',
      ar: 'اختيار كابيتال',
    },
    location: {
      fr: 'Casablanca Finance City, Casablanca',
      ar: 'القطب المالي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'CFC',
      ar: 'القطب المالي',
    },
    priceMAD: 5600000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 175,
    reference: 'CAP-TRI-05',
    yearBuilt: 2021,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Résidence premium face au parc',
        ar: 'إقامة مميزة مقابلة للحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Architecture et abords paysagers',
          ar: 'العمارة والمحيط المؤبد',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Nord-Est · 175 m²',
        referenceCode: 'CAP-TRI-05',
        caption: {
          fr: 'Plan du T4 et balcons',
          ar: 'مخطط T4 والشرفات',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour double hauteur',
          ar: 'صالون مزدوج الارتفاع',
        },
      },
    ],
    description: {
      fr: 'T4 de standing au CFC avec trois balcons, vue dégagée sur le parc, cuisine équipée en îlot et suite parentale avec dressing. Résidence de 2021 avec services d’hôtel : conciergerie, salle de sport et parking double. Copropriété cadrée, charges maîtrisées.',
      ar: 'T4 راقية بالقطب المالي بثلاث شرفات وإطلالة مفتوحة على الحديقة ومطبخ بجزيرة وجناح رئيسي بخزانة. إقامة 2021 بخدمات فندقية: استقبال وصالة رياضية وموقف مزدوج. شركاء منظمون ومصاريف محكومة.',
    },
    neighborhoodNote: {
      fr: 'Le CFC concentre sièges internationaux, hôtels et parcs, avec tramway et accès direct à l’autoroute.',
      ar: 'يركز القطب المالي المقرات الدولية والفنادق والحدائق، مع ترامواي ووصول مباشر للطريق السيار.',
    },
    features: {
      fr: [
        'Trois balcons et vue parc',
        'Résidence 2021 avec services',
        'Conciergerie et salle de sport',
        'Parking double inclus',
        'Copropriété cadrée',
      ],
      ar: [
        'ثلاث شرفات وإطلالة على الحديقة',
        'إقامة 2021 بخدمات',
        'استقبال وصالة رياضية',
        'موقف مزدوج مشمول',
        'شركاء منظمون',
      ],
    },
  },
  {
    id: 'capital-studio-rental',
    slug: 'studio-location-capital-ain-sebaa',
    clientSlug: 'capital-transaction',
    title: {
      fr: 'Studio à louer près de la Route de Rabat',
      ar: 'استوديو للكراء قرب طريق الرباط',
    },
    subtitle: {
      fr: 'Compact, propre et idéal investisseur locatif',
      ar: 'مضغط ونظيف ومثالي للاستثمار الكرائي',
    },
    editorialTag: {
      fr: 'Disponible immédiatement',
      ar: 'متاح فوراً',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 4000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Studio',
      ar: 'استوديو',
    },
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 30,
    reference: 'CAP-AIB-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Studio lumineux avec rangements',
        ar: 'استوديو مضيء بخزانات',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Espace de vie optimisé',
          ar: 'مساحة عيش أمثل',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 30 m²',
        referenceCode: 'CAP-AIB-06',
        caption: {
          fr: 'Plan du studio',
          ar: 'مخطط الاستوديو',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Coin cuisine équipé',
          ar: 'ركن المطبخ المجهز',
        },
      },
    ],
    description: {
      fr: 'Studio compact de 30 m² à Aïn Sebaa, propre et bien entretenu, idéal pour investisseur locatif ou résidence professionnelle. Proche de la Route de Rabat, des commerces et des transports. Gestion locative proposée par Capital Transaction.',
      ar: 'استوديو مضغط 30 م² بعين السبع، نظيف ومُصان، مثالي للاستثمار الكرائي أو السكن المهني. قريب من طريق الرباط والمحلات والنقل. التدبير الكرائي معروض من كابيتال ترانزاكشن.',
    },
    neighborhoodNote: {
      fr: 'Fort taux d’occupation sur le secteur, grâce aux universités, zones d’emploi et commerces à proximité.',
      ar: 'نسبة إشغال مرتفعة في المنطقة بفضل الجامعات ومناطق الشغل والمحلات القريبة.',
    },
    features: {
      fr: [
        'Disponible immédiatement',
        'Bon taux d’occupation locatif',
        'Proche transports et commerces',
        'Gestion locative proposée',
        'Idéal résidence professionnelle',
      ],
      ar: [
        'متاح فوراً',
        'نسبة إشغال كرائية جيدة',
        'قريب من النقل والمحلات',
        'تدبير كرائي معروض',
        'مثالي للسكن المهني',
      ],
    },
  },
];

export const ainsebaaProperties: Property[] = [
  {
    id: 'ainsebaa-t3-vente',
    slug: 'appartement-t3-vente-ain-sebaa',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'Appartement T3 à vendre à Aïn Sebaa',
      ar: 'شقة T3 للبيع في عين السبع',
    },
    subtitle: {
      fr: 'Résidence calme, terrasse et parking inclus',
      ar: 'إقامة هادئة وشرفة وموقف مشمولان',
    },
    editorialTag: {
      fr: 'Prêt à habiter',
      ar: 'جاهز للسكن',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 2750000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 100,
    reference: 'AGS-AIS-01',
    yearBuilt: 2018,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Terrasse ensoleillée du T3',
        ar: 'الشرفة المشمسة لشقة T3',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse et séjour',
          ar: 'الشرفة والصالون',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud · 100 m²',
        referenceCode: 'AGS-AIS-01',
        caption: {
          fr: 'Plan du T3',
          ar: 'مخطط T3',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine et salle à manger',
          ar: 'المطبخ وغرفة الطعام',
        },
      },
    ],
    description: {
      fr: 'T3 prêt à habiter à Aïn Sebaa : séjour avec terrasse ensoleillée, cuisine équipée, trois chambres et rangements. Parking en sous-sol, ascenseur et copropriété entretenue. Dossier complet disponible en agence — estimation gratuite sur demande.',
      ar: 'T3 جاهز للسكن في عين السبع: صالون بشرفة مشمسة ومطبخ مجهز وثلاث غرف وخزانات. موقف بالطابق السفلي ومصعد وشركة تملك مُصانة. ملف كامل متاح بالوكالة — تقييم مجاني عند الطلب.',
    },
    neighborhoodNote: {
      fr: 'Aïn Sebaa, cœur de la rive est : Route de Rabat, écoles, marchés et transports à portée de main.',
      ar: 'عين السبع، قلب الضفة الشرقية: طريق الرباط والمدارس والأسواق والنقل في متناول اليد.',
    },
    features: {
      fr: [
        'Terrasse ensoleillée',
        'Parking en sous-sol',
        'Ascenseur et gardiennage',
        'Estimation gratuite en agence',
        'Dossier foncier complet',
      ],
      ar: [
        'شرفة مشمسة',
        'موقف بالطابق السفلي',
        'مصعد وحراسة',
        'تقييم مجاني بالوكالة',
        'ملف عقاري كامل',
      ],
    },
  },
  {
    id: 'ainsebaa-t1-rental',
    slug: 'studio-t1-location-ain-sebaa',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'T1 à louer, chauffé et climatisé',
      ar: 'T1 للكراء، مدفأ ومكيّف',
    },
    subtitle: {
      fr: 'Petit budget, grand confort — gestion incluse',
      ar: 'ميزانية صغيرة وراحة كبيرة — تدبير مشمول',
    },
    editorialTag: {
      fr: 'Gestion incluse',
      ar: 'تدبير مشمول',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 5000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'T1',
      ar: 'T1',
    },
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 42,
    reference: 'AGS-AIS-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'T1 clair et fonctionnel',
        ar: 'T1 مضيء وعملي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Espace de vie et cuisine',
          ar: 'مساحة العيش والمطبخ',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 42 m²',
        referenceCode: 'AGS-AIS-02',
        caption: {
          fr: 'Plan du T1',
          ar: 'مخطط T1',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence et cour intérieure',
          ar: 'الإقامة والساحة الداخلية',
        },
      },
    ],
    description: {
      fr: 'T1 de 42 m² à louer à Aïn Sebaa, chauffé et climatisé, cuisine équipée et bonne isolation. Idéal étudiant ou jeune professionnel. Gestion locative assurée par l’agence : état des lieux, quittances et suivi des interventions.',
      ar: 'T1 بمساحة 42 م² للكراء في عين السبع، مدفأ ومكيّف ومطبخ مجهز وعزل جيد. مثالي للطلاب والمهنيين الشباب. تتكفل الوكالة بالتدبير: محاضر وإيصالات ومتابعة التدخلات.',
    },
    neighborhoodNote: {
      fr: 'Proche des commerces et des lignes de bus, secteur très demandé pour la location courte et longue.',
      ar: 'قريب من المحلات وخطوط الحافلات، منطقة مطلوبة جداً في الكراء القصير والطويل.',
    },
    features: {
      fr: [
        'Chauffage et climatisation',
        'Cuisine équipée',
        'Gestion locative par l’agence',
        'Disponible rapidement',
        'Bonne isolation phonique',
      ],
      ar: [
        'تدفئة وتكييف',
        'مطبخ مجهز',
        'تدبير كرائي عبر الوكالة',
        'متاح بسرعة',
        'عزل صوتي جيد',
      ],
    },
  },
  {
    id: 'ainsebaa-villa-vente',
    slug: 'villa-vente-sidi-bernous',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'Villa avec piscine à vendre entre Aïn Sebaa et Sidi Bernous',
      ar: 'فيلا بمسبح للبيع بين عين السبع وسيدي بورنو',
    },
    subtitle: {
      fr: 'Jardin de 700 m², cinq chambres et dépendance',
      ar: 'حديقة 700 م² وخمس غرف وملحق',
    },
    editorialTag: {
      fr: 'Exclusivité agence',
      ar: 'حصرياً للوكالة',
    },
    location: {
      fr: 'Sidi Bernous, Casablanca',
      ar: 'سيدي بورنو، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Sidi Bernous',
      ar: 'سيدي بورنو',
    },
    priceMAD: 6900000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 5,
    bathrooms: 4,
    areaSqm: 380,
    landSqm: 700,
    reference: 'AGS-SBN-03',
    yearBuilt: 2016,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa avec piscine et jardin arboré',
        ar: 'فيلا بمسبح وحديقة مظللة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Façade et piscine',
          ar: 'الواجهة والمسبح',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud · 700 m²',
        referenceCode: 'AGS-SBN-03',
        caption: {
          fr: 'Plan de la villa, jardin et dépendance',
          ar: 'مخطط الفيلة والحديقة والملحق',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Terrasse d’été et espace barbec',
          ar: 'شرفة الصيف وركن الشواء',
        },
      },
    ],
    description: {
      fr: 'Villa familiale de cinq chambres entre Aïn Sebaa et Sidi Bernous, avec piscine, jardin arboré de 700 m², dépendance et garage triple. Quartier résidentiel calme, accès rapide à la Route de Rabat. Vente en exclusivité par l’agence immobilière Aïn Sebaa.',
      ar: 'فيلا عائلية بخمس غرف بين عين السبع وسيدي بورنو، بمسبح وحديقة مظللة 700 م² وملحق ومرآب لثلاث سيارات. حي سكني هادئ ووصول سريع لطريق الرباط. بيع حصري من الوكالة العقارية لعين السبع.',
    },
    neighborhoodNote: {
      fr: 'Secteur familial en pleine valorisation, entre marchés de Sidi Bernous et commerces de la Route de Rabat.',
      ar: 'منطقة عائلية في تصاعد القيمة، بين أسواق سيدي بورنو ومحلات طريق الرباط.',
    },
    features: {
      fr: [
        'Piscine et jardin de 700 m²',
        'Cinq chambres',
        'Dépendance et garage triple',
        'Quartier résidentiel calme',
        'Vente en exclusivité',
      ],
      ar: [
        'مسبح وحديقة 700 م²',
        'خمس غرف',
        'ملحق ومرآب لثلاث سيارات',
        'حي سكني هادئ',
        'بيع حصري',
      ],
    },
  },
  {
    id: 'ainsebaa-terrain',
    slug: 'terrain-constructible-p3000',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'Terrain constructible P3000 à Aïn Sebaa',
      ar: 'بقعة قابلة للبناء P3000 بعين السبع',
    },
    subtitle: {
      fr: 'Parcelle plane, titre foncier et raccordements en bordure',
      ar: 'بقعة مستوية ورسم عقاري وربط على حدودها',
    },
    editorialTag: {
      fr: 'Opportunité',
      ar: 'فرصة',
    },
    location: {
      fr: 'P3000, Aïn Sebaa, Casablanca',
      ar: 'P3000، عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 1900000,
    transactionType: 'buy',
    propertyType: 'land',
    typeLabel: {
      fr: 'Terrain',
      ar: 'بقعة',
    },
    bedrooms: 0,
    bathrooms: 0,
    areaSqm: 0,
    landSqm: 420,
    reference: 'AGS-P3K-04',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
      caption: {
        fr: 'Parcelle plane prête à bâtir',
        ar: 'بقعة مستوية جاهزة للبناء',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
        caption: {
          fr: 'Vue de la parcelle et de l’environnement',
          ar: 'إطلالة البقعة والمحيط',
        },
      },
      {
        kind: 'plate',
        plateType: 'estate-domain',
        orientation: 'Est · 420 m²',
        referenceCode: 'AGS-P3K-04',
        caption: {
          fr: 'Plan de la parcelle et emprise bâtie',
          ar: 'مخطط البقعة والطابع المبني',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Environnement résidentiel du secteur',
          ar: 'المحيط السكني للمنطقة',
        },
      },
    ],
    description: {
      fr: 'Parcelle constructible de 420 m² en zone P3000 à Aïn Sebaa, plane et raccordée en bordure (eau, électricité, fibre). Idéale pour villa individuelle ou petit immeuble R+1. Titre foncier disponible et documents vérifiés par l’agence.',
      ar: 'بقعة قابلة للبناء بمساحة 420 م² في منطقة P3000 بعين السبع، مستوية وموصلة على حدودها (ماء وكهرباء وألياف). مثالية لفيلا منفردة أو عمارة صغيرة R+1. رسم عقاري متاح ووثائق مدققة من الوكالة.',
    },
    neighborhoodNote: {
      fr: 'Zone P3000 prisée d’Aïn Sebaa, en développement résidentiel, à proximité immédiate des commodités.',
      ar: 'منطقة P3000 مطلوبة بعين السبع، في تطور سكني، على قرب تام من التجهيزات.',
    },
    features: {
      fr: [
        '420 m² en zone P3000',
        'Raccordements en bordure',
        'Titre foncier disponible',
        'Terrain plat et viabilisé',
        'Étude de sol sur demande',
      ],
      ar: [
        '420 م² في منطقة P3000',
        'ربط على الحدود',
        'رسم عقاري متاح',
        'أرض مستوية وموصلة',
        'دراسة تربة عند الطلب',
      ],
    },
  },
  {
    id: 'ainsebaa-duplex-vente',
    slug: 'duplex-vente-triangle-ador',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'Duplex de standing à vendre, secteur Triangle d’Or',
      ar: 'دوبلكس راقٍ للبيع، منطقة المثلث الذهبي',
    },
    subtitle: {
      fr: 'Deux niveaux, terrasse de 35 m² et cave',
      ar: 'مستويان وشرفة 35 م² وقبو',
    },
    editorialTag: {
      fr: 'Prêt à habiter',
      ar: 'جاهز للسكن',
    },
    location: {
      fr: 'Triangle d’Or, Casablanca',
      ar: 'المثلث الذهبي، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Triangle d’Or',
      ar: 'المثلث الذهبي',
    },
    priceMAD: 5100000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Duplex',
      ar: 'دوبلكس',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 200,
    reference: 'AGS-TRI-05',
    yearBuilt: 2019,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Résidence premium du duplex',
        ar: 'إقامة الدوبلكس المميزة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Façade et hall de résidence',
          ar: 'الواجهة وردهة الإقامة',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Ouest · 200 m²',
        referenceCode: 'AGS-TRI-05',
        caption: {
          fr: 'Plan sur deux niveaux',
          ar: 'مخطط على مستويين',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse aménagée de 35 m²',
          ar: 'الشرفة المجهزة 35 م²',
        },
      },
    ],
    description: {
      fr: 'Duplex de standing de quatre chambres au Triangle d’Or : réception en bas, chambres et terrasse de 35 m² en haut, cave et double parking. Résidence de 2019 avec gardiennage, proche des grandes écoles et du CFC.',
      ar: 'دوبلكس راقٍ بأربع غرف في المثلث الذهبي: استقبال في الأسفل وغرف وشرفة 35 م² في الأعلى وقبو وموقف مزدوج. إقامة 2019 بحراسة قريبة من كبرى المدارس والقطب المالي.',
    },
    neighborhoodNote: {
      fr: 'Triangle d’Or : adresse recherchée pour ses écoles, cliniques et accès vers Anfa et le CFC.',
      ar: 'المثلث الذهبي: عنوان مطلوب بمدارسه ومراكزه الطبية ووصوله نحو أنفا والقطب المالي.',
    },
    features: {
      fr: [
        'Construction de 2019',
        'Terrasse de 35 m²',
        'Cave et double parking',
        'Gardiennage de la résidence',
        'Proche grandes écoles',
      ],
      ar: [
        'بناء 2019',
        'شرفة 35 م²',
        'قبو وموقف مزدوج',
        'حراسة الإقامة',
        'قريب من كبرى المدارس',
      ],
    },
  },
  {
    id: 'ainsebaa-villa-rental',
    slug: 'villa-location-ain-sebaa',
    clientSlug: 'agence-ain-sebaa',
    title: {
      fr: 'Villa à louer à Aïn Sebaa, idéale famille',
      ar: 'فيلا للكراء في عين السبع، مثالية للعائلات',
    },
    subtitle: {
      fr: 'Jardin, trois chambres et quartier calme',
      ar: 'حديقة وثلاث غرف وحي هادئ',
    },
    editorialTag: {
      fr: 'Gestion incluse',
      ar: 'تدبير مشمول',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 15000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 220,
    landSqm: 350,
    reference: 'AGS-AIS-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Villa familiale avec jardin',
        ar: 'فيلا عائلية بحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Façade et jardin d’agrément',
          ar: 'الواجهة والحديقة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Nord · 350 m²',
        referenceCode: 'AGS-AIS-06',
        caption: {
          fr: 'Plan de la villa et du jardin',
          ar: 'مخطط الفيلة والحديقة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour familial',
          ar: 'الصالون العائلي',
        },
      },
    ],
    description: {
      fr: 'Villa de trois chambres en location à Aïn Sebaa, avec jardin de 350 m², séjour spacieux et cuisine marocaine. Quartier familial calme, proche des écoles. Gestion locative complète par l’agence immobilière Aïn Sebaa.',
      ar: 'فيلا بثلاث غرف للكراء في عين السبع، بحديقة 350 م² وصالون واسع ومطبخ مغربي. حي عائلي هادئ قريب من المدارس. تدبير كرائي كامل من الوكالة العقارية لعين السبع.',
    },
    neighborhoodNote: {
      fr: 'Secteur familial prisé de la rive est, à proximité des marchés, écoles et transports.',
      ar: 'منطقة عائلية محبوبة في الضفة الشرقية، قريبة من الأسواق والمدارس والنقل.',
    },
    features: {
      fr: [
        'Jardin de 350 m²',
        'Trois chambres',
        'Cuisine marocaine',
        'Gestion locative complète',
        'Quartier familial calme',
      ],
      ar: [
        'حديقة 350 م²',
        'ثلاث غرف',
        'مطبخ مغربي',
        'تدبير كرائي كامل',
        'حي عائلي هادئ',
      ],
    },
  },
];

export const citywallsProperties: Property[] = [
  {
    id: 'citywalls-t3-vente',
    slug: 'appartement-t3-ain-taoujtate',
    clientSlug: 'city-walls',
    title: {
      fr: 'Appartement T3 avec balcon Bd Aïn Taoujtate',
      ar: 'شقة T3 بشرفة بشارع عين الطاجتات',
    },
    subtitle: {
      fr: 'Vue dégagée, cinquième étage et ascenseur',
      ar: 'إطلالة مفتوحة وطابق خامس ومصعد',
    },
    editorialTag: {
      fr: 'Vue dégagée',
      ar: 'إطلالة مفتوحة',
    },
    location: {
      fr: 'Bd Aïn Taoujtate, Casablanca',
      ar: 'شارع عين الطاجتات، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Taoujtate',
      ar: 'عين الطاجتات',
    },
    priceMAD: 3450000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 118,
    reference: 'CTW-ATB-01',
    yearBuilt: 2020,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Balcon et séjour plein ciel',
        ar: 'الشرفة والصالون المكشوف',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Balcon et coin repas',
          ar: 'الشرفة وركن الطعام',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 118 m²',
        referenceCode: 'CTW-ATB-01',
        caption: {
          fr: 'Plan du T3 et balcon',
          ar: 'مخطط T3 والشرفة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine ouverte équipée',
          ar: 'المطبخ المفتوح المجهز',
        },
      },
    ],
    description: {
      fr: 'T3 au cinquième étage Bd Aïn Taoujtate avec balcon filant et vue dégagée. Séjour lumineux, cuisine ouverte équipée, trois chambres et buanderie. Ascenseur, parking et copropriété moderne — achetable avec crédit accompagné par City Walls.',
      ar: 'T3 في الطابق الخامس بشارع عين الطاجتات بشرفة متصلة وإطلالة مفتوحة. صالون مضيء ومطبخ مفتوح مجهز وثلاث غرف وغرفة غسيل. مصعد وموقف وشركة تملك حديثة — قابل للشراء بقرض مرافق من سيتي وولز.',
    },
    neighborhoodNote: {
      fr: 'Aïn Taoujtate, à la croisée d’Ain Diab et du Maârif : commerces, écoles et accès immédiat à la corniche.',
      ar: 'عين الطاجتات عند ملتقى عين الذئاب والمعاريف: محلات ومدارس ووصول مباشر للكورنيش.',
    },
    features: {
      fr: [
        'Balcon filant et vue ouverte',
        'Ascenseur et parking',
        'Cuisine ouverte équipée',
        'Copropriété moderne',
        'Accompagnement crédit inclus',
      ],
      ar: [
        'شرفة متصلة وإطلالة مفتوحة',
        'مصعد وموقف',
        'مطبخ مفتوح مجهز',
        'شركة تملك حديثة',
        'مرافقة قرض مشمولة',
      ],
    },
  },
  {
    id: 'citywalls-t2-rental',
    slug: 'appartement-t2-location-centre',
    clientSlug: 'city-walls',
    title: {
      fr: 'Appartement T2 à louer, cœur de Casablanca',
      ar: 'شقة T2 للكراء، قلب الدار البيضاء',
    },
    subtitle: {
      fr: 'Meublé, proche tramway et commerces',
      ar: 'مفروش، قريب من الترامواي والمحلات',
    },
    editorialTag: {
      fr: 'Meublé',
      ar: 'مفروش',
    },
    location: {
      fr: 'Aïn Taoujtate, Casablanca',
      ar: 'عين الطاجتات، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Taoujtate',
      ar: 'عين الطاجتات',
    },
    priceMAD: 7200,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement meublé',
      ar: 'شقة مفروشة',
    },
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 80,
    reference: 'CTW-ATB-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour meublé prêt à vivre',
        ar: 'صالون مفروش جاهز للسكن',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour et espace repas',
          ar: 'الصالون ومساحة الطعام',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 80 m²',
        referenceCode: 'CTW-ATB-02',
        caption: {
          fr: 'Plan du T2 meublé',
          ar: 'مخطط T2 المفروش',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence et abords',
          ar: 'الإقامة والمحيط',
        },
      },
    ],
    description: {
      fr: 'T2 entièrement meublé à louer, prêt à vivre : deux chambres, cuisine équipée, climatisation et laverie. Proche tramway, commerces et restaurants. City Walls gère le dossier de bout en bout : visite, état des lieux et quittances.',
      ar: 'T2 مفروش بالكامل للكراء وجاهز للسكن: غرفتان ومطبخ مجهز وتكييف وغسيل. قريب من الترامواي والمحلات والمطاعم. تتولى سيتي وولز الملف من الزيارة إلى المحاضر والإيصالات.',
    },
    neighborhoodNote: {
      fr: 'Emplacement central très demandé en location meublée, avec toutes les commodités à pied.',
      ar: 'موقع مركزي مطلوب جداً في الكراء المفروش، مع كل التجهيزات سيراً على الأقدام.',
    },
    features: {
      fr: [
        'Entièrement meublé',
        'Climatisation et laverie',
        'Proche tramway',
        'Gestion complète City Walls',
        'Disponible immédiatement',
      ],
      ar: [
        'مفروش بالكامل',
        'تكييف وغسيل',
        'قريب من الترامواي',
        'تدبير كامل من سيتي وولز',
        'متاح فوراً',
      ],
    },
  },
  {
    id: 'citywalls-villa-vente',
    slug: 'villa-vente-maarif-city-walls',
    clientSlug: 'city-walls',
    title: {
      fr: 'Villa avec piscine à vendre secteur Maârif',
      ar: 'فيلا بمسبح للبيع في منطقة المعاريف',
    },
    subtitle: {
      fr: 'Jardin paysager, quatre chambres et garage',
      ar: 'حديقة منسقة وأربع غرف ومرآب',
    },
    editorialTag: {
      fr: 'Coup de cœur',
      ar: 'قطعة مميزة',
    },
    location: {
      fr: 'Maârif, Casablanca',
      ar: 'المعاريف، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Maârif',
      ar: 'المعاريف',
    },
    priceMAD: 8200000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 360,
    landSqm: 600,
    reference: 'CTW-MAR-03',
    yearBuilt: 2018,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa avec piscine et jardin paysager',
        ar: 'فيلا بمسبح وحديقة منسقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Façade et bassin',
          ar: 'الواجهة والحوض',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Sud · 600 m²',
        referenceCode: 'CTW-MAR-03',
        caption: {
          fr: 'Plan de la villa et du jardin',
          ar: 'مخطط الفيلة والحديقة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Terrasse et espace extérieur',
          ar: 'الشرفة والمساحة الخارجية',
        },
      },
    ],
    description: {
      fr: 'Villa de standing au Maârif avec piscine, jardin paysager de 600 m², quatre suites et garage double. Finitions soignées, domotique et cuisine équipée. Vente accompagnée par City Walls jusqu’à la signature notariale.',
      ar: 'فيلا راقية في المعاريف بمسبح وحديقة منسقة 600 م² وأربع أجنحة ومرآب مزدوج. تشطيبات متقنة ومنزل ذكي ومطبخ مجهز. بيع مرفق من سيتي وولز إلى غاية التوقيع التوثيقي.',
    },
    neighborhoodNote: {
      fr: 'Le Maârif concentre écoles prestigieuses, cliniques et grandes artères, au cœur du marché résidentiel.',
      ar: 'يركز المعاريف المدارس الفاخرة والمراكز الطبية والشوارع الكبرى، في قلب السوق السكني.',
    },
    features: {
      fr: [
        'Piscine et jardin de 600 m²',
        'Quatre suites',
        'Domotique intégrée',
        'Garage double',
        'Suivi notarial City Walls',
      ],
      ar: [
        'مسبح وحديقة 600 م²',
        'أربع أجنحة',
        'منزل ذكي مدمج',
        'مرآب مزدوج',
        'متابعة توثيقية من سيتي وولز',
      ],
    },
  },
  {
    id: 'citywalls-penthouse-rental',
    slug: 'penthouse-location-corniche',
    clientSlug: 'city-walls',
    title: {
      fr: 'Penthouse à louer face à l’océan',
      ar: 'بنتهاوس للكراء مقابل المحيط',
    },
    subtitle: {
      fr: 'Dernier niveau, terrasse panoramique et services',
      ar: 'الطابق الأخير وشرفة بانورامية وخدمات',
    },
    editorialTag: {
      fr: 'Vue mer',
      ar: 'إطلالة بحرية',
    },
    location: {
      fr: 'Corniche, Casablanca',
      ar: 'الكورنيش، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Corniche',
      ar: 'الكورنيش',
    },
    priceMAD: 16000,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Penthouse',
      ar: 'بنتهاوس',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 210,
    reference: 'CTW-TRI-04',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Terrasse panoramique sur l’océan',
        ar: 'شرفة بانورامية على المحيط',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Salon d’angle face mer',
          ar: 'صالون زاوي إطلالة بحرية',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 210 m²',
        referenceCode: 'CTW-TRI-04',
        caption: {
          fr: 'Plan du dernier niveau',
          ar: 'مخطط الطابق الأخير',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence avec services',
          ar: 'إقامة بخدمات',
        },
      },
    ],
    description: {
      fr: 'Penthouse de trois suites en location sur la Corniche, terrasse panoramique de 60 m² face à l’océan, cuisine équipée et domotique. Résidence avec conciergerie et parking. Longue durée ou saisonnier, géré par City Walls.',
      ar: 'بنتهاوس بثلاث أجنحة للكراء على الكورنيش، شرفة بانورامية 60 م² أمام المحيط ومطبخ مجهز ونظام منزل ذكي. إقامة باستقبال وموقف. طويل أو موسمي، تديره سيتي وولز.',
    },
    neighborhoodNote: {
      fr: 'La Corniche : plages, restaurants et complexes sportifs, à minutes du centre-ville et de l’aéroport.',
      ar: 'الكورنيش: شواطئ ومطاعم ومجمعات رياضية، على بعد دقائق من الوسط والمطار.',
    },
    features: {
      fr: [
        'Terrasse de 60 m² face océan',
        'Trois suites',
        'Conciergerie et parking',
        'Longue durée ou saisonnier',
        'Gestion City Walls',
      ],
      ar: [
        'شرفة 60 م² أمام المحيط',
        'ثلاث أجنحة',
        'استقبال وموقف',
        'طويل أو موسمي',
        'تدبير سيتي وولز',
      ],
    },
  },
  {
    id: 'citywalls-maison-vente',
    slug: 'maison-vente-ain-taoujtate',
    clientSlug: 'city-walls',
    title: {
      fr: 'Maison de ville à vendre Bd Aïn Taoujtate',
      ar: 'منزل حضي للبيع بشارع عين الطاجتات',
    },
    subtitle: {
      fr: 'Deux niveaux, terrasse et cave voûtée',
      ar: 'مستويان وشرفة وقبو مؤرشف',
    },
    editorialTag: {
      fr: 'Bon prix',
      ar: 'سعر جيد',
    },
    location: {
      fr: 'Bd Aïn Taoujtate, Casablanca',
      ar: 'شارع عين الطاجتات، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Taoujtate',
      ar: 'عين الطاجتات',
    },
    priceMAD: 5500000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison',
      ar: 'منزل',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 210,
    landSqm: 240,
    reference: 'CTW-ATB-05',
    yearBuilt: 2012,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
      caption: {
        fr: 'Façade de la maison et terrasse',
        ar: 'واجهة المنزل والشرفة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        caption: {
          fr: 'Vue extérieure',
          ar: 'الإطلالة الخارجية',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Est · 240 m²',
        referenceCode: 'CTW-ATB-05',
        caption: {
          fr: 'Plan sur deux niveaux',
          ar: 'مخطط على مستويين',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse aménagée',
          ar: 'الشرفة المجهزة',
        },
      },
    ],
    description: {
      fr: 'Maison de ville de quatre chambres Bd Aïn Taoujtate, sur deux niveaux avec terrasse et cave voûtée. Bon état général, rénovation possible selon vos goûts. Quartier prisé, titre foncier net — vente suivie par City Walls.',
      ar: 'منزل حضي بأربع غرف بشارع عين الطاجتات، على مستويين بشرفة وقبو. حالة عامة جيدة وإمكانية الترميم حسب ذوقكم. حي مطلوب ورسم عقاري سليم — بيع يتبعه سيتي وولز.',
    },
    neighborhoodNote: {
      fr: 'Secteur prisé entre Ain Diab et le Maârif, avec commerces, écoles et transports à proximité.',
      ar: 'منطقة مطلوبة بين عين الذئاب والمعاريف، بمحلات ومدارس ونقل قريب.',
    },
    features: {
      fr: [
        'Quatre chambres sur deux niveaux',
        'Terrasse et cave voûtée',
        'Titre foncier net',
        'Quartier prisé',
        'Suivi City Walls jusqu’à l’acte',
      ],
      ar: [
        'أربع غرف على مستويين',
        'شرفة وقبو',
        'رسم عقاري سليم',
        'حي مطلوب',
        'متابعة سيتي وولز إلى التوقيع',
      ],
    },
  },
  {
    id: 'citywalls-studio-rental',
    slug: 'studio-location-ain-taoujtate',
    clientSlug: 'city-walls',
    title: {
      fr: 'Studio à louer Bd Aïn Taoujtate',
      ar: 'استوديو للكراء بشارع عين الطاجتات',
    },
    subtitle: {
      fr: 'Compact, moderne et proche de tout',
      ar: 'مضغط وحديث وقريب من كل شيء',
    },
    editorialTag: {
      fr: 'Petit prix',
      ar: 'سعر منخفض',
    },
    location: {
      fr: 'Aïn Taoujtate, Casablanca',
      ar: 'عين الطاجتات، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Taoujtate',
      ar: 'عين الطاجتات',
    },
    priceMAD: 5500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Studio',
      ar: 'استوديو',
    },
    bedrooms: 1,
    bathrooms: 1,
    areaSqm: 38,
    reference: 'CTW-ATB-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      caption: {
        fr: 'Résidence moderne avec ascenseur',
        ar: 'إقامة حديثة بمصعد',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Façade de la résidence',
          ar: 'واجهة الإقامة',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Sud · 38 m²',
        referenceCode: 'CTW-ATB-06',
        caption: {
          fr: 'Plan du studio',
          ar: 'مخطط الاستوديو',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Intérieur moderne et lumineux',
          ar: 'داخل حديث ومضيء',
        },
      },
    ],
    description: {
      fr: 'Studio moderne de 38 m² à louer Bd Aïn Taoujtate : kitchenette équipée, salle de bain moderne et rangements. Idéal jeune actif ou résidence secondaire. Gestion locative City Walls incluse sur option.',
      ar: 'استوديو حديث 38 م² للكراء بشارع عين الطاجتات: مطبخ صغير مجهز وحمام حديث وخزانات. مثالي للشباب أو السكن الثانوي. تدبير سيتي وولز مشمول عند الاختيار.',
    },
    neighborhoodNote: {
      fr: 'Toutes les commodités à proximité : commerces, transports et services, à minutes de la corniche.',
      ar: 'كل التجهيزات قريبة: محلات ونقل وخدمات، على بعد دقائق من الكورنيش.',
    },
    features: {
      fr: [
        'Kitchenette équipée',
        'Salle de bain moderne',
        'Gestion optionnelle incluse',
        'Proche transports',
        'Disponible rapidement',
      ],
      ar: [
        'مطبخ صغير مجهز',
        'حمام حديث',
        'تدبير اختياري مشمول',
        'قريب من النقل',
        'متاح بسرعة',
      ],
    },
  },
];

export const hasnaProperties: Property[] = [
  {
    id: 'hasna-al-mane-t3',
    slug: 'appartement-t3-residence-al-amane',
    clientSlug: 'hasna',
    title: {
      fr: 'Appartement T3 Résidence Al Amane, Aïn Sebaa',
      ar: 'شقة T3 بإقامة الأمان، عين السبع',
    },
    subtitle: {
      fr: 'Groupe 26, bon état, proche Bd Ali Yaâta',
      ar: 'المجموعة 26 وحالة جيدة وقريبة من شارع علي يعتة',
    },
    editorialTag: {
      fr: 'Recommandé',
      ar: 'موصى به',
    },
    location: {
      fr: 'Résidence Al Amane, Aïn Sebaa, Casablanca',
      ar: 'إقامة الأمان، عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 3200000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 115,
    reference: 'HSA-ALM-01',
    yearBuilt: 2019,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      caption: {
        fr: 'Terrasse lumineuse de la Résidence Al Amane',
        ar: 'شرفة مضيئة في إقامة الأمان',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        caption: {
          fr: 'Terrasse et séjour',
          ar: 'الشرفة والصالون',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Sud · 115 m²',
        referenceCode: 'HSA-ALM-01',
        caption: {
          fr: 'Plan du T3',
          ar: 'مخطط T3',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Cuisine équipée',
          ar: 'المطبخ المجهز',
        },
      },
    ],
    description: {
      fr: 'T3 de 115 m² en bon état à la Résidence Al Amane (Groupe 26), Aïn Sebaa : séjour avec terrasse, cuisine équipée, trois chambres et buanderie. Ascenseur, gardiennage et parking. Étude notariale coordonnée par Agence Immo Hasna.',
      ar: 'T3 بمساحة 115 م² بحالة جيدة في إقامة الأمان (المجموعة 26) بعين السبع: صالون بشرفة ومطبخ مجهز وثلاث غرف وغرفة غسيل. مصعد وحراسة وموقف. تنسيق توثيقي من وكالة عقارية هسناء.',
    },
    neighborhoodNote: {
      fr: 'Résidence Al Amane à Aïn Sebaa : commerces de proximité, écoles et accès rapide à Bd Ali Yaâta.',
      ar: 'إقامة الأمان بعين السبع: محلات قريبة ومدارس ووصول سريع لشارع علي يعتة.',
    },
    features: {
      fr: [
        'Ascenseur et gardiennage',
        'Parking privatif',
        'Cuisine équipée',
        'Bon état général',
        'Accompagnement notarial Hasna',
      ],
      ar: [
        'مصعد وحراسة',
        'موقف خاص',
        'مطبخ مجهز',
        'حالة عامة جيدة',
        'مرافقة توثيقية من هسناء',
      ],
    },
  },
  {
    id: 'hasna-t2-rental',
    slug: 'appartement-t2-location-hasna',
    clientSlug: 'hasna',
    title: {
      fr: 'Appartement T2 à louer, Aïn Sebaa',
      ar: 'شقة T2 للكراء، عين السبع',
    },
    subtitle: {
      fr: 'Propre, chauffé, proche de tout',
      ar: 'نظيف ومدفأ وقريب من كل شيء',
    },
    editorialTag: {
      fr: 'Disponible',
      ar: 'متاح',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 6500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Appartement',
      ar: 'شقة',
    },
    bedrooms: 2,
    bathrooms: 1,
    areaSqm: 78,
    reference: 'HSA-ALM-02',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      caption: {
        fr: 'Séjour clair et fonctionnel',
        ar: 'صالون مضيء وعملي',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour et cuisine',
          ar: 'الصالون والمطبخ',
        },
      },
      {
        kind: 'plate',
        plateType: 'urban-loft',
        orientation: 'Est · 78 m²',
        referenceCode: 'HSA-ALM-02',
        caption: {
          fr: 'Plan du T2',
          ar: 'مخطط T2',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence et abords entretenus',
          ar: 'الإقامة والمحيط المُصان',
        },
      },
    ],
    description: {
      fr: 'T2 propre et chauffé à louer à Aïn Sebaa : deux chambres, cuisine équipée, bonne isolation. Disponible rapidement, avec option gestion locative complète par Agence Immo Hasna : sélection locataire, quittances et suivi.',
      ar: 'T2 نظيف ومدفأ للكراء بعين السبع: غرفتان ومطبخ مجهز وعزل جيد. متاح بسرعة مع خيار التدبير الكامل من وكالة عقارية هسناء: اختيار المستأجر والإيصالات والمتابعة.',
    },
    neighborhoodNote: {
      fr: 'Secteur familial de la rive est, commerces et transports à proximité immédiate.',
      ar: 'منطقة عائلية في الضفة الشرقية، محلات ونقل على بعد خطوات.',
    },
    features: {
      fr: [
        'Chauffage individuel',
        'Cuisine équipée',
        'Disponible rapidement',
        'Option gestion Hasna',
        'Proche commerces',
      ],
      ar: [
        'تدفئة فردية',
        'مطبخ مجهز',
        'متاح بسرعة',
        'خيار تدبير هسناء',
        'قريب من المحلات',
      ],
    },
  },
  {
    id: 'hasna-villa-vente',
    slug: 'villa-vente-bd-ali-yaata',
    clientSlug: 'hasna',
    title: {
      fr: 'Villa avec jardin à vendre Bd Ali Yaâta',
      ar: 'فيلا بحديقة للبيع بشارع علي يعتة',
    },
    subtitle: {
      fr: 'Quatre chambres, terrain de 550 m² et garage',
      ar: 'أربع غرف وبقعة 550 م² ومرآب',
    },
    editorialTag: {
      fr: 'Exclusivité',
      ar: 'حصرياً',
    },
    location: {
      fr: 'Bd Ali Yaâta, Aïn Sebaa, Casablanca',
      ar: 'شارع علي يعتة، عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 7200000,
    transactionType: 'buy',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 330,
    landSqm: 550,
    reference: 'HSA-BAY-03',
    yearBuilt: 2015,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      caption: {
        fr: 'Villa avec piscine et jardin',
        ar: 'فيلا بمسبح وحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        caption: {
          fr: 'Façade et piscine',
          ar: 'الواجهة والمسبح',
        },
      },
      {
        kind: 'plate',
        plateType: 'villa-garden',
        orientation: 'Nord · 550 m²',
        referenceCode: 'HSA-BAY-03',
        caption: {
          fr: 'Plan de la villa et du terrain',
          ar: 'مخطط الفيلة والبقعة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Terrasse d’été',
          ar: 'شرفة الصيف',
        },
      },
    ],
    description: {
      fr: 'Villa familiale Bd Ali Yaâta : quatre chambres, séjour spacieux, piscine et terrain de 550 m² avec garage double. Quartier résidentiel calme d’Aïn Sebaa, proche des écoles. Vente exclusive suivie par Hasna jusqu’au notaire.',
      ar: 'فيلا عائلية بشارع علي يعتة: أربع غرف وصالون واسع ومسبح وبقطعة 550 م² بمرآب مزدوج. حي سكني هادئ بعين السبع قريب من المدارس. بيع حصري يتبعه هسناء إلى الموثق.',
    },
    neighborhoodNote: {
      fr: 'Bd Ali Yaâta, artère calme et résidentielle à Aïn Sebaa, à proximité des écoles et marchés.',
      ar: 'شارع علي يعتة، شريان هادئ وسكني بعين السبع، قريب من المدارس والأسواق.',
    },
    features: {
      fr: [
        'Piscine et terrain de 550 m²',
        'Quatre chambres',
        'Garage double',
        'Quartier résidentiel calme',
        'Vente exclusive Hasna',
      ],
      ar: [
        'مسبح وبقطعة 550 م²',
        'أربع غرف',
        'مرآب مزدوج',
        'حي سكني هادئ',
        'بيع حصري من هسناء',
      ],
    },
  },
  {
    id: 'hasna-maison-vente',
    slug: 'maison-vente-sidi-bernous-hasna',
    clientSlug: 'hasna',
    title: {
      fr: 'Maison avec dépendance à vendre Sidi Bernous',
      ar: 'منزل بملحق للبيع في سيدي بورنو',
    },
    subtitle: {
      fr: 'Jardin, cuisine marocaine et titre foncier',
      ar: 'حديقة ومطبخ مغربي ورسم عقاري',
    },
    editorialTag: {
      fr: 'Bon prix',
      ar: 'سعر جيد',
    },
    location: {
      fr: 'Sidi Bernous, Casablanca',
      ar: 'سيدي بورنو، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Sidi Bernous',
      ar: 'سيدي بورنو',
    },
    priceMAD: 4500000,
    transactionType: 'buy',
    propertyType: 'house',
    typeLabel: {
      fr: 'Maison',
      ar: 'منزل',
    },
    bedrooms: 3,
    bathrooms: 2,
    areaSqm: 155,
    landSqm: 210,
    reference: 'HSA-SBN-04',
    yearBuilt: 2013,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
      caption: {
        fr: 'Façade de la maison et jardin',
        ar: 'واجهة المنزل والحديقة',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        caption: {
          fr: 'Vue extérieure et terrasse',
          ar: 'الإطلالة الخارجية والشرفة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Est · 210 m²',
        referenceCode: 'HSA-SBN-04',
        caption: {
          fr: 'Plan de la maison',
          ar: 'مخطط المنزل',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour intérieur',
          ar: 'الصالون الداخلي',
        },
      },
    ],
    description: {
      fr: 'Maison familiale de trois chambres à Sidi Bernous avec dépendance, cuisine marocaine et jardin de 50 m². Quartier authentique et calme, titres vérifiés. Accompagnement complet Agence Immo Hasna, estimation gratuite incluse.',
      ar: 'منزل عائلي بثلاث غرف في سيدي بورنو بملحق ومطبخ مغربي وحديقة 50 م². حي أصيل وهادئ ورسوم مدققة. مرافقة كاملة من وكالة عقارية هسناء مع تقييم مجاني مشمول.',
    },
    neighborhoodNote: {
      fr: 'Sidi Bernous : marchés, écoles et vie de quartier, à deux pas de la Route de Rabat.',
      ar: 'سيدي بورنو: أسواق ومدارس وحياة حي، على خطوات من طريق الرباط.',
    },
    features: {
      fr: [
        'Dépendance aménageable',
        'Cuisine marocaine',
        'Jardin de 50 m²',
        'Titres vérifiés',
        'Estimation gratuite',
      ],
      ar: [
        'ملحق قابل للتهيئة',
        'مطبخ مغربي',
        'حديقة 50 م²',
        'رسوم مدققة',
        'تقييم مجاني',
      ],
    },
  },
  {
    id: 'hasna-penthouse-vente',
    slug: 'penthouse-vente-ain-sebaa',
    clientSlug: 'hasna',
    title: {
      fr: 'Penthouse avec terrasse à vendre Aïn Sebaa',
      ar: 'بنتهاوس بشرفة للبيع في عين السبع',
    },
    subtitle: {
      fr: 'Dernier niveau, 190 m² et vue panoramique',
      ar: 'الطابق الأخير 190 م² وإطلالة بانورامية',
    },
    editorialTag: {
      fr: 'Coup de cœur',
      ar: 'قطعة مميزة',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 5800000,
    transactionType: 'buy',
    propertyType: 'apartment',
    typeLabel: {
      fr: 'Penthouse',
      ar: 'بنتهاوس',
    },
    bedrooms: 4,
    bathrooms: 3,
    areaSqm: 190,
    reference: 'HSA-ALM-05',
    yearBuilt: 2021,
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      caption: {
        fr: 'Terrasse panoramique du penthouse',
        ar: 'الشرفة البانورامية للبنتهاوس',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        caption: {
          fr: 'Salon d’angle et vues',
          ar: 'صالون زاوي وإطلالات',
        },
      },
      {
        kind: 'plate',
        plateType: 'residence',
        orientation: 'Ouest · 190 m²',
        referenceCode: 'HSA-ALM-05',
        caption: {
          fr: 'Plan du dernier niveau',
          ar: 'مخطط الطابق الأخير',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        caption: {
          fr: 'Résidence premium',
          ar: 'إقامة مميزة',
        },
      },
    ],
    description: {
      fr: 'Penthouse de 190 m² sur le dernier niveau à Aïn Sebaa : quatre chambres, terrasse panoramique de 50 m², cuisine équipée et domotique. Construction 2021, résidence avec ascenseur et parking. Dossier complet chez Hasna.',
      ar: 'بنتهاوس 190 م² على الطابق الأخير بعين السبع: أربع غرف وشرفة بانورامية 50 م² ومطبخ مجهز ونظام منزل ذكي. بناء 2021 وإقامة بمصعد وموقف. ملف كامل لدى هسناء.',
    },
    neighborhoodNote: {
      fr: 'Dernier niveau rare sur Aïn Sebaa, avec vues dégagées et toutes les commodités à proximité.',
      ar: 'طابق أخير نادر في عين السبع، بإطلالات مفتوحة وكل التجهيزات القريبة.',
    },
    features: {
      fr: [
        'Terrasse panoramique de 50 m²',
        'Construction 2021',
        'Domotique intégrée',
        'Ascenseur et parking',
        'Dossier complet disponible',
      ],
      ar: [
        'شرفة بانورامية 50 م²',
        'بناء 2021',
        'منزل ذكي مدمج',
        'مصعد وموقف',
        'ملف كامل متاح',
      ],
    },
  },
  {
    id: 'hasna-villa-rental',
    slug: 'villa-location-ain-sebaa-hasna',
    clientSlug: 'hasna',
    title: {
      fr: 'Villa à louer pour famille, Aïn Sebaa',
      ar: 'فيلا للكراء للعائلات، عين السبع',
    },
    subtitle: {
      fr: 'Jardin, trois chambres et quartier calme',
      ar: 'حديقة وثلاث غرف وحي هادئ',
    },
    editorialTag: {
      fr: 'Longue durée',
      ar: 'طويل المدى',
    },
    location: {
      fr: 'Aïn Sebaa, Casablanca',
      ar: 'عين السبع، الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    district: {
      fr: 'Aïn Sebaa',
      ar: 'عين السبع',
    },
    priceMAD: 14500,
    priceSuffix: {
      fr: '/ mois',
      ar: '/ شهر',
    },
    transactionType: 'rent',
    propertyType: 'villa',
    typeLabel: {
      fr: 'Villa',
      ar: 'فيلا',
    },
    bedrooms: 3,
    bathrooms: 3,
    areaSqm: 230,
    landSqm: 380,
    reference: 'HSA-ALM-06',
    primaryMedia: {
      kind: 'photo',
      src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      caption: {
        fr: 'Villa avec jardin familial',
        ar: 'فيلا بحديقة عائلية',
      },
    },
    gallery: [
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        caption: {
          fr: 'Façade et jardin',
          ar: 'الواجهة والحديقة',
        },
      },
      {
        kind: 'plate',
        plateType: 'courtyard-villa',
        orientation: 'Nord · 380 m²',
        referenceCode: 'HSA-ALM-06',
        caption: {
          fr: 'Plan de la villa locative',
          ar: 'مخطط الفيلة المؤجّرة',
        },
      },
      {
        kind: 'photo',
        src: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        caption: {
          fr: 'Séjour familial',
          ar: 'الصالون العائلي',
        },
      },
    ],
    description: {
      fr: 'Villa de trois chambres en location longue durée à Aïn Sebaa, avec jardin de 380 m², séjour spacieux et garage. Quartier familial calme proche des écoles. Bail notarié et gestion assurés par Agence Immo Hasna.',
      ar: 'فيلا بثلاث غرف كراء طويل المدى بعين السبع، بحديقة 380 م² وصالون واسع ومرآب. حي عائلي هادئ قريب من المدارس. عقد توثيقي وتدبير يضمنهما وكالة عقارية هسناء.',
    },
    neighborhoodNote: {
      fr: 'Secteur familial prisé, marchés et écoles à proximité, transports vers le centre-ville.',
      ar: 'منطقة عائلية محبوبة، أسواق ومدارس قريبة ونقل نحو الوسط.',
    },
    features: {
      fr: [
        'Jardin de 380 m²',
        'Trois chambres et garage',
        'Bail notarié',
        'Gestion Hasna incluse',
        'Quartier familial calme',
      ],
      ar: [
        'حديقة 380 م²',
        'ثلاث غرف ومرآب',
        'عقد توثيقي',
        'تدبير هسناء مشمول',
        'حي عائلي هادئ',
      ],
    },
  },
];
