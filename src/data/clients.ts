import type { ClientConfig } from '../types';
import {
  aarabProperties,
  alakariaProperties,
  atlasiaProperties,
  appartTetuanProperties,
  capnordProperties,
  hajarProperties,
  masiraProperties,
  porTuCasaProperties,
  respectProperties,
  sodimarProperties,
  znaidiProperties,
  vipProperties,
  alamaniProperties,
  ainsebaaProperties,
  atlasProperties,
  capitalProperties,
  citywallsProperties,
  hasnaProperties,
  prestigeProperties,
  sunbrokersProperties,
  zannaneProperties,
} from './properties';

export const clientConfigs: Record<string, ClientConfig> = {
  client1: {
    slug: 'client1',
    name: 'Atlas Immobilier',
    arabicName: 'أطلس للعقارات',
    logoStyle: 'atlas',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Collection Casablanca · Édition 2026',
      ar: 'مجموعة الدار البيضاء · إصدار 2026',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Immobilier résidentiel & architectural à Casablanca',
      ar: 'العقار السكني والمعماري في الدار البيضاء',
    },
    description: {
      fr: 'Agence immobilière spécialisée dans les appartements contemporains, villas familiales et adresses résidentielles d’exception à Casablanca.',
      ar: 'وكالة عقارية متخصصة في الشقق المعاصرة والفيلات العائلية والعناوين السكنية المتميزة في الدار البيضاء.',
    },
    colors: {
      primary: '#173D35',
      primaryText: '#F7F5EF',
      secondary: '#F7F5EF',
      surface: '#FFFFFF',
      surfaceMuted: '#EFECE3',
      accent: '#C7A879',
      accentText: '#142622',
      text: '#142622',
      textMuted: '#51615D',
      border: '#DDD8CC',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    heroImageAlt: {
      fr: 'Villa contemporaine avec piscine miroir à Bouskoura, Casablanca',
      ar: 'فيلا معاصرة مع مسبح لا متناهي في بوسكورة، الدار البيضاء',
    },
    heroHeadline: {
      fr: 'Le bien idéal mérite',
      ar: 'العقار المثالي يستحق',
    },
    heroHeadlineAccent: {
      fr: 'une adresse d’exception.',
      ar: 'عنواناً استثنائياً.',
    },
    heroDescription: {
      fr: 'Découvrez une sélection de biens immobiliers soigneusement choisis à Casablanca et ses environs, entre architecture contemporaine et calme résidentiel.',
      ar: 'اكتشفوا مجموعة مختارة بعناية من العقارات المتميزة في الدار البيضاء وضواحيها، بين العمارة المعاصرة والهدوء السكني.',
    },
    heroPrimaryCta: {
      fr: 'Découvrir nos biens',
      ar: 'استكشاف العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 00 00 01 01',
    whatsapp: '+212 6 00 00 01 01',
    email: 'contact@atlas-demo.elarque.ma',
    address: {
      fr: 'Angle Bd d’Anfa & Rue Mesfioui, Casablanca (Adresse démo)',
      ar: 'ملتقى شارع أنفا وزنقة المسفيوي، الدار البيضاء (عنوان تجريبي)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h30 – 18h30',
      ar: 'الإثنين – السبت: 09:30 – 18:30',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Maison Atlas · Casablanca',
        ar: 'دار أطلس · الدار البيضاء',
      },
      headline: {
        fr: 'Une lecture architecturale de l’immobilier casablancais.',
        ar: 'قراءة معمارية للعقار في الدار البيضاء.',
      },
      lead: {
        fr: 'Chaque bien que nous représentons répond à une exigence simple : la justesse des proportions, de la lumière et du lieu.',
        ar: 'كل عقار نمثله يستجيب لمعيار واضح: تناسق المساحات، جودة الإضاءة الطبيعية، وقيمة الموقع.',
      },
      body: {
        fr: 'Des avenues arborées d’Anfa aux domaines forestiers de Bouskoura et aux résidences front de mer d’Ain Diab, Atlas Immobilier privilégie la sélectivité au volume afin d’offrir à chaque acquéreur un conseil serein et documenté.',
        ar: 'من شوارع أنفا المشجرة إلى ضيعات بوسكورة وإقامات عين الذئاب الساحلية، تركز أطلس للعقارات على الانتقاء الدقيق لتقديم استشارة موثوقة وهادئة لكل عميل.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      ctaLabel: {
        fr: 'Découvrir notre approche',
        ar: 'اكتشفوا منهجيتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer par typologie',
      ar: 'استكشاف حسب نوع العقار',
    },
    categoriesSubtitle: {
      fr: 'Sélectionnez une catégorie pour filtrer directement notre portefeuille casablancais.',
      ar: 'اختاروا الفئة المناسبة لتصفية محفظة العقارات مباشرة.',
    },
    categories: [
      {
        id: 'atlas-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas d’architecte',
          ar: 'فيلات معمارية',
        },
        subtitle: {
          fr: 'Bouskoura & Dar Bouazza',
          ar: 'بوسكورة ودار بوعزة',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Domaines & jardins privés',
          ar: 'حدائق ومسابح خاصة',
        },
      },
      {
        id: 'atlas-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Penthouses',
          ar: 'شقق وبنتهاوس',
        },
        subtitle: {
          fr: 'Anfa, CFC & Ain Diab',
          ar: 'أنفا، القطب المالي وعين الذئاب',
        },
        image: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        countLabel: {
          fr: 'Vues mer & parcs urbains',
          ar: 'إطلالات بحرية وحدائق',
        },
      },
      {
        id: 'atlas-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Duplex & Maisons de ville',
          ar: 'دوبلكس ومنازل حضرية',
        },
        subtitle: {
          fr: 'Maarif & Triangle d’Or',
          ar: 'المعاريف والمثلث الذهبي',
        },
        image: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        countLabel: {
          fr: 'Terrasses en plein ciel',
          ar: 'شرفات علوية مفتوحة',
        },
      },
      {
        id: 'atlas-cat-all',
        filterType: 'all',
        title: {
          fr: 'Collection complète',
          ar: 'المجموعة الكاملة',
        },
        subtitle: {
          fr: 'Vente & Location sélectionnée',
          ar: 'بيع وكراء منتقى',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 mandats vérifiés',
          ar: '6 عروض مدققة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Trois adresses emblématiques à Casablanca',
      ar: 'ثلاثة عناوين بارزة في الدار البيضاء',
    },
    signatureSubtitle: {
      fr: 'Focus éditorial sur nos propriétés phares du moment.',
      ar: 'إطلالة تحريرية على أبرز عقاراتنا المختارة.',
    },
    signatureSlugs: [
      'villa-contemporaine-bouskoura',
      'penthouse-corniche-ain-diab',
      'appartement-lumineux-anfa-sup',
    ],
    about: {
      title: {
        fr: 'Une approche rigoureuse de l’immobilier casablancais',
        ar: 'منهجية دقيقة في العقار بمدينة الدار البيضاء',
      },
      lead: {
        fr: 'Atlas Immobilier accompagne les acquéreurs, familles et investisseurs dans la recherche de biens résidentiels durables et bien situés.',
        ar: 'ترافق أطلس للعقارات المشترين والعائلات والمستثمرين في البحث عن عقارات سكنية ذات جودة عالية ومواقع استراتيجية.',
      },
      body: {
        fr: 'Chaque mandat est sélectionné selon la qualité architecturale du bâtiment, la luminosité, l’environnement immédiat et la clarté juridique du dossier foncier. Notre rôle est d’offrir un conseil transparent, calme et précis de la première visite jusqu’à la signature.',
        ar: 'يتم انتقاء كل عرض عقاري بناءً على الجودة المعمارية للبناء، والإضاءة الطبيعية، والمحيط المباشر، ووضوح الملف القانوني والعقاري. هدفنا تقديم استشارة شفافة ودقيقة من أول زيارة إلى غاية التوقيع.',
      },
      values: {
        fr: [
          'Sélection exigeante sur Anfa, CFC, Bouskoura et la Corniche',
          'Vérification préalable des titres fonciers et diagnostics',
          'Visites privées organisées sur rendez-vous uniquement',
        ],
        ar: [
          'انتقاء دقيق في أنفا والقطب المالي وبوسكورة والكورنيش',
          'تدقيق مسبق للرسوم العقارية والملفات التقنية',
          'زيارات خاصة ومنظمة حسب الموعد فقط',
        ],
      },
      stats: [
        {
          value: '12+',
          label: {
            fr: 'Années d’expertise (démo)',
            ar: 'سنة خبرة (بيان تجريبي)',
          },
        },
        {
          value: '180+',
          label: {
            fr: 'Transactions accompagnées (démo)',
            ar: 'معاملة عقارية (بيان تجريبي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Quartiers clés à Casablanca',
            ar: 'أحياء رئيسية في الدار البيضاء',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Chiffres et données de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'أرقام وبيانات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Atlas Immobilier',
      ar: 'منهجية أطلس للعقارات',
    },
    advantagesSubtitle: {
      fr: 'Un accompagnement conçu pour sécuriser chaque étape de votre acquisition.',
      ar: 'مواكبة مصممة لتأمين كل مرحلة من مراحل اقتنائكم العقاري.',
    },
    advantages: [
      {
        id: 'curation',
        icon: 'compass',
        title: {
          fr: 'Sélection ciblée',
          ar: 'انتقاء موجه',
        },
        description: {
          fr: 'Un portefeuille volontairement restreint afin de ne présenter que des biens vérifiés, cohérents et sans surenchère.',
          ar: 'محفظة عقارية منتقاة بعناية تضم فقط العقارات المدققة والمطابقة للمعايير.',
        },
      },
      {
        id: 'legal',
        icon: 'shield',
        title: {
          fr: 'Clarté juridique',
          ar: 'وضوح قانوني',
        },
        description: {
          fr: 'Revue documentaire préalable et coordination directe avec les études notariales de Casablanca.',
          ar: 'مراجعة شاملة للوثائق وتنسيق مباشر مع مكاتب التوثيق بالدار البيضاء.',
        },
      },
      {
        id: 'valuation',
        icon: 'landmark',
        title: {
          fr: 'Justesse de valeur',
          ar: 'دقة التقييم',
        },
        description: {
          fr: 'Analyses comparatives fondées sur les transactions réelles par quartier, orientation et qualité constructive.',
          ar: 'تحليلات مقارنة مبنية على القيمة الحقيقية لكل حي ونوع عقاري.',
        },
      },
      {
        id: 'discretion',
        icon: 'key',
        title: {
          fr: 'Accompagnement discret',
          ar: 'مواكبة بسرية تامة',
        },
        description: {
          fr: 'Interlocuteur unique et confidentiel pour les recherches sur mesure et biens hors-marché.',
          ar: 'مخاطب واحد يضمن السرية التامة لطلبات البحث الخاصة.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Casablanca',
        ar: 'أسلوب الحياة · الدار البيضاء',
      },
      headline: {
        fr: 'Entre l’Atlantique, les avenues modernistes et la lisière forestière.',
        ar: 'بين المحيط الأطلسي والشوارع الحديثة وغابة بوسكورة.',
      },
      lead: {
        fr: 'Habiter Casablanca aujourd’hui, c’est choisir son équilibre : l’énergie culturelle du centre, la brise océanique de la Corniche ou la quiétude verte de Bouskoura.',
        ar: 'العيش في الدار البيضاء اليوم يعني اختيار التوازن المثالي بين حيوية المركز ونسيم الكورنيش وهدوء المساحات الخضراء في بوسكورة.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: {
            fr: 'Anfa & Ain Diab',
            ar: 'أنفا وعين الذئاب',
          },
          description: {
            fr: 'Villas patrimoniales, promenades maritimes et résidences contemporaines tournées vers le couchant.',
            ar: 'فيلات عريقة وممشى بحري وإقامات معاصرة مطلة على المحيط.',
          },
        },
        {
          title: {
            fr: 'Casablanca Finance City',
            ar: 'القطب المالي للدار البيضاء',
          },
          description: {
            fr: 'Architecture tertiaire et résidentielle de pointe articulée autour d’un grand parc paysager.',
            ar: 'عمارة حديثة متكاملة تحيط بحديقة حضرية كبرى.',
          },
        },
        {
          title: {
            fr: 'Bouskoura & Dar Bouazza',
            ar: 'بوسكورة ودار بوعزة',
          },
          description: {
            fr: 'Grands jardins privés, golfs, écoles internationales et air pur à vingt minutes de la ville.',
            ar: 'حدائق خاصة واسعة وملاعب غولف ومدارس دولية على بعد عشرين دقيقة.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Parcours d’acquisition',
        ar: 'مسار المرافقة العقارية',
      },
      headline: {
        fr: 'Un accompagnement structuré, de l’écoute à la remise des clés.',
        ar: 'مواكبة منظمة من الاستماع إلى تسليم المفاتيح.',
      },
      lead: {
        fr: 'Quatre étapes lisibles pour avancer avec méthode et sérénité.',
        ar: 'أربع مراحل واضحة للتقدم بثقة وهدوء.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Comprendre vos critères',
            ar: 'فهم احتياجاتكم',
          },
          description: {
            fr: 'Entretien approfondi sur votre mode de vie, les secteurs ciblés, l’architecture recherchée et votre calendrier.',
            ar: 'جلسة استماع لتحديد نمط العيش والأحياء المناسبة والميزانية.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Sélectionner avec précision',
            ar: 'انتقاء دقيق للعروض',
          },
          description: {
            fr: 'Présentation d’un dossier resserré de biens visités au préalable, incluant plans et points techniques.',
            ar: 'تقديم ملف مختار لعقارات تمت معاينتها مسبقاً مع المخططات.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Organiser des visites privées',
            ar: 'تنظيم زيارات خاصة',
          },
          description: {
            fr: 'Découverte calme et confidentielle des lieux aux meilleures heures d’ensoleillement.',
            ar: 'زيارات هادئة ومخصصة في أفضل أوقات الإضاءة الطبيعية.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Sécuriser jusqu’à l’acte',
            ar: 'تأمين المعاملة إلى التوقيع',
          },
          description: {
            fr: 'Négociation, coordination notariale et suivi administratif jusqu’à l’entrée dans les lieux.',
            ar: 'التفاوض والتنسيق مع الموثق ومتابعة الإجراءات إلى غاية التسليم.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'La confiance de nos clients, au cœur de chaque mandat.',
        ar: 'ثقة عملائنا في صميم كل مشروع عقاري.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Nous cherchions une maison familiale à Bouskoura sans perdre de temps en visites inutiles. Dès le deuxième rendez-vous, la sélection correspondait exactement à notre cahier des charges architectural.',
            ar: 'كنا نبحث عن فيلا عائلية في بوسكورة دون إضاعة الوقت، ومنذ الموعد الثاني كانت الاختيارات مطابقة تماماً لتطلعاتنا المعمارية.',
          },
          author: {
            fr: 'Karim & Salma B. (Client démo)',
            ar: 'كريم وسلمى ب. (عميل تجريبي)',
          },
          context: {
            fr: 'Acquisition d’une villa · Bouskoura',
            ar: 'اقتناء فيلا · بوسكورة',
          },
        },
        {
          quote: {
            fr: 'La précision des dossiers techniques et la connaissance fine des résidences d’Anfa nous ont permis de prendre une décision sereine à distance avant notre retour à Casablanca.',
            ar: 'دقة الملفات التقنية والمعرفة العميقة بإقامات أنفا منحتنا ثقة كاملة لاتخاذ القرار عن بعد.',
          },
          author: {
            fr: 'Nadia T. (Client démo)',
            ar: 'نادية ت. (عميل تجريبي)',
          },
          context: {
            fr: 'Appartement de réception · Anfa Supérieur',
            ar: 'شقة استقبال · أنفا العليا',
          },
        },
        {
          quote: {
            fr: 'Une approche sobre, sans discours commercial excessif, avec un suivi notarial rigoureux du premier jour jusqu’à la remise des clés.',
            ar: 'منهجية هادئة ومهنية بعيدة عن المبالغة، مع متابعة قانونية دقيقة إلى غاية تسليم المفاتيح.',
          },
          author: {
            fr: 'Mehdi L. (Client démo)',
            ar: 'مهدي ل. (عميل تجريبي)',
          },
          context: {
            fr: 'Installation · Casablanca Finance City',
            ar: 'استقرار · القطب المالي',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Consultation privée',
        ar: 'استشارة خاصة',
      },
      headline: {
        fr: 'Confiez-nous votre prochaine adresse à Casablanca.',
        ar: 'شاركوا معنا مشروعكم العقاري القادم في الدار البيضاء.',
      },
      description: {
        fr: 'Échangez avec un conseiller dédié pour organiser une visite privée ou recevoir un dossier complet.',
        ar: 'تواصلوا مع مستشار مختص لتنظيم زيارة خاصة أو طلب الملف التفصيلي.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: atlasProperties,
  },

  client2: {
    slug: 'client2',
    name: 'Prestige Properties',
    arabicName: 'بريستيج بروبرتيز',
    logoStyle: 'prestige',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Marrakech · Palmeraie · Médina · Hivernage',
      ar: 'مراكش · النخيل · المدينة العتيقة · إيفرناج',
    },
    city: {
      fr: 'Marrakech',
      ar: 'مراكش',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Propriétés d’exception, villas & riads à Marrakech',
      ar: 'عقارات استثنائية، فيلات ورياضات فاخرة في مراكش',
    },
    description: {
      fr: 'Agence de prestige dédiée aux villas contemporaines, domaines privés et riads restaurés à Marrakech.',
      ar: 'وكالة عقارية متخصصة في الفيلات المعاصرة والضيعات الخاصة والرياضات المرممة في مراكش.',
    },
    colors: {
      primary: '#25221F',
      primaryText: '#F3EDE3',
      secondary: '#F3EDE3',
      surface: '#FCF9F4',
      surfaceMuted: '#E9E0D2',
      accent: '#AA8655',
      accentText: '#FFFFFF',
      text: '#221E1B',
      textMuted: '#635B52',
      border: '#DFD5C5',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
    heroImageAlt: {
      fr: 'Domaine de luxe avec bassin miroir dans la Palmeraie de Marrakech face à l’Atlas',
      ar: 'فيلا فاخرة مع حوض مائي عاكس في نخيل مراكش أمام جبال الأطلس',
    },
    heroHeadline: {
      fr: 'Des lieux uniques.',
      ar: 'أماكن فريدة.',
    },
    heroHeadlineAccent: {
      fr: 'Des propriétés d’exception.',
      ar: 'عقارات استثنائية.',
    },
    heroDescription: {
      fr: 'Explorez une sélection exclusive de villas contemporaines, riads historiques et domaines face à l’Atlas à Marrakech.',
      ar: 'استكشفوا مجموعة حصرية من الفيلات المعاصرة والرياضات التاريخية والضيعات المطلة على الأطلس في مراكش.',
    },
    heroPrimaryCta: {
      fr: 'Explorer nos propriétés',
      ar: 'استكشاف العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 00 00 02 02',
    whatsapp: '+212 6 00 00 02 02',
    email: 'contact@prestige-demo.elarque.ma',
    address: {
      fr: 'Avenue Mohammed VI, Hivernage, Marrakech (Adresse démo)',
      ar: 'شارع محمد السادس، الحي الشتوي، مراكش (عنوان تجريبي)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h30 – 19h00',
      ar: 'الإثنين – السبت: 09:30 – 19:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Prestige Properties · Marrakech',
        ar: 'بريستيج بروبرتيز · مراكش',
      },
      headline: {
        fr: 'Là où l’architecture contemporaine dialogue avec la lumière ocre.',
        ar: 'حيث تتحاور العمارة المعاصرة مع ضوء مراكش الدافئ.',
      },
      lead: {
        fr: 'Nous curatons des demeures singulières pensées pour la contemplation, l’hospitalité et la pérennité patrimoniale.',
        ar: 'نختار عقارات متفردة تجمع بين الهدوء والضيافة الأصيلة والقيمة المعمارية الدائمة.',
      },
      body: {
        fr: 'Qu’il s’agisse d’un domaine en pisé face aux cimes enneigées de l’Atlas ou d’un riad historique restauré au cœur de la Médina, chaque propriété confiée à Prestige Properties fait l’objet d’une mise en valeur éditoriale et d’une diffusion confidentielle.',
        ar: 'سواء تعلق الأمر بضيعة من التراب المدكوك مقابل قمم الأطلس أو برياض تاريخي مرمم في المدينة العتيقة، يحظى كل عقار بعناية تحريرية وعرض خاص.',
      },
      mainImage: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
      secondaryImage: '/src/assets/images/prestige_hivernage_salon_1796907768217.jpg',
      ctaLabel: {
        fr: 'Notre philosophie',
        ar: 'فلسفتنا',
      },
    },
    categoriesTitle: {
      fr: 'Collections marrakchies',
      ar: 'مجموعات مراكش',
    },
    categoriesSubtitle: {
      fr: 'Accédez directement aux typologies architecturales qui façonnent notre catalogue.',
      ar: 'تصفحوا الفئات المعمارية التي تشكل محفظتنا العقارية.',
    },
    categories: [
      {
        id: 'prestige-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas & Domaines',
          ar: 'فيلات وضيعات',
        },
        subtitle: {
          fr: 'Palmeraie, Route de Casa & Targa',
          ar: 'النخيل، طريق الدار البيضاء وتاركة',
        },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: {
          fr: 'Parcs & bassins miroirs',
          ar: 'حدائق ومسابح فاخرة',
        },
      },
      {
        id: 'prestige-cat-riads',
        filterType: 'house',
        title: {
          fr: 'Riads de collection',
          ar: 'رياضات تاريخية',
        },
        subtitle: {
          fr: 'Médina historique',
          ar: 'المدينة العتيقة',
        },
        image: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        countLabel: {
          fr: 'Patios & zellige artisanal',
          ar: 'أفنية وزليج تقليدي',
        },
      },
      {
        id: 'prestige-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Résidences de prestige',
          ar: 'إقامات فاخرة',
        },
        subtitle: {
          fr: 'Hivernage & Guéliz',
          ar: 'إيفرناج وجليز',
        },
        image: '/src/assets/images/prestige_hivernage_salon_1796907768217.jpg',
        countLabel: {
          fr: 'Salons double hauteur',
          ar: 'صالونات رحبة',
        },
      },
      {
        id: 'prestige-cat-land',
        filterType: 'land',
        title: {
          fr: 'Terres & Projets Atlas',
          ar: 'أراضٍ ومشاريع الأطلس',
        },
        subtitle: {
          fr: 'Agdal & Vallée',
          ar: 'أكدال والضواحي',
        },
        image: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
        countLabel: {
          fr: 'Vues panoramiques plein sud',
          ar: 'إطلالات جنوبية مفتوحة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Signature à Marrakech',
      ar: 'مجموعة التوقيع في مراكش',
    },
    signatureSubtitle: {
      fr: 'Trois propriétés d’exception réunissant savoir-faire artisanal et lignes contemporaines.',
      ar: 'ثلاثة عقارات استثنائية تجمع بين الحرفية الأصيلة والهندسة المعاصرة.',
    },
    signatureSlugs: [
      'domaine-palmeraie-marrakech',
      'riad-restaure-medina-marrakech',
      'terrain-domaine-agdal-marrakech',
    ],
    about: {
      title: {
        fr: 'L’art de vivre marrakchi, curaté avec discrétion',
        ar: 'فن العيش المراكشي برؤية معمارية راقية',
      },
      lead: {
        fr: 'Prestige Properties rassemble des demeures singulières où dialoguent lumière ocre, artisanat marocain et architecture contemporaine.',
        ar: 'تجمع بريستيج بروبرتيز عقارات متفردة تلتقي فيها العمارة المعاصرة بالحرفية المغربية الأصيلة وإضاءة مراكش الدافئة.',
      },
      body: {
        fr: 'De la Palmeraie aux ruelles historiques de la Médina, en passant par l’Hivernage et l’Agdal, nous conseillons une clientèle locale et internationale exigeante à la recherche de résidences principales, de pied-à-terre ou de domaines privés.',
        ar: 'من النخيل إلى أزقة المدينة العتيقة، مروراً بإيفرناج وأكدال، نقدم استشارات عقارية لنخبة من العملاء الباحثين عن إقامات رئيسية أو ضيعات خاصة.',
      },
      values: {
        fr: [
          'Curation architecturale et patrimoniale de haute tenue',
          'Réseau confidentiel d’architectes, décorateurs et notaires',
          'Visites privées et accompagnement multilingue dédié',
        ],
        ar: [
          'انتقاء معماري وتراثي بأعلى المعايير',
          'شبكة خاصة من المهندسين المعماريين والمصممين والموثقين',
          'زيارات خاصة ومواكبة متعددة اللغات',
        ],
      },
      stats: [
        {
          value: '15+',
          label: {
            fr: 'Ans à Marrakech (démo)',
            ar: 'سنة في مراكش (بيان تجريبي)',
          },
        },
        {
          value: '95+',
          label: {
            fr: 'Domaines & riads cédés (démo)',
            ar: 'ضيعة ورياض تم بيعها (بيان تجريبي)',
          },
        },
        {
          value: '100%',
          label: {
            fr: 'Mandats vérifiés (démo)',
            ar: 'عروض مدققة (بيان تجريبي)',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Données fictives de démonstration illustrant le positionnement de marque.',
        ar: 'بيانات افتراضية لأغراض العرض التجريبي وتوضيح الهوية البصرية.',
      },
    },
    advantagesTitle: {
      fr: 'Signature Prestige Properties',
      ar: 'تميز بريستيج بروبرتيز',
    },
    advantagesSubtitle: {
      fr: 'Une exigence éditoriale et patrimoniale au service de lieux rares.',
      ar: 'رؤية دقيقة لخدمة العقارات النادرة والمميزة.',
    },
    advantages: [
      {
        id: 'architecture',
        icon: 'landmark',
        title: {
          fr: 'Regard architectural',
          ar: 'رؤية معمارية',
        },
        description: {
          fr: 'Évaluation précise des matériaux nobles (pisé, tadelakt, pierre de Taza), des orientations et du potentiel d’évolution.',
          ar: 'تقييم دقيق للمواد الطبيعية والتوجيه وإمكانات التطوير لكل عقار.',
        },
      },
      {
        id: 'confidentiality',
        icon: 'shield',
        title: {
          fr: 'Mandats confidentiels',
          ar: 'سرية المعاملات',
        },
        description: {
          fr: 'Gestion discrète des propriétés privées et négociation directe entre parties qualifiées.',
          ar: 'تدبير سري للعقارات الخاصة وتفاوض مباشر باحترافية.',
        },
      },
      {
        id: 'concierge',
        icon: 'key',
        title: {
          fr: 'Installation clé en main',
          ar: 'استقرار متكامل',
        },
        description: {
          fr: 'Mise en relation avec des paysagistes, maîtres artisans du zellige et gestionnaires de domaine.',
          ar: 'ربط مباشر بأفضل الحرفيين ومهندسي الحدائق ومديري الضيعات.',
        },
      },
      {
        id: 'territory',
        icon: 'compass',
        title: {
          fr: 'Maîtrise du territoire',
          ar: 'إلمام بالمجال الترابي',
        },
        description: {
          fr: 'Connaissance fine des secteurs Palmeraie, Médina, Hivernage, Targa et Agdal.',
          ar: 'معرفة دقيقة بقطاعات النخيل والمدينة وإيفرناج وتاركة وأكدال.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Marrakech',
        ar: 'فن العيش · مراكش',
      },
      headline: {
        fr: 'Des jardins d’agrumes aux horizons enneigés du Haut Atlas.',
        ar: 'من حدائق الحمضيات إلى قمم الأطلس الكبير.',
      },
      lead: {
        fr: 'Marrakech offre un rapport singulier au temps, au climat et à la matière : vivre dehors toute l’année sous la protection de murs de terre et de patios ombragés.',
        ar: 'تمنح مراكش علاقة فريدة مع الضوء والمكان، حيث يمتد العيش طوال السنة بين الحدائق والأفنية الهادئة.',
      },
      mainImage: '/src/assets/images/prestige_targa_garden_1796908501361.jpg',
      secondaryImage: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
      highlights: [
        {
          title: {
            fr: 'Palmeraie & Agdal',
            ar: 'النخيل وأكدال',
          },
          description: {
            fr: 'Domaines clos d’un hectare, oliveraies centenaires et perspectives spectaculaires sur l’Atlas.',
            ar: 'ضيعات خاصة واسعة وبساتين زيتون وإطلالات مباشرة على الجبال.',
          },
        },
        {
          title: {
            fr: 'Médina historique',
            ar: 'المدينة العتيقة',
          },
          description: {
            fr: 'Riads restaurés alliant quiétude intérieure, artisanat d’art et vie culturelle animée.',
            ar: 'رياضات مرممة تجمع بين السكينة الداخلية والحرفية المغربية.',
          },
        },
        {
          title: {
            fr: 'Hivernage & Targa',
            ar: 'إيفرناج وتاركة',
          },
          description: {
            fr: 'Avenues arborées, proximité immédiate des golfs, galeries d’art et tables raffinées.',
            ar: 'شوارع مشجرة وقرب من ملاعب الغولف والمعارض الفنية والمطاعم الراقية.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Accompagnement privé',
        ar: 'المرافقة الخاصة',
      },
      headline: {
        fr: 'Une méthode sur mesure pour des biens hors norme.',
        ar: 'منهجية مفصلة لعقارات استثنائية.',
      },
      lead: {
        fr: 'Un parcours fluide pensé pour les acquéreurs résidents et internationaux.',
        ar: 'مسار سلس مصمم للمشترين المقيمين والدوليين.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Définition de votre vision',
            ar: 'تحديد رؤيتكم',
          },
          description: {
            fr: 'Écoute de vos attentes architecturales, familiales ou patrimoniales à Marrakech.',
            ar: 'الإنصات لتطلعاتكم المعمارية والعائلية والاستثمارية في مراكش.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Curation confidentielle',
            ar: 'اختيار سري ومخصص',
          },
          description: {
            fr: 'Accès à des mandats publiés et à des propriétés présentées en toute discrétion.',
            ar: 'ولوج لعروض منشورة وأخرى تُعرض بسرية تامة.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visites privées sur place',
            ar: 'زيارات خاصة ميدانية',
          },
          description: {
            fr: 'Découverte approfondie des lieux, de leur environnement et de leur qualité de construction.',
            ar: 'معاينة دقيقة للمكان ومحيطه وجودة بنائه.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Finalisation & installation',
            ar: 'إتمام الاقتناء والاستقرار',
          },
          description: {
            fr: 'Coordination notariale, juridique et mise en relation avec nos partenaires architectes et paysagistes.',
            ar: 'التنسيق القانوني والتوثيقي والربط مع المهندسين والمصممين.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Paroles de clients',
        ar: 'آراء العملاء',
      },
      headline: {
        fr: 'Des acquisitions guidées par l’exigence et la discrétion.',
        ar: 'اقتناءات موجهة بالدقة والسرية.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Prestige Properties a su comprendre immédiatement notre recherche d’un riad authentique sans compromis sur la lumière ni sur l’accessibilité.',
            ar: 'فهمت بريستيج بروبرتيز فوراً بحثنا عن رياض أصيل مع الحفاظ على الإضاءة الطبيعية وسهولة الولوج.',
          },
          author: {
            fr: 'Claire & Henri V. (Client démo)',
            ar: 'كلير وهنري ف. (عميل تجريبي)',
          },
          context: {
            fr: 'Acquisition d’un riad · Médina',
            ar: 'اقتناء رياض · المدينة العتيقة',
          },
        },
        {
          quote: {
            fr: 'L’accompagnement lors de la visite de notre domaine en Palmeraie et la clarté des échanges juridiques ont fait toute la différence.',
            ar: 'المرافقة أثناء زيارة الضيعة في النخيل ووضوح الاستشارات القانونية أحدثا الفارق الكامل.',
          },
          author: {
            fr: 'Tariq E. (Client démo)',
            ar: 'طارق إ. (عميل تجريبي)',
          },
          context: {
            fr: 'Domaine familial · Palmeraie',
            ar: 'ضيعة عائلية · النخيل',
          },
        },
        {
          quote: {
            fr: 'Un service rare à Marrakech : peu de biens présentés, mais chacun possède une véritable signature architecturale.',
            ar: 'خدمة نادرة في مراكش: عروض محدودة ومنتقاة، لكن كل عقار يتميز بهوية معمارية حقيقية.',
          },
          author: {
            fr: 'Sofia M. (Client démo)',
            ar: 'صوفيا م. (عميل تجريبي)',
          },
          context: {
            fr: 'Location de prestige · Hivernage',
            ar: 'كراء فاخر · إيفرناج',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Rendez-vous à Marrakech',
        ar: 'موعد في مراكش',
      },
      headline: {
        fr: 'Imaginons ensemble votre prochaine demeure à Marrakech.',
        ar: 'لنصمم معاً خطوتكم العقارية القادمة في مراكش.',
      },
      description: {
        fr: 'Prenez rendez-vous avec notre équipe pour accéder au catalogue complet et organiser vos visites privées.',
        ar: 'احجزوا موعداً مع فريقنا للاطلاع على المحفظة الكاملة وتنظيم زيارات خاصة.',
      },
      image: '/src/assets/images/prestige_agdal_pavilion_1796908502052.jpg',
    },
    properties: prestigeProperties,
  },

  zannane: {
    slug: 'zannane',
    name: 'Zannane Immobilier',
    arabicName: 'زانان للعقار',
    logoStyle: 'zannane',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Programmes neufs · Casablanca & régions',
      ar: 'مشاريع جديدة · الدار البيضاء والمناطق',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Acteur majeur de l’immobilier neuf au Maroc',
      ar: 'فاعل رئيسي في العقار الجديد بالمغرب',
    },
    description: {
      fr: 'Promoteur immobilier basé à Aïn Sebaa, Casablanca — appartements, villas et maisons neufs livrés clés en main à travers le Maroc.',
      ar: 'مطوّر عقاري مقره عين السبع بالدار البيضاء — شقق وفيلات ومنازل جديدة تُسلَّم جاهزة عبر المغرب.',
    },
    colors: {
      primary: '#1B3A5B',
      primaryText: '#F7F9FC',
      secondary: '#F4F6F9',
      surface: '#FFFFFF',
      surfaceMuted: '#EDF1F6',
      accent: '#D99A2B',
      accentText: '#1B2027',
      text: '#14202E',
      textMuted: '#4E5D6E',
      border: '#D7DEE7',
    },
    typography: {
      displayFont: '"Manrope", system-ui, sans-serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    heroImageAlt: {
      fr: 'Résidence neuve contemporaine à Casablanca Finance City',
      ar: 'إقامة جديدة معاصرة في القطب المالي بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'L’immobilier neuf,',
      ar: 'العقار الجديد،',
    },
    heroHeadlineAccent: {
      fr: 'livré clés en main.',
      ar: 'يُسلَّم جاهزاً.',
    },
    heroDescription: {
      fr: 'Zannane Immobilier conçoit et livre des programmes résidentiels neufs à Casablanca et à travers le Maroc : appartements de standing, villas à piscine et maisons familiales.',
      ar: 'يصمم زانان للعقار ويوسلّ مشاريع سكنية جديدة بالدار البيضاء وعبر المغرب: شقق راقية وفيلات بمسبح ومنازل عائلية.',
    },
    heroPrimaryCta: {
      fr: 'Voir les programmes',
      ar: 'اطلع على المشاريع',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 661-989174',
    whatsapp: '+212 661-989174',
    email: 'Zannaneimmobilier@gmail.com',
    address: {
      fr: 'Route de Rabat, Résidence Firdaous Imm 11 Groupe 1 N°14, Aïn Sebaa, Casablanca',
      ar: 'طريق الرباط، إقامة فردوس العمود 11 المجموعة 1 رقم 14، عين السبع، الدار البيضاء',
    },
    workingHours: {
      fr: 'À votre service 24h/24 · 7j/7',
      ar: 'في خدمتكم 24 ساعة · 7 أيام في الأسبوع',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Zannane Immobilier · Aïn Sebaa, Casablanca',
        ar: 'زانان للعقار · عين السبع، الدار البيضاء',
      },
      headline: {
        fr: 'Bâtir aujourd’hui les adresses de demain.',
        ar: 'نبني اليوم عناوين الغد.',
      },
      lead: {
        fr: 'De la résidence de neuf appartements au domaine de villas, chaque programme Zannane est pensé pour la lumière, la durée et le quotidien.',
        ar: 'من إقامة التسع شقق إلى ضيعة الفيلات، كل مشروع زانان مصمّم للإضاءة والمتانة وتفاصيل الحياة اليومية.',
      },
      body: {
        fr: 'Basés Route de Rabat à Aïn Sebaa, nous pilotons l’ensemble de la chaîne : acquisition du terrain, conception, chantier, finitions et livraison. Nos acquéreurs bénéficient d’un interlocuteur unique, d’un échelonnement clair sur chantier et d’un suivi après livraison.',
        ar: 'من مقرنا بطريق الرباط بعين السبع، ندير السلسلة كاملة: اقتناء الأرض، التصميم، الورشة، التشطيبات والتسليم. يستفيد مشترونا من مخاطب واحد وجدول أقساط واضح ومتابعة بعد التسليم.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Découvrir nos programmes',
        ar: 'اكتشفوا مشاريعنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos programmes neufs',
      ar: 'استكشفوا مشاريعنا الجديدة',
    },
    categoriesSubtitle: {
      fr: 'Filtrez notre catalogue de biens neufs par typologie.',
      ar: 'صفّوا كتالوج عقاراتنا الجديدة حسب النوع.',
    },
    categories: [
      {
        id: 'zannane-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements neufs',
          ar: 'شقق جديدة',
        },
        subtitle: {
          fr: 'Aïn Sebaa, CFC & Corniche',
          ar: 'عين السبع والقطب المالي والكورنيش',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Du T2 au penthouse',
          ar: 'من T2 إلى البنتهاوس',
        },
      },
      {
        id: 'zannane-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas à piscine',
          ar: 'فيلات بمسبح',
        },
        subtitle: {
          fr: 'Bouskoura & Dar Bouazza',
          ar: 'بوسكورة ودار بوعزة',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Domaines sécurisés',
          ar: 'ضيعات مؤمّنة',
        },
      },
      {
        id: 'zannane-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Duplex',
          ar: 'منازل ودوبلكس',
        },
        subtitle: {
          fr: 'Maârif & Triangle d’Or',
          ar: 'المعاريف والمثلث الذهبي',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Jardins privés',
          ar: 'حدائق خاصة',
        },
      },
      {
        id: 'zannane-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous les programmes',
          ar: 'كل المشاريع',
        },
        subtitle: {
          fr: 'Catalogue complet · Vente',
          ar: 'الكتالوج الكامل · بيع',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 programmes neufs',
          ar: '6 مشاريع جديدة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Trois programmes phares',
      ar: 'ثلاثة مشاريع بارزة',
    },
    signatureSubtitle: {
      fr: 'Focus sur les adresses du moment parmi nos programmes neufs.',
      ar: 'إطلالة على عناوين اللحظة من مشاريعنا الجديدة.',
    },
    signatureSlugs: [
      'residence-firdaous-ain-sebaa',
      'villa-programme-bouskoura',
      'towers-casa-finance-city',
    ],
    about: {
      title: {
        fr: 'Un promoteur ancré à Casablanca, au service de l’immobilier neuf',
        ar: 'مطوّر عقاري متجذر في الدار البيضاء في خدمة العقار الجديد',
      },
      lead: {
        fr: 'Zannane Immobilier accompagne acquéreurs et investisseurs dans l’achat de biens neufs, de la réservation jusqu’à la remise des clés.',
        ar: 'يرافق زانان للعقار المشترين والمستثمرين في اقتناء العقارات الجديدة، من الحجز إلى تسليم المفاتيح.',
      },
      body: {
        fr: 'Nous sélectionnons nos terrains pour leur emplacement, leur exposition et leur potentiel d’avenir, puis nous menons chaque chantier avec des partenaires éprouvés. Transparence des coûts, calendrier tenu et finitions contrôlées : notre réputation se construit programme après programme.',
        ar: 'نختار أراضينا بناءً على الموقع والإمكانات المستقبلية، ثم ننفذ كل مشروع شريكاً موثوقاً. شفافية التكاليف والالتزام بالجدول وضبط التشطيبات: تُبنى سمعتنا مشروعًا بعد مشروع.',
      },
      values: {
        fr: [
          'Programmes neufs vérifiés, emplacements stratégiques',
          'Échelonnement clair des paiements sur chantier',
          'Service après livraison et garantie décennale',
        ],
        ar: [
          'مشاريع جديدة مدققة في مواقع استراتيجية',
          'جدول واضح للأقساط أثناء البناء',
          'خدمة بعد التسليم وضمان عشر سنوات',
        ],
      },
      stats: [
        {
          value: '24/7',
          label: {
            fr: 'À votre service (réel)',
            ar: 'في خدمتكم (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Programmes neufs (démo)',
            ar: 'مشاريع جديدة (تجريبي)',
          },
        },
        {
          value: '2026',
          label: {
            fr: 'Prochaines livraisons (démo)',
            ar: 'التسليمات القادمة (تجريبي)',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Chiffres et programmes de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'أرقام ومشاريع افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Zannane Immobilier',
      ar: 'منهجية زانان للعقار',
    },
    advantagesSubtitle: {
      fr: 'Un accompagnement complet pour acheter neuf en toute confiance.',
      ar: 'مواكبة كاملة لاقتناء العقار الجديد بثقة.',
    },
    advantages: [
      {
        id: 'emplacement',
        icon: 'compass',
        title: {
          fr: 'Emplacements stratégiques',
          ar: 'مواقع استراتيجية',
        },
        description: {
          fr: 'Des terrains retenus pour leur accès, leurs services et leur potentiel de valorisation à long terme.',
          ar: 'أراضٍ مختارة لسهولة الوصول والخدمات وقدرتها على الزيادة القيمة على المدى الطويل.',
        },
      },
      {
        id: 'chantier',
        icon: 'shield',
        title: {
          fr: 'Chantier suivi',
          ar: 'متابعة الورشة',
        },
        description: {
          fr: 'Un chargé de projet dédié, des points réguliers et un calendrier de livraison contractuel.',
          ar: 'مسؤول مشروع مخصص ونقاط متابعة دورية وجدول تسليم تعاقدي.',
        },
      },
      {
        id: 'financement',
        icon: 'landmark',
        title: {
          fr: 'Financement facilité',
          ar: 'تمويل ميسّر',
        },
        description: {
          fr: 'Partenariats bancaires et simulations de crédit immobilier pour caler votre projet sur votre budget.',
          ar: 'شراكات بنكية ومحاكاة للقرض العقاري لملاءمة مشروعكم مع ميزانيتكم.',
        },
      },
      {
        id: 'garantie',
        icon: 'key',
        title: {
          fr: 'Garanties & après-vente',
          ar: 'ضمانات وما بعد البيع',
        },
        description: {
          fr: 'Garantie décennale, service après livraison et interlocuteur unique pour toute réclamation.',
          ar: 'ضمان عشر سنوات وخدمة بعد التسليم ومخاطب واحد لأي مطالبة.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Casablanca',
        ar: 'أسلوب الحياة · الدار البيضاء',
      },
      headline: {
        fr: 'Habiter les nouveaux quartiers de la capitale économique.',
        ar: 'السكن في الأحياء الجديدة للمدينة الاقتصادية.',
      },
      lead: {
        fr: 'Du front de mer d’Ain Diab aux domaines boisés de Bouskoura, nos programmes s’inscrivent dans les secteurs les plus dynamiques de Casablanca.',
        ar: 'من ساحل عين الذئاب إلى الضيعات الخضراء ببوسكورة، تقع مشاريعنا في أنظم أحياء الدار البيضاء حيوية.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: {
            fr: 'Aïn Sebaa & Route de Rabat',
            ar: 'عين السبع وطريق الرباط',
          },
          description: {
            fr: 'Axes majeurs, commerces, écoles et gare Casa-Voyageurs à portée de main.',
            ar: 'محاور رئيسية ومحلات ومدارس ومحطة قطار الدار البيضاء في متناول اليد.',
          },
        },
        {
          title: {
            fr: 'Casablanca Finance City',
            ar: 'القطب المالي للدار البيضاء',
          },
          description: {
            fr: 'Quartier d’affaires certifié, tramway, hôtels et parcs paysagers.',
            ar: 'حي مالي معتمد وترامواي وفنادق وحدائق حضرية.',
          },
        },
        {
          title: {
            fr: 'Bouskoura & Dar Bouazza',
            ar: 'بوسكورة ودار بوعزة',
          },
          description: {
            fr: 'Plages, golfs, écoles internationales et nouveaux programmes résidentiels.',
            ar: 'شواطئ وملاعب غولف ومدارس دولية ومشاريع سكنية جديدة.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Parcours acquéreur',
        ar: 'مسار المشتري',
      },
      headline: {
        fr: 'De la réservation aux clés, un parcours clair et sécurisé.',
        ar: 'من الحجز إلى المفاتيح، مسار واضح وآمن.',
      },
      lead: {
        fr: 'Quatre étapes lisibles pour concrétiser votre bien neuf.',
        ar: 'أربع مراحل واضحة لتحويل مشروعكم العقاري إلى واقع.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Choisir votre programme',
            ar: 'اختيار مشروعكم',
          },
          description: {
            fr: 'Visite des show-rooms et présentation des typologies, plans et prestations de chaque résidence.',
            ar: 'زيارة صالات العرض والاطلاع على الأنماط والمخططات وتجهيزات كل إقامة.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Réserver avec un dossier clair',
            ar: 'الحجز بملف واضح',
          },
          description: {
            fr: 'Convention de réservation, plan de paiement échelonné et accompagnement bancaire si nécessaire.',
            ar: 'اتفاقية حجز وجدول أقساط ومرافقة بنائية عند الحاجة.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Suivre votre chantier',
            ar: 'متابعة الورشة',
          },
          description: {
            fr: 'Points d’avancement réguliers, visites de chantier et validation des finitions.',
            ar: 'نقاط تقدم دورية وزيارات للورشة واعتماد التشطيبات.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Recevoir vos clés',
            ar: 'استلام المفاتيح',
          },
          description: {
            fr: 'Livraison contrôlée, procès-verbal de réception et garanties actives dès le premier jour.',
            ar: 'تسليم مراقب ومحضر استلام وضمانات سارية من اليوم الأول.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des acquéreurs accompagnés jusqu’à la livraison.',
        ar: 'مشترون رافقناهم إلى غاية التسليم.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Nous avons réservé notre appartement à la Résidence Firdaous dès l’ouverture du chantier. Le suivi mensuel et le respect du calendrier nous ont totalement rassurés.',
            ar: 'حجزنا شقتنا في إقامة فردوس مع انطلاق الورشة، والمتابعة الشهرية والالتزام بالجدول منحانا طمأنينة كاملة.',
          },
          author: {
            fr: 'Youssef & Imane A. (Clients démo)',
            ar: 'يوسف وإيمان أ. (عملاء تجريبيون)',
          },
          context: {
            fr: 'Appartement T3 · Aïn Sebaa',
            ar: 'شقة T3 · عين السبع',
          },
        },
        {
          quote: {
            fr: 'Le plan de paiement échelonné sur chantier a rendu l’achat de notre villa à Bouskoura vraiment accessible, sans compromis sur la qualité des finitions.',
            ar: 'جعل جدول الأقساط أثناء البناء اقتناء فيلتنا بوسكورة في المتناول دون المساومة على جودة التشطيبات.',
          },
          author: {
            fr: 'Fatima Z. (Cliente démo)',
            ar: 'فاطمة ز. (عميلة تجريبية)',
          },
          context: {
            fr: 'Villa neuve · Bouskoura',
            ar: 'فيلا جديدة · بوسكورة',
          },
        },
        {
          quote: {
            fr: 'Un interlocuteur unique du premier rendez-vous jusqu’à la remise des clés, et un service après livraison qui répond vraiment.',
            ar: 'مخاطب واحد من أول موعد إلى تسليم المفاتيح، وخدمة ما بعد البييع ترد فعلاً عند الحاجة.',
          },
          author: {
            fr: 'Hamid R. (Client démo)',
            ar: 'حميد ر. (عميل تجريبي)',
          },
          context: {
            fr: 'Duplex · Maârif',
            ar: 'دوبلكس · المعاريف',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'À votre service 24/7',
        ar: 'في خدمتكم 24/7',
      },
      headline: {
        fr: 'Trouvons ensemble votre bien neuf au Maroc.',
        ar: 'لنجد معاً عقاركم الجديد في المغرب.',
      },
      description: {
        fr: 'Appelez-nous ou écrivez-nous : un conseiller Zannane vous présente les programmes disponibles et organise votre visite.',
        ar: 'اتصلوا بنا أو راسلوانا: يعرضكم مستشار زانان المشاريع المتاحة وينظم زيارتكم.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: zannaneProperties,
  },

  alamani: {
    slug: 'alamani',
    name: 'Alamani Immobilier',
    arabicName: 'ألماني للعقار',
    logoStyle: 'alamani',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Aïn Sebaa · Sidi Bernous · Casablanca',
      ar: 'عين السبع · سيدي بورنو · الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Plus de 18 ans de savoir-faire à Aïn Sebaa',
      ar: 'أكثر من 18 عاماً من الخبرة في عين السبع',
    },
    description: {
      fr: 'Agence immobilière casablancaise spécialisée dans la vente, l’achat, la location et la gestion locative à Aïn Sebaa, Sidi Bernous et ses environs.',
      ar: 'وكالة عقارية بالدار البيضاء متخصصة في البيع والشراء والكراء والتدبير الكرائي في عين السبع وسيدي بورنو وضواحيهما.',
    },
    colors: {
      primary: '#0F4C5C',
      primaryText: '#F7FAFB',
      secondary: '#F2F7F8',
      surface: '#FFFFFF',
      surfaceMuted: '#E7F0F2',
      accent: '#E07A5F',
      accentText: '#FFFFFF',
      text: '#12262B',
      textMuted: '#4E656C',
      border: '#D3E0E3',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
    heroImageAlt: {
      fr: 'Villa de standing proposée par l’agence immobilière Alamani à Casablanca',
      ar: 'فيلا راقية تعرضها وكالة ألماني للعقار بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'Votre expert immobilier,',
      ar: 'خبيركم العقاري،',
    },
    heroHeadlineAccent: {
      fr: 'à Aïn Sebaa.',
      ar: 'في عين السبع.',
    },
    heroDescription: {
      fr: 'L’agence Immo Alamani met à votre disposition plus de 18 ans de savoir-faire pour concrétiser vos projets immobiliers : vente, achat, location et gestion locative.',
      ar: 'تضع لكم وكالة ألماني للعقار أكثر من 18 عاماً من الخبرة لتحقيق مشاريعكم العقارية: بيع وشراء وكراء وتدبير كرائي.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على عقاراتنا',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 626-456065',
    whatsapp: '+212 626-456065',
    email: 'contact@alamani-demo.elarque.ma',
    address: {
      fr: 'Aïn Sebaa, Casablanca 20250, Maroc (JF3H+PR)',
      ar: 'عين السبع، الدار البيضاء 20250، المغرب (JF3H+PR)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 20h30',
      ar: 'الإثنين – السبت: 09:00 – 20:30',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Agence Immobilière Alamani · Aïn Sebaa',
        ar: 'وكالة ألماني للعقار · عين السبع',
      },
      headline: {
        fr: '18 ans d’expertise locale au service de vos projets.',
        ar: '18 عاماً من الخبرة المحلية في خدمة مشاريعكم.',
      },
      lead: {
        fr: 'Besoin d’un expert immobilier à Aïn Sebaa ? Alamani connaît chaque rue, chaque résidence et chaque valeur du secteur.',
        ar: 'هل تحتاجون إلى خبير عقاري في عين السبع؟ تعرف ألماني كل شارع وإقامة وقيمة في المنطقة.',
      },
      body: {
        fr: 'Vente & achat, location & gestion locative : notre équipe accompagne particuliers, familles et investisseurs de l’estimation initiale jusqu’à la signature chez le notaire. Une expertise locale née à Aïn Sebaa, étendue à Sidi Bernous et à toute la rive est de Casablanca.',
        ar: 'بيع وشراء، كراء وتدبير كرائي: يرافق فريقنا الأفراد والعائلات والمستثمرين من التقييم الأولي إلى التوقيع عند الموثق. خبرة محلية وُلدت في عين السبع وامتدت إلى سيدي بورنو وشرق الدار البيضاء كله.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Découvrir nos services',
        ar: 'اكتشفوا خدماتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Filtrez nos mandats par typologie — vente et location.',
      ar: 'صفّوا عروضنا حسب النوع — بيع وكراء.',
    },
    categories: [
      {
        id: 'alamani-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Studios',
          ar: 'شقق واستوديوهات',
        },
        subtitle: {
          fr: 'Aïn Sebaa & Sidi Bernous',
          ar: 'عين السبع وسيدي بورنو',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vente & location meublée',
          ar: 'بيع وكراء مفروش',
        },
      },
      {
        id: 'alamani-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas & Piscines',
          ar: 'فيلات ومسبح',
        },
        subtitle: {
          fr: 'Corniche & front de mer',
          ar: 'الكورنيش والواجهة البحرية',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Location longue durée',
          ar: 'كراء طويل المدى',
        },
      },
      {
        id: 'alamani-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Duplex',
          ar: 'منازل ودوبلكس',
        },
        subtitle: {
          fr: 'Route de Rabat & Sidi Bernous',
          ar: 'طريق الرباط وسيدي بورنو',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Familles & investisseurs',
          ar: 'عائلات ومستثمرون',
        },
      },
      {
        id: 'alamani-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous nos mandats',
          ar: 'كل عروضنا',
        },
        subtitle: {
          fr: 'Vente, achat & gestion locative',
          ar: 'بيع وشراء وتدبير كرائي',
        },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: {
          fr: '6 biens vérifiés',
          ar: '6 عقارات مدققة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Trois biens à la une',
      ar: 'ثلاثة عقارات بارزة',
    },
    signatureSubtitle: {
      fr: 'Notre sélection du moment parmi les mandats Alamani.',
      ar: 'اختيارنا الحالي من عروض ألماني.',
    },
    signatureSlugs: [
      'appartement-t3-ain-sebaa',
      'villa-location-front-de-mer-ain-diab',
      'duplex-vente-route-de-rabat',
    ],
    about: {
      title: {
        fr: 'L’agence immobilière de référence à Aïn Sebaa',
        ar: 'الوكالة العقارية المرجعية في عين السبع',
      },
      lead: {
        fr: 'Depuis plus de 18 ans, Alamani accompagne les projets immobiliers des familles et des investisseurs de la rive est de Casablanca.',
        ar: 'منذ أكثر من 18 عاماً، ترافق ألماني المشاريع العقارية للعائلات والمستثمرين في شرق الدار البيضاء.',
      },
      body: {
        fr: 'Notre force naît de la proximité : nous vivons dans les quartiers que nous vendons. Estimation juste, mise en valeur soignée des biens, visites sérieuses et coordination notariale complète — chaque dossier est suivi par un seul interlocuteur dédié jusqu’à la signature.',
        ar: 'قوتنا تنشأ من القرب: نعيش في الأحياء التي نبيعها. تقييم عادل وعرض متقن للعقارات وزيارات جادة وتنسيق توثيقي كامل — كل ملف يتابعه مخاطب مخصص واحد إلى غاية التوقيع.',
      },
      values: {
        fr: [
          'Expertise locale : Aïn Sebaa & Sidi Bernous',
          'Vente, achat, location & gestion locative',
          'Accompagnement notarial jusqu’à la signature',
        ],
        ar: [
          'خبرة محلية: عين السبع وسيدي بورنو',
          'بيع وشراء وكراء وتدبير كرائي',
          'مرافقة توثيقية إلى غاية التوقيع',
        ],
      },
      stats: [
        {
          value: '18+',
          label: {
            fr: 'Ans de savoir-faire (réel)',
            ar: 'عاماً من الخبرة (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
        {
          value: '2',
          label: {
            fr: 'Quartiers clés · Aïn Sebaa & Sidi Bernous',
            ar: 'حيان رئيسيان · عين السبع وسيدي بورنو',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Agence Alamani',
      ar: 'منهجية وكالة ألماني',
    },
    advantagesSubtitle: {
      fr: 'Quatre engagements pour concrétiser vos projets immobiliers en toute sérénité.',
      ar: 'أربعة التزامات لتحقيق مشاريعكم العقارية بكل طمأنينة.',
    },
    advantages: [
      {
        id: 'vente-achat',
        icon: 'compass',
        title: {
          fr: 'Vente & Achat',
          ar: 'بيع وشراء',
        },
        description: {
          fr: 'Estimation justifiée, mise en marché rapide et négociation menée dans votre intérêt, acheteurs comme vendeurs.',
          ar: 'تقييم مبرر وعرض سريع وتفاوض يخدم مصالحكم، سواء كنتم بائعين أو مشترين.',
        },
      },
      {
        id: 'gestion',
        icon: 'key',
        title: {
          fr: 'Location & Gestion locative',
          ar: 'كراء وتدبير كرائي',
        },
        description: {
          fr: 'Recherche de locataire, états des lieux, encaissement des loyers et coordination des réparations de A à Z.',
          ar: 'البحث عن مستأجر ومحاضر وتحصيل الإيجارات وتنسيق الإصلاحات من الألف إلى الياء.',
        },
      },
      {
        id: 'expertise',
        icon: 'landmark',
        title: {
          fr: 'Expertise locale',
          ar: 'خبرة محلية',
        },
        description: {
          fr: '18 ans sur le terrain d’Aïn Sebaa et Sidi Bernous : nous connaissons les valeurs réelles de chaque rue.',
          ar: '18 عاماً في عين السبع وسيدي بورنو: نعرف القيم الحقيقية لكل شارع.',
        },
      },
      {
        id: 'accompagnement',
        icon: 'shield',
        title: {
          fr: 'Suivi notarial complet',
          ar: 'متابعة توثيقية كاملة',
        },
        description: {
          fr: 'Dossiers vérifiés, coordination avec les études notariales et suivi administratif jusqu’à la remise des clés.',
          ar: 'ملفات مدققة وتنسيق مع مكاتب التوثيق ومتابعة إدارية إلى تسليم المفاتيح.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Rive est',
        ar: 'أسلوب الحياة · الضفة الشرقية',
      },
      headline: {
        fr: 'Aïn Sebaa, Sidi Bernous : le quotidien au plus près des gens.',
        ar: 'عين السبع وسيدي بورنو: الحياة اليومية على مقربة من الناس.',
      },
      lead: {
        fr: 'Commerces, écoles, transports et front de mer : la rive est de Casablanca offre un cadre de vie pratique et populaire, prisé des familles comme des investisseurs.',
        ar: 'محلات ومدارس ونقل وواجهة بحرية: توفر شرق الدار البيضاء محيط حياتياً عملياً ومتميزاً يحبه العائلات والمستثمرون معاً.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      highlights: [
        {
          title: {
            fr: 'Route de Rabat',
            ar: 'طريق الرباط',
          },
          description: {
            fr: 'Artère commerciale majeure : commerces, banques, cliniques et transports en commun.',
            ar: 'شريان تجاري رئيسي: محلات وبنوك ومراكز طبية ونقل عام.',
          },
        },
        {
          title: {
            fr: 'Sidi Bernous',
            ar: 'سيدي بورنو',
          },
          description: {
            fr: 'Quartier familial authentique, marchés de proximité et écoles à pied.',
            ar: 'حي عائلي أصيل وأسواق محلية ومدارس تُقطَع سيراً.',
          },
        },
        {
          title: {
            fr: 'Corniche & Ain Diab',
            ar: 'الكورنيش وعين الذئاب',
          },
          description: {
            fr: 'Plages, complexes sportifs et restaurants à quelques minutes d’Aïn Sebaa.',
            ar: 'شواطئ ومجمعات رياضية ومطاعم على بعد دقائق من عين السبع.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Notre accompagnement',
        ar: 'مرافقتنا',
      },
      headline: {
        fr: 'De l’estimation à la signature, un parcours clair.',
        ar: 'من التقييم إلى التوقيع، مسار واضح.',
      },
      lead: {
        fr: 'Quatre étapes maîtrisées pour vendre, acheter ou louer sereinement.',
        ar: 'أربع مراحل متقنة للبيع أو الشراء أو الكراء بطمأنينة.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Écouter & estimer',
            ar: 'الاستماع والتقييم',
          },
          description: {
            fr: 'Entretien gratuit et estimation argumentée fondée sur les transactions réelles du secteur.',
            ar: 'جلسة مجانية وتقييم مبرر مبني على معاملات المنطقة الحقيقية.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Mandater & valoriser',
            ar: 'التفويض والتقييم',
          },
          description: {
            fr: 'Signature du mandat, reportage photo soigné et diffusion sur les grands portails.',
            ar: 'توقيع التفويص وتصوير احترافي ونشر على البوابات الكبرى.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter & négocier',
            ar: 'الزيارة والتفاوض',
          },
          description: {
            fr: 'Visites organisées, retour d’information transparent et offre négociée dans votre intérêt.',
            ar: 'زيارات منظمة ومعلومات شفافة وعروض متفاوضة لمصلحتكم.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Signer & suivre',
            ar: 'التوقيع والمتابعة',
          },
          description: {
            fr: 'Coordination notariale, suivi administratif et remise des clés en bonne et due forme.',
            ar: 'التنسيق التوثيقي والمتابعة الإدارية وتسليم المفاتيح بشكل قانوني.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'La confiance de nos clients, quartier après quartier.',
        ar: 'ثقة عملائنا، حياً بعد حي.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Équipe professionnelle, accueillante et à l’écoute. Un service de qualité, avec beaucoup de sérieux et de respect — je recommande vivement l’agence.',
            ar: 'فريق مهني ومرحّب ومجيب. خدمة عالية الجودة بكثير من الجدّ والاحترام — أنصح بشدة بهذه الوكالة.',
          },
          author: {
            fr: 'Ouijdane M. (Cliente démo)',
            ar: 'وجدانة م. (عميلة تجريبية)',
          },
          context: {
            fr: 'Recherche de logement · Aïn Sebaa',
            ar: 'بحث عن سكن · عين السبع',
          },
        },
        {
          quote: {
            fr: 'Merci à ALAMANI pour son accueil, sa disponibilité et son accompagnement tout au long de notre recherche de logement. Toujours réactifs, même après la signature.',
            ar: 'شكراً لألماني على الاستقبال والتوفر والمرافقة طوال بحثنا عن سكن. سريعة الرد دائماً حتى بعد التوقيع.',
          },
          author: {
            fr: 'Jessica M. (Cliente démo)',
            ar: 'جسيكا م. (عميلة تجريبية)',
          },
          context: {
            fr: 'Location familiale · Sidi Bernous',
            ar: 'كراء عائلي · سيدي بورنو',
          },
        },
        {
          quote: {
            fr: 'Notre maison vendue en trois semaines au bon prix, avec un dossier notarial préparé à l’avance. L’expertise locale d’Alamani fait vraiment la différence.',
            ar: 'بيتنا بيع في ثلاث أسابيع بالسعر المناسب مع ملف توثيقي معدّ مسبقاً. الخبرة المحلية لألماني تصنع الفرق فعلاً.',
          },
          author: {
            fr: 'Abdelilah K. (Client démo)',
            ar: 'عبد الإله ك. (عميل تجريبي)',
          },
          context: {
            fr: 'Vente · Route de Rabat',
            ar: 'بيع · طريق الرباط',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Parlons de votre projet',
        ar: 'لنتحدث عن مشروعكم',
      },
      headline: {
        fr: 'Un expert Alamani à votre écoute, 6j/7.',
        ar: 'خبير ألماني في خدمتكم، 6 أيام في الأسبوع.',
      },
      description: {
        fr: 'Appelez le 06 26 45 60 65 ou écrivez-nous pour une estimation gratuite ou une visite organisée.',
        ar: 'اتصلوا بالرقم 06 26 45 60 65 أو راسلونا لتقدير مجاني أو زيارة منظمة.',
      },
      image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    },
    properties: alamaniProperties,
  },

  'sun-brokers': {
    slug: 'sun-brokers',
    name: 'Sun Brokers Agency',
    arabicName: 'صن بروكرز',
    logoStyle: 'sun',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Location à l’année · Casablanca',
      ar: 'كراء بالسنة · الدار البيضاء',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Agence immobilière · Location à l’année uniquement',
      ar: 'وكالة عقارية · كراء بالسنة فقط',
    },
    description: {
      fr: 'Agence immobilière spécialisée dans la location à l’année à Casablanca — appartements meublés, villas et penthouses avec gestion complète.',
      ar: 'وكالة عقارية متخصصة في الكراء بالسنة في الدار البيضاء — شقق مفروشة وفيلات وبنتهاوس بتدبير كامل.',
    },
    colors: {
      primary: '#2B2118',
      primaryText: '#FDF8F0',
      secondary: '#F7EFE2',
      surface: '#FFFFFF',
      surfaceMuted: '#F3EADD',
      accent: '#E8A33D',
      accentText: '#2B2118',
      text: '#1F1913',
      textMuted: '#6B5D4C',
      border: '#E6DCCB',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    heroImageAlt: {
      fr: 'Résidence de standing proposée en location par Sun Brokers à Casablanca',
      ar: 'إقامة راقية معروضة للكراء من صن بروكرز بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'Louez Casablanca',
      ar: 'استأجروا الدار البيضاء',
    },
    heroHeadlineAccent: {
      fr: 'avec les meilleurs.',
      ar: 'مع الأفضل.',
    },
    heroDescription: {
      fr: 'Sun Brokers Agency, note 4,9★ sur 213 avis — appartements meublés, villas et penthouses en location à l’année uniquement, avec un service de gestion complète.',
      ar: 'صن بروكرز، تقييم 4.9★ من 213 تقييماً — شقق مفروشة وفيلات وبنتهاوس في كراء بالسنة فقط، مع خدمة تدبير كاملة.',
    },
    heroPrimaryCta: {
      fr: 'Voir les locations',
      ar: 'اطلعوا على العروض',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 651-446521',
    whatsapp: '+212 651-446521',
    email: 'contact@sunbrokers-demo.elarque.ma',
    address: {
      fr: 'Blvd Ghandi, Résidence Ghandimall, Immeuble 8, 3e étage, Casablanca 20380',
      ar: 'شارع غاندي، إقامة غاندي مول، عمارة 8، الطابق الثالث، الدار البيضاء 20380',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 18h00',
      ar: 'الإثنين – السبت: 09:00 – 18:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com/sun_brokers_agency',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Sun Brokers Agency · Boulevard Ghandi',
        ar: 'صن بروكرز · شارع غاندي',
      },
      headline: {
        fr: 'La location à l’année, notre seule expertise.',
        ar: 'الكراء بالسنة، خبرتنا الوحيدة.',
      },
      lead: {
        fr: 'Sun Brokers ne fait que du longue durée : c’est pourquoi nos dossiers sont solides et nos locataires restent.',
        ar: 'صن بروكرز لا يتخصص إلا في الكراء طويل المدى: لهذا تكون ملفاتنا متينة ويبقى مستأجرونا.',
      },
      body: {
        fr: 'Basés Boulevard Ghandi au cœur du quartier d’affaires, nous sélectionnons chaque bien pour son emplacement, son état et son confort. Meublé ou nu, T2 ou villa — vous confiez le bien, nous confions le reste : visite, dossier, bail et gestion.',
        ar: 'من مقرنا بشارع غاندي في قلب الحي المالي، ننتقي كل عقار بموقعه وحالته وراحته. مفروش أو خام، T2 أو فيلا — تسلّمون العقار ونتولى الباقي: الزيارة والملف والعقد والتدبير.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      ctaLabel: {
        fr: 'Découvrir nos biens en location',
        ar: 'اكتشفوا عقاراتنا للكراء',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos locations',
      ar: 'استكشفوا عروض الكراء',
    },
    categoriesSubtitle: {
      fr: 'Filtrez nos biens disponibles à la location à l’année.',
      ar: 'صفّوا عقاراتنا المتاحة للكراء بالسنة.',
    },
    categories: [
      {
        id: 'sun-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements meublés',
          ar: 'شقق مفروشة',
        },
        subtitle: {
          fr: 'Ghandi, CFC & Maârif',
          ar: 'غاندي والقطب المالي والمعاريف',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Prêts à vivre',
          ar: 'جاهزة للسكن',
        },
      },
      {
        id: 'sun-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas en location',
          ar: 'فيلات للكراء',
        },
        subtitle: {
          fr: 'Ain Diab & Bouskoura',
          ar: 'عين الذئاب وبوسكورة',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Longue durée',
          ar: 'طويل المدى',
        },
      },
      {
        id: 'sun-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Duplex & Penthouses',
          ar: 'دوبلكس وبنتهاوس',
        },
        subtitle: {
          fr: 'Maârif & Triangle d’Or',
          ar: 'المعاريف والمثلث الذهبي',
        },
        image: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        countLabel: {
          fr: 'Standing supérieur',
          ar: 'رقيّ أعلى',
        },
      },
      {
        id: 'sun-cat-all',
        filterType: 'all',
        title: {
          fr: 'Toutes les locations',
          ar: 'كل عروض الكراء',
        },
        subtitle: {
          fr: 'À l’année uniquement',
          ar: 'بالسنة فقط',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens disponibles',
          ar: '6 عقارات متاحة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Nos locations à la une',
      ar: 'عروض كراء بارزة',
    },
    signatureSubtitle: {
      fr: 'Sélection du moment, disponibles à la visite.',
      ar: 'اختيار متاح حالياً للزيارة.',
    },
    signatureSlugs: [
      'appartement-t2-meuble-ghandi',
      'villa-piscine-ain-diab',
      'penthouse-triangle-dor',
    ],
    about: {
      title: {
        fr: 'L’agence de référence de la location casablancaise',
        ar: 'الوكالة المرجعية في كراء الدار البيضاء',
      },
      lead: {
        fr: 'Sun Brokers Agency accompagne locataires et propriétaires dans la location à l’année, avec une note de 4,9★ sur 213 avis.',
        ar: 'ترافق صن بروكرز المستأجرين وأصحاب العقارات في كراء السنة، بتقييم 4.9★ من 213 تقييماً.',
      },
      body: {
        fr: 'Chaque bien publié par Sun Brokers est visité, photographié et vérifié avant mise en ligne. Côté propriétaires, nous sélectionnons les locataires et gérons le bail ; côté locataires, nous présentons des biens conformes à leur recherche. Une seule promesse : du longue durée, bien fait.',
        ar: 'كل عقار ينشره صن بروكرز يُعاين ويُصوّر ويُدقّق قبل النشر. بالنسبة للمالكين نختار المستأجرين وندير العقد؛ وبالنسبة للمستأجرين نعرض عقارات مطابقة لبحثهم. وعد واحد فقط: كراء طويل مدى يُنفَّذ بجودة.',
      },
      values: {
        fr: [
          'Location à l’année uniquement, sans compromis',
          'Biens visités et vérifiés avant publication',
          '4,9★ sur 213 avis clients (réel)',
        ],
        ar: [
          'كراء بالسنة فقط دون مساومة',
          'عقارات معاينة ودقّقة قبل النشر',
          '4.9★ من 213 تقييم عميل (فعلي)',
        ],
      },
      stats: [
        {
          value: '4,9★',
          label: {
            fr: 'Note Google (réel)',
            ar: 'تقييم جوجل (فعلي)',
          },
        },
        {
          value: '213',
          label: {
            fr: 'Avis clients (réel)',
            ar: 'تقييم عميل (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Sun Brokers',
      ar: 'منهجية صن بروكرز',
    },
    advantagesSubtitle: {
      fr: 'Un service de location complet, du premier appel à la remise des clés.',
      ar: 'خدمة كراء كاملة، من أول اتصال إلى تسليم المفاتيح.',
    },
    advantages: [
      {
        id: 'selection',
        icon: 'compass',
        title: {
          fr: 'Biens vérifiés',
          ar: 'عقارات مدققة',
        },
        description: {
          fr: 'Chaque bien est visité et contrôlé avant publication : photos réelles, état exact, aucune surprise.',
          ar: 'يُعاين ويُفحص كل عقار قبل النشر: صور حقيقية وحالة دقيقة بلا مفاجآت.',
        },
      },
      {
        id: 'dossiers',
        icon: 'shield',
        title: {
          fr: 'Dossiers solides',
          ar: 'ملفات متينة',
        },
        description: {
          fr: 'Sélection rigoureuse des locataires, pièces vérifiées et baux rédigés par nos soins.',
          ar: 'اختيار دقيق للمستأجرين ووثائق مدققة وعقود تُحرَّر من طرفنا.',
        },
      },
      {
        id: 'gestion',
        icon: 'landmark',
        title: {
          fr: 'Gestion complète',
          ar: 'تدبير كامل',
        },
        description: {
          fr: 'Encaissement des loyers, quittances, suivi technique et coordination des réparations.',
          ar: 'تحصيل الإيجارات والإيصالات والمتابعة التقنية وتنسيق الإصلاحات.',
        },
      },
      {
        id: 'disponibilite',
        icon: 'key',
        title: {
          fr: 'À votre service',
          ar: 'في خدمتكم',
        },
        description: {
          fr: 'Une équipe joignable Boulevard Ghandi, six jours sur sept, pour toute demande locative.',
          ar: 'فريق متاح بشارع غاندي ستة أيام في الأسبوع لأي طلب كرائي.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Vivre à Casablanca',
        ar: 'العيش في الدار البيضاء',
      },
      headline: {
        fr: 'Les meilleurs quartiers pour louer à l’année.',
        ar: 'أفضل الأحياء للكراء بالسنة.',
      },
      lead: {
        fr: 'Du quartier d’affaires du Ghandi aux villas de la Corniche, Sun Brokers couvre les adresses les plus demandées en location.',
        ar: 'من الحي المالي بغاندي إلى فيلات الكورنيش، يغطي صن بروكرز أكثر العناوين طلباً في الكراء.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: {
            fr: 'Ghandi & Sidi Maârouf',
            ar: 'غاندي وسيدي معروف',
          },
          description: {
            fr: 'Quartier d’affaires, sièges d’entreprises et commerces, idéal pour les cadres.',
            ar: 'حي مالي ومقرات شركات ومحلات، مثالي للمسؤولين.',
          },
        },
        {
          title: {
            fr: 'CFC & Maârif',
            ar: 'القطب المالي والمعاريف',
          },
          description: {
            fr: 'Résidences premium, écoles et artères majeures, tout en à pied.',
            ar: 'إقامة مميزة ومدارس وشوارع رئيسية، كلها سيراً على الأقدام.',
          },
        },
        {
          title: {
            fr: 'Corniche & Bouskoura',
            ar: 'الكورنيش وبوسكورة',
          },
          description: {
            fr: 'Villas avec piscine, plages et cadre verdoyant pour une location d’exception.',
            ar: 'فيلات بمسبح وشواطئ ومحيط أخضر لكراء استثنائي.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Louer avec Sun Brokers',
        ar: 'الكراء مع صن بروكرز',
      },
      headline: {
        fr: 'Quatre étapes vers votre nouveau logement.',
        ar: 'أربع مراحل نحو سكنكم الجديد.',
      },
      lead: {
        fr: 'Un parcours simple et rapide, géré de bout en bout par l’agence.',
        ar: 'مسار بسيط وسريع، يديره الوكالة من البداية إلى النهاية.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Définir votre recherche',
            ar: 'تحديد بحثكم',
          },
          description: {
            fr: 'Budget, quartier, surface : nous ciblons les biens correspondant à votre cahier des charges.',
            ar: 'الميزانية والحي والمساحة: نستهدف العقارات المطابقة لمواصفاتكم.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Visiter les biens',
            ar: 'معاينة العقارات',
          },
          description: {
            fr: 'Visites organisées rapidement sur les biens réels et conformes à votre recherche.',
            ar: 'زيارات منظمة بسرعة على عقارات حقيقية مطابقة لبحثكم.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Monter le dossier',
            ar: 'إعداد الملف',
          },
          description: {
            fr: 'Constitution du dossier locataire, vérification et validation par le propriétaire.',
            ar: 'إعداد ملف المستأجر والتحقق والاعتماد من المالك.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Signer & emménager',
            ar: 'التوقيع والانتقال',
          },
          description: {
            fr: 'Bail signé, état des lieux contradictoire et remise des clés.',
            ar: 'عقد موقّع ومحاضر مزدوجة وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Avis clients',
        ar: 'تقييمات العملاء',
      },
      headline: {
        fr: '4,9★ : la satisfaction se mesure sur le terrain.',
        ar: '4.9★: الرضا يُقاس على الأرض.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Trouvé en trois jours, bail signé la semaine suivante. L’équipe a géré tout le dossier, je n’ai eu à fournir que mes pièces.',
            ar: 'وجدنا في ثلاثة أيام ووُقّع العقد الأسبوع الموالي. تولى الفريق الملف كاملاً ولم أقدّم إلا أوراقي.',
          },
          author: {
            fr: 'Sara B. (Cliente démo)',
            ar: 'سارة ب. (عميلة تجريبية)',
          },
          context: {
            fr: 'T2 meublé · Boulevard Ghandi',
            ar: 'T2 مفروش · شارع غاندي',
          },
        },
        {
          quote: {
            fr: 'Propriétaire, je confie mon appartement à Sun Brokers depuis deux ans : loyers toujours à jour et locataires soigneusement sélectionnés.',
            ar: 'أنا مالك وأسلّم شقتي لصن بروكرز منذ سنتين: إيجارات في وقتها دائماً ومستأجرون مختارون بعناية.',
          },
          author: {
            fr: 'Youssef A. (Client démo)',
            ar: 'يوسف أ. (عميل تجريبي)',
          },
          context: {
            fr: 'Gestion locative · CFC',
            ar: 'تدبير كرائي · القطب المالي',
          },
        },
        {
          quote: {
            fr: 'La villa de Bouskoura était exactement comme sur les photos, et le suivi de gestion est irréprochable. Je recommande.',
            ar: 'كانت فيلا بوسكورة تماماً كالصور، ومتابعة التدبير لا تشوبها شائبة. أنصح بها.',
          },
          author: {
            fr: 'Claire D. (Cliente démo)',
            ar: 'كلير د. (عميلة تجريبية)',
          },
          context: {
            fr: 'Villa longue durée · Bouskoura',
            ar: 'فيلا طويلة المدى · بوسكورة',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Location à l’année',
        ar: 'كراء بالسنة',
      },
      headline: {
        fr: 'Votre prochain logement vous attend.',
        ar: 'سكنكم القادم في انتظاركم.',
      },
      description: {
        fr: 'Appelez le 06 51 44 65 21 ou écrivez-nous pour recevoir les biens disponibles cette semaine.',
        ar: 'اتصلوا بالرقم 06 51 44 65 21 أو راسلونا لاستقبال العقارات المتاحة هذا الأسبوع.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: sunbrokersProperties,
  },

  'capital-transaction': {
    slug: 'capital-transaction',
    name: 'Capital Transaction',
    arabicName: 'كابيتال ترانزاكشن',
    logoStyle: 'capital',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Résidentiel · Route de Rabat · Aïn Sebaa',
      ar: 'سكني · طريق الرباط · عين السبع',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Agence immobilière spécialisée dans le résidentiel',
      ar: 'وكالة عقارية متخصصة في السكني',
    },
    description: {
      fr: 'Capital Transaction, spécialiste de l’immobilier résidentiel Route de Rabat et Aïn Sebaa — vente, achat et location avec un suivi notarial complet.',
      ar: 'كابيتال ترانزاكشن، متخصص في العقار السكني بطريق الرباط وعين السبع — بيع وشراء وكراء مع متابعة توثيقية كاملة.',
    },
    colors: {
      primary: '#1D3F73',
      primaryText: '#F5F8FC',
      secondary: '#EEF3FA',
      surface: '#FFFFFF',
      surfaceMuted: '#E8EEF7',
      accent: '#C9A227',
      accentText: '#1C1A10',
      text: '#131B26',
      textMuted: '#4C5A6B',
      border: '#D6DFEC',
    },
    typography: {
      displayFont: '"Manrope", system-ui, sans-serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
    heroImageAlt: {
      fr: 'Appartement résidentiel proposé par Capital Transaction à Casablanca',
      ar: 'شقة سكنية تعرضها كابيتال ترانزاكشن بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'L’immobilier résidentiel,',
      ar: 'العقار السكني،',
    },
    heroHeadlineAccent: {
      fr: 'notre spécialité.',
      ar: 'تخصصنا.',
    },
    heroDescription: {
      fr: 'Capital Transaction accompagne acheteurs, vendeurs et locataires sur la Route de Rabat et à Aïn Sebaa : estimation, mandat, visites et signature notariale.',
      ar: 'يرافق كابيتال ترانزاكشن المشترين والبائعين والمستأجرين بطريق الرباط وعين السبع: تقييم وتفويض وزيارات وتوقيع توثيقي.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 663-878881',
    whatsapp: '+212 663-878881',
    email: 'capitaltransaction.immo@gmail.com',
    address: {
      fr: 'Route de Rabat, JF4F+FC6, Casablanca 20100 (Aïn Sebaa)',
      ar: 'طريق الرباط، JF4F+FC6، الدار البيضاء 20100 (عين السبع)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 18h30',
      ar: 'الإثنين – السبت: 09:00 – 18:30',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Capital Transaction · Route de Rabat',
        ar: 'كابيتال ترانزاكشن · طريق الرباط',
      },
      headline: {
        fr: 'Le résidentiel, de la première visite à l’acte.',
        ar: 'السكني، من أول زيارة إلى التوقيع.',
      },
      lead: {
        fr: 'Nous ne faisons que du résidentiel — et c’est précisément ce qui fait la différence sur chaque dossier.',
        ar: 'لا نعمل إلا في السكني — وهذا بالضبط ما يصنع الفرق في كل ملف.',
      },
      body: {
        fr: 'Spécialisés dans le résidentiel Route de Rabat et à Aïn Sebaa, nous connaissons les immeubles, les copropriétés et les valeurs réelles du secteur. Vente, achat ou location : un interlocuteur unique vous accompagne, estimation gratuite et dossier notarial préparé en amont.',
        ar: "متخصصون في السكني بطريق الرباط وعين السبع، نعرف العمارات والشركاء والقيم الحقيقية للمنطقة. بيع أو شراء أو كراء: مخاطب واحد يرافقكم، تقييم مجاني وملف توثيقي يُعدّ مسبقاً.",
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Demander une estimation',
        ar: 'اطلبوا تقديراً',
      },
    },
    categoriesTitle: {
      fr: 'Explorer le résidentiel',
      ar: 'استكشفوا السكني',
    },
    categoriesSubtitle: {
      fr: 'Filtrez nos mandats résidentiels par typologie.',
      ar: 'صفّوا عروضنا السكنية حسب النوع.',
    },
    categories: [
      {
        id: 'capital-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements',
          ar: 'شقق',
        },
        subtitle: {
          fr: 'Route de Rabat & Aïn Sebaa',
          ar: 'طريق الرباط وعين السبع',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vente & location',
          ar: 'بيع وكراء',
        },
      },
      {
        id: 'capital-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas',
          ar: 'فيلات',
        },
        subtitle: {
          fr: 'Secteur est de Casablanca',
          ar: 'شرق الدار البيضاء',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Jardins & piscines',
          ar: 'حدائق ومسابح',
        },
      },
      {
        id: 'capital-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Duplex',
          ar: 'منازل ودوبلكس',
        },
        subtitle: {
          fr: 'Sidi Bernous & Triangle d’Or',
          ar: 'سيدي بورنو والمثلث الذهبي',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Familles & investisseurs',
          ar: 'عائلات ومستثمرون',
        },
      },
      {
        id: 'capital-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous nos mandats',
          ar: 'كل عروضنا',
        },
        subtitle: {
          fr: 'Résidentiel vérifié',
          ar: 'سكني مدقق',
        },
        image: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        countLabel: {
          fr: '6 biens disponibles',
          ar: '6 عقارات متاحة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Sélection résidentielle',
      ar: 'اختيار سكني',
    },
    signatureSubtitle: {
      fr: 'Les trois adresses du moment parmi nos mandats.',
      ar: 'ثلاثة عناوين حالياً من عروضنا.',
    },
    signatureSlugs: [
      'appartement-t3-route-de-rabat',
      'villa-route-de-rabat-capital',
      'appartement-t4-cfc-capital',
    ],
    about: {
      title: {
        fr: 'Le spécialiste du résidentiel sur la Route de Rabat',
        ar: 'متخصص السكني على طريق الرباط',
      },
      lead: {
        fr: 'Capital Transaction concentre son expertise sur le résidentiel de la rive est de Casablanca.',
        ar: 'تركز كابيتال ترانزاكشن خبرتها في السكني بشرق الدار البيضاء.',
      },
      body: {
        fr: 'Notre connaissance fine des immeubles Route de Rabat nous permet d’estimer juste et de négocier vite. Nous préparons chaque dossier de vente avec un diagnostic complet, et chaque acquisition avec une vérification foncière préalable. C’est ainsi que les signatures arrivent sans mauvaise surprise.',
        ar: 'معرفتنا الدقيقة بعمارات طريق الرباط تسمح لنا بتقييم عادل وتفاوض سريع. نُعدّ كل ملف بيع بتشخيص كامل، وكل اقتناء بتحقق عقاري مسبق. هكذا تصل التوقيعات بلا مفاجآت.',
      },
      values: {
        fr: [
          'Spécialisation résidentielle exclusive',
          'Estimation fondée sur les transactions réelles',
          'Vérification foncière avant chaque acquisition',
        ],
        ar: [
          'تخصص سكني حصري',
          'تقييم مبني على المعاملات الحقيقية',
          'تحقق عقاري قبل كل اقتناء',
        ],
      },
      stats: [
        {
          value: '100%',
          label: {
            fr: 'Focus résidentiel (réel)',
            ar: 'تركيز سكني (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
        {
          value: '24h',
          label: {
            fr: 'Réponse à votre demande (démo)',
            ar: 'رد على طلبكم (تجريبي)',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Capital Transaction',
      ar: 'منهجية كابيتال ترانزاكشن',
    },
    advantagesSubtitle: {
      fr: 'Quatre piliers pour transactionner en confiance.',
      ar: 'أربعة أعمدة للمعاملات بثقة.',
    },
    advantages: [
      {
        id: 'estimation',
        icon: 'compass',
        title: {
          fr: 'Estimation juste',
          ar: 'تقييم عادل',
        },
        description: {
          fr: 'Analyse des transactions réelles du secteur pour positionner votre bien au bon prix.',
          ar: 'تحليل معاملات المنطقة الحقيقية لتموضع عقاركم بالسعر الصحيح.',
        },
      },
      {
        id: 'residentiel',
        icon: 'landmark',
        title: {
          fr: '100 % résidentiel',
          ar: '100٪ سكني',
        },
        description: {
          fr: 'Une seule spécialité, donc une expertise complète : immeubles, copropriétés et quartiers.',
          ar: 'تخصص واحد، خبرة كاملة: عمارات وشركاء وأحياء.',
        },
      },
      {
        id: 'foncier',
        icon: 'shield',
        title: {
          fr: 'Sécurité foncière',
          ar: 'أمان عقاري',
        },
        description: {
          fr: 'Vérification préalable des titres, des charges et de la situation hypothécaire.',
          ar: 'تحقق مسبق من الرسوم والمصاريف والحالة الرهنية.',
        },
      },
      {
        id: 'notaire',
        icon: 'key',
        title: {
          fr: 'Suivi notarial',
          ar: 'متابعة توثيقية',
        },
        description: {
          fr: 'Coordination avec l’étude notariale et suivi administratif jusqu’à la remise des clés.',
          ar: 'التنسيق مع مكتب التوثيق والمتابعة الإدارية إلى تسليم المفاتيح.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Route de Rabat',
        ar: 'أسلوب الحياة · طريق الرباط',
      },
      headline: {
        fr: 'Le quotidien sur l’axe le plus vivant de la rive est.',
        ar: 'الحياة اليومية على أكثر محاور الضفة الشرقية حيوية.',
      },
      lead: {
        fr: 'Commerces, écoles, transports et services : la Route de Rabat offre un cadre pratique pour toute la famille.',
        ar: 'محلات ومدارس ونقل وخدمات: يوفر طريق الرباط محيطاً عملياً لكل العائلة.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      highlights: [
        {
          title: {
            fr: 'Aïn Sebaa',
            ar: 'عين السبع',
          },
          description: {
            fr: 'Marchés, banques, cliniques et gare Casa-Voyageurs à portée de main.',
            ar: 'أسواق وبنوك ومراكز طبية ومحطة قطار في متناول اليد.',
          },
        },
        {
          title: {
            fr: 'Route de Rabat',
            ar: 'طريق الرباط',
          },
          description: {
            fr: 'Axe commercial majeur avec commerces, restaurants et transports en commun.',
            ar: 'محور تجاري رئيسي بمحلات ومطاعم ونقل عام.',
          },
        },
        {
          title: {
            fr: 'Sidi Bernous',
            ar: 'سيدي بورنو',
          },
          description: {
            fr: 'Vie de quartier authentique, écoles et marchés à quelques minutes.',
            ar: 'حياة حي أصيلة ومدارس وأسواق على بعد دقائق.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Vendre ou acheter',
        ar: 'البيع أو الشراء',
      },
      headline: {
        fr: 'Un processus cadré, de l’estimation à la signature.',
        ar: 'عملية منظمة، من التقييم إلى التوقيع.',
      },
      lead: {
        fr: 'Quatre étapes pour concrétiser votre transaction sereinement.',
        ar: 'أربع مراحل لإتمام معاملتكم بطمأنينة.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Estimation gratuite',
            ar: 'تقييم مجاني',
          },
          description: {
            fr: 'Visite du bien et estimation argumentée par les transactions comparables du secteur.',
            ar: 'معاينة العقار وتقييم مبرر بمعاملات المنطقة المماثلة.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Mandat & mise en marché',
            ar: 'تفويض وعرض',
          },
          description: {
            fr: 'Signature du mandat, reportage photo et diffusion sur les grands portails immobiliers.',
            ar: 'توقيع التفويض وتصوير احترافي ونشر على البوابات العقارية الكبرى.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visites & offre',
            ar: 'زيارات وعرض',
          },
          description: {
            fr: 'Visites qualifiées, retour transparent et offre négociée dans votre intérêt.',
            ar: 'زيارات مؤهلة ومعلومات شفافة وعرض متفاوض لمصلحتكم.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Acte notarié',
            ar: 'التوقيع التوثيقي',
          },
          description: {
            fr: 'Compromis, vérifications finales et acte définitif chez le notaire.',
            ar: 'اتفاقية وفحوصات نهائية وعقد نهائي عند الموثق.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des transactions menées de bout en bout.',
        ar: 'معاملات أُنجزت من البداية إلى النهاية.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Estimation en 24 heures, mandat signé le lendemain et offre sérieuse la semaine suivante. Une équipe qui connaît son marché.',
            ar: 'تقييم في 24 ساعة وتفويض في اليوم الموالي وعرض جاد الأسبوع التالي. فريق يعرف سوقه.',
          },
          author: {
            fr: 'Rachid E. (Client démo)',
            ar: 'رشيد إ. (عميل تجريبي)',
          },
          context: {
            fr: 'Vente T3 · Route de Rabat',
            ar: 'بيع T3 · طريق الرباط',
          },
        },
        {
          quote: {
            fr: 'Nous avons acheté à Sidi Bernous avec un dossier foncier vérifié en amont. Toutes les pièces étaient prêtes, la signature a pris une matinée.',
            ar: 'اشترينا في سيدي بورنو بملف عقاري مدقق مسبقاً. كانت كل الأوراق جاهزة واستغرق التوقيع صباحاً كاملاً.',
          },
          author: {
            fr: 'Fatima & Omar B. (Clients démo)',
            ar: 'فاطمة وعمر ب. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Achat maison · Sidi Bernous',
            ar: 'شراء منزل · سيدي بورنو',
          },
        },
        {
          quote: {
            fr: 'Un interlocuteur unique qui répond vite et explique chaque étape du dossier notarial. Très bon accompagnement.',
            ar: 'مخاطب واحد يرد بسرعة ويشرح كل خطوة في الملف التوثيقي. مرافقة ممتازة.',
          },
          author: {
            fr: 'Khadija S. (Cliente démo)',
            ar: 'خديجة س. (عميلة تجريبية)',
          },
          context: {
            fr: 'Achat T4 · CFC',
            ar: 'شراء T4 · القطب المالي',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Estimation gratuite',
        ar: 'تقييم مجاني',
      },
      headline: {
        fr: 'Combien vaut votre bien ?',
        ar: 'كم يساوي عقاركم؟',
      },
      description: {
        fr: 'Appelez le 06 63 87 88 81 ou écrivez à capitaltransaction.immo@gmail.com pour votre estimation gratuite.',
        ar: 'اتصلوا بالرقم 06 63 87 88 81 أو راسلوا capitaltransaction.immo@gmail.com لتقدير مجاني.',
      },
      image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    },
    properties: capitalProperties,
  },

  'agence-ain-sebaa': {
    slug: 'agence-ain-sebaa',
    name: 'Agence Immobilière Aïn Sebaa',
    arabicName: 'الوكالة العقارية لعين السبع',
    logoStyle: 'atlas',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Aïn Sebaa · P3000 · Sidi Bernous',
      ar: 'عين السبع · P3000 · سيدي بورنو',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Votre agence de quartier à Aïn Sebaa — note 4,5★',
      ar: 'وكالتكم الحيوية في عين السبع — تقييم 4.5★',
    },
    description: {
      fr: 'Agence immobilière de proximité à Aïn Sebaa : ventes, locations, terrains et accompagnement notarial pour les familles de la rive est.',
      ar: 'وكالة عقارية قريبة في عين السبع: مبيعات وكراء وأبقعة ومرافقة توثيقية لعائلات الضفة الشرقية.',
    },
    colors: {
      primary: '#9C4221',
      primaryText: '#FFF9F2',
      secondary: '#FBF3EA',
      surface: '#FFFFFF',
      surfaceMuted: '#F6ECE2',
      accent: '#F2C94C',
      accentText: '#3A2A10',
      text: '#2C1D15',
      textMuted: '#6E5A4C',
      border: '#E8DACA',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    heroImageAlt: {
      fr: 'Villa et jardin proposés par l’agence immobilière Aïn Sebaa',
      ar: 'فيلا وحديقة تعرضهما الوكالة العقارية لعين السبع',
    },
    heroHeadline: {
      fr: 'Aïn Sebaa,',
      ar: 'عين السبع،',
    },
    heroHeadlineAccent: {
      fr: 'notre terrain de jeu.',
      ar: 'ميدان عملنا.',
    },
    heroDescription: {
      fr: 'Vente, achat, location et terrains : l’agence immobilière Aïn Sebaa connaît chaque rue du secteur et vous accompagne jusqu’à la signature.',
      ar: 'بيع وشراء وكراء وأبقعة: الوكالة العقارية لعين السبع تعرف كل شارع في المنطقة وترافقكم إلى غاية التوقيع.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 699-647016',
    whatsapp: '+212 699-647016',
    email: 'contact@ainsebaa-demo.elarque.ma',
    address: {
      fr: 'P3000, Casablanca 20580, Aïn Sebaa',
      ar: 'P3000، الدار البيضاء 20580، عين السبع',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 20h00',
      ar: 'الإثنين – السبت: 09:00 – 20:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Agence Immobilière Aïn Sebaa · P3000',
        ar: 'الوكالة العقارية لعين السبع · P3000',
      },
      headline: {
        fr: 'Une agence de quartier, une connaissance de rue.',
        ar: 'وكالة حيّية، ومعرفة شارع بشارع.',
      },
      lead: {
        fr: 'Nous vivons dans le secteur que nous vendons : c’est notre plus grand atout.',
        ar: 'نعيش في المنطقة التي نبيعها: هذا أكبر ميزاتنا.',
      },
      body: {
        fr: 'De la Route de Rabat aux terrains P3000, l’agence immobilière Aïn Sebaa accompagne les familles acheteurs, vendeurs et locataires avec une note de 4,5★. Estimation gratuite, dossiers vérifiés et coordination notariale : un service simple, honnête et efficace.',
        ar: 'من طريق الرباط إلى أبقعة P3000، ترافق الوكالة العقارية لعين السبع العائلات المشترين والبائعين والمستأجريين بتقييم 4.5★. تقييم مجاني وملفات مدققة وتنسيق توثيقي: خدمة بسيطة وصادقة وفعالة.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Découvrir nos services',
        ar: 'اكتشفوا خدماتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Vente, location et terrains à Aïn Sebaa et alentours.',
      ar: 'بيع وكراء وأبقعة في عين السبع وضواحيها.',
    },
    categories: [
      {
        id: 'ainsebaa-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & T1',
          ar: 'شقق وT1',
        },
        subtitle: {
          fr: 'Aïn Sebaa & alentours',
          ar: 'عين السبع وضواحيها',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vente & location',
          ar: 'بيع وكراء',
        },
      },
      {
        id: 'ainsebaa-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas',
          ar: 'فيلات',
        },
        subtitle: {
          fr: 'Sidi Bernous & Aïn Sebaa',
          ar: 'سيدي بورنو وعين السبع',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Jardins & piscines',
          ar: 'حدائق ومسابح',
        },
      },
      {
        id: 'ainsebaa-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Duplex',
          ar: 'منازل ودوبلكس',
        },
        subtitle: {
          fr: 'Triangle d’Or & P3000',
          ar: 'المثلث الذهبي وP3000',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Prêts à habiter',
          ar: 'جاهزة للسكن',
        },
      },
      {
        id: 'ainsebaa-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous nos biens',
          ar: 'كل عقاراتنا',
        },
        subtitle: {
          fr: 'Vente, achat, location & terrain',
          ar: 'بيع وشراء وكراء وبقطعة',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens en démo',
          ar: '6 عقارات تجريبية',
        },
      },
    ],
    signatureTitle: {
      fr: 'Nos biens à la une',
      ar: 'عقاراتنا البارزة',
    },
    signatureSubtitle: {
      fr: 'La sélection du moment à Aïn Sebaa et ses environs.',
      ar: 'اختيار اللحظة في عين السبع وضواحيها.',
    },
    signatureSlugs: [
      'appartement-t3-vente-ain-sebaa',
      'villa-vente-sidi-bernous',
      'terrain-constructible-p3000',
    ],
    about: {
      title: {
        fr: 'Une agence enracinée dans la vie du quartier',
        ar: 'وكالة متجذرة في حياة الحي',
      },
      lead: {
        fr: 'L’agence immobilière Aïn Sebaa est le point de rendez-vous des familles de la rive est pour tout projet immobilier.',
        ar: 'الوكالة العقارية لعين السبع هي نقطة لقاء عائلات الضفة الشرقية لكل مشروع عقاري.',
      },
      body: {
        fr: 'Nous connaissons les immeubles P3000, les maisons de Sidi Bernous et les résidences neuves de la Route de Rabat — leurs forces, leurs défauts et leurs prix réels. Cette connaissance nous permet d’orienter vers le bon bien, au bon moment, avec un dossier notarial préparé sans mauvaise surprise.',
        ar: 'نعرف عمارات P3000 ومنازل سيدي بورنو وإقامات طريق الرباط الجديدة — نقاط قوتها وحدودها وقيمها الحقيقية. هذه المعرفة تسمح بتوجيه العقار الصحيح في الوقت المناسب، بملف توثيقي معدّ بلا مفاجآت.',
      },
      values: {
        fr: [
          'Note 4,5★ sur 19 avis (réel)',
          'Estimation gratuite et sans engagement',
          'Accompagnement notarial de A à Z',
        ],
        ar: [
          'تقييم 4.5★ من 19 تقييماً (فعلي)',
          'تقييم مجاني ودون التزام',
          'مرافقة توثيقية من الألف إلى الياء',
        ],
      },
      stats: [
        {
          value: '4,5★',
          label: {
            fr: 'Note Google (réel)',
            ar: 'تقييم جوجل (فعلي)',
          },
        },
        {
          value: '19',
          label: {
            fr: 'Avis clients (réel)',
            ar: 'تقييم عميل (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Aïn Sebaa',
      ar: 'منهجية عين السبع',
    },
    advantagesSubtitle: {
      fr: 'Un service de proximité, honnête et efficace.',
      ar: 'خدمة قريبة وصادقة وفعالة.',
    },
    advantages: [
      {
        id: 'proximite',
        icon: 'compass',
        title: {
          fr: 'Proximité réelle',
          ar: 'قرب حقيقي',
        },
        description: {
          fr: 'Une agence dans le quartier : joignable, disponible et présente aux visites.',
          ar: 'وكالة في الحي: متاحة ومجيبة وحاضرة في الزيارات.',
        },
      },
      {
        id: 'estimation',
        icon: 'landmark',
        title: {
          fr: 'Estimation gratuite',
          ar: 'تقييم مجاني',
        },
        description: {
          fr: 'Une estimation argumentée par les ventes comparables du secteur, sans engagement.',
          ar: 'تقييم مبرر بمبيعات المنطقة المماثلة دون التزام.',
        },
      },
      {
        id: 'terrain',
        icon: 'key',
        title: {
          fr: 'Terrains & neuf',
          ar: 'أبقعة وجديد',
        },
        description: {
          fr: 'Une expertise particulière sur les terrains P3000 et les programmes neufs du secteur.',
          ar: 'خبرة خاصة بأبقعة P3000 ومشاريع المنطقة الجديدة.',
        },
      },
      {
        id: 'notaire',
        icon: 'shield',
        title: {
          fr: 'Suivi notarial',
          ar: 'متابعة توثيقية',
        },
        description: {
          fr: 'Dossiers vérifiés et coordination avec les études notariales jusqu’à la signature.',
          ar: 'ملفات مدققة وتنسيق مع مكاتب التوثيق إلى غاية التوقيع.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Rive est',
        ar: 'أسلوب الحياة · الضفة الشرقية',
      },
      headline: {
        fr: 'Aïn Sebaa, Sidi Bernous, P3000 : la vie de quartier.',
        ar: 'عين السبع وسيدي بورنو وP3000: الحياة الحيوية.',
      },
      lead: {
        fr: 'Des marchés aux écoles, des transports aux commerces : tout ce qu’il faut pour une vie familiale pratique.',
        ar: 'من الأسواق إلى المدارس، من النقل إلى المحلات: كل ما يلزم لحياة عائلية عملية.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      highlights: [
        {
          title: {
            fr: 'Route de Rabat',
            ar: 'طريق الرباط',
          },
          description: {
            fr: 'Commerces, banques, cliniques et transports en commun sur tout l’axe.',
            ar: 'محلات وبنوك ومراكز طبية ونقل عام على طول المحور.',
          },
        },
        {
          title: {
            fr: 'P3000',
            ar: 'P3000',
          },
          description: {
            fr: 'Secteur résidentiel en développement, idéal familles et primo-accédants.',
            ar: 'منطقة سكنية في تطور، مثالية للعائلات وأصحاب أول سكن.',
          },
        },
        {
          title: {
            fr: 'Sidi Bernous',
            ar: 'سيدي بورنو',
          },
          description: {
            fr: 'Marchés, écoles et vie communautaire à deux pas.',
            ar: 'أسواق ومدارس وحياة مجتمعية على خطوات.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet immobilier',
        ar: 'مشروعكم العقاري',
      },
      headline: {
        fr: 'Quatre étapes, un interlocuteur unique.',
        ar: 'أربع مراحل، مخاطب واحد.',
      },
      lead: {
        fr: 'De l’estimation à la remise des clés, nous restons à vos côtés.',
        ar: 'من التقييم إلى تسليم المفاتيح، نبقى إلى جانبكم.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Nous rencontrer',
            ar: 'لقاء تعارف',
          },
          description: {
            fr: 'En agence ou sur place : nous écoutons votre projet et vos critères.',
            ar: 'بالوكالة أو في المكان: نستمع لمشروعكم ومعاييركم.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Estimer & préparer',
            ar: 'التقييم والإعداد',
          },
          description: {
            fr: 'Estimation gratuite, vérification du dossier et stratégie de publication.',
            ar: 'تقييم مجاني وتدقيق الملف واستراتيجية النشر.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter & décider',
            ar: 'المعاينة والقرار',
          },
          description: {
            fr: 'Visites organisées, conseils honnêtes et offre négociée sereinement.',
            ar: 'زيارات منظمة ونصائح صادقة وعرض متفاوض بهدوء.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Signer & emménager',
            ar: 'التوقيع والانتقال',
          },
          description: {
            fr: 'Acte notarié coordonné par l’agence et remise des clés.',
            ar: 'عقد توثيقي ينسقه الوكالة وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Les familles de la rive est en parlent.',
        ar: 'عائلات الضفة الشرقية تتحدث.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'L’agence a trouvé notre T3 en une semaine et a géré tout le dossier notarial. Une équipe du quartier, vraiment à l’écoute.',
            ar: 'وجدت الوكالة شقتنا في أسبوع وأدركت الملف التوثيقي كاملاً. فريق من الحي، يستمع فعلاً.',
          },
          author: {
            fr: 'Hamza & Naima R. (Clients démo)',
            ar: 'حمزة ونائمة ر. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Achat T3 · Aïn Sebaa',
            ar: 'شراء T3 · عين السبع',
          },
        },
        {
          quote: {
            fr: 'Estimation juste, vente en trois semaines et accompagnement humain du début à la fin. Je recommande sans hésiter.',
            ar: 'تقييم عادل وبيع في ثلاثة أسابيع ومرافقة إنسانية من البداية إلى النهاية. أنصح بلا تردد.',
          },
          author: {
            fr: 'Abdelghani T. (Client démo)',
            ar: 'عبد الغاني ت. (عميل تجريبي)',
          },
          context: {
            fr: 'Vente maison · Sidi Bernous',
            ar: 'بيع منزل · سيدي بورنو',
          },
        },
        {
          quote: {
            fr: 'Nous avons acheté un terrain P3000 avec tous les documents vérifiés. L’agence a coordonné le notaire, tout est allé vite.',
            ar: 'اشترينا بقطعة P3000 بجميع الوثائق المدققة. نسقة الوكالة الموثق وسارت الأمور بسرعة.',
          },
          author: {
            fr: 'Soufiane & Malika K. (Clients démo)',
            ar: 'سفيان و مليكة ك. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Achat terrain · P3000',
            ar: 'شراء بقطعة · P3000',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'À votre service',
        ar: 'في خدمتكم',
      },
      headline: {
        fr: 'Passez nous voir à P3000.',
        ar: 'مرّوا علينا في P3000.',
      },
      description: {
        fr: 'Appelez le 06 99 64 70 16 pour une estimation gratuite ou une visite organisée.',
        ar: 'اتصلوا بالرقم 06 99 64 70 16 لتقدير مجاني أو زيارة منظمة.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: ainsebaaProperties,
  },

  'city-walls': {
    slug: 'city-walls',
    name: 'City Walls Immobilier',
    arabicName: 'سيتي وولز',
    logoStyle: 'city',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Aïn Taoujtate · Corniche · Maârif',
      ar: 'عين الطاجتات · الكورنيش · المعاريف',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Acheter, vendre, louer et faire louer vos biens',
      ar: 'اشتروا وبِعوا واستأجروا وأجّروا عقاراتكم',
    },
    description: {
      fr: 'City Walls est votre lieu de rendez-vous pour acheter, vendre, louer et faire louer vos biens immobiliers à Casablanca — note 5,0★.',
      ar: 'سيتي وولز هو نقطة لقاءكم لبيع وشراء وكراء وإيجار عقاراتكم بالدار البيضاء — تقييم 5.0★.',
    },
    colors: {
      primary: '#23303B',
      primaryText: '#F4F7F9',
      secondary: '#EFF3F6',
      surface: '#FFFFFF',
      surfaceMuted: '#E9EEF2',
      accent: '#6FCF97',
      accentText: '#12241B',
      text: '#141A20',
      textMuted: '#4E5A64',
      border: '#D4DCE3',
    },
    typography: {
      displayFont: '"DM Sans", system-ui, sans-serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
    heroImageAlt: {
      fr: 'Appartement proposé par City Walls Immobilier à Casablanca',
      ar: 'شقة تعرضها سيتي وولز بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'Votre lieu de rendez-vous',
      ar: 'نقطة لقاءكم',
    },
    heroHeadlineAccent: {
      fr: 'immobilier à Casablanca.',
      ar: 'العقارية بالدار البيضاء.',
    },
    heroDescription: {
      fr: 'Acheter, vendre, louer et faire louer : City Walls Immobilier vous accompagne sur tous vos projets, avec une note parfaite de 5,0★ sur Google.',
      ar: 'بيع وشراء وكراء وإيجار: ترافقكم سيتي وولز في كل مشاريعكم، بتقييم مثالي 5.0★ على جوجل.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 669-677864',
    whatsapp: '+212 669-677864',
    email: 'citywallsimmobilier@gmail.com',
    address: {
      fr: 'Étage 5, N°10, 6 Bd Aïn Taoujtate, Casablanca 20050',
      ar: 'الطابق 5، رقم 10، 6 شارع عين الطاجتات، الدار البيضاء 20050',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 19h00',
      ar: 'الإثنين – السبت: 09:00 – 19:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'City Walls Immobilier · Bd Aïn Taoujtate',
        ar: 'سيتي وولز · شارع عين الطاجتات',
      },
      headline: {
        fr: 'Tous vos projets immobiliers, sous un même toit.',
        ar: 'كل مشاريعكم العقارية، تحت سقف واحد.',
      },
      lead: {
        fr: 'Acheter, vendre, louer ou faire louer — nous avons une équipe pour chaque projet.',
        ar: 'اشترِ أو بِع أو استأجر أو أجر — لدينا فريق لكل مشروع.',
      },
      body: {
        fr: 'Avec une note parfaite de 5,0★ sur Google, City Walls s’est imposée comme le rendez-vous des Casablancais du secteur Aïn Taoujtate. Nos agents couvrent la vente résidentielle, la location meublée et la gestion pour propriétaires, avec un suivi de dossier rigoureux jusqu’à la signature.',
        ar: 'بتقييم مثالي 5.0★ على جوجل، رسّخت سيتي وولز نفسها كنقطة لقاء دار البيزينيين بمنطقة عين الطاجتات. تغطي وكلاؤنا البيع السكني والكراء المفروش والتدبير لأصحاب العقارات، بمتابعة دقيقة للملف إلى غاية التوقيع.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      ctaLabel: {
        fr: 'Découvrir nos services',
        ar: 'اكتشفوا خدماتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Filtrez par typologie — vente et location.',
      ar: 'صفّوا حسب النوع — بيع وكراء.',
    },
    categories: [
      {
        id: 'citywalls-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Studios',
          ar: 'شقق واستوديوهات',
        },
        subtitle: {
          fr: 'Aïn Taoujtate & centre',
          ar: 'عين الطاجتات والوسط',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vente & meublé',
          ar: 'بيع ومفروش',
        },
      },
      {
        id: 'citywalls-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas & Penthouses',
          ar: 'فيلات وبنتهاوس',
        },
        subtitle: {
          fr: 'Maârif & Corniche',
          ar: 'المعاريف والكورنيش',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Standing & vue mer',
          ar: 'رقي وإطلالة بحرية',
        },
      },
      {
        id: 'citywalls-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Duplex',
          ar: 'منازل ودوبلكس',
        },
        subtitle: {
          fr: 'Aïn Taoujtate & alentours',
          ar: 'عين الطاجتات وضواحيها',
        },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: {
          fr: 'Titres vérifiés',
          ar: 'رسوم مدققة',
        },
      },
      {
        id: 'citywalls-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous les biens',
          ar: 'كل العقارات',
        },
        subtitle: {
          fr: 'Acheter, vendre, louer, faire louer',
          ar: 'اشترِ وبِع واستأجر وأجّر',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens vérifiés',
          ar: '6 عقارات مدققة',
        },
      },
    ],
    signatureTitle: {
      fr: 'Sélection City Walls',
      ar: 'اختيار سيتي وولز',
    },
    signatureSubtitle: {
      fr: 'Trois biens notables disponibles à la visite.',
      ar: 'ثلاثة عقارات بارزة متاحة للزيارة.',
    },
    signatureSlugs: [
      'appartement-t3-ain-taoujtate',
      'villa-vente-maarif-city-walls',
      'penthouse-location-corniche',
    ],
    about: {
      title: {
        fr: 'La note parfaite de la rive est',
        ar: 'التقييم المثالي للضفة الشرقية',
      },
      lead: {
        fr: '5,0★ sur Google : la confiance de nos clients est notre meilleure référence.',
        ar: '5.0★ على جوجل: ثقة عملائنا أفضل مرجع لنا.',
      },
      body: {
        fr: 'City Walls a bâti sa réputation sur trois promesses : des biens conformes à la description, des réponses rapides et un dossier suivi jusqu’au bout. Que vous vendiez votre appartement, cherchiez une location meublée ou confiez un bien en gestion, la même équipe vous accompagne avec transparence.',
        ar: 'بنت سيتي وولز سمعتها على ثلاث وعود: عقارات مطابقة للوصف وردود سريعة وملف متابع إلى النهاية. سواء بعتم شقتكم أو بحثتم عن كراء مفروش أو سلّمتكم عقاراً للتدبير، نفس الفريق يرافقكم بشفافية.',
      },
      values: {
        fr: [
          'Note 5,0★ sur 7 avis (réel)',
          'Biens conformes à la description',
          'Vente, location & gestion locative',
        ],
        ar: [
          'تقييم 5.0★ من 7 تقييمات (فعلي)',
          'عقارات مطابقة للوصف',
          'بيع وكراء وتدبير كرائي',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: {
            fr: 'Note Google (réel)',
            ar: 'تقييم جوجل (فعلي)',
          },
        },
        {
          value: '3,6K',
          label: {
            fr: 'Abonnés sociaux (réel)',
            ar: 'متابعون (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode City Walls',
      ar: 'منهجية سيتي وولز',
    },
    advantagesSubtitle: {
      fr: 'Quatre raisons de nous confier votre projet.',
      ar: 'أربع أسباب لتسليمنا مشروعكم.',
    },
    advantages: [
      {
        id: 'vente',
        icon: 'compass',
        title: {
          fr: 'Acheter & vendre',
          ar: 'الشراء والبيع',
        },
        description: {
          fr: 'Estimation gratuite, mise en valeur soignée et négociation dans votre intérêt.',
          ar: 'تقييم مجاني وعرض متقن وتفاوض لمصلحتكم.',
        },
      },
      {
        id: 'location',
        icon: 'key',
        title: {
          fr: 'Louer & faire louer',
          ar: 'الكراء والإيجار',
        },
        description: {
          fr: 'Location meublée ou nue, sélection de locataires et baux sécurisés.',
          ar: 'كراء مفروش أو خام واختيار مستأجرين وعقود آمنة.',
        },
      },
      {
        id: 'note',
        icon: 'landmark',
        title: {
          fr: 'Note 5,0★',
          ar: 'تقييم 5.0★',
        },
        description: {
          fr: 'Sept avis sans une seule étoile en moins : la satisfaction client est mesurable.',
          ar: 'سبعة تقييمات بلا نجمة ناقصة واحدة: رضا العميل قابل للقياس.',
        },
      },
      {
        id: 'gestion',
        icon: 'shield',
        title: {
          fr: 'Gestion pour propriétaires',
          ar: 'تدبير لأصحاب العقارات',
        },
        description: {
          fr: 'Confiez votre bien, nous nous occupons des locataires, des loyers et de l’entretien.',
          ar: 'سلّموا عقاركم ونتولى المستأجرين والإيجارات والصيانة.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Aïn Taoujtate',
        ar: 'أسلوب الحياة · عين الطاجتات',
      },
      headline: {
        fr: 'Au croisement d’Ain Diab et du Maârif.',
        ar: 'عند ملتقى عين الذئاب والمعاريف.',
      },
      lead: {
        fr: 'Le meilleur des deux mondes : la proximité de la corniche et l’effervescence du centre, avec tous les services à portée.',
        ar: 'أفضل عالمين: قرب الكورنيش وحيوية الوسط، مع كل الخدمات في المتناول.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: {
            fr: 'Bd Aïn Taoujtate',
            ar: 'شارع عين الطاجتات',
          },
          description: {
            fr: 'Artère résidentielle animée, commerces et transports au quotidien.',
            ar: 'شريان سكني نشط، محلات ونقل يومياً.',
          },
        },
        {
          title: {
            fr: 'Corniche & Ain Diab',
            ar: 'الكورنيش وعين الذئاب',
          },
          description: {
            fr: 'Plages, restaurants et complexes sportifs à quelques minutes.',
            ar: 'شواطئ ومطاعم ومجمعات رياضية على بعد دقائق.',
          },
        },
        {
          title: {
            fr: 'Maârif',
            ar: 'المعاريف',
          },
          description: {
            fr: 'Écoles prestigieuses, cliniques et grandes artères du commerce.',
            ar: 'مدارس فاخرة ومراكز طبية وشوارع تجارية كبرى.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Travailler avec nous',
        ar: 'العمل معنا',
      },
      headline: {
        fr: 'Un parcours simple pour chaque projet.',
        ar: 'مسار بسيط لكل مشروع.',
      },
      lead: {
        fr: 'Vendre, acheter ou louer : la même exigence de service.',
        ar: 'البيع أو الشراء أو الكراء: نفس جودة الخدمة.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Nous contacter',
            ar: 'التواصل معنا',
          },
          description: {
            fr: 'Par téléphone, WhatsApp ou en agence Bd Aïn Taoujtate — réponse rapide garantie.',
            ar: 'بالهاتف أو واتساب أو بالوكالة بشارع عين الطاجتات — رد سريع مضمون.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Définir le projet',
            ar: 'تحديد المشروع',
          },
          description: {
            fr: 'Estimation gratuite pour vendre, cahier des charges précis pour chercher.',
            ar: 'تقييم مجاني للبيع ومواصفات دقيقة للبحث.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter & valider',
            ar: 'المعاينة والاعتماد',
          },
          description: {
            fr: 'Visites sur biens réels, conseils honnêtes et offre négociée.',
            ar: 'زيارات على عقارات حقيقية ونصائح صادقة وعرض متفاوض.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Signer & suivre',
            ar: 'التوقيع والمتابعة',
          },
          description: {
            fr: 'Acte ou bail signé, état des lieux et suivi post-transaction.',
            ar: 'عقد أو بيعة موقّعة ومحاضر ومتابعة بعد المعاملة.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Avis clients',
        ar: 'تقييمات العملاء',
      },
      headline: {
        fr: '5,0★ — aucune étoile en moins.',
        ar: '5.0★ — بلا نجمة ناقصة.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Vente de notre appartement en deux semaines, au prix demandé. Description fidèle, visites sérieuses, zéro mauvaise surprise.',
            ar: 'بيع شقتنا في أسبوعين بالسعر المطلوب. وصف دقيق وزيارات جادة وصفر مفاجآت.',
          },
          author: {
            fr: 'Meryem & Anas L. (Clients démo)',
            ar: 'مريم وأنس ل. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Vente T3 · Aïn Taoujtate',
            ar: 'بيع T3 · عين الطاجتات',
          },
        },
        {
          quote: {
            fr: 'Trouvé un T2 meublé en quatre jours, état des lieux impeccable et suivi après l’emménagement. Équipe au top.',
            ar: 'وجدنا T2 مفروشة في أربعة أيام ومحاضر مثالية ومتابعة بعد الانتقال. فريق في القمة.',
          },
          author: {
            fr: 'Ilyas B. (Client démo)',
            ar: 'إلياس ب. (عميل تجريبي)',
          },
          context: {
            fr: 'Location meublée · Corniche',
            ar: 'كراء مفروش · الكورنيش',
          },
        },
        {
          quote: {
            fr: 'J’ai confié mon villa en gestion : loyers versés à temps, locataire sélectionné, entretien coordonné. Je n’ai plus à m’en occuper.',
            ar: 'سلّمت فيلاي للتدبير: إيجارات في وقتها ومستأجر مختار وصيانة منسقة. لم أعد أهتم بالأمر.',
          },
          author: {
            fr: 'Hicham P. (Client démo)',
            ar: 'هشام ب. (عميل تجريبي)',
          },
          context: {
            fr: 'Gestion locative · Maârif',
            ar: 'تدبير كرائي · المعاريف',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Réponse rapide',
        ar: 'رد سريع',
      },
      headline: {
        fr: 'Un projet immobilier ? Écrivez-nous.',
        ar: 'مشروع عقاري؟ راسلونا.',
      },
      description: {
        fr: 'Appelez le 06 69 67 78 64 ou citywallsimmobilier@gmail.com — nous répondons vite.',
        ar: 'اتصلوا بالرقم 06 69 67 78 64 أو citywallsimmobilier@gmail.com — نرد بسرعة.',
      },
      image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    },
    properties: citywallsProperties,
  },

  hasna: {
    slug: 'hasna',
    name: 'Agence Immo Hasna',
    arabicName: 'وكالة عقارية هسناء',
    logoStyle: 'prestige',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Aïn Sebaa · Bd Ali Yaâta · Sidi Bernous',
      ar: 'عين السبع · شارع علي يعتة · سيدي بورنو',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Spécialiste en immobilier — Aïn Sebaa & alentours',
      ar: 'متخصصة في العقار — عين السبع وضواحيها',
    },
    description: {
      fr: 'Agence Immo Hasna, spécialiste en immobilier à Aïn Sebaa : ventes résidentielles, locations et accompagnement notarial complet.',
      ar: 'وكالة عقارية هسناء، متخصصة في العقار بعين السبع: مبيعات سكنية وكراء ومرافقة توثيقية كاملة.',
    },
    colors: {
      primary: '#4C2A6A',
      primaryText: '#FAF6FD',
      secondary: '#F4EFF8',
      surface: '#FFFFFF',
      surfaceMuted: '#EFE9F4',
      accent: '#E9A178',
      accentText: '#33180F',
      text: '#1F1726',
      textMuted: '#5C5168',
      border: '#DFD5E8',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
    heroImageAlt: {
      fr: 'Villa avec bassin proposée par Agence Immo Hasna à Casablanca',
      ar: 'فيلا بحوض تعرضها وكالة عقارية هسناء بالدار البيضاء',
    },
    heroHeadline: {
      fr: 'Votre spécialiste',
      ar: 'متخصصتكم',
    },
    heroHeadlineAccent: {
      fr: 'en immobilier.',
      ar: 'في العقار.',
    },
    heroDescription: {
      fr: 'Agence Immo Hasna vous accompagne à Aïn Sebaa et ses environs : vente résidentielle, location, terrains et suivi notarial — de la première visite à la remise des clés.',
      ar: 'ترافقكم وكالة عقارية هسناء في عين السبع وضواحيها: بيع سكني وكراء وأبقعة ومتابعة توثيقية — من أول زيارة إلى تسليم المفاتيح.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 661-167468',
    whatsapp: '+212 661-167468',
    email: 'hasna.immo@gmail.com',
    address: {
      fr: 'Résidence Al Amane, Gp 26 Imm 208 N°13, Aïn Sebaa, Casablanca (Bd Ali Yaâta, Casablanca 20250)',
      ar: 'إقامة الأمان، المجموعة 26 عمارة 208 رقم 13، عين السبع، الدار البيضاء (شارع علي يعتة، الدار البيضاء 20250)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 19h30',
      ar: 'الإثنين – السبت: 09:00 – 19:30',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Agence Immo Hasna · Aïn Sebaa',
        ar: 'وكالة عقارية هسناء · عين السبع',
      },
      headline: {
        fr: 'L’immobilier avec attention, projet après projet.',
        ar: 'العقار باهتمام، مشروع بعد مشروع.',
      },
      lead: {
        fr: 'Une agence à taille humaine qui traite chaque dossier comme si c’était le seul.',
        ar: 'وكالة بحجم إنساني تعامل كل ملف وكأنه الوحيد.',
      },
      body: {
        fr: 'Basée à la Résidence Al Amane d’Aïn Sebaa, Agence Immo Hasna spécialiste en immobilier couvre les ventes résidentielles, les locations et les terrains du secteur Bd Ali Yaâta. Nous préparons chaque dossier avec soin, coordonnons le notaire et restons joignables après la signature — votre projet mérite une écoute continue.',
        ar: 'من مقرها بإقامة الأمان بعين السبع، تغطي وكالة عقارية هسناء المتخصصة في العقار المبيعات السكنية والكراء وأبقعة منطقة شارع علي يعتة. نُعدّ كل ملف بعناية وننسق الموثق ونبقى متاحين بعد التوقيع — مشروعكم يستحق استماعاً مستمراً.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Découvrir nos services',
        ar: 'اكتشفوا خدماتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Vente et location à Aïn Sebaa et alentours.',
      ar: 'بيع وكراء في عين السبع وضواحيها.',
    },
    categories: [
      {
        id: 'hasna-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Penthouses',
          ar: 'شقق وبنتهاوس',
        },
        subtitle: {
          fr: 'Aïn Sebaa & Résidence Al Amane',
          ar: 'عين السبع وإقامة الأمان',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vente & location',
          ar: 'بيع وكراء',
        },
      },
      {
        id: 'hasna-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas',
          ar: 'فيلات',
        },
        subtitle: {
          fr: 'Bd Ali Yaâta & Aïn Sebaa',
          ar: 'شارع علي يعتة وعين السبع',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Jardins & piscines',
          ar: 'حدائق ومسابح',
        },
      },
      {
        id: 'hasna-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons',
          ar: 'منازل',
        },
        subtitle: {
          fr: 'Sidi Bernous',
          ar: 'سيدي بورنو',
        },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: {
          fr: 'Dépendances & jardins',
          ar: 'ملحقات وحدائق',
        },
      },
      {
        id: 'hasna-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous nos biens',
          ar: 'كل عقاراتنا',
        },
        subtitle: {
          fr: 'Spécialiste immobilier · Aïn Sebaa',
          ar: 'متخصصة عقارية · عين السبع',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens en démo',
          ar: '6 عقارات تجريبية',
        },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Hasna',
      ar: 'اختيار هسناء',
    },
    signatureSubtitle: {
      fr: 'Trois biens phares du moment.',
      ar: 'ثلاثة عقارات بارزة حالياً.',
    },
    signatureSlugs: [
      'appartement-t3-residence-al-amane',
      'villa-vente-bd-ali-yaata',
      'penthouse-vente-ain-sebaa',
    ],
    about: {
      title: {
        fr: 'Une spécialiste du secteur Aïn Sebaa',
        ar: 'متخصصة في منطقة عين السبع',
      },
      lead: {
        fr: 'Agence Immo Hasna accompagne les familles et investisseurs de la rive est avec une note de 4,5★.',
        ar: 'ترافق وكالة عقارية هسناء العائلات والمستثمرين في الضفة الشرقية بتقييم 4.5★.',
      },
      body: {
        fr: 'De la Résidence Al Amane aux maisons de Sidi Bernous, nous connaissons chaque résidence, chaque rue et chaque valeur du secteur. Notre force : un accompagnement personnalisé, des dossiers préparés avec soin et une disponibilité qui continue après la signature.',
        ar: 'من إقامة الأمان إلى منازل سيدي بورنو، نعرف كل إقامة وكل شارع وكل قيمة في المنطقة. قوتنا: مرافقة شخصية وملفات معدّة بعناية وتوفر يستمر بعد التوقيع.',
      },
      values: {
        fr: [
          'Note 4,5★ sur Google (réel)',
          'Accompagnement personnalisé',
          'Suivi notarial et après-vente',
        ],
        ar: [
          'تقييم 4.5★ على جوجل (فعلي)',
          'مرافقة شخصية',
          'متابعة توثيقية وما بعد البيع',
        ],
      },
      stats: [
        {
          value: '4,5★',
          label: {
            fr: 'Note Google (réel)',
            ar: 'تقييم جوجل (فعلي)',
          },
        },
        {
          value: '24/7',
          label: {
            fr: 'Joignable par WhatsApp (réel)',
            ar: 'متاحة عبر واتساب (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Hasna',
      ar: 'منهجية هسناء',
    },
    advantagesSubtitle: {
      fr: 'Un accompagnement attentif à chaque étape.',
      ar: 'مرافقة مهتمة في كل خطوة.',
    },
    advantages: [
      {
        id: 'ecoute',
        icon: 'compass',
        title: {
          fr: 'Écoute personnalisée',
          ar: 'استماع شخصي',
        },
        description: {
          fr: 'Un seul interlocuteur pour tout votre projet, disponible par téléphone et WhatsApp.',
          ar: 'مخاطب واحد لكل مشروعكم، متاح عبر الهاتف والواتساب.',
        },
      },
      {
        id: 'vente',
        icon: 'landmark',
        title: {
          fr: 'Vente & achat',
          ar: 'البيع والشراء',
        },
        description: {
          fr: 'Estimation gratuite, dossiers vérifiés et négociation menée avec soin.',
          ar: 'تقييم مجاني وملفات مدققة وتفاوض مُدارة بعناية.',
        },
      },
      {
        id: 'gestion',
        icon: 'key',
        title: {
          fr: 'Location & gestion',
          ar: 'الكراء والتدبير',
        },
        description: {
          fr: 'Sélection de locataires, baux, encaissements et suivi des interventions.',
          ar: 'اختيار المستأجرين والعقود والتحصيل ومتابعة التدخلات.',
        },
      },
      {
        id: 'suivi',
        icon: 'shield',
        title: {
          fr: 'Suivi après signature',
          ar: 'متابعة بعد التوقيع',
        },
        description: {
          fr: 'Nous restons joignables après la remise des clés : garanties et éventuelles démarches.',
          ar: 'نبقى متاحين بعد تسليم المفاتيح: ضمانات وإجراءات محتملة.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Bd Ali Yaâta',
        ar: 'أسلوب الحياة · شارع علي يعتة',
      },
      headline: {
        fr: 'Le quotidien familial au cœur de la rive est.',
        ar: 'الحياة العائلية في قلب الضفة الشرقية.',
      },
      lead: {
        fr: 'Marchés, écoles, transports et espaces verts : Aïn Sebaa offre un cadre de vie pratique et chaleureux.',
        ar: 'أسواق ومدارس ونقل ومساحات خضراء: توفر عين السبع محيطاً عملياً ودافئاً.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      highlights: [
        {
          title: {
            fr: 'Résidence Al Amane',
            ar: 'إقامة الأمان',
          },
          description: {
            fr: 'Résidence familiale avec commerces et services à proximité immédiate.',
            ar: 'إقامة عائلية بمحلات وخدمات على بعد خطوات.',
          },
        },
        {
          title: {
            fr: 'Bd Ali Yaâta',
            ar: 'شارع علي يعتة',
          },
          description: {
            fr: 'Artère calme et résidentielle, écoles et marchés à portée.',
            ar: 'شريان هادئ وسكني ومدارس وأسواق في المتناول.',
          },
        },
        {
          title: {
            fr: 'Sidi Bernous',
            ar: 'سيدي بورنو',
          },
          description: {
            fr: 'Vie de quartier authentique et accès rapide à la Route de Rabat.',
            ar: 'حياة حي أصيلة ووصول سريع لطريق الرباط.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Hasna',
        ar: 'مشروعكم مع هسناء',
      },
      headline: {
        fr: 'Un accompagnement simple et humain.',
        ar: 'مرافقة بسيطة وإنسانية.',
      },
      lead: {
        fr: 'Quatre étapes, une équipe attentive à vos côtés.',
        ar: 'أربع مراحل وفريق مهتم إلى جانبكم.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Prendre contact',
            ar: 'التواصل',
          },
          description: {
            fr: 'Appelez le 06 61 16 74 68 ou écrivez-nous : nous répondons rapidement.',
            ar: 'اتصلوا بالرقم 06 61 16 74 68 أو راسلونا: نرد بسرعة.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Présenter le projet',
            ar: 'عرض المشروع',
          },
          description: {
            fr: 'Vente, achat ou location : nous cadrons ensemble vos critères et votre budget.',
            ar: 'بيع أو شراء أو كراء: نحدد معاً معاييركم وميزانيتكم.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter & choisir',
            ar: 'المعاينة والاختيار',
          },
          description: {
            fr: 'Visites organisées sur les biens correspondant réellement à votre recherche.',
            ar: 'زيارات منظمة على عقارات تطابق بحثكم فعلاً.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Concrétiser',
            ar: 'التوصيل',
          },
          description: {
            fr: 'Dossier notarial préparé, signature et remise des clés avec suivi.',
            ar: 'ملف توثيقي معدّ وتوقيع وتسليم مفاتيح مع متابعة.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des clients suivis, même après les clés.',
        ar: 'عملاء متابعون، حتى بعد المفاتيح.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Hasna a trouvé notre appartement Al Amane très vite et a préparé chaque pièce du dossier. Un accompagnement rassurant du début à la fin.',
            ar: 'وجدت هسناء شقتنا بأمان بسرعة وأعدّت كل وثيقة في الملف. مرافقة مطمئنة من البداية إلى النهاية.',
          },
          author: {
            fr: 'Amine & Salma H. (Clients démo)',
            ar: 'أمين وسالمة ح. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Achat T3 · Résidence Al Amane',
            ar: 'شراء T3 · إقامة الأمان',
          },
        },
        {
          quote: {
            fr: 'La villa Bd Ali Yaâta vendue au bon prix, avec un notaire coordonné par l’agence. Je suis resté informé à chaque étape.',
            ar: 'بيعت فيلا شارع علي يعتة بالسعر المناسب مع موثق تنسقه الوكالة. ظلت مطلعاً في كل خطوة.',
          },
          author: {
            fr: 'Driss O. (Client démo)',
            ar: '드리ص أو. (عميل تجريبي)',
          },
          context: {
            fr: 'Vente villa · Bd Ali Yaâta',
            ar: 'بيع فيلا · شارع علي يعتة',
          },
        },
        {
          quote: {
            fr: 'Réponse WhatsApp même le soir, visites le weekend : une agence vraiment disponible pour les emplois du temps chargés.',
            ar: 'رد على الواتساب حتى في المساء وزيارات في عطلة نهاية الأسبوع: وكالة متاحة فعلاً للجداول المزدحمة.',
          },
          author: {
            fr: 'Meryem A. (Cliente démo)',
            ar: 'مريم أ. (عميلة تجريبية)',
          },
          context: {
            fr: 'Location T2 · Aïn Sebaa',
            ar: 'كراء T2 · عين السبع',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Spécialiste Aïn Sebaa',
        ar: 'متخصصة عين السبع',
      },
      headline: {
        fr: 'Parlons de votre projet immobilier.',
        ar: 'لنتحدث عن مشروعكم العقاري.',
      },
      description: {
        fr: 'Hasna Immo vous répond au 06 61 16 74 68 ou par email à hasna.immo@gmail.com.',
        ar: 'تجيبكم هسناء على الرقم 06 61 16 74 68 أو عبر hasna.immo@gmail.com.',
      },
      image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    },
    properties: hasnaProperties,
  },

  'al-akaria': {
    slug: 'al-akaria',
    name: 'Al Akaria Développement',
    arabicName: 'العقارية للتطوير',
    logoStyle: 'akaria',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Développeur immobilier · Casablanca · Depuis 25 ans',
      ar: 'مطوّر عقاري · الدار البيضاء · منذ 25 سنة',
    },
    city: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Experts en développement immobilier',
      ar: 'خبراء في التطوير العقاري',
    },
    description: {
      fr: 'Bâtisseurs de confiance depuis plus de 25 ans : programmes résidentiels, villas et terrains viabilisés à Casablanca.',
      ar: 'بنّاؤو الثقة منذ أكثر من 25 سنة: مشاريع سكنية وفيلات وأبقعة مهيأة في الدار البيضاء.',
    },
    colors: {
      primary: '#5A1F2B',
      primaryText: '#FBF6F0',
      secondary: '#F6EFE9',
      surface: '#FFFFFF',
      surfaceMuted: '#F1E8E1',
      accent: '#C9A227',
      accentText: '#2B1418',
      text: '#241A1C',
      textMuted: '#6A5A5D',
      border: '#E4D8D2',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    heroImageAlt: {
      fr: 'Résidence contemporaine développée par Al Akaria Développement à Casablanca',
      ar: 'إقامة معاصرة أنجزتها العقارية للتطوير في الدار البيضاء',
    },
    heroHeadline: {
      fr: 'Bâtisseurs de confiance',
      ar: 'بنّاؤو الثقة',
    },
    heroHeadlineAccent: {
      fr: 'depuis plus de 25 ans.',
      ar: 'منذ أكثر من 25 سنة.',
    },
    heroDescription: {
      fr: 'Al Akaria Développement conçoit et livre des programmes résidentiels à Casablanca : appartements de standing, villas en domaine sécurisé et terrains viabilisés, avec un interlocuteur unique du chantier à la remise des clés.',
      ar: 'تنجز العقارية للتطوير مشاريع سكنية بالدار البيضاء: شقق راقية وفيلات في مجمعات مؤمّنة وأبقعة مهيأة، مع مخاطب واحد من الورشة إلى تسليم المفاتيح.',
    },
    heroPrimaryCta: {
      fr: 'Découvrir nos programmes',
      ar: 'اكتشفوا مشاريعنا',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 701 213 055',
    whatsapp: '+212 701 213 055',
    email: 'contact@alakaria-demo.elarque.ma',
    address: {
      fr: 'Boutique Next House, Bd des Clubs, Casablanca 20250',
      ar: 'متجر نيكست هاوس، شارع الأندية، الدار البيضاء 20250',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 18h30 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 18:30 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Al Akaria Développement · Bd des Clubs, Casablanca',
        ar: 'العقارية للتطوير · شارع الأندية، الدار البيضاء',
      },
      headline: {
        fr: 'Experts en développement immobilier, du terrain au programme livré.',
        ar: 'خبراء في التطوير العقاري، من الأرض إلى المشروع المسلَّم.',
      },
      lead: {
        fr: 'Bâtisseurs de confiance depuis plus de 25 ans, nous pilotons chaque opération avec la même exigence : tenir le programme, la qualité et la parole donnée.',
        ar: 'بنّاؤو الثقة منذ أكثر من 25 سنة، ندير كل عملية بنفس المعيار: الالتزام بالبرنامج والجودة والوعد المَعطى.',
      },
      body: {
        fr: 'Implantée à la Boutique Next House du Bd des Clubs, Al Akaria Développement accompagne acquéreurs et familles à travers Casablanca : sélections de terrains, conception, chantier, finitions et livraison. Note de 4,6★ sur Google et une communauté de 39 K fidèles témoignent d’une relation de confiance entretenue année après année.',
        ar: 'من مقرها بمتجر نيكست هاوس بشارع الأندية، ترافق العقارية للتطوير المشترين والعائلات عبر الدار البيضاء: اختيار الأراضي والتصميم والورشة والتشطيبات والتسليم. تقييم 4.6★ على جوجل ومجتمع من 39 ألف متابع يشهدان بعلاقة ثقة تُصان سنة بعد سنة.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      ctaLabel: {
        fr: 'Notre méthode de développement',
        ar: 'منهجية تطويرنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos programmes',
      ar: 'استكشفوا مشاريعنا',
    },
    categoriesSubtitle: {
      fr: 'Appartements, villas, maisons et terrains : filtrez notre portefeuille casablancais.',
      ar: 'شقق وفيلات ومنازل وأبقعة: صفّوا محفظتنا بالدار البيضاء.',
    },
    categories: [
      {
        id: 'akaria-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Penthouses',
          ar: 'شقق وبنتهاوس',
        },
        subtitle: {
          fr: 'Bd des Clubs & Casablanca Finance City',
          ar: 'شارع الأندية والقطب المالي',
        },
        image: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        countLabel: {
          fr: 'Neuf & livré',
          ar: 'جديد ومسلَّم',
        },
      },
      {
        id: 'akaria-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas en domaine',
          ar: 'فيلات في مجمعات',
        },
        subtitle: {
          fr: 'Bouskoura & Dar Bouazza',
          ar: 'بوسكورة ودار بوعزة',
        },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: {
          fr: 'Domaines sécurisés',
          ar: 'مجمعات مؤمّنة',
        },
      },
      {
        id: 'akaria-cat-land',
        filterType: 'land',
        title: {
          fr: 'Maisons & Terrains',
          ar: 'منازل وأبقعة',
        },
        subtitle: {
          fr: 'Gauthier & Dar Bouazza',
          ar: 'غوتيي ودار بوعزة',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Titres vérifiés',
          ar: 'رسوم مدققة',
        },
      },
      {
        id: 'akaria-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tout le portefeuille',
          ar: 'كل المحفظة',
        },
        subtitle: {
          fr: 'Vente & location · Casablanca',
          ar: 'بيع وكراء · الدار البيضاء',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens en démo',
          ar: '6 عقارات تجريبية',
        },
      },
    ],
    signatureTitle: {
      fr: 'Trois adresses Al Akaria',
      ar: 'ثلاثة عناوين من العقارية',
    },
    signatureSubtitle: {
      fr: 'Les programmes du moment, de la résidence neuve au domaine privé.',
      ar: 'مشاريع اللحظة، من الإقامة الجديدة إلى المجمع الخاص.',
    },
    signatureSlugs: [
      'appartement-t3-next-house-clubs',
      'villa-domaine-al-akaria-bouskoura',
      'penthouse-al-akaria-cfc',
    ],
    about: {
      title: {
        fr: 'Bâtisseurs de confiance depuis plus de 25 ans',
        ar: 'بنّاؤو الثقة منذ أكثر من 25 سنة',
      },
      lead: {
        fr: 'Al Akaria Développement est un développeur immobilier casablancais noté 4,6★ par ses clients sur Google.',
        ar: 'العقارية للتطوير مطوّر عقاري بالدار البيضاء حصل على تقييم 4.6★ من عملائه على جوجل.',
      },
      body: {
        fr: 'Depuis plus de vingt-cinq ans, nous concevons et livrons des programmes résidentiels à Casablanca : sélection des terrains, conception, chantier, finitions et remise des clés. Notre boutique du Bd des Clubs reste ouverte six jours sur sept pour écouter les familles, présenter les dossiers techniques et suivre chaque acquisition jusqu’au notaire.',
        ar: 'منذ أكثر من خمس وعشرين سنة، نصمم ونسلّم مشاريع سكنية بالدار البيضاء: اختيار الأراضي والتصميم والورشة والتشطيبات وتسليم المفاتيح. يبقى مكتبنا بشارع الأندية مفتوحاً ستة أيام في الأسبوع لاستماع العائلات وعرض الملفات التقنية ومتابعة كل اقتناء إلى غاية الموثق.',
      },
      values: {
        fr: [
          'Note 4,6★ sur Google · 14 avis (réel)',
          'Bâtisseurs de confiance depuis plus de 25 ans (réel)',
          'Boutique Next House, Bd des Clubs — ouvert jusqu’à 18h30',
        ],
        ar: [
          'تقييم 4.6★ على جوجل · 14 تقييماً (فعلي)',
          'بنّاؤو الثقة منذ أكثر من 25 سنة (فعلي)',
          'متجر نيكست هاوس، شارع الأندية — مفتوح حتى 18:30',
        ],
      },
      stats: [
        {
          value: '4,6★',
          label: {
            fr: 'Note Google · 14 avis (réel)',
            ar: 'تقييم جوجل · 14 تقييماً (فعلي)',
          },
        },
        {
          value: '25+',
          label: {
            fr: 'Années de confiance (réel)',
            ar: 'سنة من الثقة (فعلي)',
          },
        },
        {
          value: '39K',
          label: {
            fr: 'Abonnés Google (réel)',
            ar: 'متابعون على جوجل (فعلي)',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Al Akaria',
      ar: 'منهجية العقارية للتطوير',
    },
    advantagesSubtitle: {
      fr: 'Un développeur unique, du terrain sélectionné à la remise des clés.',
      ar: 'مطوّر واحد، من الأرض المنتقاة إلى تسليم المفاتيح.',
    },
    advantages: [
      {
        id: 'terrain',
        icon: 'compass',
        title: {
          fr: 'Sélection des terrains',
          ar: 'اختيار الأراضي',
        },
        description: {
          fr: 'Emplacement, viabilisation et titre foncier vérifiés avant chaque lancement de programme.',
          ar: 'الموقع والتهيئة والرسم العقاري مدقَّقة قبل إطلاق كل مشروع.',
        },
      },
      {
        id: 'chantier',
        icon: 'shield',
        title: {
          fr: 'Chantier tenu',
          ar: 'ورشة منضبطة',
        },
        description: {
          fr: 'Calendrier de livraison annoncé et suivi, avec des partenaires constructeurs éprouvés.',
          ar: 'جدول تسليم معلن ومتتبع، مع شركاء بناء موثوقين.',
        },
      },
      {
        id: 'qualite',
        icon: 'landmark',
        title: {
          fr: 'Qualité livrée',
          ar: 'جودة التسليم',
        },
        description: {
          fr: 'Finitions contrôlées, prestations décrites au dossier et garanties après livraison.',
          ar: 'تشطيبات مراقبة وتجهيزات موثقة وضمانات بعد التسليم.',
        },
      },
      {
        id: 'suivi',
        icon: 'key',
        title: {
          fr: 'Interlocuteur unique',
          ar: 'مخاطب واحد',
        },
        description: {
          fr: 'Un seul contact du Bd des Clubs jusqu’au notaire, joignable au 0701 213 055.',
          ar: 'مخاطب واحد من شارع الأندية إلى الموثق، متاح على الرقم 0701 213 055.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Casablanca',
        ar: 'أسلوب الحياة · الدار البيضاء',
      },
      headline: {
        fr: 'Du Bd des Clubs aux jardins de Bouskoura.',
        ar: 'من شارع الأندية إلى حدائق بوسكورة.',
      },
      lead: {
        fr: 'Nos programmes s’inscrivent dans les quartiers qui font le quotidien casablancais : commerces du Maârif, calme résidentiel de Gauthier, front de mer de Dar Bouazza et le domaine boisé de Bouskoura.',
        ar: 'تستقر مشاريعنا في الأحياء التي تصنع الحياة اليومية بالدار البيضاء: محلات المعاريف وهدوء غوتيي وواجهة دار بوعزة وضيعات بوسكورة الخضراء.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: {
            fr: 'Bd des Clubs & Maârif',
            ar: 'شارع الأندية والمعاريف',
          },
          description: {
            fr: 'Boutique Next House, écoles, commerces et artères principales à quelques minutes.',
            ar: 'متجر نيكست هاوس ومدارس ومحلات وشوارع رئيسية على بعد دقائق.',
          },
        },
        {
          title: {
            fr: 'Bouskoura & Dar Bouazza',
            ar: 'بوسكورة ودار بوعزة',
          },
          description: {
            fr: 'Domaines fermés, jardins privés, golfs et air pur à vingt minutes de la ville.',
            ar: 'مجمعات مغلقة وحدائق خاصة وملاعب غولف وهواء نقي على بعد عشرين دقيقة.',
          },
        },
        {
          title: {
            fr: 'Casablanca Finance City',
            ar: 'القطب المالي للدار البيضاء',
          },
          description: {
            fr: 'Tours résidentielles face au grand parc, à proximité du centre des affaires.',
            ar: 'أبراج سكنية مقابل الحديقة الكبرى وقرباً من مركز الأعمال.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet Al Akaria',
        ar: 'مشروعكم مع العقارية',
      },
      headline: {
        fr: 'Du premier échange à la remise des clés.',
        ar: 'من أول تواصل إلى تسليم المفاتيح.',
      },
      lead: {
        fr: 'Quatre étapes claires pour bâtir votre projet en confiance.',
        ar: 'أربع مراحل واضحة لبناء مشروعكم بثقة.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Échanger en boutique',
            ar: 'لقاء في المكتب',
          },
          description: {
            fr: 'Rendez-vous à la Boutique Next House, Bd des Clubs, ou appelez le 0701 213 055.',
            ar: 'موعد في متجر نيكست هاوس بشارع الأندية أو اتصلوا بالرقم 0701 213 055.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Choisir votre programme',
            ar: 'اختيار مشروعكم',
          },
          description: {
            fr: 'Appartement neuf, villa en domaine ou terrain : nous cadrons budget, surface et calendrier.',
            ar: 'شق جديدة أو فيلا في مجمع أو بقعة: نحدد الميزانية والمساحة والجدول.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter sur place',
            ar: 'المعاينة الميدانية',
          },
          description: {
            fr: 'Découverte du bien, du chantier et de l’environnement, avec le dossier technique complet.',
            ar: 'معاينة العقار والورشة والمحيط مع الملف التقني الكامل.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Concrétiser & livrer',
            ar: 'الإتمام والتسليم',
          },
          description: {
            fr: 'Réservation, suivi notarial, contrôle des finitions et remise des clés.',
            ar: 'الحجز والمتابعة التوثيقية وضبط التشطيبات وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Une confiance renouvelée, acquisition après acquisition.',
        ar: 'ثقة تتجدد، اقتناء بعد اقتناء.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Nous avons signé notre T3 Next House après une seule visite. Le dossier technique était clair et le suivi du chantier, régulier jusqu’à la remise des clés.',
            ar: 'وقعنا شقتنا T3 في نيكست هاوس بعد زيارة واحدة. كان الملف التقني واضحاً ومتابعة الورشة منتظمة إلى غاية تسليم المفاتيح.',
          },
          author: {
            fr: 'Youssef & Imane R. (Clients démo)',
            ar: 'يوسف وإيمان ر. (عميلان تجريبيان)',
          },
          context: {
            fr: 'Achat T3 · Bd des Clubs',
            ar: 'شراء T3 · شارع الأندية',
          },
        },
        {
          quote: {
            fr: 'La villa de Bouskoura livrée exactement comme présentée : jardin, piscine et finitions. Une équipe joignable même après la signature.',
            ar: 'سُلِّمت فيلا بوسكورة تماماً كما عُرضت: حديقة ومسبح وتشطيبات. فريق متاح حتى بعد التوقيع.',
          },
          author: {
            fr: 'Nabil E. (Client démo)',
            ar: 'نبيل إ. (عميل تجريبي)',
          },
          context: {
            fr: 'Acquisition villa · Bouskoura',
            ar: 'اقتناء فيلا · بوسكورة',
          },
        },
        {
          quote: {
            fr: 'Le titre foncier du terrain de Dar Bouazza a été vérifié rapidement et les études coordonnées par Al Akaria nous ont fait gagner un temps précieux.',
            ar: 'تم التحقق من الرسم العقاري لبقعة دار بوعزة بسرعة وأنسقت معه دراسات أدت لنا وقتاً ثميناً.',
          },
          author: {
            fr: 'Salma B. (Cliente démo)',
            ar: 'سالمة ب. (عميلة تجريبية)',
          },
          context: {
            fr: 'Achat terrain · Dar Bouazza',
            ar: 'شراء بقعة · دار بوعزة',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Boutique Next House · Bd des Clubs',
        ar: 'متجر نيكست هاوس · شارع الأندية',
      },
      headline: {
        fr: 'Parlons de votre projet à Casablanca.',
        ar: 'لنتحدث عن مشروعكم في الدار البيضاء.',
      },
      description: {
        fr: 'Al Akaria Développement vous accueille jusqu’à 18h30 ou vous répond au 0701 213 055.',
        ar: 'ترحب بكم العقارية للتطوير حتى الساعة 18:30 أو تجيبكم على الرقم 0701 213 055.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: alakariaProperties,
  },

  'vip-properties': {
    slug: 'vip-properties',
    name: 'VIP Properties',
    arabicName: 'في بي بروبرتيز',
    logoStyle: 'vip',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Tétouan · Martil · Cabo Negro',
      ar: 'وكالة عقارية · تطوان · مرتيل · كابو نيغرو',
    },
    city: {
      fr: 'Tétouan',
      ar: 'تطوان',
    },
    country: {
      fr: 'Maroc',
      ar: 'المغرب',
    },
    tagline: {
      fr: 'Agence immobilière à Tétouan',
      ar: 'وكالة عقارية بتطوان',
    },
    description: {
      fr: 'VIP Properties accompagne acheteurs, vendeurs et locataires sur Tétouan, Martil, Cabo Negro, M’Diq et Fnidec.',
      ar: 'ترافق VIP Properties المشترين والبائعين والمستأجرين في تطوان ومرتيل وكابو نيغرو ومضيق وفنيدق.',
    },
    colors: {
      primary: '#14484F',
      primaryText: '#F4F9F9',
      secondary: '#EEF5F5',
      surface: '#FFFFFF',
      surfaceMuted: '#E7F0F0',
      accent: '#D98E3B',
      accentText: '#22140A',
      text: '#132225',
      textMuted: '#4E6164',
      border: '#D5E2E2',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
    heroImageAlt: {
      fr: 'Appartement avec vue sur la baie proposé par VIP Properties à Tétouan',
      ar: 'شقة بإطلالة على الخليج تقدمها VIP Properties بتطوان',
    },
    heroHeadline: {
      fr: 'L’immobilier à Tétouan,',
      ar: 'العقار في تطوان،',
    },
    heroHeadlineAccent: {
      fr: 'avec vue sur la baie.',
      ar: 'بإطلالة على الخليج.',
    },
    heroDescription: {
      fr: 'VIP Properties, agence immobilière à Tétouan : appartements vue mer, villas à Cabo Negro, maisons à M’Diq et terrains à Fnidec — de la Médina au front de mer.',
      ar: 'VIP Properties، وكالة عقارية بتطوان: شقق بإطلالة بحرية وفيلات بكابو نيغرو ومنازل بمضيق وأبقعة بفنيدق — من المدينة العتيقة إلى الواجهة البحرية.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 06',
    whatsapp: '+212 6 00 00 00 06',
    email: 'contact@vipproperties-demo.elarque.ma',
    address: {
      fr: 'N 6, appa 6, Av. Abdelkhalek Torres, Tétouan 94000',
      ar: 'رقم 6، شقة 6، شارع عبد الخالق طوروس، تطوان 94000',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 20h00 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 20:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'VIP Properties · Av. Abdelkhalek Torres, Tétouan',
        ar: 'في بي بروبرتيز · شارع عبد الخالق طوروس، تطوان',
      },
      headline: {
        fr: 'Une agence ancrée à Tétouan, tournée vers la baie.',
        ar: 'وكالة متجذرة في تطوان، موجَّهة نحو الخليج.',
      },
      lead: {
        fr: 'De la Médina classée aux résidences de Martil et Cabo Negro, nous connaissons chaque rue, chaque résidence et chaque valeur du Nord.',
        ar: 'من المدينة العتيقة إلى إقامات مرتيل وكابو نيغرو، نعرف كل شارع وكل إقامة وكل قيمة في الشمال.',
      },
      body: {
        fr: 'Installée au N 6 de l’avenue Abdelkhalek Torres, VIP Properties couvre la vente, la location et le conseil foncier sur Tétouan et sa côte : visites organisées, dossiers préparés et coordination notariale jusqu’à la signature. Note de 3,8★ sur Google et 27 avis témoignent d’une relation suivie avec nos clients du Nord.',
        ar: 'من مقرها بالرقم 6 من شارع عبد الخالق طوروس، تغطي VIP Properties البيع والكراء والاستشارات العقارية في تطوان وساحلها: زيارات منظمة وملفات معدّة وتنسيق توثيقي إلى غاية التوقيع. تقييم 3.8★ على جوجل و27 تقييماً يشهدان بعلاقة متابعة مع عملائنا في الشمال.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      ctaLabel: {
        fr: 'Notre secteur, notre méthode',
        ar: 'منطقتنا ومنهجيتنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer par secteur',
      ar: 'استكشاف حسب المنطقة',
    },
    categoriesSubtitle: {
      fr: 'Filtrez nos biens entre Tétouan, la côte et l’arrière-pays.',
      ar: 'صفّوا عقاراتنا بين تطوان والساحل والمناطق الداخلية.',
    },
    categories: [
      {
        id: 'vip-cat-apartments',
        filterType: 'apartment',
        title: {
          fr: 'Appartements & Penthouses',
          ar: 'شقق وبنتهاوس',
        },
        subtitle: {
          fr: 'Martil & Tétouan Centre',
          ar: 'مرتيل ووسط تطوان',
        },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: {
          fr: 'Vue mer & centre',
          ar: 'إطلالة بحرية ووسط المدينة',
        },
      },
      {
        id: 'vip-cat-villas',
        filterType: 'villa',
        title: {
          fr: 'Villas & Domaines',
          ar: 'فيلات ومجمعات',
        },
        subtitle: {
          fr: 'Cabo Negro & M’Diq',
          ar: 'كابو نيغرو ومضيق',
        },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: {
          fr: 'Piscines & jardins',
          ar: 'مسابح وحدائق',
        },
      },
      {
        id: 'vip-cat-houses',
        filterType: 'house',
        title: {
          fr: 'Maisons & Terrains',
          ar: 'منازل وأبقعة',
        },
        subtitle: {
          fr: 'M’Diq & Fnidec',
          ar: 'مضيق وفنيدق',
        },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: {
          fr: 'Familial & constructible',
          ar: 'عائلية وقابلة للبناء',
        },
      },
      {
        id: 'vip-cat-all',
        filterType: 'all',
        title: {
          fr: 'Tous nos biens',
          ar: 'كل عقاراتنا',
        },
        subtitle: {
          fr: 'Vente & location · Tétouan',
          ar: 'بيع وكراء · تطوان',
        },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: {
          fr: '6 biens en démo',
          ar: '6 عقارات تجريبية',
        },
      },
    ],
    signatureTitle: {
      fr: 'Sélection VIP à Tétouan',
      ar: 'اختيار VIP في تطوان',
    },
    signatureSubtitle: {
      fr: 'Trois adresses du moment, de la plage à la Médina.',
      ar: 'ثلاثة عناوين للحظة، من الشاطئ إلى المدينة العتيقة.',
    },
    signatureSlugs: [
      'appartement-mer-martil-vip',
      'villa-cabo-negro-vip',
      'appartement-centre-tetouan-vip',
    ],
    about: {
      title: {
        fr: 'Votre agence immobilière à Tétouan',
        ar: 'وكالتكم العقارية بتطوان',
      },
      lead: {
        fr: 'VIP Properties est notée 3,8★ par 27 clients sur Google et reçue à l’avenue Abdelkhalek Torres.',
        ar: 'تحصل VIP Properties على تقييم 3.8★ من 27 عميلاً على جوجل ويُستقبل بشارع عبد الخالق طوروس.',
      },
      body: {
        fr: 'Notre équipe suit chaque dossier de bout en bout : estimation, mise en valeur du bien, visites, offre, coordination notariale et remise des clés. Spécialistes du marché nordiste, nous travaillons aussi bien avec les familles qu’avec les investisseurs de la côte, à Tétouan comme à Martil, M’Diq et Fnidec.',
        ar: 'يتابع فريقنا كل ملف من البداية إلى النهاية: التقييم وعرض العقار والزيارات والعروض والتنسيق التوثيقي وتسليم المفاتيح. متخصصون في سوق الشمال، نعمل مع العائلات والمستثمرين الساحليين، في تطوان ومرتيل ومضيق وفنيدق.',
      },
      values: {
        fr: [
          'Note 3,8★ sur Google · 27 avis (réel)',
          'Av. Abdelkhalek Torres, Tétouan 94000 (réel)',
          'Ouvert jusqu’à 20h00, six jours sur sept',
        ],
        ar: [
          'تقييم 3.8★ على جوجل · 27 تقييماً (فعلي)',
          'شارع عبد الخالق طوروس، تطوان 94000 (فعلي)',
          'مفتوح حتى الساعة 20:00، ستة أيام في الأسبوع',
        ],
      },
      stats: [
        {
          value: '3,8★',
          label: {
            fr: 'Note Google · 27 avis (réel)',
            ar: 'تقييم جوجل · 27 تقييماً (فعلي)',
          },
        },
        {
          value: '20h',
          label: {
            fr: 'Ouverture jusqu’à (réel)',
            ar: 'الفتح حتى (فعلي)',
          },
        },
        {
          value: '6',
          label: {
            fr: 'Biens en démonstration',
            ar: 'عقارات تجريبية',
          },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode VIP Properties',
      ar: 'منهجية VIP Properties',
    },
    advantagesSubtitle: {
      fr: 'Un accompagnement complet sur le marché de Tétouan et de sa côte.',
      ar: 'مرافقة كاملة في سوق تطوان وساحلها.',
    },
    advantages: [
      {
        id: 'estimation',
        icon: 'compass',
        title: {
          fr: 'Estimation juste',
          ar: 'تقييم دقيق',
        },
        description: {
          fr: 'Analyse des transactions comparables par quartier, étage et vue à Tétouan et Martil.',
          ar: 'تحليل المعاملات المقارنة حسب الحي والطابق والإطلالة في تطوان ومرتيل.',
        },
      },
      {
        id: 'visites',
        icon: 'key',
        title: {
          fr: 'Visites organisées',
          ar: 'زيارات منظمة',
        },
        description: {
          fr: 'Rendez-vous planifiés du lundi au samedi jusqu’à 20h, y compris en fin de journée.',
          ar: 'مواعيد منظمة من الاثنين إلى السبت حتى الساعة 20:00، بما في ذلك في نهاية اليوم.',
        },
      },
      {
        id: 'notaire',
        icon: 'landmark',
        title: {
          fr: 'Suivi notarial',
          ar: 'متابعة توثيقية',
        },
        description: {
          fr: 'Dossiers vérifiés et coordination avec les études notariales de Tétouan jusqu’à l’acte.',
          ar: 'ملفات مدققة وتنسيق مع مكاتب التوثيق بتطوان إلى غاية العقد.',
        },
      },
      {
        id: 'gestion',
        icon: 'shield',
        title: {
          fr: 'Location & gestion',
          ar: 'الكراء والتدبير',
        },
        description: {
          fr: 'Sélection des locataires, baux et encaissements pour les biens de la côte.',
          ar: 'اختيار المستأجرين والعقود والتحصيل لعقارات الساحل.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Tétouan',
        ar: 'أسلوب الحياة · تطوان',
      },
      headline: {
        fr: 'Entre Médina andalouse, plage de Martil et montagnes du Rif.',
        ar: 'بين الأندلسية القديمة وشاطئ مرتيل وجبال الريف.',
      },
      lead: {
        fr: 'Tétouan et sa côte offrent un équilibre rare : patrimoine vivant, stations balnéaires et villages de montagne à quelques minutes.',
        ar: 'توفر تطوان وساحلها توازناً نادراً: تراث حي ومنتجعات ساحلية وقرى جبلية على بعد دقائق.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: {
            fr: 'Martil & la baie',
            ar: 'مرتيل والخليج',
          },
          description: {
            fr: 'Plage surveillée, promenade, cafés et résidences en front de mer.',
            ar: 'شاطئ مراقب وممشى ومطاعم وإقامات على الواجهة البحرية.',
          },
        },
        {
          title: {
            fr: 'Cabo Negro & M’Diq',
            ar: 'كابو نيغرو ومضيق',
          },
          description: {
            fr: 'Domaines privés, golfs et stations balnéaires entre Tétouan et Fnidec.',
            ar: 'ضيعات خاصة وملاعب غولف ومنتجعات بين تطوان وفنيدق.',
          },
        },
        {
          title: {
            fr: 'Médina de Tétouan',
            ar: 'مدينة تطوان العتيقة',
          },
          description: {
            fr: 'Patrimoine mondial UNESCO, artisanat andalou et ruelles historiques.',
            ar: 'تراث عالمي لليونسكو وحرف أندلسية وأزقة تاريخية.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec VIP',
        ar: 'مشروعكم مع VIP',
      },
      headline: {
        fr: 'Un parcours clair, de l’estimation à la signature.',
        ar: 'مسار واضح من التقييم إلى التوقيع.',
      },
      lead: {
        fr: 'Quatre étapes pour vendre, acheter ou louer sereinement à Tétouan.',
        ar: 'أربع مراحل للبيع أو الشراء أو الكراء بثقة في تطوان.',
      },
      steps: [
        {
          number: '01',
          title: {
            fr: 'Nous rencontrer',
            ar: 'لقاء بنا',
          },
          description: {
            fr: 'Au N 6 de l’avenue Abdelkhalek Torres ou par téléphone jusqu’à 20h.',
            ar: 'بالرقم 6 من شارع عبد الخالق طوروس أو عبر الهاتف حتى الساعة 20:00.',
          },
        },
        {
          number: '02',
          title: {
            fr: 'Estimer et préparer',
            ar: 'التقييم والإعداد',
          },
          description: {
            fr: 'Estimation documentée, photos et dossier complet du bien.',
            ar: 'تقييم موثق وصور وملف كامل للعقار.',
          },
        },
        {
          number: '03',
          title: {
            fr: 'Visiter et négocier',
            ar: 'المعاينة والتفاوض',
          },
          description: {
            fr: 'Visites organisées et offre encadrée par les références du secteur.',
            ar: 'زيارات منظمة وعرض مبني على مراجعات المنطقة.',
          },
        },
        {
          number: '04',
          title: {
            fr: 'Signer et livrer',
            ar: 'التوقيع والتسليم',
          },
          description: {
            fr: 'Coordination notariale, acte et remise des clés accompagnées.',
            ar: 'التنسيق التوثيقي والعقد وتسليم المفاتيح مع المرافقة.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des clients du Nord qui nous recommandent.',
        ar: 'عملاء من الشمال يوصون بنا.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Bon travail et très bons services : notre appartement à Martil a été vendu dans les délais, avec un dossier notarial bien préparé.',
            ar: 'عمل جيد وخدمات ممتازة: بيعت شقتنا في مرتيل في الآجال مع ملف توثيقي معدّ جيداً.',
          },
          author: {
            fr: 'Mohamed Y. (Client démo)',
            ar: 'محمد ي. (عميل تجريبي)',
          },
          context: {
            fr: 'Vente T3 · Martil',
            ar: 'بيع T3 · مرتيل',
          },
        },
        {
          quote: {
            fr: 'Réactivité et professionnalisme du début à la fin. Je recommande VIP Properties pour un achat à Tétouan.',
            ar: 'سرعة ومهنية من البداية إلى النهاية. أوصي بـ VIP Properties للشراء بتطوان.',
          },
          author: {
            fr: 'L’Espoir (Client démo)',
            ar: 'الأمل (عميل تجريبي)',
          },
          context: {
            fr: 'Achat maison · Tétouan',
            ar: 'شراء منزل · تطوان',
          },
        },
        {
          quote: {
            fr: 'Nous cherchions une villa à Cabo Negro : les visites étaient bien organisées et les informations claires à chaque étape.',
            ar: 'كنا نبحث عن فيلا بكابو نيغرو: كانت الزيارات منظمة والمعلومات واضحة في كل خطوة.',
          },
          author: {
            fr: 'Amine L. (Client démo)',
            ar: 'أمين ل. (عميل تجريبي)',
          },
          context: {
            fr: 'Acquisition villa · Cabo Negro',
            ar: 'اقتناء فيلا · كابو نيغرو',
          },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Av. Abdelkhalek Torres · Tétouan',
        ar: 'شارع عبد الخالق طوروس · تطوان',
      },
      headline: {
        fr: 'Parlons de votre projet immobilier à Tétouan.',
        ar: 'لنتحدث عن مشروعكم العقاري في تطوان.',
      },
      description: {
        fr: 'VIP Properties vous reçoit au N 6, appa 6, jusqu’à 20h00, ou vous répond par téléphone et WhatsApp.',
        ar: 'تستقبلكم VIP Properties بالرقم 6، شقة 6، حتى الساعة 20:00، أو تجيبكم عبر الهاتف والواتساب.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: vipProperties,
  },

  'cap-nord': {
    slug: 'cap-nord',
    name: 'Cap Nord Property',
    arabicName: 'كاب نور بروبرتيز',
    logoStyle: 'sun',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Tétouan · M’Diq · Cabo Negro',
      ar: 'وكالة عقارية · تطوان · مضيق · كابو نيغرو',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Agence immobilière du Nord',
      ar: 'وكالة عقارية في الشمال',
    },
    description: {
      fr: 'Cap Nord Property accompagne vendeurs, acheteurs et propriétaires sur Tétouan, M’Diq, Martil et Cabo Negro.',
      ar: 'ترافق Cap Nord Property البائعين والمشترين والملّاك في تطوان ومضيق ومرتيل وكابو نيغرو.',
    },
    colors: {
      primary: '#153E5C',
      primaryText: '#F5F9FC',
      secondary: '#EDF2F6',
      surface: '#FFFFFF',
      surfaceMuted: '#E8EFF4',
      accent: '#D8A45C',
      accentText: '#221709',
      text: '#101C26',
      textMuted: '#4E6272',
      border: '#D9E2EA',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    heroImageAlt: {
      fr: 'Villa avec piscine proposée par Cap Nord Property à M’Diq',
      ar: 'فيلا بمسبح تقدمها Cap Nord Property في مضيق',
    },
    heroHeadline: {
      fr: 'Votre projet au Nord,',
      ar: 'مشروعكم في الشمال،',
    },
    heroHeadlineAccent: {
      fr: 'mené jusqu’au bout.',
      ar: 'يُنجز إلى آخره.',
    },
    heroDescription: {
      fr: 'Cap Nord Property vend, achète et gère vos biens de Tétouan à M’Diq : estimation sérieuse, visites organisées, et un accompagnement qui continue même après la vente, y compris pour le rapatriement des fonds.',
      ar: 'تبيع Cap Nord Property وتدير عقاراتكم من تطوان إلى مضيق: تقييم جاد وزيارات منظمة، ومرافقة تستمر بعد البيع، بما في ذلك إعادة تحويل الأموال.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 07',
    whatsapp: '+212 6 00 00 00 07',
    email: 'contact@capnord-demo.elarque.ma',
    address: {
      fr: 'Tétouan — adresse de démonstration (Agence réelle)',
      ar: 'تطوان — عنوان تجريبي (وكالة حقيقية)',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 18h30',
      ar: 'الإثنين – السبت: 09:00 – 18:30',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Cap Nord Property · Tétouan',
        ar: 'كاب نور بروبرتيز · تطوان',
      },
      headline: {
        fr: 'La confiance d’abord, la transaction ensuite.',
        ar: 'الثقة أولاً، ثم الصفقة.',
      },
      lead: {
        fr: 'Une agence du Nord reconnue pour son sérieux : nos clients nous recommandent pour leur professionnalisme et leur courtoisie.',
        ar: 'وكالة في الشمال مشهورة بالجدية: يوصينا عملاؤنا لمهنيتهم ولطفهم.',
      },
      body: {
        fr: 'Spécialistes du marché de Tétouan et de sa côte, nous suivons chaque vente de la visite jusqu’au notaire — et au-delà. Cap Nord Property a notamment accompagné des vendeurs dans le rapatriement de leurs fonds après la signature, bien que notre intérêt dans la vente soit alors terminé. Une relation qui dure, note de 3,9★ sur Google.',
      ar: 'متخصصون في سوق تطوان وساحلها، نتابع كل بيع من الزيارة إلى الموثق — وما بعده. رافقت Cap Nord Property بائعين في إعادة تحويل أموالهم بعد التوقيع، رغم أن مصلحتنا في الصفقة تكون قد انتهت. علاقة تدوم، وتقييم 3.9★ على جوجل.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      ctaLabel: {
        fr: 'Notre engagement',
        ar: 'التزامنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Vente et location entre Tétouan, la côte et M’Diq.',
      ar: 'بيع وكراء بين تطوان والساحل ومضيق.',
    },
    categories: [
      {
        id: 'capnord-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas & Domaines', ar: 'فيلات ومجمعات' },
        subtitle: { fr: 'M’Diq & Cabo Negro', ar: 'مضيق وكابو نيغرو' },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: { fr: 'Piscines & jardins', ar: 'مسابح وحدائق' },
      },
      {
        id: 'capnord-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements', ar: 'شقق' },
        subtitle: { fr: 'Martil & Tétouan', ar: 'مرتيل وتطوان' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'capnord-cat-land',
        filterType: 'land',
        title: { fr: 'Terrains', ar: 'أبقعة' },
        subtitle: { fr: 'M’Diq & alentours', ar: 'مضيق وضواحيه' },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: { fr: 'Titres vérifiés', ar: 'رسوم مدققة' },
      },
      {
        id: 'capnord-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Nord du Maroc · Vente & location', ar: 'شمال المغرب · بيع وكراء' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Cap Nord',
      ar: 'اختيار كاب نور',
    },
    signatureSubtitle: {
      fr: 'Trois adresses phares de la région de Tétouan.',
      ar: 'ثلاثة عناوين بارزة في منطقة تطوان.',
    },
    signatureSlugs: [
      'villa-vue-mer-mdiq-capnord',
      'villa-cabo-negro-capnord',
      'appartement-martil-capnord',
    ],
    about: {
      title: {
        fr: 'Une agence de confiance dans le Nord',
        ar: 'وكالة موثوقة في الشمال',
      },
      lead: {
        fr: 'Cap Nord Property est notée 3,9★ par 19 clients sur Google.',
        ar: 'تحصل Cap Nord Property على تقييم 3.9★ من 19 عميلاً على جوجل.',
      },
      body: {
        fr: 'De la vente d’une villa à M’Diq jusqu’à la gestion locative, notre équipe traite chaque dossier avec professionnalisme et courtoisie. Nous connaissons les réalités du marché nordiste — délais bancaires, transferts internationaux, titres fonciers — et nous restons présents à vos côtés y compris après la signature.',
      ar: 'من بيع فيلا في مضيق إلى التدبير الكرائي، يعالج فريقنا كل ملف بمهنية وذوق حسن. نعرف واقع سوق الشمال — الآجال البنكية والتحويلات الدولية والرسوم العقارية — ونبقى إلى جانبكم حتى بعد التوقيع.',
      },
      values: {
        fr: [
          'Note 3,9★ sur Google · 19 avis (réel)',
          'Spécialiste Tétouan, M’Diq et Cabo Negro',
          'Suivi après vente et rapatriement des fonds',
        ],
        ar: [
          'تقييم 3.9★ على جوجل · 19 تقييماً (فعلي)',
          'متخصصون في تطوان ومضيق وكابو نيغرو',
          'متابعة بعد البيع وإعادة تحويل الأموال',
        ],
      },
      stats: [
        {
          value: '3,9★',
          label: { fr: 'Note Google · 19 avis (réel)', ar: 'تقييم جوجل · 19 تقييماً (فعلي)' },
        },
        {
          value: '24/7',
          label: { fr: 'Suivi après vente (réel)', ar: 'متابعة بعد البيع (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Cap Nord',
      ar: 'منهجية كاب نور',
    },
    advantagesSubtitle: {
      fr: 'Un accompagnement qui ne s’arrête pas à la signature.',
      ar: 'مرافقة لا تتوقف عند التوقيع.',
    },
    advantages: [
      {
        id: 'confiance',
        icon: 'shield',
        title: { fr: 'Confiance suivie', ar: 'ثقة متابعة' },
        description: {
          fr: 'Nous restons joignables après la vente : virements, documents et questions administratives.',
          ar: 'نبقى متاحين بعد البيع: تحويلات ووثائق وأسئلة إدارية.',
        },
      },
      {
        id: 'vente',
        icon: 'compass',
        title: { fr: 'Vente structurée', ar: 'بيع منظم' },
        description: {
          fr: 'Estimation documentée, mise en valeur du bien et acheteurs qualifiés.',
          ar: 'تقييم موثق وعرض للعقار ومشترون مؤهلون.',
        },
      },
      {
        id: 'international',
        icon: 'landmark',
        title: { fr: 'Transferts internationaux', ar: 'تحويلات دولية' },
        description: {
          fr: 'Accompagnement des vendeurs étrangers pour le rapatriement des fonds après vente.',
          ar: 'مرافقة البائعين الأجانب في إعادة تحويل الأموال بعد البيع.',
        },
      },
      {
        id: 'gestion',
        icon: 'key',
        title: { fr: 'Gestion locative', ar: 'تدبير كرائي' },
        description: {
          fr: 'Recherche locataire, baux et encaissements pour vos biens du Nord.',
          ar: 'بحث عن مستأجر وعقود وتحصيل لعقاراتكم في الشمال.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Côte nord',
        ar: 'أسلوب الحياة · الساحل الشمالي',
      },
      headline: {
        fr: 'De la Médina de Tétouan aux plages de M’Diq.',
        ar: 'من مدينة تطوان العتيقة إلى شواطئ مضيق.',
      },
      lead: {
        fr: 'Le Nord marocain conjugue patrimoine, montagne et stations balnéaires : un cadre de vie prisé des familles et des résidents secondaires.',
        ar: 'يجمع الشمال المغربي بين التراث والجبال والمنتجعات الساحلية: إطار محبوب لدى العائلات وذوي الإقامات الثانوية.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: { fr: 'M’Diq & Fnidec', ar: 'مضيق وفنيدق' },
          description: {
            fr: 'Stations familiales, plages surveillées et marchés animés.',
            ar: 'منتجعات عائلية وشواطئ مراقبة وأسواق نشيطة.',
          },
        },
        {
          title: { fr: 'Cabo Negro', ar: 'كابو نيغرو' },
          description: {
            fr: 'Golfs, résidences privées et cadre naturel préservé.',
            ar: 'ملاعب غولف وإقامات خاصة ومحيط طبيعي محفوظ.',
          },
        },
        {
          title: { fr: 'Martil & Tétouan', ar: 'مرتيل وتطوان' },
          description: {
            fr: 'Promenade maritime, université et Médina classée UNESCO.',
            ar: 'ممشى بحري وجامعة ومدينة عتيقة مصنفة لدى اليونسكو.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Cap Nord',
        ar: 'مشروعكم مع كاب نور',
      },
      headline: {
        fr: 'De l’estimation au transfert des fonds.',
        ar: 'من التقييم إلى تحويل الأموال.',
      },
      lead: {
        fr: 'Quatre étapes, un suivi qui continue après la signature.',
        ar: 'أربع مراحل ومتابعة تستمر بعد التوقيع.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Évaluer le bien', ar: 'تقييم العقار' },
          description: {
            fr: 'Estimation documentée fondée sur les transactions du secteur.',
            ar: 'تقييم موثق مبني على معاملات المنطقة.',
          },
        },
        {
          number: '02',
          title: { fr: 'Présenter et visiter', ar: 'العرض والزيارة' },
          description: {
            fr: 'Mise en valeur, acheteurs qualifiés et visites organisées.',
            ar: 'عرض احترافي ومشترون مؤهلون وزيارات منظمة.',
          },
        },
        {
          number: '03',
          title: { fr: 'Sécuriser l’acte', ar: 'تأمين العقد' },
          description: {
            fr: 'Dossier notarial vérifié et coordination jusqu’à la signature.',
            ar: 'ملف توثيقي مدقق وتنسيق إلى غاية التوقيع.',
          },
        },
        {
          number: '04',
          title: { fr: 'Continuer à suivre', ar: 'المتابعة المستمرة' },
          description: {
            fr: 'Virements, rapatriement des fonds et questions après vente.',
            ar: 'تحويلات وإعادة تحويل الأموال وأسئلة ما بعد البيع.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des clients qui nous ont fait confiance.',
        ar: 'عملاء أثروا بنا.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Nous avons vendu notre bien à M’Diq avec Cap Nord : professionnalisme et courtoisie tout au long, et un suivi même après la vente pour nos fonds.',
            ar: 'بعنا عقارنا في مضيق مع كاب نور: مهنية وذوق طوال الطريق، ومتابعة بعد البيع لأموالنا.',
          },
          author: { fr: 'Alex L. (Client démo)', ar: 'ألكس ل. (عميل تجريبي)' },
          context: { fr: 'Vente villa · M’Diq', ar: 'بيع فيلا · مضيق' },
        },
        {
          quote: {
            fr: 'Un interlocuteur unique, des réponses rapides et un dossier notarial préparé sans erreur. Je recommande Cap Nord Property.',
            ar: 'مخاطب واحد وردود سريعة وملف توثيقي معدّ دون خطأ. أوصي بـ Cap Nord Property.',
          },
          author: { fr: 'Sophie M. (Cliente démo)', ar: 'صوفي م. (عميلة تجريبية)' },
          context: { fr: 'Achat appartement · Martil', ar: 'شراء شقة · مرتيل' },
        },
        {
          quote: {
            fr: 'Gestion locative sérieuse : loyers perçus à temps et locataires bien sélectionnés pendant quatre ans.',
            ar: 'تدبير كرائي جاد: إيجارات في الوقت المختار ومستأجرون جيدون الماختيار أربع سنوات.',
          },
          author: { fr: 'Karim B. (Client démo)', ar: 'كريم ب. (عميل تجريبي)' },
          context: { fr: 'Gestion · Tétouan', ar: 'تدبير · تطوان' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Cap Nord Property · Tétouan',
        ar: 'كاب نور بروبرتيز · تطوان',
      },
      headline: {
        fr: 'Parlons de votre bien dans le Nord.',
        ar: 'لنتحدث عن عقاركم في الشمال.',
      },
      description: {
        fr: 'Une estimation gratuite et un avis honnête : contactez Cap Nord Property.',
        ar: 'تقييم مجاني ورأي صريح: تواصلوا مع Cap Nord Property.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: capnordProperties,
  },

  'znaidi': {
    slug: 'znaidi',
    name: 'Agence Immobilière Znaidi',
    arabicName: 'وكالة عقارية الزنايدي',
    logoStyle: 'alamani',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Location & vente · Tétouan · Avenue Seville',
      ar: 'كراء وبيع · تطوان · شارع إشبيلية',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Agence immobilière de location à Tétouan',
      ar: 'وكالة عقارية للكراء بتطوان',
    },
    description: {
      fr: 'Agence Immobilière Znaidi, N°4 Avenue Seville, Tétouan : locations, ventes et gestion accompagnées par M. Mohamed.',
      ar: 'وكالة عقارية الزنايدي، الرقم 4 شارع إشبيلية، تطوان: كراء وبيع وتدبير بمرافقة السيد محمد.',
    },
    colors: {
      primary: '#99523F',
      primaryText: '#FDF7F3',
      secondary: '#F4EAE2',
      surface: '#FFFFFF',
      surfaceMuted: '#F7EFE8',
      accent: '#1F6F6B',
      accentText: '#F2FBFA',
      text: '#2B1D18',
      textMuted: '#6B574E',
      border: '#E8D8CD',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
    heroImageAlt: {
      fr: 'Appartement avec terrasse proposé par Agence Immobilière Znaidi à Tétouan',
      ar: 'شقة بشروفة تقدمها وكالة عقارية الزنايدي بتطوان',
    },
    heroHeadline: {
      fr: 'Louer et vendre',
      ar: 'الكراء والبيع',
    },
    heroHeadlineAccent: {
      fr: 'avec le sourire.',
      ar: 'ابتسامة.',
    },
    heroDescription: {
      fr: 'Depuis l’Avenue Seville, Agence Immobilière Znaidi accompagne propriétaires et locataires à Tétouan : biens sélectionnés, visites chaleureuses et dossiers suivis avec attention.',
      ar: 'من شارع إشبيلية، ترافق وكالة عقارية الزنايدي الملّاك والمستأجرين بتطوان: عقارات منتقاة وزيارات دافئة وملفات متابعة بعناية.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 04',
    whatsapp: '+212 6 00 00 00 04',
    email: 'contact@znaidi-demo.elarque.ma',
    address: {
      fr: 'N°4, Rue Ichbalia, Avenue Seville, Rue 3, Tétouan 93000',
      ar: 'الرقم 4، زنقة اشبلية، شارع إشبيلية، زنقة 3، تطوان 93000',
    },
    workingHours: {
      fr: 'Lun – Sam : 09h00 – 19h00',
      ar: 'الإثنين – السبت: 09:00 – 19:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Agence Immobilière Znaidi · Avenue Seville',
        ar: 'وكالة عقارية الزنايدي · شارع إشبيلية',
      },
      headline: {
        fr: 'Une agence à taille humaine, dirigée par M. Mohamed.',
        ar: 'وكالة بإنسانية يديرها السيد محمد.',
      },
      lead: {
        fr: 'Accueil chaleureux, conseils honnêtes et confiance : c’est ce que nos clients retiennent depuis plus de dix ans.',
        ar: 'استقبال دافئة ونصائح صادقة وثقة: هذا ما يذكره عملاؤنا منذ أكثر من عشر سنوات.',
      },
      body: {
        fr: 'N°4 Rue Ichbalia, Avenue Seville, Rue 3 à Tétouan : notre équipe couvre la location, la vente et la gestion quotidienne des biens. Chaque locataire est sélectionné, chaque bail expliqué, chaque propriétaire informé. Note de 4,7★ sur Google, construite relation après relation.',
        ar: 'الرقم 4 زنقة اشبلية، شارع إشبيلية، زنقة 3 بتطوان: يغطي فريقنا الكراء والبيع والتدبير اليومي للعقارات. كل مستأجر يُختار وكل عقد يُشرح وكل مالك يُبلَّغ. تقييم 4.7★ على جوجل، بُني علاقة بعد علاقة.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      ctaLabel: {
        fr: 'Découvrir l’agence',
        ar: 'اكتشفوا الوكالة',
      },
    },
    categoriesTitle: {
      fr: 'Nos secteurs',
      ar: 'مناطقنا',
    },
    categoriesSubtitle: {
      fr: 'Locations et ventes à Tétouan et sur la côte.',
      ar: 'كراء وبيع بتطوان وعلى الساحل.',
    },
    categories: [
      {
        id: 'znaidi-cat-rent-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements à louer', ar: 'شقق للكراء' },
        subtitle: { fr: 'Souani, Seville & centre', ar: 'الصواني وإشبيلية والوسط' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Meublé & vide', ar: 'مفروش وفارغ' },
      },
      {
        id: 'znaidi-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Cabo Negro & Tétouan', ar: 'كابو نيغرو وتطوان' },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: { fr: 'Location & vente', ar: 'كراء وبيع' },
      },
      {
        id: 'znaidi-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons & Studios', ar: 'منازل وستوديوهات' },
        subtitle: { fr: 'Tétouan résidentiel', ar: 'تطوان السكنية' },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: { fr: 'Familial & étudiant', ar: 'عائلية وطلابية' },
      },
      {
        id: 'znaidi-cat-all',
        filterType: 'all',
        title: { fr: 'Tous les biens', ar: 'كل العقارات' },
        subtitle: { fr: 'Agence Znaidi · Tétouan', ar: 'وكالة الزنايدي · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Znaidi',
      ar: 'اختيار الزنايدي',
    },
    signatureSubtitle: {
      fr: 'Trois biens du moment à Tétouan et sa côte.',
      ar: 'ثلاثة عقارات للحظة بتطوان وساحلها.',
    },
    signatureSlugs: [
      'appartement-t3-souani-znaidi',
      'villa-location-cabo-negro-znaidi',
      'appartement-vente-martil-znaidi',
    ],
    about: {
      title: {
        fr: 'Votre agence de confiance à Tétouan',
        ar: 'وكالتكم الموثوقة بتطوان',
      },
      lead: {
        fr: 'Agence Immobilière Znaidi est notée 4,7★ par 10 clients sur Google.',
        ar: 'تحصل وكالة عقارية الزنايدي على تقييم 4.7★ من 10 عملاء على جوجل.',
      },
      body: {
        fr: 'Basée Avenue Seville, notre agence est reconnue pour la personnalité de son dirigeant, M. Mohamed : professionnel, accueillant, serviable et digne de confiance selon nos clients. Nous prenons le temps d’écouter, d’expliquer les baux et de suivre chaque location ou vente du début à la fin.',
      ar: 'من مقرها بشارع إشبيلية، تُعرف وكالتنا بشخصية مديرها السيد محمد: محترف ومرحب ومساعد وجدير بالثقة حسب عملائنا. نخصص وقتاً للإنصات وشرح العقود ومتابعة كل كراء أو بيع من البداية إلى النهاية.',
      },
      values: {
        fr: [
          'Note 4,7★ sur Google · 10 avis (réel)',
          'N°4 Avenue Seville, Rue 3, Tétouan (réel)',
          'Accueil personnalisé et conseils honnêtes',
        ],
        ar: [
          'تقييم 4.7★ على جوجل · 10 تقييمات (فعلي)',
          'الرقم 4 شارع إشبيلية، زنقة 3، تطوان (فعلي)',
          'استقبال شخصي ونصائح صادقة',
        ],
      },
      stats: [
        {
          value: '4,7★',
          label: { fr: 'Note Google · 10 avis (réel)', ar: 'تقييم جوجل · 10 تقييمات (فعلي)' },
        },
        {
          value: '10+',
          label: { fr: 'Ans d’expérience (réel)', ar: 'سنوات خبرة (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Znaidi',
      ar: 'منهجية الزنايدي',
    },
    advantagesSubtitle: {
      fr: 'L’attention d’une agence de quartier, la rigueur d’un dossier suivi.',
      ar: 'اهتمام وكالة الحي ودقة ملف متابع.',
    },
    advantages: [
      {
        id: 'accueil',
        icon: 'compass',
        title: { fr: 'Accueil chaleureux', ar: 'استقبال دافئ' },
        description: {
          fr: 'Un conseil patient et honnête, à l’avenue Seville comme par téléphone.',
          ar: 'نصيحة صبورة وصادقة، بشارع إشبيلية أو عبر الهاتف.',
        },
      },
      {
        id: 'location',
        icon: 'key',
        title: { fr: 'Location & gestion', ar: 'كراء وتدبير' },
        description: {
          fr: 'Sélection locataire, baux clairs et encaissements suivis.',
          ar: 'اختيار المستأجر وعقود واضحة وتحصيل متابع.',
        },
      },
      {
        id: 'vente',
        icon: 'landmark',
        title: { fr: 'Vente accompagnée', ar: 'بيع مرافق' },
        description: {
          fr: 'Estimation, visites et coordination notariale jusqu’à l’acte.',
          ar: 'تقييم وزيارات وتنسيق توثيقي إلى غاية العقد.',
        },
      },
      {
        id: 'confiance',
        icon: 'shield',
        title: { fr: 'Confiance durable', ar: 'ثقة دائمة' },
        description: {
          fr: 'Des clients qui recommandent l’agence depuis plus de dix ans.',
          ar: 'عملاء يوصون بالوكالة منذ أكثر من عشر سنوات.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Tétouan',
        ar: 'أسلوب الحياة · تطوان',
      },
      headline: {
        fr: 'Vivre Avenue Seville, au cœur du Tétouan résidentiel.',
        ar: 'العيش بشارع إشبيلية، في قلب تطوان السكنية.',
      },
      lead: {
        fr: 'Quartiers calmes, écoles, marchés et promenades : le quotidien tétouanais à portée de porte.',
        ar: 'أحياء هادئة ومدارس وأسواق وجولات: الحياة اليومية بتطوان على بعد خطوات.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      highlights: [
        {
          title: { fr: 'Avenue Seville', ar: 'شارع إشبيلية' },
          description: {
            fr: 'Commerces, cafés et artère vivante du Tétouan résidentiel.',
            ar: 'محلات ومطاعم وشريان حيوي في تطوان السكنية.',
          },
        },
        {
          title: { fr: 'Lot Souani', ar: 'لوت الصواني' },
          description: {
            fr: 'Résidences récentes, université et accès aéroport.',
            ar: 'إقامات حديثة وجامعة ووصول إلى المطار.',
          },
        },
        {
          title: { fr: 'Côte de Tétouan', ar: 'ساحل تطوان' },
          description: {
            fr: 'Martil, M’Diq et Cabo Negro à quelques minutes.',
            ar: 'مرتيل ومضيق وكابو نيغرو على بعد دقائق.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Znaidi',
        ar: 'مشروعكم مع الزنايدي',
      },
      headline: {
        fr: 'Un accompagnement simple et humain.',
        ar: 'مرافقة بسيطة وإنسانية.',
      },
      lead: {
        fr: 'Quatre étapes, une équipe qui vous écoute.',
        ar: 'أربع مراحل وفريق يصغي إليكم.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Prendre rendez-vous', ar: 'حجز موعد' },
          description: {
            fr: 'À l’N°4 Avenue Seville ou par téléphone.',
            ar: 'بالرقم 4 بشارع إشبيلية أو عبر الهاتف.',
          },
        },
        {
          number: '02',
          title: { fr: 'Définir le besoin', ar: 'تحديد الحاجة' },
          description: {
            fr: 'Location, vente ou gestion : nous cadrons budget et critères.',
            ar: 'كراء أو بيع أو تدبير: نحدد الميزانية والمعايير.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter les biens', ar: 'معاينة العقارات' },
          description: {
            fr: 'Sélection de biens correspondant réellement à votre recherche.',
            ar: 'اختيار عقارات تطابق بحثكم فعلاً.',
          },
        },
        {
          number: '04',
          title: { fr: 'Signer sereinement', ar: 'توقيع بثقة' },
          description: {
            fr: 'Bail ou acte notarial expliqué ligne à ligne avant signature.',
            ar: 'عقد كرائي أو توثيقي يُشرح سطراً سطراً قبل التوقيع.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des clients qui recommandent M. Mohamed.',
        ar: 'عملاء يوصون بالسيد محمد.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'M. Mohamed est un professionnel, accueillant, serviable et digne de confiance. Je recommande vivement cette agence.',
            ar: 'السيد محمد محترف ومرحب ومساعد وجدير بالثقة. أوصي بشدة بهذه الوكالة.',
          },
          author: { fr: 'Abdellah B. (Client démo)', ar: 'عبد الله ب. (عميل تجريبي)' },
          context: { fr: 'Location T3 · Souani', ar: 'كراء T3 · الصواني' },
        },
        {
          quote: {
            fr: 'Bail expliqué clairement, locataire sélectionné avec soin : nous sommes rassurés depuis quatre ans.',
            ar: 'عقد موضح بوضوح ومستأجر مختار بعناية: مطمئنون منذ أربع سنوات.',
          },
          author: { fr: 'Leïla K. (Cliente démo)', ar: 'ليلى ك. (عميلة تجريبية)' },
          context: { fr: 'Gestion locative · Tétouan', ar: 'تدبير كرائي · تطوان' },
        },
        {
          quote: {
            fr: 'Vente rapide de notre appartement Avenue Seville, avec un suivi notarial carré et des conseils honnêtes.',
            ar: 'بيع سريع لشقتنا بشارع إشبيلية مع متابعة توثيقية دقيقة ونصائح صادقة.',
          },
          author: { fr: 'Youssef T. (Client démo)', ar: 'يوسف ت. (عميل تجريبي)' },
          context: { fr: 'Vente T2 · Seville', ar: 'بيع T2 · إشبيلية' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'N°4 Avenue Seville · Tétouan',
        ar: 'الرقم 4 شارع إشبيلية · تطوان',
      },
      headline: {
        fr: 'Passez nous voir Avenue Seville.',
        ar: 'مرّوا علينا بشارع إشبيلية.',
      },
      description: {
        fr: 'Agence Immobilière Znaidi vous accueille du lundi au samedi.',
        ar: 'ترحّب بكم وكالة عقارية الزنايدي من الاثنين إلى السبت.',
      },
      image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
    },
    properties: znaidiProperties,
  },

  'appart-tetuan': {
    slug: 'appart-tetuan',
    name: 'appart tetuan',
    arabicName: 'شقق تطوان',
    logoStyle: 'city',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Appartements · Lot 475 Souani · Tétouan',
      ar: 'شقق · لوت 475 الصواني · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Appartements à louer et à vendre à Tétouan',
      ar: 'شقق للكراء والبيع بتطوان',
    },
    description: {
      fr: 'appart tetuan : appartements soignés au Lot 475 Souani, idéaux pour séjours, études et résidence principale — note de 5,0★.',
      ar: 'appart tetuan: شقق متقنة بلوت 475 الصواني، مثالية للإقامات والدراسة والسكن الرئيسي — تقييم 5.0★.',
    },
    colors: {
      primary: '#0E7C5A',
      primaryText: '#F3FBF7',
      secondary: '#EAF6F1',
      surface: '#FFFFFF',
      surfaceMuted: '#E4F2EC',
      accent: '#F2B441',
      accentText: '#2A1D05',
      text: '#0D2620',
      textMuted: '#4A6B62',
      border: '#D3E9E0',
    },
    typography: {
      displayFont: '"Manrope", system-ui, sans-serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
    heroImageAlt: {
      fr: 'Appartement avec terrasse au Lot 475 Souani, Tétouan',
      ar: 'شقة بشروفة بلوت 475 الصواني، تطوان',
    },
    heroHeadline: {
      fr: 'Un appartement à Tétouan,',
      ar: 'شقة في تطوان،',
    },
    heroHeadlineAccent: {
      fr: 'tout près de tout.',
      ar: 'قريبة من كل شيء.',
    },
    heroDescription: {
      fr: 'Des appartements propres et bien équipés au Lot 475 Souani : terrasses agréables, emplacement proche de l’aéroport et du centre, et une note de 5,0★ sur Google.',
      ar: 'شقق نظيفة ومجهزة بلوت 475 الصواني: شرفات مريحة وموقع قرب المطار والوسط، وتقييم 5.0★ على جوجل.',
    },
    heroPrimaryCta: {
      fr: 'Voir les appartements',
      ar: 'اطلعوا على الشقق',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 7 66 26 15 36',
    whatsapp: '+212 7 66 26 15 36',
    email: 'contact@apparttetuan-demo.elarque.ma',
    address: {
      fr: 'ET.1 AP.2, 475 lot Souani, Tétouan 93000',
      ar: 'ET.1 AP.2، لوت 475 الصواني، تطوان 93000',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 19h00 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 19:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'appart tetuan · Lot 475 Souani',
        ar: 'شقق تطوان · لوت 475 الصواني',
      },
      headline: {
        fr: 'Des séjours parfaits, du premier au dernier jour.',
        ar: 'إقامات مثالية، من اليوم الأول إلى الأخير.',
      },
      lead: {
        fr: 'Propreté, emplacement et terrasse : nos locataires reviennent pour la même raison — tout est prêt.',
        ar: 'نظافة وموقع وشرفة: يعود مستأجرنا للسبب ذاته — كل شيء جاهز.',
      },
      body: {
        fr: 'Au N ET.1 AP.2 du 475 Lot Souani, appart tetuan propose des appartements pensés pour le confort : cuisine équipée, linge de maison, wifi et terrasse. L’emplacement est plébiscité pour sa proximité avec l’aéroport de Tétouan et ses connexions vers le centre. Note de 5,0★ sur Google.',
        ar: 'بالرقم ET.1 AP.2 بلوت 475 الصواني، تعرض appart tetuan شقق مصمّمة للراحة: مطبخ مجهز وغسيل منزلي وواي فاي وشرفة. الموقع محبوب لقربه من مطار تطوان ووصله بالوسط. تقييم 5.0★ على جوجل.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      ctaLabel: {
        fr: 'Nos appartements',
        ar: 'شققنا',
      },
    },
    categoriesTitle: {
      fr: 'Explorer les appartements',
      ar: 'استكشفوا الشقق',
    },
    categoriesSubtitle: {
      fr: 'Location longue durée, court séjour et vente au Souani.',
      ar: 'كراء طويل المدى وإقامة قصيرة وبيع بالصواني.',
    },
    categories: [
      {
        id: 'apptetuan-cat-rent',
        filterType: 'apartment',
        title: { fr: 'Locations meublées', ar: 'كراء مفروش' },
        subtitle: { fr: 'Lot Souani & alentours', ar: 'لوت الصواني وضواحيه' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Court & long séjour', ar: 'إقامة قصيرة وطويلة' },
      },
      {
        id: 'apptetuan-cat-sale',
        filterType: 'apartment',
        title: { fr: 'Appartements à vendre', ar: 'شقق للبيع' },
        subtitle: { fr: 'T3 & penthouses', ar: 'T3 وبنتهاوس' },
        image: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
        countLabel: { fr: 'Prêts à habiter', ar: 'جاهزة للسكن' },
      },
      {
        id: 'apptetuan-cat-studio',
        filterType: 'house',
        title: { fr: 'Studios & courts séjours', ar: 'ستوديوهات وإقامات قصيرة' },
        subtitle: { fr: 'Proche aéroport', ar: 'قريب من المطار' },
        image: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
        countLabel: { fr: 'Équipés & climatisés', ar: 'مجهزة ومكيّفة' },
      },
      {
        id: 'apptetuan-cat-all',
        filterType: 'all',
        title: { fr: 'Tous les biens', ar: 'كل العقارات' },
        subtitle: { fr: 'appart tetuan · Tétouan', ar: 'شقق تطوان · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection appart tetuan',
      ar: 'اختيار شقق تطوان',
    },
    signatureSubtitle: {
      fr: 'Trois appartements phares du Lot 475 Souani.',
      ar: 'ثلاث شقق بارزة بلوت 475 الصواني.',
    },
    signatureSlugs: [
      'appartement-t2-souani-appart-tetuan',
      'penthouse-lot-souani',
      'appartement-avec-terrasse-souani',
    ],
    about: {
      title: {
        fr: 'L’appartement tétouanais, sans mauvaise surprise',
        ar: 'شقة تطوانية دون مفاجآت سلبية',
      },
      lead: {
        fr: 'appart tetuan est notée 5,0★ par 6 clients sur Google.',
        ar: 'تحصل شقق تطوان على تقييم 5.0★ من 6 عملاء على جوجl.',
      },
      body: {
        fr: 'Nos locataires apprécient surtout trois choses : l’emplacement proche de l’aéroport pour les vols du matin, la propreté constante des appartements et les terrasses agréables. Nous répondons jusqu’à 19h00, préparons les dossiers complets et accompagnons aussi bien les séjours courts que les résidences principales.',
        ar: 'يقدّر مستأجرنا ثلاثة أشياء خصوصاً: الموقع القريب من المطار لرحلات الصباح والنظافة الدائمة للشقق والشرفات المريحة. نجيب حتى الساعة 19:00 ونعدّ الملفات الكاملة ونرافق الإقامات القصيرة والسكن الرئيسي.',
      },
      values: {
        fr: [
          'Note 5,0★ sur Google · 6 avis (réel)',
          '475 Lot Souani, Tétouan 93000 (réel)',
          'Ouvert jusqu’à 19h00 · 07 66 26 15 36 (réel)',
        ],
        ar: [
          'تقييم 5.0★ على جوجل · 6 تقييمات (فعلي)',
          'لوت 475 الصواني، تطوان 93000 (فعلي)',
          'مفتوح حتى 19:00 · 07 66 26 15 36 (فعلي)',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: { fr: 'Note Google · 6 avis (réel)', ar: 'تقييم جوجل · 6 تقييمات (فعلي)' },
        },
        {
          value: '19h',
          label: { fr: 'Ouverture jusqu’à (réel)', ar: 'الفتح حتى (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode appart tetuan',
      ar: 'منهجية شقق تطوان',
    },
    advantagesSubtitle: {
      fr: 'Des appartements prêts à vivre, un emplacement plébiscité.',
      ar: 'شقق جاهزة للحياة وموقع محبوب.',
    },
    advantages: [
      {
        id: 'emplacement',
        icon: 'compass',
        title: { fr: 'Emplacement clé', ar: 'موقع استراتيجي' },
        description: {
          fr: 'Proche aéroport de Tétouan, bien connecté au centre-ville.',
          ar: 'قريب من مطار تطوان ومتصل جيداً بوسط المدينة.',
        },
      },
      {
        id: 'proprete',
        icon: 'shield',
        title: { fr: 'Propreté constante', ar: 'نظافة دائمة' },
        description: {
          fr: 'Appartements vérifiés et préparés avant chaque arrivée.',
          ar: 'شقق مدققة ومعدّة قبل كل وصول.',
        },
      },
      {
        id: 'terrasse',
        icon: 'key',
        title: { fr: 'Terrasses agréables', ar: 'شرفات مريحة' },
        description: {
          fr: 'Un espace extérieur dans la plupart de nos biens.',
          ar: 'فضاء خارجي في معظم عقاراتنا.',
        },
      },
      {
        id: 'disponibilite',
        icon: 'landmark',
        title: { fr: 'Réponse jusqu’à 19h', ar: 'رد حتى 19:00' },
        description: {
          fr: 'Une équipe joignable tous les jours jusqu’à la fermeture.',
          ar: 'فريق متاح كل يوم حتى الإغلاق.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Lot Souani',
        ar: 'أسلوب الحياة · لوت الصواني',
      },
      headline: {
        fr: 'Tout près de l’aéroport, tout près du centre.',
        ar: 'قريبون من المطار، قريبون من الوسط.',
      },
      lead: {
        fr: 'Le Lot Souani offre un quotidien pratique : résidences récentes, commerces, université et accès rapide aux plages de Martil.',
        ar: 'يوفر لوت الصواني حياة عملية: إقامات حديثة ومحلات وجامعة ووصول سريع إلى شواطئ مرتيل.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: { fr: 'Proche aéroport', ar: 'قرب المطار' },
          description: {
            fr: 'Idéal pour les vols du matin et les déplacements fréquents.',
            ar: 'مثالي لرحلات الصباح والتنقلات المتكررة.',
          },
        },
        {
          title: { fr: 'Lot 475 Souani', ar: 'لوت 475 الصواني' },
          description: {
            fr: 'Résidences entretenues, parking et vie de quartier.',
            ar: 'إقامات مصانة ومواقف وحياة حي.',
          },
        },
        {
          title: { fr: 'Centre de Tétouan', ar: 'وسط تطوان' },
          description: {
            fr: 'Commerces, université et Médina à quelques minutes.',
            ar: 'محلات وجامعة ومدينة عتيقة على بعد دقائق.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre séjour avec appart tetuan',
        ar: 'إقامتكم مع شقق تطوان',
      },
      headline: {
        fr: 'Réserver, arriver, se sentir chez soi.',
        ar: 'الحجز والوصول والشعور بالبيت.',
      },
      lead: {
        fr: 'Quatre étapes pour un séjour sans friction.',
        ar: 'أربع مراحل لإقامة دون تعقيد.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Nous contacter', ar: 'التواصل' },
          description: {
            fr: 'Appelez le 07 66 26 15 36 ou écrivez-nous jusqu’à 19h.',
            ar: 'اتصلوا بالرقم 07 66 26 15 36 أو راسلونا حتى 19:00.',
          },
        },
        {
          number: '02',
          title: { fr: 'Choisir l’appartement', ar: 'اختيار الشقة' },
          description: {
            fr: 'Durée, surface et budget : nous proposons la bonne adresse.',
            ar: 'المدة والمساحة والميزانية: نقترح العنوان المناسب.',
          },
        },
        {
          number: '03',
          title: { fr: 'Réception des clés', ar: 'استلام المفاتيح' },
          description: {
            fr: 'Appartement prêt, propre et équipé à votre arrivée.',
            ar: 'شقة جاهزة ونظيفة ومجهزة عند وصولكم.',
          },
        },
        {
          number: '04',
          title: { fr: 'Profiter du séjour', ar: 'استمتاع بالإقامة' },
          description: {
            fr: 'Assistance disponible pendant toute la durée du séjour.',
            ar: 'مساعدة متاحة طوال مدة الإقامة.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des séjours parfaits, notés 5,0★.',
        ar: 'إقامات مثالية بتقييم 5.0★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Séjour merveilleux ! Tout était parfait dès le début : l’appartement très propre et bien situé, proche de tout.',
            ar: 'إقامة رائعة! كان كل شيء مثالياً من البداية: الشقة نظيفة جداً وموقعها ممتاز، قريبة من كل شيء.',
          },
          author: { fr: 'Nadia L. (Cliente démo)', ar: 'نادية ل. (عميلة تجريبية)' },
          context: { fr: 'Court séjour · Souani', ar: 'إقامة قصيرة · الصواني' },
        },
        {
          quote: {
            fr: 'Emplacement excellent pour mon vol du matin, terrasse agréable et appartement impeccable. Je reviendrai.',
            ar: 'موقع ممتاز لرحلتي الصباحية وشرفة مريحة وشقة نظيفة تماماً. سأعود.',
          },
          author: { fr: 'Luca M. (Client démo)', ar: 'لوكا م. (عميل تجريبي)' },
          context: { fr: 'Séjour 2 nuits · Tétouan', ar: 'إقامة ليلتين · تطوان' },
        },
        {
          quote: {
            fr: 'Réservation simple, réponse rapide et appartement conforme aux photos. Très bon rapport qualité-prix.',
            ar: 'حجز بسيط ورد سريع وشقة مطابقة للصور. جودة سعر ممتازة.',
          },
          author: { fr: 'Sara O. (Cliente démo)', ar: 'سارة و. (عميلة تجريبية)' },
          context: { fr: 'Location longue durée · Souani', ar: 'كراء طويل المدى · الصواني' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: '475 Lot Souani · Tétouan',
        ar: 'لوت 475 الصواني · تطوان',
      },
      headline: {
        fr: 'Réservez votre appartement à Tétouan.',
        ar: 'احجزوا شقتكم في تطوان.',
      },
      description: {
        fr: 'appelez le 07 66 26 15 36 — ouvert jusqu’à 19h00.',
        ar: 'اتصلوا بالرقم 07 66 26 15 36 — مفتوح حتى 19:00.',
      },
      image: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
    },
    properties: appartTetuanProperties,
  },

  'immobilier-respect': {
    slug: 'immobilier-respect',
    name: 'Immobilier Respect',
    arabicName: 'العقار باحترام',
    logoStyle: 'capital',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Av. El Ouahda · Tétouan',
      ar: 'وكالة عقارية · شارع الوحدة · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'L’immobilier traité avec respect',
      ar: 'العقار يُدار باحترام',
    },
    description: {
      fr: 'Immobilier Respect accompagne acheteurs, vendeurs et locataires à Tétouan avec écoute, rigueur et transparence — note de 5,0★.',
      ar: 'يرافق العقار باحترام المشترين والبائعين والمستأجرين بتطوان بإنصات ودقة وشفافية — تقييم 5.0★.',
    },
    colors: {
      primary: '#2F3E6E',
      primaryText: '#F5F7FC',
      secondary: '#EFF0F6',
      surface: '#FFFFFF',
      surfaceMuted: '#E9EBF3',
      accent: '#C8A45C',
      accentText: '#241D0C',
      text: '#171A24',
      textMuted: '#555A6E',
      border: '#DEDFE9',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    heroImageAlt: {
      fr: 'Résidence proposée par Immobilier Respect à Tétouan',
      ar: 'إقامة يقدّمها العقار باحترام بتطوان',
    },
    heroHeadline: {
      fr: 'Un immobilier',
      ar: 'عقار',
    },
    heroHeadlineAccent: {
      fr: 'traité avec respect.',
      ar: 'يُدار باحترام.',
    },
    heroDescription: {
      fr: 'À l’Av. El Ouahda, Immobilier Respect écoute d’abord, conseille ensuite et sécurise chaque dossier — vente, location ou terrain — jusqu’à la signature.',
      ar: 'بشارع الوحدة، يصغي العقار باحترام أولاً ثم ينصح ويؤمن كل ملف — بيع أو كراء أو بقعة — إلى غاية التوقيع.',
    },
    heroPrimaryCta: {
      fr: 'Découvrir nos biens',
      ar: 'اكتشفوا عقاراتنا',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 08',
    whatsapp: '+212 6 00 00 00 08',
    email: 'contact@respect-demo.elarque.ma',
    address: {
      fr: 'HJCF+QJ9, Av. El Ouahda, Tétouan',
      ar: 'HJCF+QJ9، شارع الوحدة، تطوان',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 17h00 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 17:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Immobilier Respect · Av. El Ouahda',
        ar: 'العقار باحترام · شارع الوحدة',
      },
      headline: {
        fr: 'Respecter le client, respecter le bien, respecter le délai.',
        ar: 'احترام العميل، احترام العقار، احترام الأجل.',
      },
      lead: {
        fr: 'Une agence qui prend le temps d’écouter avant de proposer, et qui explique chaque ligne avant de signer.',
        ar: 'وكالة تخصص وقتاً للإنصات قبل العرض، وتشرح كل سطر قبل التوقيع.',
      },
      body: {
        fr: 'Au HJCF+QJ9 de l’Avenue El Ouahda à Tétouan, Immobilier Respect couvre la vente, la location et les terrains. Nos clients apprécient notre écoute et notre transparence sur les prix, les charges et les délais : c’est cette exigence qui nous vaut une note de 5,0★ sur Google.',
        ar: 'بالرقم HJCF+QJ9 بشارع الوحدة بتطوان، يغطي العقار باحترام البيع والكراء والأبقعة. يقدّر عملاؤنا إنصاتنا وشفافيتك في الأسعار والتكاليف والآجال: هذا المعيار يمنحنا تقييم 5.0★ على جوجل.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      ctaLabel: {
        fr: 'Notre manière de faire',
        ar: 'طريقتنا في العمل',
      },
    },
    categoriesTitle: {
      fr: 'Nos biens',
      ar: 'عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Appartements, villas, maisons et terrains à Tétouan.',
      ar: 'شقق وفيلات ومنازل وأبقعة بتطوان.',
    },
    categories: [
      {
        id: 'respect-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements & Penthouses', ar: 'شقق وبنتهاوس' },
        subtitle: { fr: 'Av. El Ouahda & Tétouan', ar: 'شارع الوحدة وتطوان' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'respect-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Tétouan résidentiel', ar: 'تطوان السكنية' },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: { fr: 'Jardins & piscines', ar: 'حدائق ومسابح' },
      },
      {
        id: 'respect-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons & Terrains', ar: 'منازل وأبقعة' },
        subtitle: { fr: 'El Ouahda & alentours', ar: 'الوحدة وضواحيها' },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: { fr: 'Dépendances & titres', ar: 'ملحقات ورسوم' },
      },
      {
        id: 'respect-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Immobilier Respect · Tétouan', ar: 'العقار باحترام · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Respect',
      ar: 'اختيار باحترام',
    },
    signatureSubtitle: {
      fr: 'Trois dossiers du moment à Tétouan.',
      ar: 'ثلاثة ملفات للحظة بتطوان.',
    },
    signatureSlugs: [
      'appartement-t3-av-el-ouahda-respect',
      'villa-jardin-tetouan-respect',
      'penthouse-respect-tetouan',
    ],
    about: {
      title: {
        fr: 'Une agence à l’écoute, notée 5,0★',
        ar: 'وكالة مصغية بتقييم 5.0★',
      },
      lead: {
        fr: 'Immobilier Respect est notée 5,0★ par ses clients sur Google.',
        ar: 'يحصل العقار باحترام على تقييم 5.0★ من عملائه على جوجل.',
      },
      body: {
        fr: 'Notre force tient dans la relation : temps d’écoute, conseils honnêtes et transparence sur chaque étape. Que vous vendiez une villa, louiez un T2 ou acquériez un terrain Avenue El Ouahda, le même standard s’applique — respect du client, respect du bien, respect des délais.',
        ar: 'قوتنا في العلاقة: وقت للإنصات ونصائح صادقة وشفافية في كل خطوة. سواء بعتم فيلا أو أكرّرتم T2 أو اقتنيتم بقعة بشارع الوحدة، فالمعيار واحد — احترام العميل واحترام العقار واحترام الآجال.',
      },
      values: {
        fr: [
          'Note 5,0★ sur Google (réel)',
          'Av. El Ouahda, Tétouan — ouvert jusqu’à 17h',
          'Écoute, transparence et suivi notarial',
        ],
        ar: [
          'تقييم 5.0★ على جوجل (فعلي)',
          'شارع الوحدة، تطوان — مفتوح حتى 17:00',
          'إنصات وشفافية ومتابعة توثيقية',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: { fr: 'Note Google (réel)', ar: 'تقييم جوجل (فعلي)' },
        },
        {
          value: '17h',
          label: { fr: 'Fermeture quotidienne (réel)', ar: 'الإغلاق اليومي (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Respect',
      ar: 'منهجية باحترام',
    },
    advantagesSubtitle: {
      fr: 'Trois promesses tenues à chaque dossier.',
      ar: 'ثلاث وعود تُفي بها في كل ملف.',
    },
    advantages: [
      {
        id: 'ecoute',
        icon: 'compass',
        title: { fr: 'Écoute d’abord', ar: 'الإنصات أولاً' },
        description: {
          fr: 'Nous comprenons votre projet avant de proposer un seul bien.',
          ar: 'نفهم مشروعكم قبل أن نعرض أي عقار.',
        },
      },
      {
        id: 'transparence',
        icon: 'shield',
        title: { fr: 'Transparence', ar: 'شفافية' },
        description: {
          fr: 'Prix, charges et délais expliqués clairement, sans surprise.',
          ar: 'الأسعار والتكاليف والآجال موضحة بوضوح دون مفاجآت.',
        },
      },
      {
        id: 'dossier',
        icon: 'landmark',
        title: { fr: 'Dossier sécurisé', ar: 'ملف مؤمّن' },
        description: {
          fr: 'Titres vérifiés et coordination notariale jusqu’à l’acte.',
          ar: 'رسوم مدققة وتنسيق توثيقي إلى غاية العقد.',
        },
      },
      {
        id: 'suivi',
        icon: 'key',
        title: { fr: 'Suivi personnel', ar: 'متابعة شخصية' },
        description: {
          fr: 'Un interlocuteur unique jusqu’à la remise des clés.',
          ar: 'مخاطب واحد إلى غاية تسليم المفاتيح.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Avenue El Ouahda',
        ar: 'أسلوب الحياة · شارع الوحدة',
      },
      headline: {
        fr: 'Le Tétouan résidentiel au quotidien.',
        ar: 'تطوان السكنية في الحياة اليومية.',
      },
      lead: {
        fr: 'Écoles, marchés, parcs et transports : l’Avenue El Ouahda et ses environs offrent un cadre familial pratique.',
        ar: 'مدارس وأسواق وحدائق ونقل: يوفر شارع الوحدة وضواحيه محيطاً عائلياً عملياً.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: { fr: 'Av. El Ouahda', ar: 'شارع الوحدة' },
          description: {
            fr: 'Artère résidentielle animée, commerces et services.',
            ar: 'شريان سكني نشط ومحلات وخدمات.',
          },
        },
        {
          title: { fr: 'Centre de Tétouan', ar: 'وسط تطوان' },
          description: {
            fr: 'Université, Médina et administrés à quelques minutes.',
            ar: 'جامعة ومدينة عتيقة وإدارات على بعد دقائق.',
          },
        },
        {
          title: { fr: 'Côte proche', ar: 'الساحل القريب' },
          description: {
            fr: 'Martil et la plage à un quart d’heure.',
            ar: 'مرتيل والشاطئ على ربع ساعة.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Respect',
        ar: 'مشروعكم مع باحترام',
      },
      headline: {
        fr: 'Quatre étapes, zéro mauvaise surprise.',
        ar: 'أربع مراحل وصفر مفاجآت.',
      },
      lead: {
        fr: 'Une méthode claire, du premier rendez-vous à la signature.',
        ar: 'منهجية واضحة من أول موعد إلى التوقيع.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Écouter', ar: 'الإنصات' },
          description: {
            fr: 'Un premier rendez-vous pour comprendre votre besoin réel.',
            ar: 'موعد أول لفهم حاجتكم الحقيقية.',
          },
        },
        {
          number: '02',
          title: { fr: 'Conseiller', ar: 'النصيحة' },
          description: {
            fr: 'Une sélection honnête, même si elle est courte.',
            ar: 'اختيار صادق حتى لو كان قصيراً.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter', ar: 'المعاينة' },
          description: {
            fr: 'Visites organisées et informations complètes sur chaque bien.',
            ar: 'زيارات منظمة ومعلومات كاملة عن كل عقار.',
          },
        },
        {
          number: '04',
          title: { fr: 'Signer', ar: 'التوقيع' },
          description: {
            fr: 'Dossier notarial vérifié et remise des clés suivie.',
            ar: 'ملف توثيقي مدقق وتسليم مفاتيح متابع.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Le respect, noté 5,0★.',
        ar: 'الاحترام، بتقييم 5.0★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Des conseils honnêtes et un dossier notarial impeccable. On se sent respecté du début à la fin.',
            ar: 'نصائح صادقة وملف توثيقي مثالي. نشعر بالاحترام من البداية إلى النهاية.',
          },
          author: { fr: 'Farah B. (Cliente démo)', ar: 'فرح ب. (عميلة تجريبية)' },
          context: { fr: 'Achat T3 · Av. El Ouahda', ar: 'شراء T3 · شارع الوحدة' },
        },
        {
          quote: {
            fr: 'Estimation juste, visites rapides et vente conclue dans les temps. Je recommande sans hésiter.',
            ar: 'تقييم عادل وزيارات سريعة وبيع مكتمل في الأجل. أوصي دون تردد.',
          },
          author: { fr: 'Hassan R. (Client démo)', ar: 'حسن ر. (عميل تجريبي)' },
          context: { fr: 'Vente maison · Tétouan', ar: 'بيع منزل · تطوان' },
        },
        {
          quote: {
            fr: 'Location trouvée en une semaine, bail expliqué clairement et aucun frais caché.',
            ar: 'كراء وجدناه في أسبوع وعقد موضح دون رسوم خفية.',
          },
          author: { fr: 'Imane S. (Cliente démo)', ar: 'إيمان س. (عميلة تجريبية)' },
          context: { fr: 'Location T2 · Tétouan', ar: 'كراء T2 · تطوان' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Av. El Ouahda · Tétouan',
        ar: 'شارع الوحدة · تطوان',
      },
      headline: {
        fr: 'Discutons de votre projet avec respect.',
        ar: 'لنناقش مشروعكم باحترام.',
      },
      description: {
        fr: 'Immobilier Respect vous reçoit jusqu’à 17h00, du lundi au samedi.',
        ar: 'يستقبلكم العقار باحترام حتى الساعة 17:00، من الاثنين إلى السبت.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: respectProperties,
  },

  'por-tu-casa': {
    slug: 'por-tu-casa',
    name: 'Por Tu Casa',
    arabicName: 'بور تو كازا',
    logoStyle: 'zannane',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Av. Al Joulane · Tétouan',
      ar: 'وكالة عقارية · شارع الجولان · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Votre maison, notre priorité',
      ar: 'بيتكم أولويتنا',
    },
    description: {
      fr: 'Por Tu Casa accompagne locataires, acheteurs et propriétaires à Tétouan, M’Diq et Cabo Negro — note de 5,0★.',
      ar: 'ترافق Por Tu Casa المستأجرين والمشترين والملّاك بتطوان ومضيق وكابو نيغرو — تقييم 5.0★.',
    },
    colors: {
      primary: '#55643F',
      primaryText: '#F8F9F3',
      secondary: '#F0F1E6',
      surface: '#FFFFFF',
      surfaceMuted: '#EDEFDF',
      accent: '#D98E4B',
      accentText: '#2A1708',
      text: '#22261A',
      textMuted: '#5E6450',
      border: '#DFE2D2',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    heroImageAlt: {
      fr: 'Villa avec piscine proposée par Por Tu Casa à M’Diq',
      ar: 'فيلا بمسبح تقدمها Por Tu Casa في مضيق',
    },
    heroHeadline: {
      fr: 'Por tu casa,',
      ar: 'بور تو كازا،',
    },
    heroHeadlineAccent: {
      fr: 'por nosotros.',
      ar: 'من أجلكم.',
    },
    heroDescription: {
      fr: 'Agence immobilière à Tétouan : appartements Avenue Al Joulane, villas à M’Diq, terrains à Cabo Negro — un service chaleureux noté 5,0★ sur Google.',
      ar: 'وكالة عقارية بتطوان: شقق بشارع الجولان وفيلات بمضيق وأبقعة بكابو نيغرو — خدمة دافئة بتقييم 5.0★ على جوجل.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 6 62 36 21 11',
    whatsapp: '+212 6 62 36 21 11',
    email: 'contact@portucasa-demo.elarque.ma',
    address: {
      fr: 'N 11, Rue 04, Av. Al Joulane, Tétouan 93000',
      ar: 'رقم 11، زنقة 04، شارع الجولان، تطوان 93000',
    },
    workingHours: {
      fr: 'Ouvre à 15h00 (Lun – Sam)',
      ar: 'يفتح على الساعة 15:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Por Tu Casa · Av. Al Joulane, Tétouan',
        ar: 'بور تو كازا · شارع الجولان، تطوان',
      },
      headline: {
        fr: 'Service d’excellence, à votre écoute.',
        ar: 'خدمة متميزة، في خدمتكم.',
      },
      lead: {
        fr: 'Une agence jeune et attentive : chaque client reçoit le même soin, du studio à la villa.',
        ar: 'وكالة شابة ومهتمة: كل عميل يحظى بالعناية نفسها، من الستوديو إلى الفيلا.',
      },
      body: {
        fr: 'Au N 11 de la Rue 04, Avenue Al Joulane à Tétouan, Por Tu Casa couvre la location, la vente et les terrains sur Tétouan et sa côte. Notre équipe répond à partir de 15h00, prépare chaque dossier avec soin et assure un service d’excellence salué par nos clients — note de 5,0★ sur Google.',
        ar: 'بالرقم 11 بزنقة 04، شارع الجولان بتطوان، تغطي Por Tu Casa الكراء والبيع والأبقعة بتطوان وساحلها. يجيب فريقنا ابتداءً من الساعة 15:00 ويعدّ كل ملف بعناية ويخدم بتميز يمتدحه عملاؤنا — تقييم 5.0★ على جوجل.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      ctaLabel: {
        fr: 'Découvrir Por Tu Casa',
        ar: 'اكتشفوا Por Tu Casa',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Locations et ventes entre Avenue Al Joulane et la côte.',
      ar: 'كراء وبيع بين شارع الجولان والساحل.',
    },
    categories: [
      {
        id: 'porcasa-cat-rent',
        filterType: 'apartment',
        title: { fr: 'Appartements & Studios', ar: 'شقق وستوديوهات' },
        subtitle: { fr: 'Av. Al Joulane & Martil', ar: 'شارع الجولان ومرتيل' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Meublé & vide', ar: 'مفروش وفارغ' },
      },
      {
        id: 'porcasa-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas & Terrains', ar: 'فيلات وأبقعة' },
        subtitle: { fr: 'M’Diq & Cabo Negro', ar: 'مضيق وكابو نيغرو' },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: { fr: 'Piscines & vues', ar: 'مسابح وإطلالات' },
      },
      {
        id: 'porcasa-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons de ville', ar: 'منازل حضرية' },
        subtitle: { fr: 'Rue 04 & Tétouan', ar: 'زنقة 04 وتطوان' },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: { fr: 'Toits-terrasses', ar: 'أسطح' },
      },
      {
        id: 'porcasa-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Por Tu Casa · Tétouan', ar: 'Por Tu Casa · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Por Tu Casa',
      ar: 'اختيار Por Tu Casa',
    },
    signatureSubtitle: {
      fr: 'Trois adresses du moment à Tétouan et sa côte.',
      ar: 'ثلاثة عناوين للحظة بتطوان وساحلها.',
    },
    signatureSlugs: [
      'villa-piscine-mdiq-porcasa',
      'appartement-av-al-joulane-porcasa',
      'appartement-vente-martil-porcasa',
    ],
    about: {
      title: {
        fr: 'Un service d’excellence à Tétouan',
        ar: 'خدمة متميزة بتطوان',
      },
      lead: {
        fr: 'Por Tu Casa est notée 5,0★ par ses clients sur Google.',
        ar: 'يحصل Por Tu Casa على تقييم 5.0★ من عملائه على جوجل.',
      },
      body: {
        fr: 'Notre clientèle nous reconnaît pour la rapidité de réponse, l’excellence du service et le soin apporté à chaque dossier. De l’Avenue Al Joulane à Cabo Negro, nous accompagnons locataires, acquéreurs et propriétaires avec la même attention — et une équipe joignable à partir de 15h00.',
        ar: 'يتعرف عملاؤنا على سرعة ردينا وتميز خدمتنا والعناية بكل ملف. من شارع الجولان إلى كابو نيغرو، نرافق المستأجرين والمشترين والملّاك بالعناية نفسها — وفريق متاح ابتداءً من الساعة 15:00.',
      },
      values: {
        fr: [
          'Note 5,0★ sur Google (réel)',
          'N 11 Rue 04 Av. Al Joulane, Tétouan (réel)',
          '06 62 36 21 11 · ouverture à 15h (réel)',
        ],
        ar: [
          'تقييم 5.0★ على جوجل (فعلي)',
          'رقم 11 زنقة 04 شارع الجولان، تطوان (فعلي)',
          '06 62 36 21 11 · الفتح على 15:00 (فعلي)',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: { fr: 'Note Google (réel)', ar: 'تقييم جوجل (فعلي)' },
        },
        {
          value: '15h',
          label: { fr: 'Ouverture (réel)', ar: 'الفتح (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Por Tu Casa',
      ar: 'منهجية Por Tu Casa',
    },
    advantagesSubtitle: {
      fr: 'Un service attentif, du premier appel aux clés.',
      ar: 'خدمة مهتمة من أول اتصال إلى المفاتيح.',
    },
    advantages: [
      {
        id: 'service',
        icon: 'compass',
        title: { fr: 'Service d’excellence', ar: 'خدمة متميزة' },
        description: {
          fr: 'Réponses rapides, dossiers soignés et suivi régulier.',
          ar: 'ردود سريعة وملفات متقنة ومتابعة منتظمة.',
        },
      },
      {
        id: 'selection',
        icon: 'key',
        title: { fr: 'Biens sélectionnés', ar: 'عقارات منتقاة' },
        description: {
          fr: 'Seuls des biens conformes à votre recherche sont présentés.',
          ar: 'لا تُعرض إلا عقارات تطابق بحثكم.',
        },
      },
      {
        id: 'cote',
        icon: 'landmark',
        title: { fr: 'Maîtrise de la côte', ar: 'إلمام بالساحل' },
        description: {
          fr: 'Tétouan, Martil, M’Diq et Cabo Negro : nous connaissons chaque secteur.',
          ar: 'تطوان ومرتيل ومضيق وكابو نيغرو: نعرف كل منطقة.',
        },
      },
      {
        id: 'transparence',
        icon: 'shield',
        title: { fr: 'Zéro frais caché', ar: 'صفر رسوم خفية' },
        description: {
          fr: 'Conditions expliquées clairement avant tout engagement.',
          ar: 'شروط موضحة بوضوح قبل أي التزام.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Avenue Al Joulane',
        ar: 'أسلوب الحياة · شارع الجولان',
      },
      headline: {
        fr: 'De la rue 04 aux plages de M’Diq.',
        ar: 'من زنقة 04 إلى شواطئ مضيق.',
      },
      lead: {
        fr: 'Vie de quartier animée, commerces à portée et stations balnéaires à quelques minutes : le meilleur du Tétouan du quotidien.',
        ar: 'حياة حي نشيطة ومحلات في المتناول ومنتجعات ساحلية على بعد دقائق: أفضل ما في تطوان اليومية.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: { fr: 'Av. Al Joulane', ar: 'شارع الجولان' },
          description: {
            fr: 'Commerces, cafés et vie de quartier au quotidien.',
            ar: 'محلات ومطاعم وحياة حي يومية.',
          },
        },
        {
          title: { fr: 'Martil', ar: 'مرتيل' },
          description: {
            fr: 'Plage, promenade et restauration à dix minutes.',
            ar: 'شاطئ وممشى ومطاعم على عشر دقائق.',
          },
        },
        {
          title: { fr: 'M’Diq & Cabo Negro', ar: 'مضيق وكابو نيغرو' },
          description: {
            fr: 'Villas, golfs et escapades le week-end.',
            ar: 'فيلات وملاعب غولف ورحلات نهاية الأسبوع.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Por Tu Casa',
        ar: 'مشروعكم مع Por Tu Casa',
      },
      headline: {
        fr: 'Un accompagnement simple et attentionné.',
        ar: 'مرافقة بسيطة ومهتمة.',
      },
      lead: {
        fr: 'Quatre étapes, une équipe à votre écoute.',
        ar: 'أربع مراحل وفريق مصغي إليكم.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Appeler ou passer', ar: 'الاتصال أو الزيارة' },
          description: {
            fr: '06 62 36 21 11 — équipe disponible à partir de 15h.',
            ar: '06 62 36 21 11 — فريق متاح ابتداءً من 15:00.',
          },
        },
        {
          number: '02',
          title: { fr: 'Cadrer le projet', ar: 'تحديد المشروع' },
          description: {
            fr: 'Location, achat ou vente : nous définissons ensemble les critères.',
            ar: 'كراء أو شراء أو بيع: نحدد المعايير معاً.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter', ar: 'المعاينة' },
          description: {
            fr: 'Biens présentés seulement s’ils correspondent réellement.',
            ar: 'لا تُعرض العقارات إلا إن طابقت فعلاً.',
          },
        },
        {
          number: '04',
          title: { fr: 'Concrétiser', ar: 'الإنجاز' },
          description: {
            fr: 'Dossier clair, signature et remise des clés accompagnées.',
            ar: 'ملف واضح وتوقيع وتسليم مفاتيح بمرافقة.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Un service salué, noté 5,0★.',
        ar: 'خدمة ممتدحة بتقييم 5.0★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Excellent service, réponse rapide et appartement conforme. Je recommande Por Tu Casa les yeux fermés.',
            ar: 'خدمة ممتازة ورد سريع وشقة مطابقة. أوصي بـ Por Tu Casa دون تردد.',
          },
          author: { fr: 'Rachid H. (Client démo)', ar: 'رشيد ح. (عميل تجريبي)' },
          context: { fr: 'Location T2 · Av. Al Joulane', ar: 'كراء T2 · شارع الجولان' },
        },
        {
          quote: {
            fr: 'Villa à M’Diq trouvée en deux visites, dossier notarial préparé sans aucune erreur.',
            ar: 'فيلا في مضيق وجدناها بزيارتين وملف توثيقي معدّ دون أي خطأ.',
          },
          author: { fr: 'Sofia & Karim D. (Clients démo)', ar: 'صوفيا وكريم د. (عميلان تجريبيان)' },
          context: { fr: 'Achat villa · M’Diq', ar: 'شراء فيلا · مضيق' },
        },
        {
          quote: {
            fr: 'Toujours joignables, conseils honnêtes sur les prix et un vrai sens du service.',
            ar: 'متواصلون دائماً ونصائح صادقة في الأسعار وsense حقيقي للخدمة.',
          },
          author: { fr: 'Nadia F. (Cliente démo)', ar: 'نادية ف. (عميلة تجريبية)' },
          context: { fr: 'Vente terrain · Cabo Negro', ar: 'بيع بقعة · كابو نيغرو' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'N 11 Rue 04 · Av. Al Joulane',
        ar: 'رقم 11 زنقة 04 · شارع الجولان',
      },
      headline: {
        fr: 'Trouvons votre prochaine adresse.',
        ar: 'لنجد عنوانكم القادم.',
      },
      description: {
        fr: 'Por Tu Casa vous répond au 06 62 36 21 11, à partir de 15h00.',
        ar: 'يجيبكم Por Tu Casa على الرقم 06 62 36 21 11، ابتداءً من 15:00.',
      },
      image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    },
    properties: porTuCasaProperties,
  },

  'masira-immobilier': {
    slug: 'masira-immobilier',
    name: 'Masira Immobilier',
    arabicName: 'مسيرة للعقار',
    logoStyle: 'prestige',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Agent immobilier · Av. Lamfadal Afilal · Tétouan',
      ar: 'وكيل عقاري · شارع لامفضل أفيلال · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Votre projet immobilier, notre sérieux',
      ar: 'مشروعكم العقاري وجدّيتنا',
    },
    description: {
      fr: 'Masira Immobilier accompagne acheteurs, vendeurs et locataires à Tétouan — villas, appartements et terrains — avec une note de 4,8★.',
      ar: 'ترافق مسيرة للعقار المشترين والبائعين والمستأجرين بتطوان — فيلات وشقق وأبقعة — بتقييم 4.8★.',
    },
    colors: {
      primary: '#17555E',
      primaryText: '#F2FAFA',
      secondary: '#E8F2F3',
      surface: '#FFFFFF',
      surfaceMuted: '#E3EEEF',
      accent: '#E3A857',
      accentText: '#2B1B05',
      text: '#10262A',
      textMuted: '#4C6469',
      border: '#D3E3E5',
    },
    typography: {
      displayFont: '"Manrope", system-ui, sans-serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
    heroImageAlt: {
      fr: 'Villa avec piscine proposée par Masira Immobilier à Tétouan',
      ar: 'فيلا بمسبح تقدمها مسيرة للعقار بتطوان',
    },
    heroHeadline: {
      fr: 'Un projet immobilier',
      ar: 'مشروع عقاري',
    },
    heroHeadlineAccent: {
      fr: 'mené avec sérieux.',
      ar: 'يُدار بجدّية.',
    },
    heroDescription: {
      fr: 'De l’Avenue Lamfadal Afilal au Lot Souani, Masira Immobilier vous accompagne de la première visite jusqu’à la signature — note de 4,8★ sur Google.',
      ar: 'من شارع لامفضل أفيلال إلى لوت الصواني، ترافقكم مسيرة للعقار من أول زيارة إلى التوقيع — تقييم 4.8★ على جوجل.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 10',
    whatsapp: '+212 6 00 00 00 10',
    email: 'contact@masira-demo.elarque.ma',
    address: {
      fr: 'N, 106 Av. Lamfadal Afilal, Tétouan 93040',
      ar: 'الرقم 106، شارع لامفضل أفيلال، تطوان 93040',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 21h00 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 21:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Masira Immobilier · Av. Lamfadal Afilal',
        ar: 'مسيرة للعقار · شارع لامفضل أفيلال',
      },
      headline: {
        fr: 'La confiance d’abord, la transaction ensuite.',
        ar: 'الثقة أولاً، الصفقة بعدها.',
      },
      lead: {
        fr: 'Une agence du Nord reconnue pour son sérieux : nos clients nous recommandent pour leur professionnalisme.',
        ar: 'وكالة شمالية معروفة بجدّيتها: يوصي بنا عملاؤنا لاحترافيتهم.',
      },
      body: {
        fr: 'Spécialistes du marché de Tétouan et de sa côte, nous suivons chaque dossier de la visite jusqu’au notaire. Villas Avenue Lamfadal Afilal, appartements Avenue des FAR, penthouses au Souani ou terrains : chaque bien est vérifié, chaque étape expliquée. Note de 4,8★ sur Google, 10 avis.',
        ar: 'متخصصون في سوق تطوان وساحلها، نتابع كل ملف من الزيارة إلى الموثق. فيلات بشارع لامفضل أفيلال وشقق بشارع FAR وبنتهاوس بالصواني وأبقعة: كل عقار يُدقق وكل خطوة تُشرح. تقييم 4.8★ على جوجل، 10 تقييمات.',
      },
      mainImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      ctaLabel: {
        fr: 'Notre manière de faire',
        ar: 'طريقتنا في العمل',
      },
    },
    categoriesTitle: {
      fr: 'Explorer nos biens',
      ar: 'استكشفوا عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Villas, appartements, terrains et studios à Tétouan.',
      ar: 'فيلات وشقق وأبقعة وستوديوهات بتطوان',
    },
    categories: [
      {
        id: 'masira-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas & Penthouses', ar: 'فيلات وبنتهاوس' },
        subtitle: { fr: 'Lamfadal Afilal & Souani', ar: 'لامفضل أفيلال والصواني' },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: { fr: 'Jardins & piscines', ar: 'حدائق ومسابح' },
      },
      {
        id: 'masira-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements', ar: 'شقق' },
        subtitle: { fr: 'Av. des FAR & centre', ar: 'شارع FAR والوسط' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'masira-cat-land',
        filterType: 'land',
        title: { fr: 'Terrains', ar: 'أبقعة' },
        subtitle: { fr: 'Tétouan résidentiel', ar: 'تطوان السكنية' },
        image: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
        countLabel: { fr: 'Titres vérifiés', ar: 'رسوم مدققة' },
      },
      {
        id: 'masira-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Masira Immobilier · Tétouan', ar: 'مسيرة للعقار · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Masira',
      ar: 'اختيار مسيرة',
    },
    signatureSubtitle: {
      fr: 'Trois adresses phares à Tétouan.',
      ar: 'ثلاثة عناوين بارزة بتطوان.',
    },
    signatureSlugs: [
      'villa-lamfadal-afilal-masira',
      'penthouse-lot-souani-masira',
      'appartement-av-des-far-masira',
    ],
    about: {
      title: {
        fr: 'Une agence sérieuse, notée 4,8★',
        ar: 'وكالة جادّة بتقييم 4.8★',
      },
      lead: {
        fr: 'Masira Immobilier est notée 4,8★ par 10 clients sur Google.',
        ar: 'تحصل مسيرة للعقار على تقييم 4.8★ من 10 عملاء على جوجل.',
      },
      body: {
        fr: 'Notre force tient dans le suivi : un interlocuteur unique, des dossiers vérifiés et des délais tenus. De la visite à la signature notariale, nous accompagnons vendeurs, acheteurs et locataires avec la même exigence — y compris après la vente, avec le rapatriement des fonds et les démarches administratives.',
        ar: 'قوتنا في المتابعة: مخاطب واحد وملفات مدققة وآجال محترمة. من الزيارة إلى التوقيع التوثيقي، نرافق البائعين والمشترين والمستأجرين بالمعيار نفسه — حتى بعد البيع، مع تحويل الأوراق والمساطر الإدارية.',
      },
      values: {
        fr: [
          'Note 4,8★ sur Google · 10 avis (réel)',
          'N 106 Av. Lamfadal Afilal, Tétouan 93040 (réel)',
          'Ouvert jusqu’à 21h00 (réel)',
        ],
        ar: [
          'تقييم 4.8★ على جوجل · 10 تقييمات (فعلي)',
          'الرقم 106 شارع لامفضل أفيلال، تطوان 93040 (فعلي)',
          'مفتوح حتى الساعة 21:00 (فعلي)',
        ],
      },
      stats: [
        {
          value: '4,8★',
          label: { fr: 'Note Google · 10 avis (réel)', ar: 'تقييم جوجل · 10 تقييمات (فعلي)' },
        },
        {
          value: '21h',
          label: { fr: 'Fermeture quotidienne (réel)', ar: 'الإغلاق اليومي (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Masira',
      ar: 'منهجية مسيرة',
    },
    advantagesSubtitle: {
      fr: 'Quatre engagements, du premier appel à la signature.',
      ar: 'أربعة التزامات من أول اتصال إلى التوقيع.',
    },
    advantages: [
      {
        id: 'verification',
        icon: 'shield',
        title: { fr: 'Biens vérifiés', ar: 'عقارات مدققة' },
        description: {
          fr: 'Titres, superficies et état général contrôlés avant présentation.',
          ar: 'الرسوم والمساحات والحالة العامة تُفحص قبل العرض.',
        },
      },
      {
        id: 'suivi',
        icon: 'compass',
        title: { fr: 'Suivi complet', ar: 'متابعة كاملة' },
        description: {
          fr: 'Un interlocuteur unique jusqu’à la remise des clés.',
          ar: 'مخاطب واحد إلى غاية تسليم المفاتيح.',
        },
      },
      {
        id: 'disponibilite',
        icon: 'key',
        title: { fr: 'Ouvert jusqu’à 21h', ar: 'مفتوح حتى 21:00' },
        description: {
          fr: 'Une équipe disponible tard le soir, tous les jours.',
          ar: 'فريق متاح حتى وقت متأخر كل يوم.',
        },
      },
      {
        id: 'transparence',
        icon: 'landmark',
        title: { fr: 'Transparence', ar: 'شفافية' },
        description: {
          fr: 'Prix, charges et délais expliqués avant tout engagement.',
          ar: 'الأسعار والتكاليف والآجال تُشرح قبل أي التزام.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Avenue Lamfadal Afilal',
        ar: 'أسلوب الحياة · شارع لامفضل أفيلال',
      },
      headline: {
        fr: 'Le Tétouan résidentiel au quotidien.',
        ar: 'تطوان السكنية في الحياة اليومية.',
      },
      lead: {
        fr: 'Écoles, marchés, parcs et accès direct au centre : l’Avenue Lamfadal Afilal offre un cadre familial prisé.',
        ar: 'مدارس وأسواق وحدائق ووصول مباشر للوسط: يوفر شارع لامفضل أفيلال إطاراً عائلياً محبوباً.',
      },
      mainImage: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: { fr: 'Avenue Lamfadal Afilal', ar: 'شارع لامفضل أفيلال' },
          description: {
            fr: 'Résidences récentes, commerces de proximité et calme.',
            ar: 'إقامات حديثة ومحلات قريبة وهدوء.',
          },
        },
        {
          title: { fr: 'Lot Souani', ar: 'لوت الصواني' },
          description: {
            fr: 'Nouvelles adresses entre aéroport et centre-ville.',
            ar: 'عناوين جديدة بين المطار ووسط المدينة.',
          },
        },
        {
          title: { fr: 'Centre de Tétouan', ar: 'وسط تطوان' },
          description: {
            fr: 'Université, Médina et administrés à quelques minutes.',
            ar: 'جامعة ومدينة عتيقة وإدارات على بعد دقائق.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Masira',
        ar: 'مشروعكم مع مسيرة',
      },
      headline: {
        fr: 'De la visite à la signature.',
        ar: 'من الزيارة إلى التوقيع.',
      },
      lead: {
        fr: 'Quatre étapes claires, un suivi constant.',
        ar: 'أربع مراحل واضحة ومتابعة مستمرة.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Nous contacter', ar: 'التواصل' },
          description: {
            fr: 'Appelez-nous ou passez au N 106 Av. Lamfadal Afilal.',
            ar: 'اتصلوا بنا أو مروا بالرقم 106 بشارع لامفضل أفيلال.',
          },
        },
        {
          number: '02',
          title: { fr: 'Définir le besoin', ar: 'تحديد الحاجة' },
          description: {
            fr: 'Budget, secteur et critères : nous ciblons le bon bien.',
            ar: 'الميزانية والمنطقة والمعايير: نستهدف العقار المناسب.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter et choisir', ar: 'المعاينة والاختيار' },
          description: {
            fr: 'Visites organisées et dossier complet sur chaque bien.',
            ar: 'زيارات منظمة وملف كامل عن كل عقار.',
          },
        },
        {
          number: '04',
          title: { fr: 'Signer et récupérer', ar: 'التوقيع والاستلام' },
          description: {
            fr: 'Dossier notarial suivi et remise des clés.',
            ar: 'ملف توثيقي متابع وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des clients suivis, notés 4,8★.',
        ar: 'عملاء متابعون بتقييم 4.8★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Villa Avenue Lamfadal Afilal achetée sans mauvaise surprise : dossier propre, délais tenus et accompagnement notarial impeccable.',
            ar: 'فيلا بشارع لامفضل أفيلال اشتريناها دون مفاجآت: ملف نظيف وآجال محترمة ومرافقة توثيقية مثالية.',
          },
          author: { fr: 'Youssef A. (Client démo)', ar: 'يوسف أ. (عميل تجريبي)' },
          context: { fr: 'Achat villa · Tétouan', ar: 'شراء فيلا · تطوان' },
        },
        {
          quote: {
            fr: 'Équipe disponible jusqu’à 21h, réponses rapides et appartement conforme à la visite.',
            ar: 'فريق متاح حتى 21:00 وردود سريعة وشقة مطابقة للمعاينة.',
          },
          author: { fr: 'Salma K. (Cliente démo)', ar: 'سلمى ك. (عميلة تجريبية)' },
          context: { fr: 'Location T3 · Av. des FAR', ar: 'كراء T3 · شارع FAR' },
        },
        {
          quote: {
            fr: 'Terrain viabilisé acheté en deux semaines, titres vérifiés et études coordonnées par leur soin.',
            ar: 'بقعة مؤمّنة اشتريناها في أسبوعين ورسوم مدققة ودراسات منسقة منهم.',
          },
          author: { fr: 'Omar B. (Client démo)', ar: 'عمر ب. (عميل تجريبي)' },
          context: { fr: 'Achat terrain · Tétouan', ar: 'شراء بقعة · تطوان' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'N 106 Av. Lamfadal Afilal · Tétouan',
        ar: 'الرقم 106 شارع لامفضل أفيلال · تطوان',
      },
      headline: {
        fr: 'Parlons de votre projet immobilier.',
        ar: 'لنتحدث عن مشروعكم العقاري.',
      },
      description: {
        fr: 'Masira Immobilier vous répond jusqu’à 21h00, du lundi au samedi.',
        ar: 'تجيبكم مسيرة للعقار حتى الساعة 21:00، من الاثنين إلى السبت.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: masiraProperties,
  },

  'hajar-beniache': {
    slug: 'hajar-beniache',
    name: 'Hajar Beniache',
    arabicName: 'عقارات هاجر بنيعش',
    logoStyle: 'atlas',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Av. des FAR · Tétouan',
      ar: 'وكالة عقارية · شارع القوات المسلحة الملكية · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: '54 clients nous font confiance',
      ar: '54 عميلاً يثقون بنا',
    },
    description: {
      fr: 'Hajar Beniache : agence immobilière à Tétouan notée 5,0★ par 54 clients sur Google.',
      ar: 'عقارات هاجر بنيعش: وكالة عقارية بتطوان تحصل على 5.0★ من 54 عميلاً على جوجل.',
    },
    colors: {
      primary: '#7A2E3B',
      primaryText: '#FBF3F4',
      secondary: '#F4E9EB',
      surface: '#FFFFFF',
      surfaceMuted: '#EFE2E5',
      accent: '#C9A227',
      accentText: '#241C02',
      text: '#231417',
      textMuted: '#675256',
      border: '#E4D5D8',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"Manrope", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
    heroImageAlt: {
      fr: 'Villa proposée par Hajar Beniache à Tétouan',
      ar: 'فيلا تقدمها عقارات هاجر بنيعش بتطوان',
    },
    heroHeadline: {
      fr: 'L’immobilier à Tétouan,',
      ar: 'العقار بتطوان،',
    },
    heroHeadlineAccent: {
      fr: 'noté 5,0★.',
      ar: 'بتقييم 5.0★.',
    },
    heroDescription: {
      fr: 'Villas, appartements et terrains Avenue des FAR et ses environs : 54 clients nous confient leurs projets, et la note sur Google le confirme.',
      ar: 'فيلات وشقق وأبقعة بشارع FAR وضواحيها: 54 عميلاً ي يوكلوننا بمشاريعهم، وتقييم جوجل يؤكد ذلك.',
    },
    heroPrimaryCta: {
      fr: 'Découvrir nos biens',
      ar: 'اكتشفوا عقاراتنا',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 11',
    whatsapp: '+212 6 00 00 00 11',
    email: 'contact@hajar-demo.elarque.ma',
    address: {
      fr: 'Av. des FAR, Tétouan 93000',
      ar: 'شارع القوات المسلحة الملكية، تطوان 93000',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 18h30 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 18:30 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Hajar Beniache · Av. des FAR',
        ar: 'عقارات هاجر بنيعش · شارع FAR',
      },
      headline: {
        fr: 'Une relation qui dure, une note qui le prouve.',
        ar: 'علاقة تدوم وتقييم يؤكد ذلك.',
      },
      lead: {
        fr: '5,0★ sur Google : la confiance de 54 clients raconte notre façon de travailler.',
        ar: '5.0★ على جوجل: ثقة 54 عميلاً تروي طريقة عملنا.',
      },
      body: {
        fr: 'Basée Avenue des FAR à Tétouan, Hajar Beniache accompagne chaque projet avec écoute et rigueur : sélection locataire, dossiers notariaux, estimations gratuites et suivi après-vente. Nos clients apprécient notre transparence sur les prix et nos délais tenus — 54 avis, note parfaite.',
        ar: 'مقرها بشارع FAR بتطوان، ترافق عقارات هاجر بنيعش كل مشروع بإنصات ودقة: اختيار المستأجرين وملفات توثيقية وتقديرات مجانية ومتابعة بعد البيع. يقدّر عملاؤنا شفافيتنا في الأسعار وآجالنا المحترمة — 54 تقييماً ومثالي.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      ctaLabel: {
        fr: 'Nos domaines d’expertise',
        ar: 'مجالات خبرتنا',
      },
    },
    categoriesTitle: {
      fr: 'Nos biens',
      ar: 'عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Avenue des FAR, Médina et côte de Tétouan.',
      ar: 'شارع FAR والمدينة العتيقة وساحل تطوان.',
    },
    categories: [
      {
        id: 'hajar-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements & Penthouses', ar: 'شقق وبنتهاوس' },
        subtitle: { fr: 'Av. des FAR & centre', ar: 'شارع FAR والوسط' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'hajar-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Av. Alger & Tétouan', ar: 'شارع الجزائر وتطوان' },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: { fr: 'Piscines & jardins', ar: 'مسابح وحدائق' },
      },
      {
        id: 'hajar-cat-houses-land',
        filterType: 'house',
        title: { fr: 'Maisons & Terrains', ar: 'منازل وأبقعة' },
        subtitle: { fr: 'Tétouan & M’Diq', ar: 'تطوان ومضيق' },
        image: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        countLabel: { fr: 'Familles & investissement', ar: 'عائلات واستثمار' },
      },
      {
        id: 'hajar-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Hajar Beniache · Tétouan', ar: 'هاجر بنيعش · تطوان' },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Hajar Beniache',
      ar: 'اختيار هاجر بنيعش',
    },
    signatureSubtitle: {
      fr: 'Trois dossiers plébiscités par nos clients.',
      ar: 'ثلاثة ملفات يحبها عملاؤنا.',
    },
    signatureSlugs: [
      'villa-avec-piscine-av-alger-hajar',
      'appartement-t3-av-des-far-hajar',
      'penthouse-terrasse-pres-medina-hajar',
    ],
    about: {
      title: {
        fr: '54 clients, une note parfaite',
        ar: '54 عميلاً وتقييم مثالي',
      },
      lead: {
        fr: 'Hajar Beniache est notée 5,0★ par 54 clients sur Google.',
        ar: 'يحصل عقارات هاجر بنيعش على تقييم 5.0★ من 54 عميلاً على جوجل.',
      },
      body: {
        fr: 'Une note parfaite sur 54 avis n’est pas un hasard : elle vient d’un travail constant sur la transparence, la disponibilité et le suivi. Chaque bien est présenté avec ses atouts réels, chaque état des frais expliqué, chaque étape notariale accompagnée — de la première visite à la remise des clés.',
        ar: 'تقييم مثالي على 54 تقييماً ليس مصادفة: بل نتيجة عمل مستمر على الشفرافية والتوفر والمتابعة. كل عقار يُعرض بمزاياه الحقيقية وكل كلفة تُشرح وكل خطوة توثيقية تُرافق — من أول زيارة إلى تسليم المفاتيح.',
      },
      values: {
        fr: [
          'Note 5,0★ sur Google · 54 avis (réel)',
          'Av. des FAR, Tétouan 93000 (réel)',
          'Ferme à 18h30 · estimations gratuites',
        ],
        ar: [
          'تقييم 5.0★ على جوجل · 54 تقييماً (فعلي)',
          'شارع FAR، تطوان 93000 (فعلي)',
          'الإغلاق على 18:30 · تقديرات مجانية',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: { fr: 'Note Google · 54 avis (réel)', ar: 'تقييم جوجل · 54 تقييماً (فعلي)' },
        },
        {
          value: '54',
          label: { fr: 'Clients accompagnés (réel)', ar: 'عملاء مرفقون (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Hajar',
      ar: 'منهجية هاجر',
    },
    advantagesSubtitle: {
      fr: 'Ce que 54 clients ont apprécié.',
      ar: 'ما ارتضاه 54 عميلاً.',
    },
    advantages: [
      {
        id: 'transparence',
        icon: 'shield',
        title: { fr: 'Prix transparents', ar: 'أسعار شفافة' },
        description: {
          fr: 'Estimations honnêtes et frais expliqués dès le départ.',
          ar: 'تقديرات صادقة وتكاليف موضحة من البداية.',
        },
      },
      {
        id: 'disponibilite',
        icon: 'compass',
        title: { fr: 'Écoute constante', ar: 'إنصات دائم' },
        description: {
          fr: 'Une équipe joignable et réactive du lundi au samedi.',
          ar: 'فريق متاح ومتجاوب من الاثنين إلى السبت.',
        },
      },
      {
        id: 'notaire',
        icon: 'landmark',
        title: { fr: 'Suivi notarial', ar: 'متابعة توثيقية' },
        description: {
          fr: 'Dossiers vérifiés et coordination jusqu’à l’acte.',
          ar: 'ملفات مدققة وتنسيق إلى غاية العقد.',
        },
      },
      {
        id: 'gestion',
        icon: 'key',
        title: { fr: 'Gestion locative', ar: 'تدبير كرائي' },
        description: {
          fr: 'Sélection locataire, quittances et suivi pour les propriétaires.',
          ar: 'اختيار المستأجر والإيصالات والمتابعة للمالكين.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Avenue des FAR',
        ar: 'أسلوب الحياة · شارع FAR',
      },
      headline: {
        fr: 'Le cœur battant de Tétouan.',
        ar: 'قلب تطوان النابض.',
      },
      lead: {
        fr: 'L’Avenue des FAR relie quartiers résidentiels, commerces et université : un secteur vivant toute l’année.',
        ar: 'يربط شارع FAR الأحياء السكنية والمحلات والجامعة: منطقة نشطة طوال السنة.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: { fr: 'Av. des FAR', ar: 'شارع FAR' },
          description: {
            fr: 'Commerces, cafés et transports au quotidien.',
            ar: 'محلات ومطاعم ونقل في الحياة اليومية.',
          },
        },
        {
          title: { fr: 'Médina de Tétouan', ar: 'مدينة تطوان العتيقة' },
          description: {
            fr: 'Patrimoine mondial UNESCO à quelques minutes.',
            ar: 'تراث عالمي لدى اليونسكو على بعد دقائق.',
          },
        },
        {
          title: { fr: 'Côte proche', ar: 'الساحل القريب' },
          description: {
            fr: 'Martil et M’Diq pour les week-ends.',
            ar: 'مرتيل ومضيق لنهايات الأسبوع.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Hajar',
        ar: 'مشروعكم مع هاجر',
      },
      headline: {
        fr: 'Un accompagnement sans faille.',
        ar: 'مرافقة لا تخطئ.',
      },
      lead: {
        fr: 'La méthode qui a convaincu 54 clients.',
        ar: 'المنهجية التي أقنعت 54 عميلاً.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Prendre contact', ar: 'التواصل' },
          description: {
            fr: 'Un appel ou un passage Avenue des FAR.',
            ar: 'اتصال أو مرور بشارع FAR.',
          },
        },
        {
          number: '02',
          title: { fr: 'Estimer gratuitement', ar: 'التقدير المجاني' },
          description: {
            fr: 'Estimation honnête de votre bien, sans engagement.',
            ar: 'تقدير صادق لعقاركم دون التزام.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter', ar: 'المعاينة' },
          description: {
            fr: 'Biens présentés avec leurs vrais atouts.',
            ar: 'عقارات تُعرض ببياناتها الحقيقية.',
          },
        },
        {
          number: '04',
          title: { fr: 'Conclure', ar: 'الإحراز' },
          description: {
            fr: 'Signature notariale suivie et clés remises.',
            ar: 'توقيع توثيقي متابع وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Une note de 5,0★ sur 54 avis.',
        ar: 'تقييم 5.0★ على 54 تقييماً.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Estimation juste, vente conclue rapidement et dossier notarial impeccable. Une équipe digne de confiance.',
            ar: 'تقدير عادل وبيع مكتمل بسرعة وملف توثيقي مثالي. فريق جدير بالثقة.',
          },
          author: { fr: 'Khadija M. (Cliente démo)', ar: 'خديجة م. (عميلة تجريبية)' },
          context: { fr: 'Vente appartement · Av. des FAR', ar: 'بيع شقة · شارع FAR' },
        },
        {
          quote: {
            fr: 'Penthouse près de la Médina trouvé en trois visites, toutes les questions réglées avant la signature.',
            ar: 'بنتهاوس قرب المدينة العتيقة وجدناه بثلاث زيارات وكل الأسئلة حُلت قبل التوقيع.',
          },
          author: { fr: 'Rachid T. (Client démo)', ar: 'رشيد ت. (عميل تجريبي)' },
          context: { fr: 'Achat penthouse · Tétouan', ar: 'شراء بنتهاوس · تطوان' },
        },
        {
          quote: {
            fr: 'Gestion locative au top : locataire sélectionné, quittances ponctuelles et zéro souci.',
            ar: 'تدبير كرائي في القمة: مستأجر منتقى وإيصالات في وقتها وصفر هموم.',
          },
          author: { fr: 'Fatima Z. (Cliente démo)', ar: 'فاطمة ز. (عميلة تجريبية)' },
          context: { fr: 'Propriétaire · Av. des FAR', ar: 'ملّاك · شارع FAR' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Av. des FAR · Tétouan 93000',
        ar: 'شارع FAR · تطوان 93000',
      },
      headline: {
        fr: 'Confiez-nous votre projet.',
        ar: 'اختاروا مشروعكم لنا.',
      },
      description: {
        fr: 'Hajar Beniache vous répond jusqu’à 18h30, du lundi au samedi.',
        ar: 'تجيبكم عقارات هاجر بنيعش حتى الساعة 18:30، من الاثنين إلى السبت.',
      },
      image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    },
    properties: hajarProperties,
  },

  'atlasia-realty': {
    slug: 'atlasia-realty',
    name: 'Atlasia Realty',
    arabicName: 'أطلسيا للعقار',
    logoStyle: 'vip',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Av. Alger · Tétouan',
      ar: 'وكالة عقارية · شارع الجزائر · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Une nouvelle adresse à Tétouan',
      ar: 'عنوان جديد بتطوان',
    },
    description: {
      fr: 'Atlasia Realty : agence immobilière Avenue Alger à Tétouan, notée 5,0★ sur Google.',
      ar: 'أطلسيا ريلتي: وكالة عقارية بشارع الجزائر بتطوان، تحصل على 5.0★ على جوجل.',
    },
    colors: {
      primary: '#1F5673',
      primaryText: '#F2F8FB',
      secondary: '#E9F1F6',
      surface: '#FFFFFF',
      surfaceMuted: '#E1ECF3',
      accent: '#F0B66A',
      accentText: '#2C1B05',
      text: '#12232E',
      textMuted: '#4E6472',
      border: '#D5E3EC',
    },
    typography: {
      displayFont: '"Cormorant Garamond", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
    heroImageAlt: {
      fr: 'Villa proposée par Atlasia Realty à Tétouan',
      ar: 'فيلا تقدمها أطلسيا ريلتي بتطوان',
    },
    heroHeadline: {
      fr: 'L’immobilier pensé',
      ar: 'عقار يُفكَّر',
    },
    heroHeadlineAccent: {
      fr: 'autrement.',
      ar: 'بطريقة أخرى.',
    },
    heroDescription: {
      fr: 'Atlasia Realty accompagne vos projets Avenue Alger et sur toute la région de Tétouan : location, vente et terrains, avec une note parfaite de 5,0★.',
      ar: 'ترافق أطلسيا ريلتي مشاريعكم بشارع الجزائر وبرسم تطوان كامل: كراء وبيع وأبقعة، بتقييم مثالي 5.0★.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 5 39 00 00 12',
    whatsapp: '+212 6 00 00 00 12',
    email: 'contact@atlasia-demo.elarque.ma',
    address: {
      fr: 'Av. Alger, Tétouan 93000',
      ar: 'شارع الجزائر، تطوان 93000',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 18h00 (Lun – Sam)',
      ar: 'مفتوح · يغلق على الساعة 18:00 (الإثنين – السبت)',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Atlasia Realty · Av. Alger',
        ar: 'أطلسيا ريلتي · شارع الجزائر',
      },
      headline: {
        fr: 'La clarté, du premier échange à la signature.',
        ar: 'الوضوح من أول تبادل إلى التوقيع.',
      },
      lead: {
        fr: 'Une agence jeune qui fait les choses proprement : dossiers complets et réponses rapides.',
        ar: 'وكالة شابة تدير الأمور بنظافة: ملفات كاملة وردود سريعة.',
      },
      body: {
        fr: 'Installée Avenue Alger à Tétouan, Atlasia Realty couvre la location, la vente et les terrains sur la ville et sa côte — Cabo Negro, M’Diq, le centre-ville et la Médina. Chaque bien est présenté avec des informations exactes, chaque visite est préparée, chaque dossier avance à un rythme clair. Note de 5,0★ sur Google.',
        ar: 'مقيمة بشارع الجزائر بتطوان، تغطي أطلسيا ريلتي الكراء والبيع والأبقعة بالمدينة وساحلها — كابو نيغرو ومضيق ووسط المدينة والمدينة العتيقة. كل عقار يُعرض بمعلومات دقيقة وكل زيارة تُعدّ وكل ملف يتقدم بإيقاع واضح. تقييم 5.0★ على جوجل.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      ctaLabel: {
        fr: 'Découvrir l’agence',
        ar: 'اكتشفوا الوكالة',
      },
    },
    categoriesTitle: {
      fr: 'Explorer les biens',
      ar: 'استكشفوا العقارات',
    },
    categoriesSubtitle: {
      fr: 'Locations et ventes entre Av. Alger et la côte.',
      ar: 'كراء وبيع بين شارع الجزائر والساحل.',
    },
    categories: [
      {
        id: 'atlasia-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements & Penthouses', ar: 'شقق وبنتهاوس' },
        subtitle: { fr: 'Av. Alger & centre-ville', ar: 'شارع الجزائر ووسط المدينة' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'atlasia-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Cabo Negro & Tétouan', ar: 'كابو نيغرو وتطوان' },
        image: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
        countLabel: { fr: 'Piscines & domaines', ar: 'مسابح ومجمّعات' },
      },
      {
        id: 'atlasia-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons & Terrains', ar: 'منازل وأبقعة' },
        subtitle: { fr: 'Presse Médina & périphérie', ar: 'قرب المدينة العتيقة والضاحية' },
        image: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        countLabel: { fr: 'Titres vérifiés', ar: 'رسوم مدققة' },
      },
      {
        id: 'atlasia-cat-all',
        filterType: 'all',
        title: { fr: 'Tous les biens', ar: 'كل العقارات' },
        subtitle: { fr: 'Atlasia Realty · Tétouan', ar: 'أطلسيا ريلتي · تطوان' },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Atlasia',
      ar: 'اختيار أطلسيا',
    },
    signatureSubtitle: {
      fr: 'Trois adresses du moment à Tétouan.',
      ar: 'ثلاثة عناوين للحظة بتطوان.',
    },
    signatureSlugs: [
      'villa-piscine-cabo-negro-atlasia',
      'penthouse-avec-terrasse-av-alger-atlasia',
      'appartement-t2-location-av-alger-atlasia',
    ],
    about: {
      title: {
        fr: 'Une agence notée 5,0★',
        ar: 'وكالة بتقييم 5.0★',
      },
      lead: {
        fr: 'Atlasia Realty est notée 5,0★ sur Google.',
        ar: 'يحصل أطلسيا ريلتي على تقييم 5.0★ على جوجل.',
      },
      body: {
        fr: 'Notre réputation tient à trois choses : des informations exactes sur chaque bien, des réponses rapides à chaque demande et un suivi régulier jusqu’à la signature. Que vous louiez un T2 Avenue Alger ou achetiez une villa à Cabo Negro, vous bénéficiez du même niveau d’attention.',
        ar: 'سمعتنا تكمن في ثلاثة أشياء: معلومات دقيقة عن كل عقار وردود سريعة على كل طلب ومتابعة منتظمة إلى غاية التوقيع. سواء استأجرتم T2 بشارع الجزائر أو اشتريتم فيلا بكابو نيغرو، تستفيدون من مستوى الاهتمام نفسه.',
      },
      values: {
        fr: [
          'Note 5,0★ sur Google (réel)',
          'Av. Alger, Tétouan 93000 (réel)',
          'Location, vente et terrains',
        ],
        ar: [
          'تقييم 5.0★ على جوجل (فعلي)',
          'شارع الجزائر، تطوان 93000 (فعلي)',
          'كراء وبيع وأبقعة',
        ],
      },
      stats: [
        {
          value: '5,0★',
          label: { fr: 'Note Google (réel)', ar: 'تقييم جوجل (فعلي)' },
        },
        {
          value: '18h',
          label: { fr: 'Fermeture quotidienne', ar: 'الإغلاق اليومي' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Atlasia',
      ar: 'منهجية أطلسيا',
    },
    advantagesSubtitle: {
      fr: 'Simple, clair et sans mauvaise surprise.',
      ar: 'بسيطة وواضحة دون مفاجآت.',
    },
    advantages: [
      {
        id: 'exactitude',
        icon: 'shield',
        title: { fr: 'Informations exactes', ar: 'معلومات دقيقة' },
        description: {
          fr: 'Surfaces, prix et état conformes à la réalité du bien.',
          ar: 'المساحات والأسعار والحالة مطابقة لواقع العقار.',
        },
      },
      {
        id: 'rapidite',
        icon: 'compass',
        title: { fr: 'Réponses rapides', ar: 'ردود سريعة' },
        description: {
          fr: 'Chaque demande reçoit une réponse dans la journée.',
          ar: 'كل طلب يجد جوابه في نفس اليوم.',
        },
      },
      {
        id: 'selection',
        icon: 'key',
        title: { fr: 'Biens sélectionnés', ar: 'عقارات منتقاة' },
        description: {
          fr: 'Seuls des biens conformes à votre recherche sont présentés.',
          ar: 'لا تُعرض إلا عقارات تطابق بحثكم.',
        },
      },
      {
        id: 'suivi',
        icon: 'landmark',
        title: { fr: 'Suivi jusqu’à la signature', ar: 'متابعة إلى التوقيع' },
        description: {
          fr: 'Dossier notarial coordonné et clés remises en main propre.',
          ar: 'ملف توثيقي منسق وتسليم المفاتيح باليد.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Avenue Alger',
        ar: 'أسلوب الحياة · شارع الجزائر',
      },
      headline: {
        fr: 'Le centre de Tétouan à portée.',
        ar: 'وسط تطوان في المتناول.',
      },
      lead: {
        fr: 'Commerces, écoles et transports : l’Avenue Alger est une adresse pratique pour la vie quotidienne.',
        ar: 'محلات ومدارس ونقل: شارع الجزائر عنوان عملي للحياة اليومية.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      highlights: [
        {
          title: { fr: 'Av. Alger', ar: 'شارع الجزائر' },
          description: {
            fr: 'Artère centrale, commerces et services au quotidien.',
            ar: 'شريان مركزي ومحلات وخدمات يومية.',
          },
        },
        {
          title: { fr: 'Centre-ville', ar: 'وسط المدينة' },
          description: {
            fr: 'Université, Médina et administrés à quelques minutes.',
            ar: 'جامعة ومدينة عتيقة وإدارات على بعد دقائق.',
          },
        },
        {
          title: { fr: 'La côte', ar: 'الساحل' },
          description: {
            fr: 'Martil, M’Diq et Cabo Negro pour le week-end.',
            ar: 'مرتيل ومضيق وكابو نيغرو لنهاية الأسبوع.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Atlasia',
        ar: 'مشروعكم مع أطلسيا',
      },
      headline: {
        fr: 'Quatre étapes, zéro friction.',
        ar: 'أربع مراحل وصفر احتكاك.',
      },
      lead: {
        fr: 'Une méthode simple, pensée pour vous faire gagner du temps.',
        ar: 'منهجية بسيطة صُمّمت لتوفير وقتكم.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Nous écrire', ar: 'المراسلة' },
          description: {
            fr: 'Un message ou un appel : nous répondons dans la journée.',
            ar: 'رسالة أو اتصال: نجيب في نفس اليوم.',
          },
        },
        {
          number: '02',
          title: { fr: 'Recevoir une sélection', ar: 'اختيار' },
          description: {
            fr: 'Une short-list de biens qui correspondent vraiment.',
            ar: 'قائمة قصيرة من العقارات التي تطابق فعلاً.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter', ar: 'المعاينة' },
          description: {
            fr: 'Visites organisées avec toutes les informations.',
            ar: 'زيارات منظمة مع كل المعلومات.',
          },
        },
        {
          number: '04',
          title: { fr: 'Finaliser', ar: 'الإنجاز' },
          description: {
            fr: 'Dossier notarial coordonné jusqu’aux clés.',
            ar: 'ملف توثيقي منسق إلى غاية المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’experience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'La simplicité, notée 5,0★.',
        ar: 'البساطة، بتقييم 5.0★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Sélection courte et pertinente, visites bien préparées et réponse le jour même. Très professionnels.',
            ar: 'اختيار قصير ودقيق وزيارات معدّة جيداً ورد في نفس اليوم. محترفون جداً.',
          },
          author: { fr: 'Nabil E. (Client démo)', ar: 'نبيل إ. (عميل تجريبي)' },
          context: { fr: 'Location T2 · Av. Alger', ar: 'كراء T2 · شارع الجزائر' },
        },
        {
          quote: {
            fr: 'Villa à Cabo Negro achetée sans stress : titre vérifié, études suivies et clés remises rapidement.',
            ar: 'فيلا بكابو نيغرو اشتريناها دون توتر: رسم مدقق ودراسات متابعة وتسليم سريع.',
          },
          author: { fr: 'Imane & Yassine R. (Clients démo)', ar: 'إيمان ويسين ر. (عميلان تجريبيان)' },
          context: { fr: 'Achat villa · Cabo Negro', ar: 'شراء فيلا · كابو نيغرو' },
        },
        {
          quote: {
            fr: 'Penthouse Avenue Alger : informations exactes, prix honnête et dossier notarial sans faute.',
            ar: 'بنتهاوس بشارع الجزائر: معلومات دقيقة وأسعار صادقة وملف توثيقي دون خطأ.',
          },
          author: { fr: 'Sofia L. (Cliente démo)', ar: 'صوفيا ل. (عميلة تجريبية)' },
          context: { fr: 'Achat penthouse · Tétouan', ar: 'شراء بنتهاوس · تطوان' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: 'Av. Alger · Tétouan 93000',
        ar: 'شارع الجزائر · تطوان 93000',
      },
      headline: {
        fr: 'Donnons une nouvelle adresse à votre projet.',
        ar: 'لنمنح مشروعكم عنواناً جديداً.',
      },
      description: {
        fr: 'Atlasia Realty vous répond du lundi au samedi, jusqu’à 18h00.',
        ar: 'تجيبكم أطلسيا ريلتي من الاثنين إلى السبت حتى الساعة 18:00.',
      },
      image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    },
    properties: atlasiaProperties,
  },

  'sodimar': {
    slug: 'sodimar',
    name: 'Agence immobilière Sodimar',
    arabicName: 'وكالة سوديمار العقارية',
    logoStyle: 'sun',
    heroStyle: 'cinematic',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Église de Martil · Tétouan',
      ar: 'وكالة عقارية · كنيسة مرتيل · تطوان',
    },
    city: { fr: 'Martil, Tétouan', ar: 'مرتيل، تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'L’immobilier au bord de mer',
      ar: 'العقار على ضفة البحر',
    },
    description: {
      fr: 'Sodimar : agence immobilière à Martil notée 4,8★ par 50 clients sur Google.',
      ar: 'سوديمار: وكالة عقارية بمرتيل تحصل على 4.8★ من 50 عميلاً على جوجل.',
    },
    colors: {
      primary: '#2A6F97',
      primaryText: '#F4F9FC',
      secondary: '#E9F2F8',
      surface: '#FFFFFF',
      surfaceMuted: '#DFEBF4',
      accent: '#F4A259',
      accentText: '#2C1806',
      text: '#10222E',
      textMuted: '#4C6572',
      border: '#D4E3EE',
    },
    typography: {
      displayFont: '"Playfair Display", Georgia, serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
    heroImageAlt: {
      fr: 'Villa proposée par Sodimar à Martil',
      ar: 'فيلا تقدمها سوديمار بمرتيل',
    },
    heroHeadline: {
      fr: 'Vivre à Martil,',
      ar: 'العيش في مرتيل،',
    },
    heroHeadlineAccent: {
      fr: 'l’espace en plus.',
      ar: 'مع مساحة إضافية.',
    },
    heroDescription: {
      fr: 'Sodimar vous accompagne sur le front de mer de Martil et à Tétouan : appartements, villas et terrains — 50 clients notent l’agence 4,8★.',
      ar: 'ترافقكم سوديمار على واجهة مرتيل وتطوان: شقق وفيلات وأبقعة — 50 عميلاً يقيمون الوكالة بـ 4.8★.',
    },
    heroPrimaryCta: {
      fr: 'Voir les biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous contacter',
      ar: 'تواصل معنا',
    },
    phone: '+212 7 07 31 75 85',
    whatsapp: '+212 7 07 31 75 85',
    email: 'contact@sodimar-demo.elarque.ma',
    address: {
      fr: 'Local N1, JP8G+F97 Église de Martil, 55 Av. Abderahman III, Martil 93150',
      ar: 'لوكل N1، JP8G+F97 كنيسة مرتيل، 55 شارع عبد الرحمن الثالث، مرتيل 93150',
    },
    workingHours: {
      fr: 'Fermé actuellement · Ouvre à 9h00 (mardi)',
      ar: 'مغلق حالياً · يفتح يوم الثلاثاء على الساعة 9:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Sodimar · Église de Martil',
        ar: 'سوديمار · كنيسة مرتيل',
      },
      headline: {
        fr: 'L’agence qui connaît chaque rue de Martil.',
        ar: 'الوكالة التي تعرف كل زنقة بمرتيل.',
      },
      lead: {
        fr: '50 clients nous confient leurs projets, note de 4,8★ sur Google.',
        ar: '50 عميلاً ي يوكلوننا بمشاريعهم، تقييم 4.8★ على جوجل.',
      },
      body: {
        fr: 'Au cœur de Martil, face à l’Église sur la 55 Avenue Abderahman III, Sodimar couvre la côte de Tétouan : appartements de standing, villas avec piscine, maisons familiales et terrains. Notre équipe ouvre à 9h00 et connaît chaque immeuble, chaque plage et chaque opportunité du secteur — notée 4,8★ par 50 clients.',
        ar: 'في قلب مرتيل أمام الكنيسة بشارع عبد الرحمن الثالث 55، تغطي سوديمار ساحل تطوان: شقق راقية وفيلات بمسبح ومنازل عائلية وأبقعة. يفتح فريقنا على الساعة 9:00 ويعرف كل عمارة وكل شاطئ وكل فرصة في المنطقة — تقييم 4.8★ من 50 عميلاً.',
      },
      mainImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      ctaLabel: {
        fr: 'Notre terrain de jeu',
        ar: 'ميدان لعبنا',
      },
    },
    categoriesTitle: {
      fr: 'Nos biens',
      ar: 'عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Du front de mer aux quartiers résidentiels.',
      ar: 'من الواجهة البحرية إلى الأحياء السكنية.',
    },
    categories: [
      {
        id: 'sodimar-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements & Penthouses', ar: 'شقق وبنتهاوس' },
        subtitle: { fr: 'Martil front de mer', ar: 'مرتيل الواجهة البحرية' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'sodimar-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Martil & alentours', ar: 'مرتيل وضواحيها' },
        image: '/src/assets/images/prestige_routecasa_villa_1796908501894.jpg',
        countLabel: { fr: 'Piscines & jardins', ar: 'مسابح وحدائق' },
      },
      {
        id: 'sodimar-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons & Terrains', ar: 'منازل وأبقعة' },
        subtitle: { fr: 'Av. Abderahman III & Martil', ar: 'شارع عبد الرحمن الثالث ومرتيل' },
        image: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        countLabel: { fr: 'Familles & investissement', ar: 'عائلات واستثمار' },
      },
      {
        id: 'sodimar-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Sodimar · Martil', ar: 'سوديمار · مرتيل' },
        image: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Sodimar',
      ar: 'اختيار سوديمار',
    },
    signatureSubtitle: {
      fr: 'Trois biens plébiscités sur la côte.',
      ar: 'ثلاثة عقارات محبوبة على الساحل.',
    },
    signatureSlugs: [
      'villa-avec-piscine-martil-sodimar',
      'appartement-t3-martil-sodimar',
      'penthouse-luxe-martil-sodimar',
    ],
    about: {
      title: {
        fr: 'Une agence du bord de mer, notée 4,8★',
        ar: 'وكالة على ضفة البحر بتقييم 4.8★',
      },
      lead: {
        fr: 'Sodimar est notée 4,8★ par 50 clients sur Google.',
        ar: 'تحصل سوديمار على تقييم 4.8★ من 50 عميلاً على جوجل.',
      },
      body: {
        fr: 'Depuis l’Église de Martil, nous suivons tout le marché côtier : locations saisonnières, résidences principales, ventes et terrains. Notre force : la connaissance intime du secteur — immeubles, plages, quartiers — et un service qui a convaincu 50 clients à leur retour sur Google.',
        ar: 'من كنيسة مرتيل، نتابع كل السوق الساحلي: كراء موسمي وإقامات رئيسية وبيع وأبقعة. قوتنا: الإلمام الدقيق بالمنطقة — عمارات وشواطئ وأحياء — وخدمة أقنعت 50 عميلاً بإعادة تقييمهم على جوجل.',
      },
      values: {
        fr: [
          'Note 4,8★ sur Google · 50 avis (réel)',
          '55 Av. Abderahman III, Martil 93150 (réel)',
          'Ouverture à 9h00 · 07 07 31 75 85 (réel)',
        ],
        ar: [
          'تقييم 4.8★ على جوجل · 50 تقييماً (فعلي)',
          '55 شارع عبد الرحمن الثالث، مرتيل 93150 (فعلي)',
          'الفتح على 9:00 · 07 07 31 75 85 (فعلي)',
        ],
      },
      stats: [
        {
          value: '4,8★',
          label: { fr: 'Note Google · 50 avis (réel)', ar: 'تقييم جوجل · 50 تقييماً (فعلي)' },
        },
        {
          value: '9h',
          label: { fr: 'Ouverture du mardi (réel)', ar: 'فتح يوم الثلاثاء (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Sodimar',
      ar: 'منهجية سوديمار',
    },
    advantagesSubtitle: {
      fr: 'L’expertise locale, au service de votre projet.',
      ar: 'الخبرة المحلية في خدمة مشروعكم.',
    },
    advantages: [
      {
        id: 'connaissance',
        icon: 'compass',
        title: { fr: 'Connaissance du secteur', ar: 'إلمام بالمنطقة' },
        description: {
          fr: 'Chaque immeuble, chaque plage, chaque rue de Martil.',
          ar: 'كل عمارة وكل شاطئ وكل زنقة بمرتيل.',
        },
      },
      {
        id: 'ouverture',
        icon: 'key',
        title: { fr: 'Ouvert dès 9h00', ar: 'مفتوح ابتداءً من 9:00' },
        description: {
          fr: 'Une équipe matinale pour vos visites tôt dans la journée.',
          ar: 'فريق صباحي لزياراتكم في بداية اليوم.',
        },
      },
      {
        id: 'dossier',
        icon: 'shield',
        title: { fr: 'Dossiers soignés', ar: 'ملفات متقنة' },
        description: {
          fr: 'Titres vérifiés et suivi notarial jusqu’à l’acte.',
          ar: 'رسوم مدققة ومتابعة توثيقية إلى العقد.',
        },
      },
      {
        id: 'estimation',
        icon: 'landmark',
        title: { fr: 'Estimation gratuite', ar: 'تقدير مجاني' },
        description: {
          fr: 'Une valorisation honnête de votre bien, sans engagement.',
          ar: 'تقييم صادق لعقاركم دون التزام.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Martil',
        ar: 'أسلوب الحياة · مرتيل',
      },
      headline: {
        fr: 'La plage comme jardin.',
        ar: 'الشاطئ كلحديقة.',
      },
      lead: {
        fr: 'Promenade maritime, restaurants de poisson, marchés et golfs : Martil vit au rythme de la mer toute l’année.',
        ar: 'ممشى بحري ومطاعم الأسواق وأسواق وملاعب غولف: تعيش مرتيل إيقاع البحر طوال السنة.',
      },
      mainImage: '/src/assets/images/atlas_aindiab_penthouse_1796907766934.jpg',
      secondaryImage: '/src/assets/images/atlas_darbouazza_villa_1796908502387.jpg',
      highlights: [
        {
          title: { fr: 'Front de mer', ar: 'الواجهة البحرية' },
          description: {
            fr: 'Plage surveillée et promenade à tout moment.',
            ar: 'شاطئ مراقب وممشى في كل وقت.',
          },
        },
        {
          title: { fr: '55 Av. Abderahman III', ar: '55 شارع عبد الرحمن الثالث' },
          description: {
            fr: 'Commerces, écoles et vie de quartier.',
            ar: 'محلات ومدارس وحياة حي.',
          },
        },
        {
          title: { fr: 'Cabo Negro & M’Diq', ar: 'كابو نيغرو ومضيق' },
          description: {
            fr: 'Golfs, villas et escapades à deux pas.',
            ar: 'ملاعب غولف وفيلات ورحلات على خطوات.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Sodimar',
        ar: 'مشروعكم مع سوديمار',
      },
      headline: {
        fr: 'Un accompagnement de la plage à la signature.',
        ar: 'مرافقة من الشاطئ إلى التوقيع.',
      },
      lead: {
        fr: 'Quatre étapes, une équipe qui connaît le terrain.',
        ar: 'أربع مراحل وفريق يعرف الأرض.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Appelez-nous', ar: 'الاتصال' },
          description: {
            fr: '07 07 31 75 85 — équipe disponible dès 9h00.',
            ar: '07 07 31 75 85 — فريق متاح ابتداءً من 9:00.',
          },
        },
        {
          number: '02',
          title: { fr: 'Cadrez le projet', ar: 'تحديد المشروع' },
          description: {
            fr: 'Secteur, budget et critères : nous ciblons juste.',
            ar: 'المنطقة والميزانية والمعايير: نستهدف بدقة.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter sur place', ar: 'المعاينة الميدانية' },
          description: {
            fr: 'Visites guidées par qui connaît chaque immeuble.',
            ar: 'زيارات يرشدكم فيها من يعرف كل عمارة.',
          },
        },
        {
          number: '04',
          title: { fr: 'Signer sereinement', ar: 'التوقيع باطمئنان' },
          description: {
            fr: 'Dossier notarial vérifié et clés remises.',
            ar: 'ملف توثيقي مدقق وتسليم المفاتيح.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: '50 clients satisfaits, notés 4,8★.',
        ar: '50 عميلاً راضياً بتقييم 4.8★.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Connaissance du marché impressionnante : ils connaissent chaque immeuble de Martil et ses vraies qualités.',
            ar: 'إلمام مذهل بالسوق: يعرفون كل عمارة بمرتيل ومزاياها الحقيقية.',
          },
          author: { fr: 'Mehdi C. (Client démo)', ar: 'مهدي ق. (عميل تجريبي)' },
          context: { fr: 'Achat T3 · Martil', ar: 'شراء T3 · مرتيل' },
        },
        {
          quote: {
            fr: 'Estimation gratuite juste et vente conclue en un mois. Téléphone répondu dès 9h du matin.',
            ar: 'تقدير مجاني عادل وبيع مكتمل في شهر. هاتف يُجيب ابتداءً من 9:00 صباحاً.',
          },
          author: { fr: 'Aïcha P. (Cliente démo)', ar: 'عائشة ب. (عميلة تجريبية)' },
          context: { fr: 'Vente villa · Martil', ar: 'بيع فيلا · مرتيل' },
        },
        {
          quote: {
            fr: 'Penthouse loué haut saison en deux jours, bail expliqué clairement et suivi régulier.',
            ar: 'بنتهاوس كُرّر في موسم الذروة بيوتين وعقد موضح ومتابعة منتظمة.',
          },
          author: { fr: 'Karim D. (Client démo)', ar: 'كريم د. (عميل تجريبي)' },
          context: { fr: 'Propriétaire · Martil', ar: 'ملّاك · مرتيل' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: '55 Av. Abderahman III · Martil 93150',
        ar: '55 شارع عبد الرحمن الثالث · مرتيل 93150',
      },
      headline: {
        fr: 'Trouvons votre bien sur la côte.',
        ar: 'لنجد عقاركم على الساحل.',
      },
      description: {
        fr: 'Sodimar vous répond au 07 07 31 75 85, dès 9h00.',
        ar: 'تجيبكم سوديمار على الرقم 07 07 31 75 85، ابتداءً من 9:00.',
      },
      image: '/src/assets/images/prestige_hero_palmeraie_1796907763427.jpg',
    },
    properties: sodimarProperties,
  },

  'aarab-agence': {
    slug: 'aarab-agence',
    name: 'Aarab Agence Immobilière',
    arabicName: 'عقار عراب',
    logoStyle: 'alamani',
    heroStyle: 'editorial-split',
    heroCollectionLabel: {
      fr: 'Agence immobilière · Wilaya center · Tétouan',
      ar: 'وكالة عقارية · مركز الولاية · تطوان',
    },
    city: { fr: 'Tétouan', ar: 'تطوان' },
    country: { fr: 'Maroc', ar: 'المغرب' },
    tagline: {
      fr: 'Votre agence de quartier',
      ar: 'وكالتكم المحلية',
    },
    description: {
      fr: 'Aarab Agence Immobilière : service de proximité au 96 Av. Mouha Ouhammou Zayani, Wilaya center, Tétouan.',
      ar: 'عقار عراب: خدمة قريبة بالرقم 96 شارع موحا أوحمو الزياني، مركز الولاية، تطوان.',
    },
    colors: {
      primary: '#9C4221',
      primaryText: '#FCF5F0',
      secondary: '#F7EBE3',
      surface: '#FFFFFF',
      surfaceMuted: '#F2E4D9',
      accent: '#3D7A5A',
      accentText: '#0F2318',
      text: '#27150D',
      textMuted: '#6B5449',
      border: '#E9D9CD',
    },
    typography: {
      displayFont: '"Manrope", system-ui, sans-serif',
      bodyFont: '"DM Sans", system-ui, sans-serif',
      arabicFont: '"Cairo", sans-serif',
    },
    heroImage: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
    heroImageAlt: {
      fr: 'Résidence proposée par Aarab Agence à Tétouan',
      ar: 'إقامة تقدمها عقار عراب بتطوان',
    },
    heroHeadline: {
      fr: 'À deux pas',
      ar: 'على خطوات',
    },
    heroHeadlineAccent: {
      fr: 'de la Wilaya.',
      ar: 'من الولاية.',
    },
    heroDescription: {
      fr: 'Au 96 Avenue Mouha Ouhammou Zayani, Aarab Agence Immobilière vous sert à Wilaya center : locations, ventes et terrains, avec un numéro direct et une équipe disponible jusqu’à 19h.',
      ar: 'بالرقم 96 بشارع موحا أوحمو الزياني، تخدمكم عقار عراب بمركز الولاية: كراء وبيع وأبقعة، مع رقم مباشر وفريق متاح حتى الساعة 19:00.',
    },
    heroPrimaryCta: {
      fr: 'Voir nos biens',
      ar: 'اطلعوا على العقارات',
    },
    heroSecondaryCta: {
      fr: 'Nous appeler',
      ar: 'اتصل بنا',
    },
    phone: '+212 6 80 44 11 52',
    whatsapp: '+212 6 80 44 11 52',
    email: 'contact@aarab-demo.elarque.ma',
    address: {
      fr: '96 Av. Mouha Ouhammou Zayani, Tétouan — Wilaya center',
      ar: '96 شارع موحا أوحمو الزياني، تطوان — مركز الولاية',
    },
    workingHours: {
      fr: 'Ouvert · Ferme à 19h00 · Ouvre à 10h00 (mardi)',
      ar: 'مفتوح · يغلق على 19:00 · يفتح يوم الثلاثاء على 10:00',
    },
    socialLinks: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
      facebook: 'https://facebook.com',
    },
    brandIntro: {
      eyebrow: {
        fr: 'Aarab Agence · 96 Av. Mouha Ouhammou Zayani',
        ar: 'عقار عراب · 96 شارع موحا أوحمو الزياني',
      },
      headline: {
        fr: 'Proche de tout, proche de vous.',
        ar: 'قريب من كل شيء، قريب منكم.',
      },
      lead: {
        fr: 'Une agence de quartier : on vous connaît, on vous répond, on vous suit.',
        ar: 'وكالة محلية: نعرفكم ونجيبكم ونراجعكم.',
      },
      body: {
        fr: 'Située au 96 Avenue Mouha Ouhammou Zayani, en plein Wilaya center de Tétouan, Aarab Agence Immobilière est l’adresse de proximité pour louer, vendre ou acquérir. Banques, administrés, université et commerces sont à portée — et notre équipe vous répond jusqu’à 19h00, jusqu’à 10h00 le mardi pour l’ouverture.',
        ar: 'مقامة بالرقم 96 بشارع موحا أوحمو الزياني بمركز الولاية بتطوان، عقار عراب هي العنوان القريب للكراء والبيع والاقتناء. بنوك وإدارات وجامعة ومحلات في المتناول — وفريقنا يجيبكم حتى الساعة 19:00، ويُفتح يوم الثلاثاء على الساعة 10:00.',
      },
      mainImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      secondaryImage: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
      ctaLabel: {
        fr: 'Ce que nous faisons',
        ar: 'ما نقوم به',
      },
    },
    categoriesTitle: {
      fr: 'Nos biens',
      ar: 'عقاراتنا',
    },
    categoriesSubtitle: {
      fr: 'Locations et ventes à Wilaya center et ses environs.',
      ar: 'كراء وبيع بمركز الولاية وضواحيه.',
    },
    categories: [
      {
        id: 'aarab-cat-apartments',
        filterType: 'apartment',
        title: { fr: 'Appartements & Studios', ar: 'شقق وستوديوهات' },
        subtitle: { fr: 'Wilaya center & université', ar: 'مركز الولاية والجامعة' },
        image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
        countLabel: { fr: 'Vente & location', ar: 'بيع وكراء' },
      },
      {
        id: 'aarab-cat-villas',
        filterType: 'villa',
        title: { fr: 'Villas', ar: 'فيلات' },
        subtitle: { fr: 'Tétouan résidentiel', ar: 'تطوان السكنية' },
        image: '/src/assets/images/atlas_hero_bouskoura_1796907762335.jpg',
        countLabel: { fr: 'Jardins & piscines', ar: 'حدائق ومسابح' },
      },
      {
        id: 'aarab-cat-houses',
        filterType: 'house',
        title: { fr: 'Maisons & Terrains', ar: 'منازل وأبقعة' },
        subtitle: { fr: 'Wilaya center & alentours', ar: 'مركز الولاية وضواحيه' },
        image: '/src/assets/images/prestige_medina_riad_1796907767363.jpg',
        countLabel: { fr: 'Titres vérifiés', ar: 'رسوم مدققة' },
      },
      {
        id: 'aarab-cat-all',
        filterType: 'all',
        title: { fr: 'Tous nos biens', ar: 'كل عقاراتنا' },
        subtitle: { fr: 'Aarab Agence · Tétouan', ar: 'عقار عراب · تطوان' },
        image: '/src/assets/images/atlas_cfc_residence_1796908500007.jpg',
        countLabel: { fr: '6 biens en démo', ar: '6 عقارات تجريبية' },
      },
    ],
    signatureTitle: {
      fr: 'Sélection Aarab',
      ar: 'اختيار عراب',
    },
    signatureSubtitle: {
      fr: 'Trois biens à Wilaya center et ses environs.',
      ar: 'ثلاثة عقارات بمركز الولاية وضواحيه.',
    },
    signatureSlugs: [
      'villa-avec-piscine-tetouan-aarab',
      'appartement-t3-vente-wilaya-center-aarab',
      'appartement-t2-av-mouha-zayani-aarab',
    ],
    about: {
      title: {
        fr: 'L’agence de proximité de Tétouan',
        ar: 'وكالة الحي القريبة بتطوان',
      },
      lead: {
        fr: 'Au cœur de Wilaya center, Aarab Agence Immobilière vous accompagne au quotidien.',
        ar: 'في قلب مركز الولاية، ترافقكم عقار عراب يومياً.',
      },
      body: {
        fr: 'Notre force, c’est la proximité : un bureau accessible Avenue Mouha Ouhammou Zayani, un direct au 06 80 44 11 52 et une équipe qui connaît chaque administré, chaque banque et chaque quartier. Locations meublées, ventes familiales, terrains : nous traitons chaque dossier avec la même attention, du premier appel jusqu’aux clés.',
        ar: 'قوتنا القرب: مكتب في متناول بشارع موحا أوحمو الزياني ورقم مباشر على 06 80 44 11 52 وفريق يعرف كل إدارة وكل بنك وكل حي. كراء مفروش وبيع عائلي وأبقعة: نعالج كل ملف بالعناية نفسها من أول اتصال إلى المفاتيح.',
      },
      values: {
        fr: [
          '96 Av. Mouha Ouhammou Zayani, Wilaya center (réel)',
          'Ouvre 10h00 · Ferme 19h00 (réel)',
          '06 80 44 11 52 (réel)',
        ],
        ar: [
          '96 شارع موحا أوحمو الزياني، مركز الولاية (فعلي)',
          'الفتح 10:00 · الإغلاق 19:00 (فعلي)',
          '06 80 44 11 52 (فعلي)',
        ],
      },
      stats: [
        {
          value: '19h',
          label: { fr: 'Fermeture quotidienne (réel)', ar: 'الإغلاق اليومي (فعلي)' },
        },
        {
          value: '10h',
          label: { fr: 'Ouverture du mardi (réel)', ar: 'فتح يوم الثلاثاء (فعلي)' },
        },
        {
          value: '6',
          label: { fr: 'Biens en démonstration', ar: 'عقارات تجريبية' },
        },
      ],
      demoDisclaimer: {
        fr: 'Biens, prix et témoignages de démonstration fictifs générés pour illustrer la maquette.',
        ar: 'عقارات وأسعار وشهادات افتراضية مخصصة لأغراض العرض التجريبي فقط.',
      },
    },
    advantagesTitle: {
      fr: 'La méthode Aarab',
      ar: 'منهجية عراب',
    },
    advantagesSubtitle: {
      fr: 'La proximité, notre seul secret.',
      ar: 'القرب هو سرنا الوحيد.',
    },
    advantages: [
      {
        id: 'proximite',
        icon: 'compass',
        title: { fr: 'Bureau de quartier', ar: 'مكتب الحي' },
        description: {
          fr: 'Au 96 Av. Mouha Ouhammou Zayani, en plein centre.',
          ar: 'بالرقم 96 بشارع موحا أوحمو الزياني في القلب.',
        },
      },
      {
        id: 'direct',
        icon: 'key',
        title: { fr: 'Numéro direct', ar: 'رقم مباشر' },
        description: {
          fr: '06 80 44 11 52 : un vrai contact, pas un standard.',
          ar: '06 80 44 11 52: تواصل حقيقي لا مركز اتصال.',
        },
      },
      {
        id: 'horaires',
        icon: 'landmark',
        title: { fr: 'Ouvert jusqu’à 19h', ar: 'مفتوح حتى 19:00' },
        description: {
          fr: 'Une équipe disponible après le travail, du lundi au samedi.',
          ar: 'فريق متاح بعد العمل من الاثنين إلى السبت.',
        },
      },
      {
        id: 'dossier',
        icon: 'shield',
        title: { fr: 'Dossiers vérifiés', ar: 'ملفات مدققة' },
        description: {
          fr: 'Titres fonciers contrôlés avant chaque transaction.',
          ar: 'رسوم عقارية تُفحص قبل كل صفقة.',
        },
      },
    ],
    lifestyle: {
      eyebrow: {
        fr: 'Art de vivre · Wilaya center',
        ar: 'أسلوب الحياة · مركز الولاية',
      },
      headline: {
        fr: 'Tout à portée de main.',
        ar: 'كل شيء في المتناول.',
      },
      lead: {
        fr: 'Administrés, banques, université et commerces : vivre à Wilaya center, c’est gagner du temps chaque jour.',
        ar: 'إدارات وبنوك وجامعة ومحلات: العيش بمركز الولاية يعني توفير الوقت كل يوم.',
      },
      mainImage: '/src/assets/images/atlas_maarif_terrace_1796908500874.jpg',
      secondaryImage: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
      highlights: [
        {
          title: { fr: 'Wilaya center', ar: 'مركز الولاية' },
          description: {
            fr: 'Cœur administratif et commerçant de Tétouan.',
            ar: 'القلب الإداري والتجاري لتطوان.',
          },
        },
        {
          title: { fr: 'Av. Mouha Ouhammou Zayani', ar: 'شارع موحا أوحمو الزياني' },
          description: {
            fr: 'Artère animée, cafés et transports.',
            ar: 'شريان نشط ومطاعم ونقل.',
          },
        },
        {
          title: { fr: 'Université & Médina', ar: 'الجامعة والمدينة العتيقة' },
          description: {
            fr: 'Étudiants et patrimoine à quelques pas.',
            ar: 'طلبة وتراث على خطوات.',
          },
        },
      ],
    },
    process: {
      eyebrow: {
        fr: 'Votre projet avec Aarab',
        ar: 'مشروعكم مع عراب',
      },
      headline: {
        fr: 'Simple comme un voisinage.',
        ar: 'بسيط كأنه جوار.',
      },
      lead: {
        fr: 'Quatre étapes, une équipe à un appel.',
        ar: 'أربع مراحل وفريق على بعد اتصال.',
      },
      steps: [
        {
          number: '01',
          title: { fr: 'Appeler', ar: 'الاتصال' },
          description: {
            fr: '06 80 44 11 52 — nous répondons jusqu’à 19h.',
            ar: '06 80 44 11 52 — نجيب حتى الساعة 19:00.',
          },
        },
        {
          number: '02',
          title: { fr: 'Passer au bureau', ar: 'زيارة المكتب' },
          description: {
            fr: '96 Av. Mouha Ouhammou Zayani, Wilaya center.',
            ar: '96 شارع موحا أوحمو الزياني، مركز الولاية.',
          },
        },
        {
          number: '03',
          title: { fr: 'Visiter les biens', ar: 'معاينة العقارات' },
          description: {
            fr: 'Des biens présentés sans mauvaise surprise.',
            ar: 'عقارات تُعرض دون مفاجآت.',
          },
        },
        {
          number: '04',
          title: { fr: 'Récupérer les clés', ar: 'استلام المفاتيح' },
          description: {
            fr: 'Dossier vérifié et accompagnement jusqu’à la fin.',
            ar: 'ملف مدقق ومرافقة إلى الغاية.',
          },
        },
      ],
    },
    testimonials: {
      eyebrow: {
        fr: 'Retours d’expérience',
        ar: 'شهادات العملاء',
      },
      headline: {
        fr: 'Des voisins devenus clients.',
        ar: 'جيران أصبحوا عملاء.',
      },
      demoNote: {
        fr: 'Témoignages fictifs rédigés à des fins de démonstration.',
        ar: 'شهادات افتراضية لأغراض العرض التجريبي فقط.',
      },
      items: [
        {
          quote: {
            fr: 'Studio trouvé près de l’université en une journée, dossier rapide et loyer honnête.',
            ar: 'ستوديو وجدناه قرب الجامعة في يوم وملف سريع وإيجار صادق.',
          },
          author: { fr: 'Anas B. (Client démo)', ar: 'أنس ب. (عميل تجريبي)' },
          context: { fr: 'Location studio · Wilaya center', ar: 'كراء ستوديو · مركز الولاية' },
        },
        {
          quote: {
            fr: 'T3 vendu à Wilaya center : estimation juste, acheteur sérieux et suivi notarial carré.',
            ar: 'T3 بيع بمركز الولاية: تقدير عادل ومشترٍ جادّ ومتابعة توثيقية دقيقة.',
          },
          author: { fr: 'Zineb H. (Cliente démo)', ar: 'زينب ح. (عميلة تجريبية)' },
          context: { fr: 'Vente T3 · Tétouan', ar: 'بيع T3 · تطوان' },
        },
        {
          quote: {
            fr: 'Toujours un vrai contact au 06 80 44 11 52, même après 18h. Impeccable.',
            ar: 'تواصل حقيقي دائماً على 06 80 44 11 52 حتى بعد 18:00. مثالي.',
          },
          author: { fr: 'Hicham O. (Client démo)', ar: 'هشام و. (عميل تجريبي)' },
          context: { fr: 'Achat maison · Tétouan', ar: 'شراء منزل · تطوان' },
        },
      ],
    },
    closingCta: {
      eyebrow: {
        fr: '96 Av. Mouha Ouhammou Zayani · Wilaya center',
        ar: '96 شارع موحا أوحمو الزياني · مركز الولاية',
      },
      headline: {
        fr: 'Passez nous voir à la Wilaya.',
        ar: 'مروا علينا بالولاية.',
      },
      description: {
        fr: 'Aarab Agence Immobilière vous attend jusqu’à 19h00 — 06 80 44 11 52.',
        ar: 'تنتظركم عقار عراب حتى الساعة 19:00 — 06 80 44 11 52.',
      },
      image: '/src/assets/images/atlas_anfa_apartment_1796907766225.jpg',
    },
    properties: aarabProperties,
  },
};

export function getClientBySlug(slug?: string): ClientConfig | null {
  if (!slug) return null;
  return clientConfigs[slug] ?? null;
}
