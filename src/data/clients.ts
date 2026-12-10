import type { ClientConfig } from '../types';
import {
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
};

export function getClientBySlug(slug?: string): ClientConfig | null {
  if (!slug) return null;
  return clientConfigs[slug] ?? null;
}
