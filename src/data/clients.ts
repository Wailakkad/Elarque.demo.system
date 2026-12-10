import type { ClientConfig } from '../types';
import { atlasProperties, prestigeProperties, zannaneProperties } from './properties';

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
};

export function getClientBySlug(slug?: string): ClientConfig | null {
  if (!slug) return null;
  return clientConfigs[slug] ?? null;
}
