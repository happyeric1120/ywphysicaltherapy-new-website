export type ShockwaveLandingKey =
  | "general"
  | "tendon"
  | "plantar"
  | "lowBack"
  | "neckShoulder";

export type TreatmentStep = {
  number: string;
  label: string;
  title: string;
  description: string;
  visualNote: string;
  image?: {
    src: string;
    alt: string;
  };
};

export type ShockwaveLandingPageData = {
  key: ShockwaveLandingKey;
  path: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  heroDescription: string;
  concernLabel: string;
  conditionHeading: string;
  conditionIntro: string;
  assessmentPoints: string[];
  rehabCopy: string;
  candidateCopy: string;
  steps: TreatmentStep[];
};

const sharedSteps = {
  assessment: {
    number: "01",
    label: "Assess",
    title: "Check what hurts",
  },
  radial: {
    number: "02",
    label: "Region",
    title: "Radial shockwave for a wider area",
  },
  focused: {
    number: "03",
    label: "Target",
    title: "Focused shockwave for a specific spot",
  },
  softTissue: {
    number: "04",
    label: "System",
    title: "Work on nearby muscles",
  },
};

export const shockwaveLandingPages: Record<ShockwaveLandingKey, ShockwaveLandingPageData> = {
  general: {
    key: "general",
    path: "/shockwave-therapy-nyc",
    title: "Shockwave Therapy NYC | Focused & Radial Shockwave | YW Physical Therapy",
    metaDescription:
      "Explore focused and radial shockwave therapy near Penn Station in Midtown Manhattan. See first visit pricing and check availability.",
    eyebrow: "Focused + Radial Shockwave · Midtown Manhattan",
    h1: "Shockwave Therapy in Midtown Manhattan",
    heroDescription:
      "A comprehensive, assessment-driven approach that may combine radial shockwave, focused shockwave, and physical therapy for selected musculoskeletal presentations.",
    concernLabel: "General Shockwave Care",
    conditionHeading: "What makes the pain worse?",
    conditionIntro:
      "Tell Dr. Wu what you’ve stopped doing because of pain. He’ll watch you move and ask what changes as you repeat the activity.",
    assessmentPoints: [
      "Where do you feel pain?",
      "What brings it on?",
      "What feels different after rest?",
      "What do you want to do again?",
    ],
    rehabCopy:
      "Depending on the examination, the plan may include movement strategies, progressive loading, mobility, strengthening, or activity modification. Shockwave does not replace rehabilitation.",
    candidateCopy:
      "For persistent heel, tendon or muscle pain, Dr. Wu may suggest shockwave alongside exercises you can practice at home.",
    steps: [
      {
        ...sharedSteps.assessment,
        description: "Show Dr. Wu the activity you want to get back to. He checks where it hurts and how you move.",
        visualNote: "General musculoskeletal assessment",
        image: {
          src: "/assets/shockwave/low-back/assessment.png",
          alt: "Physical therapist observing a patient during a musculoskeletal movement assessment",
        },
      },
      {
        ...sharedSteps.radial,
        description: "Dr. Wu may use radial shockwave across a broader area of sore muscle.",
        visualNote: "Radial shockwave · broader region",
        image: {
          src: "/assets/shockwave/tendon/radial.jpg",
          alt: "Radial shockwave treatment applied across a broader muscle and tendon region",
        },
      },
      {
        ...sharedSteps.focused,
        description: "Dr. Wu may use focused shockwave when he finds a specific spot to treat.",
        visualNote: "Focused shockwave · localized target",
        image: {
          src: "/assets/shockwave/plantar/focused.png",
          alt: "Focused shockwave treatment applied to a selected localized musculoskeletal target",
        },
      },
      {
        ...sharedSteps.softTissue,
        description: "Gentle vibration or percussion may be used on nearby muscles.",
        visualNote: "Rapid Release · related muscle region",
        image: {
          src: "/assets/shockwave/low-back/rapid-release.png",
          alt: "Rapid Release treatment applied to a related muscular region",
        },
      },
      {
        number: "05",
        label: "Rebuild",
        title: "Practice a movement you want to regain",
        description: "Practice a movement that matters to you, then check how it feels at the next visit.",
        visualNote: "Guided exercise · movement integration",
        image: {
          src: "/assets/shockwave/tendon/exercise.jpg",
          alt: "Physical therapist guiding a patient through a progressive rehabilitation exercise",
        },
      },
    ],
  },
  tendon: {
    key: "tendon",
    path: "/shockwave-tendon-pain-nyc",
    title: "Shockwave Therapy for Tendon Pain NYC | YW Physical Therapy",
    metaDescription:
      "Achilles, elbow or knee tendon pain? See how Dr. Wu evaluates tendon pain in Midtown Manhattan, when shockwave may fit and what a visit costs.",
    eyebrow: "Tendon Pain · Focused + Radial Shockwave",
    h1: "Shockwave Therapy for Tendon Pain in NYC",
    heroDescription:
      "A comprehensive approach for selected tendon problems combining regional radial shockwave, targeted focused shockwave, and rehabilitation.",
    concernLabel: "Tendon Pain",
    conditionHeading: "When does your tendon hurt?",
    conditionIntro:
      "Pain during a run, a lift or the next morning can tell different stories. Dr. Wu checks the movement that brings on your symptoms.",
    assessmentPoints: [
      "Which movement hurts?",
      "How much weight can you lift?",
      "Does it hurt more the next day?",
      "Has your training changed recently?",
    ],
    rehabCopy:
      "The next step may include progressive loading, movement modification, and gradual return to functional or athletic activity based on examination findings.",
    candidateCopy:
      "If your Achilles, elbow, knee or shoulder hurts during activity, Dr. Wu will check the tendon and discuss whether shockwave fits your situation.",
    steps: [
      {
        ...sharedSteps.assessment,
        description: "Dr. Wu checks how your tendon responds when you push, pull or lift.",
        visualNote: "Tendon loading assessment",
        image: {
          src: "/assets/shockwave/tendon/assessment.png",
          alt: "Physical therapist observing a patient during an Achilles tendon loading assessment",
        },
      },
      {
        ...sharedSteps.radial,
        description: "Radial shockwave may be used over the muscle near the tendon.",
        visualNote: "Radial shockwave · muscle-tendon region",
        image: {
          src: "/assets/shockwave/tendon/radial.jpg",
          alt: "Radial shockwave treatment applied across the calf and Achilles tendon region",
        },
      },
      {
        ...sharedSteps.focused,
        description: "Focused shockwave may be used at a specific point along the tendon.",
        visualNote: "Focused shockwave · selected tendon site",
        image: {
          src: "/assets/shockwave/tendon/focused.png",
          alt: "Focused shockwave treatment applied to a selected Achilles tendon target",
        },
      },
      {
        ...sharedSteps.softTissue,
        description: "Dr. Wu may use vibration on muscles that work with the tendon.",
        visualNote: "Rapid Release · related muscle group",
        image: {
          src: "/assets/shockwave/tendon/rapid-release.jpg",
          alt: "Rapid Release treatment applied to surrounding calf musculature",
        },
      },
      {
        number: "05",
        label: "Rebuild",
        title: "Practice a movement you want to regain",
        description: "You’ll discuss how to gradually add more weight or repetitions as you get back to activity.",
        visualNote: "Guided exercise · tendon loading",
        image: {
          src: "/assets/shockwave/tendon/exercise.jpg",
          alt: "Physical therapist guiding a patient through an Achilles tendon loading exercise",
        },
      },
    ],
  },
  plantar: {
    key: "plantar",
    path: "/shockwave-plantar-fasciitis-nyc",
    title: "Shockwave Therapy for Plantar Fasciitis NYC | YW Physical Therapy",
    metaDescription:
      "Heel pain with your first steps? Learn how Dr. Wu assesses plantar fasciitis in Midtown Manhattan. Compare shockwave options, prices and appointment times.",
    eyebrow: "Plantar Fasciitis + Heel Pain",
    h1: "Shockwave Therapy for Plantar Fasciitis & Heel Pain in NYC",
    heroDescription:
      "A structured treatment approach that looks beyond the painful spot and considers the heel, plantar region, calf, and movement factors that may contribute to persistent symptoms.",
    concernLabel: "Plantar Fasciitis + Heel Pain",
    conditionHeading: "When do you feel heel pain?",
    conditionIntro:
      "Tell Dr. Wu about your first steps in the morning and how your heel feels after a longer walk. He’ll check your foot, ankle and calf.",
    assessmentPoints: [
      "Where on your heel does it hurt?",
      "How far can you walk comfortably?",
      "Can you rise onto your toes?",
      "How does it feel to stand on one foot?",
    ],
    rehabCopy:
      "Recommendations may include calf and foot loading, mobility work, footwear or activity modification, and gradual progression of walking or athletic demands.",
    candidateCopy:
      "If your heel still hurts when you walk, Dr. Wu can check whether the painful area is suitable for shockwave.",
    steps: [
      {
        ...sharedSteps.assessment,
        description: "Dr. Wu checks how you walk and how well your ankle moves.",
        visualNote: "Foot and ankle assessment",
        image: {
          src: "/assets/shockwave/plantar/assessment.png",
          alt: "Physical therapist assessing the plantar foot and heel region",
        },
      },
      {
        ...sharedSteps.radial,
        description: "Radial shockwave may be used across the sole of your foot or calf.",
        visualNote: "Radial shockwave · broader foot/calf region",
        image: {
          src: "/assets/shockwave/plantar/radial.jpg",
          alt: "Radial shockwave treatment applied across the calf and heel region",
        },
      },
      {
        ...sharedSteps.focused,
        description: "Focused shockwave may be used on a small area near your heel.",
        visualNote: "Focused shockwave · selected heel target",
        image: {
          src: "/assets/shockwave/plantar/focused.png",
          alt: "Focused shockwave treatment applied to a selected plantar heel target",
        },
      },
      {
        ...sharedSteps.softTissue,
        description: "Dr. Wu may use vibration on your calf or nearby muscles.",
        visualNote: "Rapid Release · calf region",
        image: {
          src: "/assets/shockwave/plantar/rapid-release.jpg",
          alt: "Rapid Release treatment applied to surrounding calf musculature",
        },
      },
      {
        number: "05",
        label: "Rebuild",
        title: "Practice a movement you want to regain",
        description: "Practice a foot or calf exercise and discuss how to build up walking time.",
        visualNote: "Guided exercise · foot loading",
        image: {
          src: "/assets/shockwave/plantar/exercise.png",
          alt: "Patient performing a guided foot strengthening exercise with a towel",
        },
      },
    ],
  },
  lowBack: {
    key: "lowBack",
    path: "/shockwave-low-back-pain-nyc",
    title: "Shockwave Therapy for Low Back Pain NYC | YW Physical Therapy",
    metaDescription:
      "See how Dr. Wu evaluates low back pain in Midtown Manhattan and when shockwave may be an option for muscle pain. Check prices and availability.",
    eyebrow: "Selected Low Back Presentations",
    h1: "Low Back Pain in NYC: Is Shockwave Right for You?",
    heroDescription:
      "A physical therapist-guided approach for selected muscular and soft-tissue contributors to persistent low back discomfort.",
    concernLabel: "Low Back Discomfort",
    conditionHeading: "Which movements bother your back?",
    conditionIntro:
      "Dr. Wu checks how you bend, stand and move your hips. Shockwave is not a treatment for spinal discs or arthritis.",
    assessmentPoints: [
      "When does your back hurt?",
      "Can you bend to tie your shoes?",
      "How long can you sit comfortably?",
      "What happens when you stand up?",
    ],
    rehabCopy:
      "Treatment may include trunk and hip movement, progressive loading, mobility, strengthening, or activity modification based on the examination.",
    candidateCopy:
      "Dr. Wu considers shockwave only when the exam points to a muscle or other soft tissue that may be contributing to your pain.",
    steps: [
      {
        ...sharedSteps.assessment,
        description: "Dr. Wu checks how your back and hips move during tasks that bother you.",
        visualNote: "Lumbar and hip movement assessment",
        image: {
          src: "/assets/shockwave/low-back/assessment.png",
          alt: "Physical therapist observing a patient during a low back movement assessment",
        },
      },
      {
        ...sharedSteps.radial,
        description: "Radial shockwave may be used across a wider area of muscle near the back or hips.",
        visualNote: "Radial shockwave · broad muscular region",
        image: {
          src: "/assets/shockwave/low-back/radial.png",
          alt: "Radial shockwave treatment applied to a selected low back region",
        },
      },
      {
        ...sharedSteps.focused,
        description: "Dr. Wu may use focused shockwave on a specific soft-tissue area identified during your exam.",
        visualNote: "Focused shockwave · localized soft-tissue target",
        image: {
          src: "/assets/shockwave/low-back/focused.jpg",
          alt: "Focused shockwave treatment applied to a localized low back target",
        },
      },
      {
        ...sharedSteps.softTissue,
        description: "Dr. Wu may use vibration on muscles around the back or hips.",
        visualNote: "Rapid Release · related muscle region",
        image: {
          src: "/assets/shockwave/low-back/rapid-release.png",
          alt: "Rapid Release treatment applied to surrounding low back and hip musculature",
        },
      },
      {
        number: "05",
        label: "Rebuild",
        title: "Practice a movement you want to regain",
        description: "Practice bending, standing or lifting in a way you can repeat at home.",
        visualNote: "Guided exercise · movement integration",
        image: {
          src: "/assets/shockwave/low-back/exercise.png",
          alt: "Physical therapist guiding a patient through a low back rehabilitation exercise",
        },
      },
    ],
  },
  neckShoulder: {
    key: "neckShoulder",
    path: "/shockwave-neck-shoulder-pain-nyc",
    title: "Shockwave Therapy for Neck & Shoulder Pain NYC | YW Physical Therapy",
    metaDescription:
      "Pain when reaching or turning your head? See how Dr. Wu evaluates neck and shoulder pain in Midtown Manhattan and when shockwave may fit your care.",
    eyebrow: "Neck + Shoulder · Selected Musculoskeletal Targets",
    h1: "Shockwave Therapy for Neck & Shoulder Pain in NYC",
    heroDescription:
      "A targeted approach for selected muscular and soft-tissue contributors to persistent neck and shoulder discomfort.",
    concernLabel: "Neck + Shoulder Discomfort",
    conditionHeading: "What happens when you reach or turn?",
    conditionIntro:
      "Show Dr. Wu where you feel discomfort when you turn your head, work at a desk or reach for a shelf.",
    assessmentPoints: [
      "Can you look over your shoulder?",
      "Does reaching overhead hurt?",
      "What happens when you carry a bag?",
      "Which desk positions feel comfortable?",
    ],
    rehabCopy:
      "Movement retraining, scapular exercise, strengthening, ergonomic strategies, and progressive loading may be incorporated based on the examination.",
    candidateCopy:
      "For neck or shoulder pain, Dr. Wu may consider treatment around the back of the shoulder or shoulder blade. He does not apply shockwave to the front of the neck.",
    steps: [
      {
        ...sharedSteps.assessment,
        description: "Dr. Wu checks what changes when you turn your head or raise your arm.",
        visualNote: "Cervical and shoulder movement assessment",
        image: {
          src: "/assets/shockwave/neck-shoulder/assessment.png",
          alt: "Physical therapist assessing the neck and shoulder region",
        },
      },
      {
        ...sharedSteps.radial,
        description: "Dr. Wu may use radial shockwave over a broader area around the upper back or shoulder.",
        visualNote: "Radial shockwave · posterior shoulder region",
        image: {
          src: "/assets/shockwave/neck-shoulder/radial.png",
          alt: "Radial shockwave treatment applied to the upper trapezius and posterior shoulder region",
        },
      },
      {
        ...sharedSteps.focused,
        description: "Focused shockwave may be used on a specific spot in the shoulder.",
        visualNote: "Focused shockwave · selected shoulder target",
        image: {
          src: "/assets/shockwave/neck-shoulder/focused.png",
          alt: "Focused shockwave treatment applied to a selected posterior shoulder target",
        },
      },
      {
        ...sharedSteps.softTissue,
        description: "Dr. Wu may use vibration around the shoulder blade.",
        visualNote: "Rapid Release · periscapular region",
        image: {
          src: "/assets/shockwave/neck-shoulder/rapid-release.png",
          alt: "Rapid Release treatment applied to surrounding periscapular musculature",
        },
      },
      {
        number: "05",
        label: "Rebuild",
        title: "Practice a movement you want to regain",
        description: "Try a reaching or lifting exercise and check how your shoulder moves.",
        visualNote: "Guided exercise · shoulder control",
        image: {
          src: "/assets/shockwave/neck-shoulder/exercise.png",
          alt: "Physical therapist guiding a patient through a shoulder rehabilitation exercise",
        },
      },
    ],
  },
};

export const shockwaveFaqs = [
  {
    question: "Is shockwave therapy painful?",
    answer:
      "You may feel strong tapping or discomfort. Tell Dr. Wu how it feels so he can adjust the intensity.",
  },
  {
    question: "What is the difference between radial and focused shockwave?",
    answer:
      "Radial shockwave covers a wider area. Focused shockwave targets a smaller spot.",
  },
  {
    question: "Do you always use both radial and focused shockwave?",
    answer:
      "No. Dr. Wu recommends the type that best fits your exam and explains why.",
  },
  {
    question: "Is shockwave a replacement for exercise or physical therapy?",
    answer:
      "No. Your plan may also include hands-on care and exercises for the activities you want to resume.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "It depends on your symptoms and how you respond. Dr. Wu will review your progress with you before recommending further visits.",
  },
  {
    question: "Is shockwave covered by insurance?",
    answer:
      "Shockwave is self-pay. If you use insurance for physical therapy, shockwave is billed separately. PT coverage depends on your plan.",
  },
];
