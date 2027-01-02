import type { ExamCard } from './examSections';

/**
 * Where each artery can be felt. DRAFT: written from the sources named, and nobody medical has checked them.
 */
export const PULSE_CARDS: Record<string, ExamCard> = {
  'common-carotid-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Common Carotid Artery - Course, Branches & 3D Model, TeachMeAnatomy; Carotid pulse, Loyola University Chicago (LUMEN); Carotid pulse, Toronto Metropolitan University; Gray's Anatomy, 1918 (near p. 1290); Gray's Anatomy, 1918 (near p. 551); Gray's Anatomy, 1918 (near p. 550); Gray's Anatomy, 1918 (near p. 564)",
        rows: [
          ['Where', 'Between the windpipe and the front edge of [[sternocleidomastoid|sternocleidomastoid]], level with the [[thyroid-cricoid-cartilage|cricoid cartilage]]'],
          ['Press against', 'Transverse processes of the [[cervical-vertebrae|cervical vertebrae]]'],
          ['Medial', '[[thyroid-gland|Thyroid gland]], larynx, pharynx'],
          ['Lateral', '[[internal-jugular-vein|Internal jugular vein]]. The [[vagus-nerve|vagus nerve]] is between and behind them'],
          ['Close by', 'Carotid sinus, where the artery divides. It senses blood pressure'],
        ],
      },
    ],
  },
  'external-carotid-artery': {
    sections: [
      {
        title: 'Where to feel its branches',
        source: "Gray's Anatomy, 1918 (near p. 1290); Gray's Anatomy, 1918 (near p. 1294); Gray's Anatomy, 1918 (near p. 895)",
        rows: [
          ['Facial artery', 'On the lower border of the [[mandible|mandible]], just in front of [[masseter|masseter]]'],
          ['Superficial temporal', 'In front of the ear, over the back end of the zygomatic arch'],
          ['Beside it', 'Auriculotemporal nerve'],
        ],
      },
    ],
  },
  'subclavian-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Gray's Anatomy, 1918 (near p. 1290); Gray's Anatomy, 1918 (near p. 1331)",
        rows: [
          ['Where', 'Above the middle of the [[clavicle|clavicle]], behind the clavicular head of [[sternocleidomastoid|sternocleidomastoid]]'],
          ['Press against', 'First rib: press down, back and medially'],
        ],
      },
    ],
  },
  'axillary-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Gray's Anatomy, 1918 (near p. 1331); Gray's Anatomy, 1918 (near p. 587); Gray's Anatomy, 1918 (near p. 586)",
        rows: [
          ['Where', 'Along the lateral wall of the axilla, by the medial border of [[coracobrachialis|coracobrachialis]]'],
          ['Lateral', '[[coracobrachialis|Coracobrachialis]]'],
          ['Medial', 'Axillary vein, with the [[ulnar-nerve|ulnar nerve]] between'],
          ['Behind', '[[subscapularis|Subscapularis]], then the tendons of [[latissimus-dorsi|latissimus dorsi]] and [[teres-major|teres major]]'],
        ],
      },
    ],
  },
  'brachial-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Gray's Anatomy, 1918 (near p. 1331); TeachMeAnatomy, cubital fossa; Gray's Anatomy, 1918 (near p. 590); Gray's Anatomy, 1918 (near p. 589)",
        rows: [
          ['In the arm', 'Along the medial border of [[biceps-brachii|biceps]]'],
          ['At the elbow', 'In the cubital fossa, medial to the [[biceps-brachii|biceps]] tendon'],
          ['Medial', '[[median-nerve|Median nerve]], at the elbow'],
          ['Lateral', 'Tendon of [[biceps-brachii|biceps]]'],
          ['In front', 'Bicipital aponeurosis, then the [[median-cubital-vein|median cubital vein]]'],
          ['Floor', '[[brachialis|Brachialis]]'],
        ],
      },
    ],
  },
  'ulnar-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Gray's Anatomy, 1918 (near p. 595); TeachMeAnatomy, arteries of the upper limb; Gray's Anatomy, 1918 (near p. 596)",
        rows: [
          ['Where', 'At the front of the wrist, just lateral to the [[pisiform|pisiform]]'],
          ['Medial', '[[ulnar-nerve|Ulnar nerve]], then the tendon of [[flexor-carpi-ulnaris|flexor carpi ulnaris]]'],
          ['Lateral', 'Tendons of [[flexor-digitorum-superficialis|flexor digitorum superficialis]]'],
          ['Floor', '[[flexor-digitorum-profundus|Flexor digitorum profundus]].\nAt the wrist: [[flexor-retinaculum-wrist|flexor retinaculum]]'],
        ],
      },
    ],
  },
  'femoral-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Arteries of the Lower Limb - Thigh, Leg & 3D Model (TeachMeAnatomy); Femoral Triangle - Borders, Contents & 3D Model (TeachMeAnatomy); Femoral pulse - GPnotebook; Gray's Anatomy, 1918 (near p. 628); Gray's Anatomy, 1918 (near p. 627)",
        rows: [
          ['Where', 'Just below the [[inguinal-ligament|inguinal ligament]], halfway between the anterior superior iliac spine and the [[pubic-symphysis|pubic symphysis]]'],
          ['Lateral', '[[femoral-nerve|Femoral nerve]]'],
          ['Medial', '[[femoral-vein|Femoral vein]]'],
          ['In front', 'Skin, fascia and superficial inguinal lymph nodes'],
          ['Behind', 'Tendon of [[iliopsoas|psoas major]], then the hip joint'],
        ],
      },
    ],
  },
  'popliteal-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Arteries of the Lower Limb - Thigh, Leg & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1341); Popliteal pulse - GPnotebook; Popliteal Fossa - Borders, Contents & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 633); Gray's Anatomy, 1918 (near p. 632)",
        rows: [
          ['Where', 'Deep in the popliteal fossa, with the knee bent'],
          ['How', 'Thumbs on the tibial tuberosity, fingers in the lower part of the fossa. Press against the back of the [[tibia|tibia]]'],
          ['Behind it', '[[popliteal-vein|Popliteal vein]], then the [[tibial-nerve|tibial nerve]]'],
          ['In front of it', '[[femur|Femur]], back of the knee joint, [[popliteus|popliteus]]'],
          ['Why it is hard', 'It is the deepest structure in the fossa'],
        ],
      },
    ],
  },
  'posterior-tibial-artery': {
    replaces: ['landmarks'],
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Arteries of the Lower Limb - Thigh, Leg & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1342); Posterior tibial pulse - GPnotebook; Posterior tibial pulse, QUT podiatric anatomy; Tarsal Tunnel - Borders, Contents & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 638); Gray's Anatomy, 1918 (near p. 637)",
        rows: [
          ['Where', 'Behind and below the medial malleolus'],
          ['How far back', 'Between a third and halfway from the malleolus to the heel'],
          ['In front', 'Tendons of [[tibialis-posterior|tibialis posterior]] and [[flexor-digitorum-longus|flexor digitorum longus]]'],
          ['Behind', '[[tibial-nerve|Tibial nerve]], then the tendon of [[flexor-hallucis-longus|flexor hallucis longus]]'],
          ['Roof', '[[flexor-retinaculum-ankle|Flexor retinaculum]]'],
        ],
      },
      {
        title: 'Branches',
        source: "StatPearls: Anatomy, Bony Pelvis and Lower Limb: Posterior Tibial Artery; Gray's Anatomy, 1918 (near p. 1346)",
        rows: [
          ['Largest', 'Fibular (peroneal) artery'],
        ],
      },
    ],
  },
  'dorsalis-pedis-artery': {
    replaces: ['landmarks'],
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Arteries of the Lower Limb - Thigh, Leg & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 636); Dorsalis Pedis Artery - Complete Anatomy, Elsevier; Dorsalis pedis artery in 20 limbs (2024); The incidence of congenitally absent foot pulses. (Ann R Coll Surg Engl 1990, PubMed abstract)",
        rows: [
          ['Where', 'Top of the foot, just lateral to the tendon of [[extensor-hallucis-longus|extensor hallucis longus]]'],
          ['Lateral', 'First tendon of [[extensor-digitorum-longus|extensor digitorum longus]]. The [[deep-fibular-nerve|deep fibular nerve]] is usually lateral too, but can cross or lie medial'],
          ['Floor', '[[talus|Talus]], [[navicular-bone|navicular]], intermediate cuneiform'],
          ['Can be missing', 'On one or both sides in about 3% of healthy young people'],
        ],
      },
    ],
  },
  'abdominal-aorta': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "Gray's Anatomy, 1918 (near p. 1313); Palpation of the aorta, American Family Physician (1999); Palpation of the abdominal aorta - GPnotebook",
        rows: [
          ['Where', 'Above the navel, in the midline or just to its left. Needs deep pressure, and is easiest in thin people'],
        ],
      },
    ],
  },
};
