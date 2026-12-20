export interface LifeChapter {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  serviceSlug: string;
  ctaLabel: string;
  accentTone: "emerald" | "gold" | "forest" | "ivory";
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export type HeroVariant =
  | "split-editorial"
  | "dark-emerald-arch"
  | "ivory-framed"
  | "celestial-inset"
  | "heritage-column";

export interface AstrologyService {
  slug: string;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  heroVariant: HeroVariant;
  accentNote: string;
  introduction: string[];
  scope: {
    heading: string;
    points: { title: string; detail: string }[];
  };
  commonQuestions: string[];
  consultationProcess: {
    step: string;
    title: string;
    description: string;
  }[];
  clientPreparation: string[];
  limitations: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const LIFE_CHAPTERS: LifeChapter[] = [
  {
    id: "marriage-relationships",
    number: "01",
    title: "Marriage & Relationships",
    description:
      "Explore marriage compatibility, relationship harmony and traditional astrological perspectives on long-term partnerships.",
    image: "/images/editorial/marriage-harmony.jpg",
    imageAlt: "Deep emerald silk with gold zari border, twin brass oil lamps, and jasmine blossoms",
    serviceSlug: "marriage-consultation",
    ctaLabel: "Explore Marriage Consultation",
    accentTone: "ivory",
  },
  {
    id: "career-professional-growth",
    number: "02",
    title: "Career & Professional Growth",
    description:
      "Seek astrological insights into career direction, professional opportunities and important work-related decisions.",
    image: "/images/editorial/consultation-study.jpg",
    imageAlt: "Quiet luxury private consultation study with rosewood desk and brass astrolabe",
    serviceSlug: "career-business-astrology",
    ctaLabel: "Explore Career Guidance",
    accentTone: "forest",
  },
  {
    id: "business-entrepreneurship",
    number: "03",
    title: "Business & Entrepreneurship",
    description:
      "Traditional astrological consultation for business decisions, commercial opportunities and entrepreneurial journeys.",
    image: "/images/editorial/business-wealth.jpg",
    imageAlt: "Antique brass compass, dividers, and dark emerald jade seal on cream parchment",
    serviceSlug: "career-business-astrology",
    ctaLabel: "Explore Business Consultation",
    accentTone: "emerald",
  },
  {
    id: "wealth-property",
    number: "04",
    title: "Wealth & Property",
    description:
      "Explore traditional astrological perspectives relating to financial stability, property decisions and prosperity.",
    image: "/images/editorial/vedic-numerology.jpg",
    imageAlt: "Engraved brass geometric grid tablet and handmade cotton paper on emerald leather",
    serviceSlug: "wealth-property-astrology",
    ctaLabel: "Explore Wealth & Property",
    accentTone: "gold",
  },
  {
    id: "love-personal-relationships",
    number: "05",
    title: "Love & Personal Relationships",
    description:
      "Gain insights into compatibility, emotional balance and relationship-related concerns.",
    image: "/images/editorial/prasanna-oracle.jpg",
    imageAlt: "White cowrie shells beside brass vessel and sandalwood beads on emerald velvet",
    serviceSlug: "love-relationships",
    ctaLabel: "Explore Love & Relationships",
    accentTone: "ivory",
  },
  {
    id: "health-wellbeing",
    number: "06",
    title: "Health & Well-being",
    description:
      "Traditional astrology-based guidance and spiritual practices relating to vitality and well-being. This is not medical diagnosis or treatment.",
    image: "/images/editorial/health-vitality.jpg",
    imageAlt: "Antique brass mortar and pestle with copper vessel and tulsi leaves on travertine",
    serviceSlug: "health-astrology",
    ctaLabel: "Explore Health Astrology",
    accentTone: "forest",
  },
];

export const ASTROLOGY_SERVICES: AstrologyService[] = [
  {
    slug: "vedic-numerology",
    categoryLabel: "Vedic Numerology",
    title: "Vedic Numerology Consultation",
    shortTitle: "Vedic Numerology",
    tagline: "Traditional Name, Number & Destiny Alignment",
    summary:
      "Harnessing the traditional significance of names and numbers to explore numerological interpretations and destiny alignment.",
    image: "/images/editorial/vedic-numerology.jpg",
    imageAlt: "Engraved brass geometric grid tablet, cotton paper, and fountain pen on emerald blotter",
    heroVariant: "split-editorial",
    accentNote: "Classical Sankhya & Name Vibration Interpretation",
    introduction: [
      "Within Indian spiritual and astrological traditions, numbers and phonetic syllables are regarded as symbolic expressions of planetary rhythm and personal temperament. Vedic Numerology examines the interplay between an individual's birth date, planetary rulers, and the phonetic structure of their personal or commercial name.",
      "At josiyar.in® – The Guru of Kaliyuga, numerological consultation is approached thoughtfully—never as a rigid formula, but as a structured lens integrated with classical Vedic planetary perspectives, including the practice's distinctive emphasis on Venus (Sukra) and Rahu.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Birth & Destiny Number Analysis",
          detail:
            "Traditional interpretation of core birth numbers, life-path tendencies, and cyclical periods across personal and professional chapters.",
        },
        {
          title: "Personal & Brand Name Alignment",
          detail:
            "Exploratory review of existing personal names, newborn naming considerations, or business titles in light of traditional numerological harmony.",
        },
        {
          title: "Timing & Period Reflection",
          detail:
            "Reviewing favourable traditional intervals and personal cycles to support thoughtful planning of milestones.",
        },
        {
          title: "Practical Numerological Guidance",
          detail:
            "Clear, accessible recommendations grounded in traditional disciplines rather than elaborate or impractical prescriptions.",
        },
      ],
    },
    commonQuestions: [
      "How does my birth date correspond with traditional planetary rulers in Vedic numerology?",
      "Is my current personal or commercial name aligned with my stated goals and temperament?",
      "What numerological considerations may be explored before launching a new venture or naming a child?",
      "How can numerological insights complement a broader Vedic horoscope reading?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Birth & Name Submission",
        description:
          "Share your exact date of birth, full current name, and any alternate spellings or venture names under consideration.",
      },
      {
        step: "02",
        title: "Traditional Evaluation",
        description:
          "Core birth numbers, planetary associations, and phonetic weightings are interpreted within traditional Vedic frameworks.",
      },
      {
        step: "03",
        title: "Personal Consultation Session",
        description:
          "Walk through the findings in a private dialogue focused on your practical questions and life direction.",
      },
      {
        step: "04",
        title: "Aligned Next Steps",
        description:
          "Receive clear, practical spiritual or naming perspectives tailored to your specific circumstances.",
      },
    ],
    clientPreparation: [
      "Exact date of birth (day, month, and year).",
      "Full legal name and commonly used name or signature spelling.",
      "Proposed business, project, or baby names (if seeking naming guidance).",
      "Time and place of birth, if available for combined chart context.",
    ],
    limitations: [
      "Vedic numerology is a traditional interpretive discipline and does not constitute a scientifically validated predictive system.",
      "Name adjustments or numerological insights are offered as spiritual and traditional perspectives and do not guarantee financial, commercial, or personal outcomes.",
      "Legal, corporate registration, and financial decisions should always be made in consultation with qualified legal and financial advisors.",
    ],
    faqs: [
      {
        question: "Do I need my exact birth time for Vedic Numerology?",
        answer:
          "Your full date of birth and full name are the primary inputs for numerology. However, providing your birth time and birthplace allows the consultation to consider wider planetary context where helpful.",
      },
      {
        question: "Can numerology be used for business or venture names?",
        answer:
          "Yes. Many entrepreneurs and leaders seek traditional numerological perspectives when evaluating prospective enterprise names, brands, or launch dates.",
      },
    ],
    relatedSlugs: ["prasanna-astrology", "career-business-astrology", "gemology"],
  },
  {
    slug: "prasanna-astrology",
    categoryLabel: "Prasanna Astrology",
    title: "Prasanna Astrology Consultation",
    shortTitle: "Prasanna Astrology",
    tagline: "Focused Question-Based Traditional Guidance",
    summary:
      "Question-based traditional astrological consultation intended to provide clarity regarding specific concerns and decisions.",
    image: "/images/editorial/prasanna-oracle.jpg",
    imageAlt: "Polished white cowrie shells, aged brass bowl, and sandalwood beads on emerald velvet",
    heroVariant: "dark-emerald-arch",
    accentNote: "Horary & Moment-of-Question Interpretation",
    introduction: [
      "Prasanna (or Prashna) is one of the most respected branches of classical Indian astrology, centred upon the exact moment a sincere question is posed. It is especially valued when a person faces an urgent crossroads or does not possess verified birth-time records.",
      "At josiyar.in®, Prasanna consultation offers calm, structured inquiry into specific life questions—bringing traditional astrological perspective to situations requiring clarity, reflection, and measured timing.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Immediate Question Clarity",
          detail:
            "Examining the traditional astrological significance of the consultation moment in relation to a clearly formulated personal or professional question.",
        },
        {
          title: "Consultations Without Birth Time",
          detail:
            "Offering a respected traditional framework even when an individual's exact time of birth is unknown or uncertain.",
        },
        {
          title: "Decision & Crossroads Perspective",
          detail:
            "Exploring traditional indicators around partnerships, transitions, relocation, or unresolved personal concerns.",
        },
        {
          title: "Remedial Direction",
          detail:
            "Where appropriate, suggesting simple, spiritually aligned traditional disciplines tailored to the consultation context.",
        },
      ],
    },
    commonQuestions: [
      "What traditional perspectives emerge when I do not know my exact time of birth?",
      "Which direction warrants caution or patience regarding a pressing personal decision?",
      "Are there underlying spiritual or planetary themes affecting a recurring obstacle?",
      "How should I frame a single focused question for a Prasanna session?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Formulate Your Core Question",
        description:
          "Identify the primary decision or concern you wish to explore with sincerity and clarity.",
      },
      {
        step: "02",
        title: "Moment & Context Reading",
        description:
          "The traditional Prasanna chart of the inquiry moment is examined alongside your available birth details.",
      },
      {
        step: "03",
        title: "Guided Dialogue",
        description:
          "Discuss the symbolic patterns, timing considerations, and practical nuances highlighted by the reading.",
      },
      {
        step: "04",
        title: "Spiritual Alignment",
        description:
          "Receive calm guidance and optional traditional spiritual practices suited to your situation.",
      },
    ],
    clientPreparation: [
      "One to three clearly articulated questions or concerns.",
      "Current city and country at the time of booking and consultation.",
      "Any available birth date or approximate birth information.",
    ],
    limitations: [
      "Prasanna readings reflect traditional interpretive methods and must not be treated as guaranteed forecasts of future events.",
      "They are not substitutes for legal counsel, medical diagnosis, emergency assistance, or professional financial planning.",
    ],
    faqs: [
      {
        question: "How is Prasanna different from a standard natal horoscope reading?",
        answer:
          "A natal reading interprets the chart of your birth moment, whereas Prasanna interprets the traditional chart of the moment a specific question is asked—making it helpful for urgent questions or missing birth times.",
      },
      {
        question: "Can I book a Prasanna consultation online from outside India?",
        answer:
          "Yes. Online and WhatsApp-coordinated Prasanna consultations are available for clients worldwide.",
      },
    ],
    relatedSlugs: ["face-reading-prasannam", "vedic-numerology", "psychology"],
  },
  {
    slug: "gemology",
    categoryLabel: "Gemology",
    title: "Traditional Vedic Gemology Consultation",
    shortTitle: "Gemology",
    tagline: "Horoscope-Aligned Gemstone Guidance",
    summary:
      "Traditional guidance on gemstones and their astrological associations, including considerations of individual horoscope interpretations.",
    image: "/images/editorial/sacred-remedies.jpg",
    imageAlt: "Natural faceted emerald, yellow sapphire, rudraksha beads, and brass vessel on ivory linen",
    heroVariant: "ivory-framed",
    accentNote: "Navaratna & Planetary Resonance Traditions",
    introduction: [
      "Across classical Indian traditions, natural gemstones have long been associated with planetary principles and subtle spiritual balance. However, traditional astrology strongly cautions against wearing gemstones purely by trend, hearsay, or generic sun-sign recommendations.",
      "josiyar.in® approaches gemology with measured discipline—evaluating individual horoscope context before offering any traditional perspective on whether a gemstone is appropriate, which planetary association is relevant, and how it is traditionally observed.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Individual Horoscope Assessment",
          detail:
            "Examining planetary placements and periods to assess whether gemstone traditions are suitable for your personal chart.",
        },
        {
          title: "Planetary Gemstone Associations",
          detail:
            "Explaining the traditional relationship between Navaratna gemstones and classical planetary symbolism, without exaggerated claims.",
        },
        {
          title: "Suitability & Caution Review",
          detail:
            "Identifying when traditional gemstone use may be advised against, or when non-gemstone spiritual disciplines are preferable.",
        },
        {
          title: "Traditional Observance Guidance",
          detail:
            "Sharing traditional considerations on metal, finger placement, and respectful care if you choose to wear an aligned stone.",
        },
      ],
    },
    commonQuestions: [
      "Is a particular gemstone traditionally suitable for my personal birth chart?",
      "Should I avoid certain stones I am currently wearing?",
      "How does traditional Vedic gemology evaluate planetary strength before recommending a gem?",
      "Are there spiritual alternatives if a natural gemstone is unnecessary or unsuitable?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Horoscope Review",
        description:
          "Submit accurate birth details (date, time, and place) along with details of any gemstones you currently wear.",
      },
      {
        step: "02",
        title: "Planetary Evaluation",
        description:
          "Assess traditional planetary dignity, periods, and suitability within your individual chart.",
      },
      {
        step: "03",
        title: "Transparent Recommendation",
        description:
          "Discuss clear reasoning for any suggested stone or alternative spiritual discipline.",
      },
      {
        step: "04",
        title: "Practical Guidance",
        description:
          "Receive guidance on traditional wearing conventions and respectful personal practice.",
      },
    ],
    clientPreparation: [
      "Accurate date, time, and place of birth.",
      "Names or photos of any rings, pendants, or gemstones you currently wear.",
      "Primary life areas or intentions motivating your gemstone enquiry.",
    ],
    limitations: [
      "Gemstones are traditional spiritual and symbolic accessories; they are not medically, scientifically, or legally proven cures or guarantees of wealth, health, or success.",
      "josiyar.in® does not promise miraculous outcomes from wearing any stone, and clients should obtain independent gemological lab certification when purchasing natural stones from jewellers.",
    ],
    faqs: [
      {
        question: "Does every consultation result in a gemstone recommendation?",
        answer:
          "No. Recommendations are personalised. In many cases, simple spiritual disciplines or lifestyle clarity may be more appropriate than wearing a gemstone.",
      },
      {
        question: "Do I need an accurate birth time for gemology advice?",
        answer:
          "Accurate birth details are strongly recommended so planetary house rulerships can be evaluated responsibly before considering any gemstone.",
      },
    ],
    relatedSlugs: ["vedic-numerology", "health-astrology", "wealth-property-astrology"],
  },
  {
    slug: "psychology",
    categoryLabel: "Psychology",
    title: "Astrology & Psychological Insight",
    shortTitle: "Psychology",
    tagline: "Reflective Awareness & Holistic Perspective",
    summary:
      "Psychological insights alongside astrology to encourage reflection, emotional awareness and a more holistic approach to personal concerns.",
    image: "/images/editorial/consultation-study.jpg",
    imageAlt: "Private consultation study with emerald velvet armchair, rosewood desk, and warm light",
    heroVariant: "celestial-inset",
    accentNote: "Reflective Dialogue & Emotional Clarity",
    introduction: [
      "Life's crossroads rarely exist on paper alone; they are experienced internally through emotion, perception, uncertainty, and personal patterns. Blending traditional astrological interpretation with thoughtful psychological reflection creates space for deeper self-understanding.",
      "This consultation is designed for individuals seeking calm, empathetic dialogue around inner restlessness, recurring relationship or career patterns, decision fatigue, and emotional resilience—honouring both spiritual tradition and human reflection.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Emotional Pattern Reflection",
          detail:
            "Exploring recurring life themes and emotional tendencies reflected symbolically in traditional chart interpretation.",
        },
        {
          title: "Clarity Through Transitions",
          detail:
            "Calm perspective during periods of personal change, grief, career shifts, or relationship uncertainty.",
        },
        {
          title: "Mindful Spiritual Disciplines",
          detail:
            "Simple contemplative practices and grounding habits inspired by traditional Indian spiritual wisdom.",
        },
        {
          title: "Compassionate Listening",
          detail:
            "A confidential, non-judgemental consultation environment focused on thoughtful self-awareness.",
        },
      ],
    },
    commonQuestions: [
      "Why do certain emotional or situational patterns seem to repeat across phases of my life?",
      "How can I approach an important transition with greater inner calm and clarity?",
      "What traditional contemplative practices align with my temperament?",
      "How can astrological reflection support personal growth without fatalism?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Personal Context",
        description:
          "Share your birth details and a candid summary of the emotional or situational questions on your mind.",
      },
      {
        step: "02",
        title: "Holistic Review",
        description:
          "Explore planetary symbolism alongside your lived personal context and current phase of life.",
      },
      {
        step: "03",
        title: "Reflective Consultation",
        description:
          "Engage in an unhurried, compassionate conversation focused on insight and balanced perspective.",
      },
      {
        step: "04",
        title: "Grounding Practices",
        description:
          "Leave with practical reflections and gentle spiritual disciplines suited to daily life.",
      },
    ],
    clientPreparation: [
      "Date, time, and place of birth (if available).",
      "A brief written note describing the personal themes or questions you wish to reflect upon.",
      "A quiet environment for uninterrupted online or phone conversation.",
    ],
    limitations: [
      "This service provides spiritual, philosophical, and reflective consultation—it is NOT clinical psychology, psychotherapy, psychiatric care, or medical treatment.",
      "If you are experiencing severe distress, trauma, depression, or any mental health emergency, please seek immediate help from a licensed mental health professional or medical practitioner.",
    ],
    faqs: [
      {
        question: "Is this a substitute for licensed therapy or psychiatric care?",
        answer:
          "No. While it offers reflective and compassionate guidance alongside astrology, it does not replace licensed psychological therapy, counselling, or medical care.",
      },
      {
        question: "Are conversations kept private?",
        answer:
          "Yes. All consultation enquiries and discussions are treated with strict personal discretion.",
      },
    ],
    relatedSlugs: ["love-relationships", "prasanna-astrology", "health-astrology"],
  },
  {
    slug: "face-reading-prasannam",
    categoryLabel: "Face Reading Prasannam",
    title: "Face Reading Prasannam",
    shortTitle: "Face Reading Prasannam",
    tagline: "Traditional Samudrika & Observational Insight",
    summary:
      "Traditional interpretation of facial features and expressions as part of the practice's approach to understanding individual circumstances.",
    image: "/images/editorial/vedic-manuscripts.jpg",
    imageAlt: "Traditional South Indian palm-leaf manuscripts bound with gold thread beside brass oil lamp",
    heroVariant: "heritage-column",
    accentNote: "Classical Observational & Prasanna Tradition",
    introduction: [
      "In classical Indian lore, observational traditions such as Samudrika Shastra and Face Reading Prasannam consider outward bearing, facial proportions, and momentary expression as subtle mirrors of temperament and present circumstances.",
      "Offered within the respectful framework of josiyar.in®, Face Reading Prasannam pairs observational heritage with Prasanna principles—often serving clients who wish for insight without complete birth records or alongside a standard chart reading.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Traditional Feature Interpretation",
          detail:
            "Observing classical indicators of temperament, resilience, and personal disposition.",
        },
        {
          title: "Present-Moment Prasannam",
          detail:
            "Combining live visual observation (via video consultation or clear current photograph) with traditional Prasanna inquiry.",
        },
        {
          title: "Complementary Assessment",
          detail:
            "Supporting horoscope or numerology consultations when birth-time records are approximate.",
        },
        {
          title: "Focused Personal Guidance",
          detail:
            "Delivering grounded, respectful perspectives tailored to your current life questions.",
        },
      ],
    },
    commonQuestions: [
      "Can Face Reading Prasannam help if I have no recorded birth time?",
      "Is this consultation possible online via video or photograph?",
      "How does traditional observational reading relate to Prasanna astrology?",
      "What kind of insights does Face Reading Prasannam offer?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Consultation Mode Selection",
        description:
          "Choose a live video consultation or coordinate photo submission instructions via WhatsApp.",
      },
      {
        step: "02",
        title: "Focused Question",
        description:
          "Share your primary questions alongside any known birth details.",
      },
      {
        step: "03",
        title: "Observational Reading",
        description:
          "Traditional facial and Prasanna principles are interpreted respectfully during the session.",
      },
      {
        step: "04",
        title: "Practical Guidance",
        description:
          "Receive balanced reflections and optional spiritual practices aligned to your inquiry.",
      },
    ],
    clientPreparation: [
      "Clear natural lighting if attending a live video session, or a recent unedited natural-light photograph if requested during booking coordination.",
      "Your specific questions or life priorities.",
      "Any known date or year of birth.",
    ],
    limitations: [
      "Face Reading Prasannam is a traditional interpretive art and not an empirical biometric, medical, or scientific assessment.",
      "Photographs or personal details shared during booking coordination are kept confidential and never exposed publicly.",
    ],
    faqs: [
      {
        question: "Do I have to appear in person for Face Reading Prasannam?",
        answer:
          "No. It can be conducted smoothly through an online video consultation or coordinated guidance via WhatsApp.",
      },
      {
        question: "Are client photographs ever published or shared?",
        answer:
          "Never. Client privacy and discretion are fundamental to josiyar.in®.",
      },
    ],
    relatedSlugs: ["prasanna-astrology", "psychology", "marriage-consultation"],
  },
  {
    slug: "marriage-consultation",
    categoryLabel: "Marriage Consultation",
    title: "Marriage & Compatibility Consultation",
    shortTitle: "Marriage Consultation",
    tagline: "Traditional Porutham, Horoscope Matching & Harmony",
    summary:
      "Traditional astrological perspectives on compatibility, marriage matching and relationship harmony.",
    image: "/images/editorial/marriage-harmony.jpg",
    imageAlt: "Deep emerald silk saree with gold zari, lit brass oil lamps, and jasmine flowers",
    heroVariant: "split-editorial",
    accentNote: "Classical Vedic & Tamil Porutham Perspectives",
    introduction: [
      "Marriage brings together two individuals, families, temperaments, and life paths. Within Indian Vedic tradition, horoscope compatibility (Jathaka Porutham / Kundali matching) is consulted not merely as a checklist, but as a thoughtful exploration of mutual understanding, longevity, communication, and shared harmony.",
      "josiyar.in® conducts marriage consultations with sensitivity and nuance—examining deeper planetary dynamics beyond superficial point-scoring, and offering honest, respectful guidance for individuals and families.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Comprehensive Compatibility Review",
          detail:
            "Detailed traditional matching across natal charts, lunar mansions (Nakshatra), and planetary balance rather than automated score totals alone.",
        },
        {
          title: "Marriage Timing Exploration",
          detail:
            "Reviewing traditional planetary periods (Dasha/Bhukti) associated with union and domestic milestones.",
        },
        {
          title: "Post-Marriage Harmony Guidance",
          detail:
            "Supportive spiritual and astrological perspectives for couples navigating misunderstandings, family adjustments, or delayed milestones.",
        },
        {
          title: "Respectful Remedial Practices",
          detail:
            "Simple, personalised traditional disciplines where classical planetary considerations arise.",
        },
      ],
    },
    commonQuestions: [
      "Beyond automated Porutham scores, what truly matters in traditional horoscope matching?",
      "What traditional perspectives apply when marriage proposals face repeated delays?",
      "Can married couples seek consultation to restore harmony and mutual understanding?",
      "How are planetary considerations such as Kuja/Mangal or Rahu/Venus approached?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Submit Partner Details",
        description:
          "Provide birth dates, times, and places for one or both individuals through the booking workflow.",
      },
      {
        step: "02",
        title: "Deep Compatibility Study",
        description:
          "Both charts are evaluated individually and comparatively within traditional Vedic principles.",
      },
      {
        step: "03",
        title: "Confidential Consultation",
        description:
          "Discuss strengths, potential sensitivities, and communication themes with clarity and empathy.",
      },
      {
        step: "04",
        title: "Constructive Path Forward",
        description:
          "Receive balanced insights and optional traditional spiritual observances.",
      },
    ],
    clientPreparation: [
      "Date, exact time, and place of birth for yourself (and prospective partner, if matching).",
      "Context on whether you are exploring a proposal, timing, or married harmony.",
      "Specific questions from you or your family.",
    ],
    limitations: [
      "Astrological compatibility is one traditional lens and cannot guarantee marital happiness or predict relationship outcomes with certainty.",
      "Healthy marriage relies on mutual respect, communication, consent, and personal commitment. In cases of domestic conflict or distress, professional family counselling or appropriate support services are advised.",
    ],
    faqs: [
      {
        question: "Can I compare more than one prospective match?",
        answer:
          "Yes, you may mention multiple matching enquiries when coordinating your consultation via WhatsApp.",
      },
      {
        question: "Do you rely only on automated 10-point Porutham software?",
        answer:
          "No. Consultations examine deeper planetary strength, Venus and Rahu placements, and life-stage timing rather than relying solely on mechanical point scores.",
      },
    ],
    relatedSlugs: ["love-relationships", "vedic-numerology", "gemology"],
  },
  {
    slug: "career-business-astrology",
    categoryLabel: "Career & Business",
    title: "Career & Business Astrology",
    shortTitle: "Career & Business",
    tagline: "Strategic Timing & Traditional Guidance for Leaders",
    summary:
      "Astrological consultation relating to professional direction, business decisions and opportunities.",
    image: "/images/editorial/business-wealth.jpg",
    imageAlt: "Antique brass compass, dividers, and dark emerald jade seal on cream parchment",
    heroVariant: "dark-emerald-arch",
    accentNote: "Executive, Entrepreneurial & Career Clarity",
    introduction: [
      "Major professional transitions—launching an enterprise, entering a leadership role, pivoting industries, or evaluating partnerships—demand both analytical rigour and clarity of personal timing.",
      "josiyar.in® serves executives, entrepreneurs, public figures, and working professionals worldwide, providing traditional Vedic astrological perspectives on career suitability, entrepreneurial temperament, and cyclical periods of expansion or consolidation.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Career Direction & Vocational Alignment",
          detail:
            "Exploring traditional indicators of leadership, independent enterprise, creative professions, public service, or technical roles.",
        },
        {
          title: "Business & Partnership Perspectives",
          detail:
            "Traditional horoscope insights regarding business structure, co-founder compatibility, and commercial sectors.",
        },
        {
          title: "Period & Transition Mapping",
          detail:
            "Understanding traditional planetary cycles to distinguish phases suited for bold initiative from phases calling for steady consolidation.",
        },
        {
          title: "Commercial Numerology Integration",
          detail:
            "Optional alignment check for enterprise names, brands, or key dates when requested.",
        },
      ],
    },
    commonQuestions: [
      "Is my chart traditionally inclined toward independent entrepreneurship or leadership within an organisation?",
      "What does my current planetary cycle suggest about a proposed career change or relocation?",
      "How can traditional astrology offer perspective on business partnerships?",
      "Are specific spiritual practices recommended during demanding professional chapters?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Professional Context",
        description:
          "Share your birth data alongside a concise outline of your current role, enterprise, or decision.",
      },
      {
        step: "02",
        title: "Chart & Cycle Assessment",
        description:
          "Examine career houses, planetary periods, and Venus/Rahu dynamics in your chart.",
      },
      {
        step: "03",
        title: "Private Executive Session",
        description:
          "Receive structured, discreet commentary tailored to your professional horizon.",
      },
      {
        step: "04",
        title: "Aligned Disciplines",
        description:
          "Discuss practical timing awareness and optional traditional spiritual practices.",
      },
    ],
    clientPreparation: [
      "Exact date, time, and place of birth.",
      "Brief overview of your industry, role, or upcoming business decision.",
      "Partner birth details, if enquiring about a joint venture.",
    ],
    limitations: [
      "Career and business astrology provides traditional reflective perspective—it does not replace corporate due diligence, legal review, financial auditing, or market research.",
      "No commercial profit, promotion, or business outcome is guaranteed.",
    ],
    faqs: [
      {
        question: "Are corporate and VIP consultations strictly confidential?",
        answer:
          "Yes. Discretion is paramount across all VIP, political, entertainment, sports, and corporate engagements.",
      },
      {
        question: "Can international executives schedule across time zones?",
        answer:
          "Yes. Preferred dates and time zones are coordinated directly via WhatsApp prior to confirmation.",
      },
    ],
    relatedSlugs: ["wealth-property-astrology", "vedic-numerology", "prasanna-astrology"],
  },
  {
    slug: "love-relationships",
    categoryLabel: "Love & Relationships",
    title: "Love & Personal Relationships",
    shortTitle: "Love & Relationships",
    tagline: "Understanding Compatibility, Emotion & Harmony",
    summary:
      "Guidance relating to compatibility, relationship concerns and emotional balance.",
    image: "/images/editorial/prasanna-oracle.jpg",
    imageAlt: "Polished white cowrie shells, aged brass bowl, and sandalwood beads on emerald velvet",
    heroVariant: "ivory-framed",
    accentNote: "Venusian Harmony & Relational Perspective",
    introduction: [
      "Personal relationships shape our deepest sense of belonging and peace. When misunderstandings, uncertainty, or emotional distance arise, individuals often seek grounded perspective beyond surface advice.",
      "Within josiyar.in®'s planetary philosophy—where Venus (Sukra) holds particular significance for love, grace, and relational harmony—consultations explore emotional compatibility, communication patterns, and constructive spiritual alignment.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Relational Compatibility",
          detail:
            "Exploring emotional temperament, values, and mutual resonance through traditional chart comparison.",
        },
        {
          title: "Navigating Uncertainty",
          detail:
            "Seeking clarity during periods of distance, commitment questions, or family acceptance concerns.",
        },
        {
          title: "Emotional Balance & Self-Reflection",
          detail:
            "Understanding personal relational expectations and planetary cycles affecting emotional steadiness.",
        },
        {
          title: "Peaceful Spiritual Practices",
          detail:
            "Gentle, ethical spiritual disciplines centred on inner calm rather than coercive or manipulative claims.",
        },
      ],
    },
    commonQuestions: [
      "What does traditional astrology indicate about emotional compatibility with my partner?",
      "Why do communication hurdles seem heightened during certain periods?",
      "Can Prasanna astrology help when my partner's birth time is unknown?",
      "Do you offer ethical guidance rather than superstitious promises?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Share Relationship Context",
        description:
          "Provide your birth details, your partner's details if known, and your key questions.",
      },
      {
        step: "02",
        title: "Venus & Chart Analysis",
        description:
          "Evaluate relational indicators, emotional cycles, and Prasanna context.",
      },
      {
        step: "03",
        title: "Compassionate Session",
        description:
          "Explore honest insights with sensitivity, dignity, and confidentiality.",
      },
      {
        step: "04",
        title: "Constructive Next Steps",
        description:
          "Receive practical clarity and grounding spiritual recommendations.",
      },
    ],
    clientPreparation: [
      "Your date, time, and place of birth.",
      "Partner's birth details (if available and consented).",
      "Clear summary of the relationship questions you wish to address.",
    ],
    limitations: [
      "josiyar.in® strictly practises ethical spiritual guidance and does not claim to control another person's free will or guarantee reconciliation.",
      "Consultations do not replace relationship therapy or professional support in situations involving abuse or crisis.",
    ],
    faqs: [
      {
        question: "What if I do not have my partner's birth time?",
        answer:
          "You can still book a consultation. Your own natal chart and Prasanna astrology allow meaningful traditional inquiry.",
      },
      {
        question: "Does josiyar.in® guarantee love outcomes?",
        answer:
          "No. We offer honest traditional insight and spiritual guidance without making false or guaranteed promises.",
      },
    ],
    relatedSlugs: ["marriage-consultation", "psychology", "prasanna-astrology"],
  },
  {
    slug: "wealth-property-astrology",
    categoryLabel: "Wealth & Property",
    title: "Wealth & Property Astrology",
    shortTitle: "Wealth & Property",
    tagline: "Traditional Perspectives on Prosperity & Assets",
    summary:
      "Traditional astrological insights concerning wealth, prosperity and property-related decisions.",
    image: "/images/editorial/international-globe.jpg",
    imageAlt: "Antique brass celestial globe beside tall arched window in quiet emerald architectural study",
    heroVariant: "celestial-inset",
    accentNote: "Dhana, Bhumi & Long-Term Stability",
    introduction: [
      "Decisions involving real estate, land acquisition, family assets, and long-term financial stewardship carry lasting significance. In classical Vedic astrology, specific planetary houses and cycles—alongside the practice's perspective on Venus and Rahu—are examined to understand tendencies toward stability, property timing, and resource management.",
      "josiyar.in® offers structured, grounded consultation for individuals and families seeking traditional astrological perspective prior to significant property or financial milestones.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Property & Real Estate Timing",
          detail:
            "Traditional review of natal indicators and periods associated with land, residential purchase, or construction.",
        },
        {
          title: "Financial Stability Tendencies",
          detail:
            "Exploring cyclical patterns of savings, liquidity, and cautious stewardship within your horoscope.",
        },
        {
          title: "Family Asset & Succession Context",
          detail:
            "Traditional astrological reflection around inherited assets or joint family property decisions.",
        },
        {
          title: "Numerological & Remedial Alignment",
          detail:
            "Optional guidance on auspicious traditions and grounded spiritual disciplines.",
        },
      ],
    },
    commonQuestions: [
      "What traditional indicators relate to buying land or a residential home?",
      "Which periods in my chart favour steady asset consolidation versus major commitments?",
      "Can numerology be consulted alongside a property purchase?",
      "How does josiyar.in® frame wealth and prosperity guidance responsibly?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Submit Birth & Decision Context",
        description:
          "Provide accurate birth data and note whether your enquiry relates to property, savings, or asset planning.",
      },
      {
        step: "02",
        title: "Horoscope & Dasha Review",
        description:
          "Evaluate traditional wealth and property houses along with planetary period timelines.",
      },
      {
        step: "03",
        title: "Detailed Discussion",
        description:
          "Explore potential opportunities, cautions, and timing windows in plain, clear language.",
      },
      {
        step: "04",
        title: "Practical Spiritual Guidance",
        description:
          "Receive personalised traditional practices designed to support steadiness and clarity.",
      },
    ],
    clientPreparation: [
      "Exact date, time, and place of birth.",
      "Nature of the enquiry (home purchase, land, commercial property, or general financial stability).",
      "Approximate timeframe you are considering.",
    ],
    limitations: [
      "Astrological consultations do not constitute financial, investment, tax, real estate valuation, or legal advice.",
      "josiyar.in® does not guarantee financial returns, property appreciation, or wealth outcomes. Always consult qualified chartered accountants, legal counsel, and licensed financial advisors.",
    ],
    faqs: [
      {
        question: "Do you advise on specific stocks, crypto, or investment picks?",
        answer:
          "No. We do not provide regulated investment advice or speculative tips. We provide traditional astrological perspective on personal timing and tendencies.",
      },
      {
        question: "Can families consult together on a shared property purchase?",
        answer:
          "Yes. You may provide primary decision-makers' birth details when requesting your appointment.",
      },
    ],
    relatedSlugs: ["career-business-astrology", "gemology", "vedic-numerology"],
  },
  {
    slug: "health-astrology",
    categoryLabel: "Health Astrology",
    title: "Health & Vitality Astrology",
    shortTitle: "Health Astrology",
    tagline: "Traditional Perspectives on Vitality & Spiritual Balance",
    summary:
      "Traditional astrological interpretations and spiritual guidance relating to vitality, longevity and well-being.",
    image: "/images/editorial/health-vitality.jpg",
    imageAlt: "Antique brass mortar and pestle, copper vessel, and tulsi leaves on travertine stone",
    heroVariant: "heritage-column",
    accentNote: "Vitality, Lifestyle Discipline & Siddhar Wisdom",
    introduction: [
      "Within Indian spiritual heritage—including the revered Siddhar traditions associated with Siddhar Bogar—bodily vitality, mental serenity, and spiritual rhythm are viewed as deeply interconnected. Classical Vedic astrology examines planetary periods and natal tendencies relating to constitutional resilience, rest, and energetic balance.",
      "At josiyar.in®, Health Astrology offers compassionate traditional reflection and spiritual lifestyle disciplines to complement—never replace—modern medical care.",
    ],
    scope: {
      heading: "What This Consultation Covers",
      points: [
        {
          title: "Constitutional & Vitality Themes",
          detail:
            "Traditional exploration of planetary periods associated with energy levels, stress sensitivity, and restorative routines.",
        },
        {
          title: "Lifestyle & Spiritual Rhythm",
          detail:
            "Accessible spiritual disciplines, mindfulness, and daily alignment inspired by traditional heritage.",
        },
        {
          title: "Supportive Family Consultation",
          detail:
            "Compassionate traditional perspective and prayer/mantra discipline for individuals navigating demanding periods.",
        },
        {
          title: "Clear Medical Boundaries",
          detail:
            "Responsible consultation that explicitly respects qualified medical diagnosis and clinical care.",
        },
      ],
    },
    commonQuestions: [
      "What can traditional health astrology meaningfully explore?",
      "Does josiyar.in® prescribe medicines or herbal formulations?",
      "How do Siddhar spiritual traditions relate to well-being?",
      "Can I combine medical treatment with spiritual astrological guidance?",
    ],
    consultationProcess: [
      {
        step: "01",
        title: "Share Birth Details & Intentions",
        description:
          "Provide accurate birth data and general areas of vitality or stress you wish to reflect upon.",
      },
      {
        step: "02",
        title: "Traditional Chart Review",
        description:
          "Examine traditional vitality indicators and ongoing planetary periods.",
      },
      {
        step: "03",
        title: "Calm Consultation",
        description:
          "Discuss supportive spiritual rhythms and reflective guidance with compassion.",
      },
      {
        step: "04",
        title: "Ethical Spiritual Practices",
        description:
          "Receive simple, accessible spiritual disciplines tailored to everyday life.",
      },
    ],
    clientPreparation: [
      "Exact date, time, and place of birth.",
      "A concise note on general well-being themes you wish to discuss.",
      "Confirmation that ongoing medical conditions are under qualified clinical care.",
    ],
    limitations: [
      "IMPORTANT: Health Astrology is a traditional spiritual and interpretive practice. It is NOT medical diagnosis, clinical examination, therapy, or medical treatment.",
      "josiyar.in® does NOT prescribe pharmaceutical drugs, unverified herbal formulations, Navapashana preparations, or medical cures.",
      "Always consult qualified physicians and healthcare professionals for any physical or mental health symptoms, and never discontinue prescribed medical treatment based on an astrological consultation.",
    ],
    faqs: [
      {
        question: "Do you provide medical diagnosis or rare-herb medicines?",
        answer:
          "No. While our spiritual philosophy draws inspiration from the heritage of Siddhar Bogar, we do not diagnose illness, prescribe medicines, or claim medical cures.",
      },
      {
        question: "How should I use Health Astrology responsibly?",
        answer:
          "Use it as a source of spiritual solace, self-reflection, and supportive daily discipline alongside proper care from qualified healthcare doctors.",
      },
    ],
    relatedSlugs: ["psychology", "gemology", "prasanna-astrology"],
  },
];

export function getServiceBySlug(slug: string): AstrologyService | undefined {
  return ASTROLOGY_SERVICES.find((s) => s.slug === slug);
}
