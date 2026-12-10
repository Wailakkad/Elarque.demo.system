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
