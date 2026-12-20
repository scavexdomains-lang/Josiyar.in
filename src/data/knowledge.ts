export const KNOWLEDGE_CATEGORIES = [
  "All",
  "Vedic Astrology",
  "Vedic Numerology",
  "Planetary Interpretations",
  "Venus and Rahu",
  "Marriage Compatibility",
  "Career and Business Astrology",
  "Gemology",
  "Prasanna Astrology",
  "Siddhar Bogar",
  "Traditional Remedies",
] as const;

export type KnowledgeCategory = (typeof KNOWLEDGE_CATEGORIES)[number];

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: Exclude<KnowledgeCategory, "All">;
  readingTime: string;
  publishedDate: string;
  featured?: boolean;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  relatedSlugs: string[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: "venus-and-rahu-in-kaliyuga-philosophy",
    title: "Venus (Sukra) and Rahu in the Philosophy of josiyar.in®",
    category: "Venus and Rahu",
    readingTime: "5 min read",
    publishedDate: "2026-11-18",
    featured: true,
    excerpt:
      "An introduction to how josiyar.in® views the traditional symbolism of Venus as Guru of Kaliyuga and Rahu as King of Kaliyuga within personal consultations.",
    image: "/images/editorial/planetary-philosophy.jpg",
    imageAlt: "Sculpted gold orbital rings cradling luminous pearl-gold and obsidian-emerald spheres",
    sections: [
      {
        heading: "Traditional Symbolism in Modern Life",
        paragraphs: [
          "Across classical Indian astrological traditions, each planetary principle (Graha) represents a distinct facet of human aspiration, perception, and discipline. Within the stated spiritual philosophy of josiyar.in® – The Guru of Kaliyuga, particular attention is placed on Venus (Sukra) and Rahu.",
          "In this philosophical framework, Venus is revered in association with the Guru of Kaliyuga—representing refinement, discernment, harmony, diplomacy, creative expression, and material balance—while Rahu is viewed as the King of Kaliyuga, symbolising ambition, rapid transformation, technology, cross-border reach, and unconventional paths.",
        ],
      },
      {
        heading: "Interpretive Context Over Superstition",
        paragraphs: [
          "Rather than treating planetary placements as rigid verdicts or deterministic mechanisms, josiyar.in® uses this traditional framework to help individuals reflect on where ambition outpaces clarity, or where refinement and patience may restore equilibrium.",
          "This perspective belongs to traditional spiritual philosophy rather than empirical physics; consultations encourage thoughtful self-reflection, ethical conduct, and grounded real-world decision-making.",
        ],
      },
    ],
    relatedSlugs: [
      "foundations-of-vedic-astrology",
      "siddhar-bogar-heritage-and-palani-tradition",
      "understanding-planetary-interpretations",
    ],
  },
  {
    slug: "foundations-of-vedic-astrology",
    title: "Foundations of Vedic Astrology: Clarity for Important Decisions",
    category: "Vedic Astrology",
    readingTime: "6 min read",
    publishedDate: "2026-11-10",
    excerpt:
      "How classical Jyotisha principles frame natal charts, planetary periods, and personal reflection without fatalism.",
    image: "/images/editorial/vedic-manuscripts.jpg",
    imageAlt: "Traditional South Indian palm-leaf manuscripts beside a lit brass oil lamp",
    sections: [
      {
        heading: "A Lamp in the Dark, Not a Fixed Script",
        paragraphs: [
          "Historically referred to as Jyotisha—literally the 'science of light' in traditional Sanskrit scholarship—Vedic astrology has long been consulted across India as a contemplative discipline for examining time, temperament, and life chapters.",
          "At josiyar.in®, consultations focus on bringing clarity to marriage, career, business, wealth, property, and personal well-being by combining classical horoscope reading with compassionate, accessible guidance.",
        ],
      },
      {
        heading: "Why Context Matters More Than Generic Horoscopes",
        paragraphs: [
          "Newspaper columns and generic sun-sign forecasts overlook the intricate individuality of a natal chart, birth location, and ongoing planetary periods (Dasha). Meaningful traditional interpretation requires looking at the individual's real questions and circumstances.",
        ],
      },
    ],
    relatedSlugs: [
      "venus-and-rahu-in-kaliyuga-philosophy",
      "prasanna-astrology-when-a-question-arises",
      "understanding-planetary-interpretations",
    ],
  },
  {
    slug: "siddhar-bogar-heritage-and-palani-tradition",
    title: "Siddhar Bogar Heritage and the Spiritual Lineage of josiyar.in®",
    category: "Siddhar Bogar",
    readingTime: "6 min read",
    publishedDate: "2026-11-02",
    excerpt:
      "Exploring the reverence for Siddhar Bogar, the sacred heritage of Palani Murugan, and the distinction between spiritual tradition and historical verification.",
    image: "/images/editorial/siddhar-lineage.jpg",
    imageAlt: "Carved South Indian granite temple mandapam colonnade at golden dawn",
    sections: [
      {
        heading: "Reverence for the Siddhar Tradition",
        paragraphs: [
          "In Tamil spiritual history and devotional lore, the eighteen Siddhars occupy an enduring place of reverence as seekers of inner discipline, contemplation, and traditional wisdom. Among them, Siddhar Bogar is widely celebrated in traditional accounts connected with the sacred hill shrine of Palani Murugan.",
          "According to sacred tradition and the lineage narrative described by josiyar.in®, Siddhar Bogar is associated with the creation of the Palani Murugan Navapashana idol and profound traditional knowledge of rare herbs and spiritual practices.",
        ],
      },
      {
        heading: "Lineage Identity and Respectful Transparency",
        paragraphs: [
          "josiyar.in® identifies its spiritual foundation with the Guru lineage of Siddhar Bogar alongside traditions associated with Sukrachariyar and the Sanjeevi Mantra. In presenting this heritage, the practice honours devotional and lineage traditions respectfully while clearly distinguishing traditional spiritual narratives from independently established historical or scientific claims.",
        ],
      },
    ],
    relatedSlugs: [
      "venus-and-rahu-in-kaliyuga-philosophy",
      "personalised-traditional-remedies",
    ],
  },
  {
    slug: "vedic-numerology-names-and-numbers",
    title: "Vedic Numerology: Exploring Name Harmony and Birth Numbers",
    category: "Vedic Numerology",
    readingTime: "4 min read",
    publishedDate: "2026-10-25",
    excerpt:
      "How traditional Vedic numerology relates birth dates and phonetic name patterns to personal and commercial reflection.",
    image: "/images/editorial/vedic-numerology.jpg",
    imageAlt: "Engraved brass geometric grid tablet and handmade paper on emerald leather",
    sections: [
      {
        heading: "Numbers as Symbolic Language",
        paragraphs: [
          "Within traditional Indian numerology, single-digit roots and compound numbers are paired with planetary archetypes. Examining a person's birth date alongside the spelling of their name provides an additional interpretive layer alongside a natal chart.",
        ],
      },
      {
        heading: "Practical Application in Everyday Life",
        paragraphs: [
          "Clients frequently consult Vedic numerology when reviewing brand names, personal signatures, or newborn naming traditions. At josiyar.in®, such insights are always offered practically and without rigid superstition.",
        ],
      },
    ],
    relatedSlugs: [
      "career-and-business-astrology-timing",
      "foundations-of-vedic-astrology",
    ],
  },
  {
    slug: "understanding-planetary-interpretations",
    title: "Understanding Planetary Interpretations Beyond Fear-Based Myths",
    category: "Planetary Interpretations",
    readingTime: "5 min read",
    publishedDate: "2026-10-18",
    excerpt:
      "Why responsible Vedic consultation focuses on balance, awareness, and nuance rather than alarming labels.",
    image: "/images/editorial/hero-armillary.jpg",
    imageAlt: "Antique brass armillary sphere on dark emerald velvet and star charts",
    sections: [
      {
        heading: "Moving Beyond Alarmist Labels",
        paragraphs: [
          "Many seekers approach astrology feeling anxious after encountering fear-based online interpretations. In classical practice, no planetary placement exists in isolation; strength, aspect, timing, and individual effort all shape how a period is experienced.",
        ],
      },
      {
        heading: "Compassionate, Constructive Reading",
        paragraphs: [
          "josiyar.in® approaches every chart interpretation with calm clarity—helping individuals understand tendencies and periods thoughtfully so they can make measured decisions in their daily lives.",
        ],
      },
    ],
    relatedSlugs: [
      "venus-and-rahu-in-kaliyuga-philosophy",
      "personalised-traditional-remedies",
    ],
  },
  {
    slug: "marriage-compatibility-beyond-scores",
    title: "Marriage Compatibility: Looking Beyond Mechanical Point Scores",
    category: "Marriage Compatibility",
    readingTime: "5 min read",
    publishedDate: "2026-10-11",
    excerpt:
      "Why thoughtful traditional marriage matching examines emotional temperament, communication, and planetary timing—not software totals alone.",
    image: "/images/editorial/marriage-harmony.jpg",
    imageAlt: "Deep emerald silk with gold zari border, lit brass lamps, and jasmine",
    sections: [
      {
        heading: "Limits of Automated Matching Apps",
        paragraphs: [
          "Online compatibility calculators often reduce complex human partnerships to a single numeric score. While Nakshatra Porutham offers a traditional starting point, responsible astrologers look much deeper into both individual charts.",
        ],
      },
      {
        heading: "Balancing Tradition with Human Understanding",
        paragraphs: [
          "Evaluating communication styles, emotional resilience, planetary periods, and mutual expectations gives couples and families meaningful context—supporting informed, respectful decisions rather than hasty rejections.",
        ],
      },
    ],
    relatedSlugs: [
      "foundations-of-vedic-astrology",
      "venus-and-rahu-in-kaliyuga-philosophy",
    ],
  },
  {
    slug: "career-and-business-astrology-timing",
    title: "Career & Business Astrology: Reflecting on Transitions and Timing",
    category: "Career and Business Astrology",
    readingTime: "5 min read",
    publishedDate: "2026-10-03",
    excerpt:
      "How professionals, entrepreneurs, and public figures use traditional astrological perspective alongside strategic planning.",
    image: "/images/editorial/business-wealth.jpg",
    imageAlt: "Antique brass compass, dividers, and dark emerald jade seal on cream parchment",
    sections: [
      {
        heading: "Timing Effort and Strategy",
        paragraphs: [
          "In professional life, knowing when to consolidate operations and when to step forward into new ventures can feel just as important as the venture itself. Traditional Dasha analysis offers a contemplative calendar for reviewing personal momentum.",
        ],
      },
      {
        heading: "Complementing Sound Business Judgement",
        paragraphs: [
          "Astute leaders treat spiritual and astrological consultation as a quiet sounding board alongside legal, financial, and operational diligence—never as a replacement for sound governance.",
        ],
      },
    ],
    relatedSlugs: [
      "vedic-numerology-names-and-numbers",
      "prasanna-astrology-when-a-question-arises",
    ],
  },
  {
    slug: "traditional-gemology-responsible-approach",
    title: "Traditional Gemology: A Measured Approach to Planetary Gemstones",
    category: "Gemology",
    readingTime: "4 min read",
    publishedDate: "2026-09-24",
    excerpt:
      "Why traditional Vedic gemology emphasises individual horoscope suitability before recommending any gemstone.",
    image: "/images/editorial/sacred-remedies.jpg",
    imageAlt: "Natural emerald and yellow sapphire beside rudraksha beads and brass kalasha",
    sections: [
      {
        heading: "Personalised Suitability First",
        paragraphs: [
          "Gemstones in classical Indian tradition are closely tied to planetary houses in an individual's birth chart. Wearing a stone recommended generically can miss the nuanced dynamics of one's own horoscope.",
        ],
      },
      {
        heading: "Honest Expectations",
        paragraphs: [
          "At josiyar.in®, gemstones are discussed purely within traditional spiritual frameworks—never promised as guaranteed remedies or medical cures.",
        ],
      },
    ],
    relatedSlugs: [
      "personalised-traditional-remedies",
      "foundations-of-vedic-astrology",
    ],
  },
  {
    slug: "prasanna-astrology-when-a-question-arises",
    title: "Prasanna Astrology: Seeking Clarity When a Specific Question Arises",
    category: "Prasanna Astrology",
    readingTime: "4 min read",
    publishedDate: "2026-09-15",
    excerpt:
      "An overview of horary Prasanna consultation and why it remains invaluable when birth times are unavailable or decisions are immediate.",
    image: "/images/editorial/prasanna-oracle.jpg",
    imageAlt: "White cowrie shells, aged brass bowl, and sandalwood beads on emerald velvet",
    sections: [
      {
        heading: "The Moment of Sincere Inquiry",
        paragraphs: [
          "Prasanna astrology examines the celestial configuration at the precise moment a question is seriously posed. It has been cherished for centuries as a companion to natal chart analysis.",
        ],
      },
      {
        heading: "Accessible Across Distance",
        paragraphs: [
          "Whether a client does not know their birth time or faces a pressing crossroad abroad, Prasanna consultation provides a structured traditional dialogue grounded in the immediate concern.",
        ],
      },
    ],
    relatedSlugs: [
      "foundations-of-vedic-astrology",
      "career-and-business-astrology-timing",
    ],
  },
  {
    slug: "personalised-traditional-remedies",
    title: "Traditional Remedies: Simple, Personalised Spiritual Alignment",
    category: "Traditional Remedies",
    readingTime: "5 min read",
    publishedDate: "2026-09-06",
    excerpt:
      "How josiyar.in® frames traditional mantra disciplines, spiritual habits, and personalised guidance for everyday life.",
    image: "/images/editorial/health-vitality.jpg",
    imageAlt: "Brass mortar and pestle, copper vessel, and tulsi leaves on travertine",
    sections: [
      {
        heading: "Personalised Rather Than One-Size-Fits-All",
        paragraphs: [
          "True traditional guidance recognises that each individual's duties, location, and temperament differ. Rather than overwhelming clients with rigid or costly rituals, josiyar.in® emphasises accessible spiritual disciplines tailored to personal circumstances.",
        ],
      },
      {
        heading: "Grounded Spiritual Integrity",
        paragraphs: [
          "Traditional remedies—spanning spiritual mindfulness, mantra observances, charitable mindset, numerological balance, or considered gemstone advice—are offered to nurture clarity and inner steadiness without guaranteeing outcomes.",
        ],
      },
    ],
    relatedSlugs: [
      "siddhar-bogar-heritage-and-palani-tradition",
      "traditional-gemology-responsible-approach",
    ],
  },
];

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
