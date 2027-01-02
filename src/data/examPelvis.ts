import type { ExamCard } from './examSections';

/**
 * Exam facts of the pelvic organs, for both bodies. DRAFT: written from the sources named, and nobody medical has checked them.
 * The bladder, rectum and anal canal are on both bodies, so what only one of them has is in plain words, not a link.
 */
export const PELVIS_CARDS: Record<string, ExamCard> = {
  'urinary-bladder': {
    sections: [
      {
        title: 'Position',
        source: "O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 1227); Gray's Anatomy, 1918 (near p. 1231); Urinary Bladder - Structure, Function & 3D Model (TeachMeAnatomy); Urinary Bladder - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Pelvis, behind the [[pubic-symphysis|pubic symphysis]] and above the pelvic floor'],
          ['Parts', 'Apex, body, base (fundus), neck'],
          ['Surfaces', 'Superior, two inferolateral, and the base, which faces back and down'],
          ['Apex', 'Joined to the umbilicus by the median umbilical ligament, the remains of the urachus'],
          ['Neck', 'Lowest part, continuous with the urethra.\nHeld to the pubis by the puboprostatic ligaments in men and the pubovesical ligaments in women'],
          ['Peritoneum', 'Covers the superior surface.\nIn men: also the top of the base'],
        ],
      },
      {
        title: 'Relations',
        source: "O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 1228); Gray's Anatomy, 1918 (near p. 1231); Peritoneal (Abdominal) Cavity - Greater Sac & 3D Model (TeachMeAnatomy)",
        rows: [
          ['In front', '[[pubic-symphysis|Pubic symphysis]], across the retropubic space with its fat and veins'],
          ['Above', 'Small intestine, sigmoid [[colon|colon]].\nIn women: also the body of the uterus'],
          ['Below and at the sides', '[[levator-ani|Levator ani]], [[obturator-internus|obturator internus]]'],
          ['Behind, in men', 'Rectovesical pouch above. Seminal glands and ductus deferens below, then the [[rectum|rectum]]'],
          ['Behind, in women', 'Vesicouterine pouch above. Cervix and vagina below'],
          ['Below the neck', 'In men: prostate.\nIn women: urethra, fused with the front wall of the vagina'],
        ],
      },
      {
        title: 'Inside',
        source: "O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 1231); Gray's Anatomy, 1918 (near p. 1232); Urinary Bladder - Structure, Function & 3D Model (TeachMeAnatomy); Ureters - Anatomical Course, Neurovascular Supply & 3D Model (TeachMeAnatomy); Ureter - Complete Anatomy, Elsevier",
        rows: [
          ['Trigone', 'Smooth triangle on the base. Its corners are the two ureteric openings and the internal urethral opening'],
          ['Rest of the lining', 'Folded when empty. The folds flatten as it fills'],
          ['Ureters', 'Each [[ureter|ureter]] passes through the wall at a slant, which stops urine flowing back'],
          ['Uvula', 'In men: a small bump behind the urethral opening, often raised by the middle lobe of the prostate'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Urinary Bladder - Structure, Function & 3D Model (TeachMeAnatomy); Urinary Bladder - Complete Anatomy, Elsevier; Arteries of the Pelvis - Internal Iliac, Pudendal & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1233); Gray's Anatomy, 1918 (near p. 712)",
        rows: [
          ['Upper part', 'Superior vesical arteries, from the umbilical branch of the [[internal-iliac-artery|internal iliac artery]]'],
          ['Lower part', 'In men: inferior vesical artery.\nIn women: vaginal artery'],
          ['Veins', 'Vesical venous plexus, then the internal iliac veins'],
          ['Lymph', 'Mostly external iliac nodes.\nBase and neck: also internal and common iliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Urinary Bladder - Structure, Function & 3D Model (TeachMeAnatomy); Neurogenic lower urinary tract review, 2017; O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 968)",
        rows: [
          ['Parasympathetic', 'Pelvic splanchnic nerves, S2 to S4: squeezes the bladder (detrusor)'],
          ['Sympathetic', 'Hypogastric nerves, T11 or T12 to L2: relaxes the bladder, so it can fill'],
          ['Somatic', '[[pudendal-nerve|Pudendal nerve]], S2 to S4: external urethral sphincter, under voluntary control'],
        ],
      },
    ],
  },
  prostate: {
    sections: [
      {
        title: 'Position',
        source: "Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1251); Gray's Anatomy, 1918 (near p. 1252); Gray's Anatomy, 1918 (near p. 1253); Prostate - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Below the neck of the [[urinary-bladder|bladder]], around the first part of the urethra'],
          ['Shape', 'Base up against the bladder, apex down. About the size of a walnut'],
          ['Runs through it', 'Urethra, and the two ejaculatory ducts from behind'],
          ['Coverings', 'Thin fibrous capsule, then a fascial sheath. The prostatic venous plexus lies between them'],
        ],
      },
      {
        title: 'Relations',
        source: "Gray's Anatomy, 1918 (near p. 1252); O'Rahilly, Basic Human Anatomy, chapter 34; Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy); Prostate - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 988)",
        rows: [
          ['In front', '[[pubic-symphysis|Pubic symphysis]], across fat and veins. Joined to the pubis by the puboprostatic ligaments'],
          ['Behind', 'Ampulla of the [[rectum|rectum]]'],
          ['Above', 'Neck of the [[urinary-bladder|bladder]]. Seminal glands and ductus deferens at the back'],
          ['Below', 'External urethral sphincter'],
          ['Sides', '[[levator-ani|Levator ani]]'],
          ['Neurovascular bundles', 'One on each side, with the nerves for erection'],
        ],
      },
      {
        title: 'Zones and lobes',
        source: "Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy); Prostate - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1252); Gray's Anatomy, 1918 (near p. 1253)",
        rows: [
          ['Peripheral zone', 'Back and sides. The largest zone, and the part felt on rectal examination'],
          ['Central zone', 'Around the ejaculatory ducts'],
          ['Transition zone', 'Around the upper prostatic urethra'],
          ['Front', 'Muscle and fibrous tissue, with little or no gland'],
          ['Middle lobe', 'Between the urethra and the ejaculatory ducts. When enlarged it can block the bladder outlet'],
          ['Median groove', 'Felt at the back, between the right and left lobes'],
        ],
      },
      {
        title: 'Prostatic urethra',
        source: "O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 1247); Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy)",
        rows: [
          ['Seminal colliculus', 'Bump on the back wall. The ejaculatory ducts and the prostatic utricle open here'],
        ],
      },
      {
        title: 'Seminal glands',
        source: "The Seminal Vesicles (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1246); Gray's Anatomy, 1918 (near p. 1247); Seminal Gland - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Between the base of the [[urinary-bladder|bladder]] and the [[rectum|rectum]], lateral to the ampulla of the ductus deferens'],
          ['Duct', 'Joins the ductus deferens to form the ejaculatory duct'],
          ['Arteries', 'Inferior vesical and middle rectal arteries'],
        ],
      },
      {
        title: 'Blood supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 34; Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1253); Gray's Anatomy, 1918 (near p. 713); Prostate - Complete Anatomy, Elsevier",
        rows: [
          ['Arteries', 'Mainly the inferior vesical, from the [[internal-iliac-artery|internal iliac artery]]. Also the middle rectal and internal pudendal'],
          ['Veins', 'Prostatic venous plexus, then the internal iliac veins'],
          ['Link to the spine', 'The plexus also joins the vertebral veins, a route for cancer to reach the vertebrae'],
          ['Lymph', 'Mostly internal iliac nodes. Also sacral and external iliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Prostate Gland - Structure, Vasculature & 3D Model (TeachMeAnatomy); Prostate - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 988); Prostate nerve supply review, 2013",
        rows: [
          ['Through', 'Inferior hypogastric plexus, by the prostatic plexus'],
          ['Sympathetic', 'Squeezes the gland at ejaculation'],
        ],
      },
    ],
  },
  testis: {
    sections: [
      {
        title: 'Position',
        source: "TeachMeAnatomy: The Testes and Epididymis; O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1240); Gray's Anatomy, 1918 (near p. 1242); Testis - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Scrotum, hung by the spermatic cord. The left is usually lower'],
          ['Epididymis', 'Along the back of the testis, towards the lateral side.\nHead at the upper pole, then body, then tail at the lower pole, which continues as the ductus deferens'],
        ],
      },
      {
        title: 'Coverings, outside in',
        source: "The Spermatic Cord (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1237); Gray's Anatomy, 1918 (near p. 1238); Gray's Anatomy, 1918 (near p. 1239); Gray's Anatomy, 1918 (near p. 1242); The Scrotum (TeachMeAnatomy); TeachMeAnatomy: The Testes and Epididymis",
        rows: [
          ['1. Scrotum', 'Skin, then the dartos muscle'],
          ['2. External spermatic fascia', 'From [[external-oblique|external oblique]]'],
          ['3. Cremaster and its fascia', 'From [[internal-oblique|internal oblique]]'],
          ['4. Internal spermatic fascia', 'From the transversalis fascia'],
          ['5. Tunica vaginalis', 'Closed sac of peritoneum, over the front and sides. Fluid in it is a hydrocele'],
          ['6. Tunica albuginea', 'Tough fibrous capsule of the testis'],
        ],
      },
      {
        title: 'Spermatic cord',
        source: "The Spermatic Cord (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1239); Gray's Anatomy, 1918 (near p. 1240); Gray's Anatomy, 1918 (near p. 1242); Gray's Anatomy, 1918 (near p. 953)",
        rows: [
          ['Course', 'Deep inguinal ring, inguinal canal, superficial ring, then the back of the testis'],
          ['Arteries', 'Testicular artery, cremasteric artery, artery to the ductus deferens'],
          ['Veins', 'Pampiniform plexus, the bulk of the cord'],
          ['Nerves', 'Genital branch of the [[genitofemoral-nerve|genitofemoral nerve]], autonomic nerves'],
          ['Also', 'Ductus deferens, lymph vessels, remains of the processus vaginalis'],
        ],
      },
      {
        title: 'Ductus deferens',
        source: "The Spermatic Cord (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34; Gray's Anatomy, 1918 (near p. 1245)",
        rows: [
          ['At the deep ring', 'Leaves the cord and hooks round the [[inferior-epigastric-artery|inferior epigastric artery]], from its lateral side'],
          ['In the pelvis', 'Crosses in front of the [[ureter|ureter]], then runs down behind the [[urinary-bladder|bladder]]'],
          ['End', 'Widens into the ampulla, then joins the duct of the seminal gland to form the ejaculatory duct'],
        ],
      },
      {
        title: 'Blood supply',
        source: "TeachMeAnatomy: The Testes and Epididymis; Gray's Anatomy, 1918 (near p. 1239); Gray's Anatomy, 1918 (near p. 1240); Deferential artery in vasoepididymostomy, 2018; Testis - Complete Anatomy, Elsevier; The Scrotum (TeachMeAnatomy)",
        rows: [
          ['Artery', 'Testicular artery, from the [[abdominal-aorta|abdominal aorta]]'],
          ['Joining arteries', 'Cremasteric artery, from the [[inferior-epigastric-artery|inferior epigastric artery]].\nArtery to the ductus deferens, from a vesical artery'],
          ['Right vein', 'Right testicular vein, straight into the [[inferior-vena-cava|IVC]]'],
          ['Left vein', 'Left testicular vein, to the left renal vein'],
          ['Lymph', 'Para-aortic (lumbar) nodes'],
          ['Lymph of the scrotum', 'Superficial [[inguinal-nodes|inguinal nodes]], not the para-aortic nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "TeachMeAnatomy: The Testes and Epididymis; Testis - Complete Anatomy, Elsevier; Anatomy of scrotal pain review, 2017; Testicular pain and lumbar disc, 2020; The Spermatic Cord (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 34",
        rows: [
          ['Testis', 'Testicular plexus, from the renal and aortic plexuses'],
          ['Sympathetic', 'T10 and T11. Some sources say T10 to L1'],
          ['Cremasteric reflex', 'Stroke the upper inner thigh: the testis lifts.\nMotor: genital branch of the [[genitofemoral-nerve|genitofemoral nerve]]'],
        ],
      },
    ],
  },
  rectum: {
    replaces: ['blood_supply'],
    sections: [
      {
        title: 'Position',
        source: "Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 36; Gray's Anatomy, 1918 (near p. 1183); Rectum - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Pelvis, in front of the sacrum and coccyx. From the sigmoid [[colon|colon]] to the [[anal-canal|anal canal]]'],
          ['Unlike colon', 'No taeniae, no haustra, no omental appendices'],
          ['Ampulla', 'Wide lower end, which stores faeces'],
        ],
      },
      {
        title: 'Curves',
        source: "Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 36; Gray's Anatomy, 1918 (near p. 1183); Rectum - Complete Anatomy, Elsevier",
        rows: [
          ['Sacral flexure', 'Follows the hollow of the sacrum and coccyx'],
          ['Anorectal flexure', 'Bends sharply back, held by the sling of [[puborectalis|puborectalis]]. Helps continence'],
          ['Lateral flexures', 'Usually three, matching three transverse folds inside'],
        ],
      },
      {
        title: 'Peritoneum',
        source: "Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 36; Gray's Anatomy, 1918 (near p. 1184); Rectum - Complete Anatomy, Elsevier",
        rows: [
          ['Upper third', 'Front and sides'],
          ['Middle third', 'Front only'],
          ['Lower third', 'None'],
          ['In men', 'Rectovesical pouch in front, about 7.5 cm above the anus'],
          ['In women', 'Rectouterine pouch (of Douglas) in front, about 5.5 cm above the anus'],
        ],
      },
      {
        title: 'Relations',
        source: "Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 36; Gray's Anatomy, 1918 (near p. 1184)",
        rows: [
          ['Behind', 'Sacrum, coccyx, [[piriformis|piriformis]], [[levator-ani|levator ani]], sacral plexus'],
          ['In front, in men', 'Above: pouch with [[ileum|ileum]] and sigmoid [[colon|colon]].\nBelow: base of the [[urinary-bladder|bladder]], seminal glands, ductus deferens, prostate'],
          ['In front, in women', 'Above: pouch with [[ileum|ileum]] and sigmoid [[colon|colon]].\nBelow: vagina'],
          ['Rectal examination', 'In men, in front: prostate, seminal glands.\nIn women, in front: cervix.\nBehind: sacrum, coccyx'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); https://www.elsevier.com/resources/anatomy/cardiovascular-system/arteries/superior-anorectal-artery/21120; Rectum - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 36; O'Rahilly, Basic Human Anatomy, chapter 32; Gray's Anatomy, 1918 (near p. 676); Gray's Anatomy, 1918 (near p. 1187)",
        rows: [
          ['Superior rectal', 'Continues the [[inferior-mesenteric-artery|inferior mesenteric artery]]. Main supply of the upper rectum'],
          ['Middle rectal', 'From the [[internal-iliac-artery|internal iliac artery]]'],
          ['Inferior rectal', 'From the internal pudendal artery'],
          ['Superior rectal vein', 'To the inferior mesenteric vein, then the [[hepatic-portal-vein|portal vein]]'],
          ['Middle, inferior rectal veins', 'To the internal iliac veins, so to the [[inferior-vena-cava|IVC]]'],
          ['Portosystemic link', 'The two sets of veins join in the wall'],
          ['Lymph', 'Upper part: inferior mesenteric nodes.\nLower part: internal iliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: 'Rectum - Position, Neurovascular Supply & 3D Model (TeachMeAnatomy); Rectum - Complete Anatomy, Elsevier',
        rows: [
          ['Parasympathetic', 'Pelvic splanchnic nerves, S2 to S4'],
          ['Sympathetic', 'Lumbar splanchnic nerves, by the hypogastric plexuses'],
          ['Sensation', 'Runs with the parasympathetic nerves'],
        ],
      },
    ],
  },
  'anal-canal': {
    replaces: ['blood_supply'],
    sections: [
      {
        title: 'Relations',
        source: "Anal Canal - Structure, Arterial Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1184); Gray's Anatomy, 1918 (near p. 1185); O'Rahilly, Basic Human Anatomy, chapter 36; Anal Canal - Complete Anatomy, Elsevier",
        rows: [
          ['Direction', 'Down and back from the [[rectum|rectum]]'],
          ['In front, in men', 'Perineal body, membranous urethra, bulb of the penis'],
          ['In front, in women', 'Perineal body, then the lower vagina'],
          ['Behind', 'Anococcygeal ligament, coccyx'],
          ['Sides', 'Ischioanal fossae, filled with fat'],
        ],
      },
      {
        title: 'Sphincters',
        source: "Anal Canal - Structure, Arterial Supply & 3D Model (TeachMeAnatomy); Anal Canal - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 36; Gray's Anatomy, 1918 (near p. 968)",
        rows: [
          ['Internal', 'Upper two thirds. Thickened circular smooth muscle of the gut, with an autonomic supply'],
          ['External', 'Skeletal muscle, overlapping the internal one and reaching lower.\nInferior rectal branch of the [[pudendal-nerve|pudendal nerve]]'],
          ['Sling', '[[puborectalis|Puborectalis]] pulls the junction with the [[rectum|rectum]] forwards, and blends with the external sphincter'],
        ],
      },
      {
        title: 'Inside',
        source: "Anal Canal - Structure, Arterial Supply & 3D Model (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 36; Anal Canal - Complete Anatomy, Elsevier; Haemorrhoid sites and treatment, 2019; Haemorrhoid review, 2020",
        rows: [
          ['Anal columns', 'Upright folds in the upper part, joined at their lower ends by the anal valves'],
          ['Pectinate line', 'The ring of anal valves. Supply and lining change here'],
          ['Anal cushions', "At 3, 7 and 11 o'clock, with the patient on their back, legs raised. When swollen they are haemorrhoids"],
        ],
      },
      {
        title: 'Above the pectinate line',
        source: "Anal Canal - Structure, Arterial Supply & 3D Model (TeachMeAnatomy); Anal Canal - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 36; O'Rahilly, Basic Human Anatomy, chapter 32; Gray's Anatomy, 1918 (near p. 711); Haemorrhoid sites and treatment, 2019",
        rows: [
          ['Origin', 'Hindgut (endoderm)'],
          ['Lining', 'Columnar epithelium'],
          ['Artery', 'Superior rectal, from the [[inferior-mesenteric-artery|inferior mesenteric artery]]'],
          ['Veins', 'Superior rectal vein, to the [[hepatic-portal-vein|portal vein]]'],
          ['Lymph', 'Internal iliac nodes'],
          ['Nerves', 'Inferior hypogastric plexus. Feels stretch, so haemorrhoids here are usually painless'],
        ],
      },
      {
        title: 'Below the pectinate line',
        source: "Anal Canal - Structure, Arterial Supply & 3D Model (TeachMeAnatomy); Anal Canal - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 36; O'Rahilly, Basic Human Anatomy, chapter 32; Gray's Anatomy, 1918 (near p. 676); Haemorrhoid sites and treatment, 2019",
        rows: [
          ['Origin', 'Proctodeum (ectoderm)'],
          ['Lining', 'Stratified squamous epithelium, then skin'],
          ['Artery', 'Inferior rectal, from the internal pudendal artery'],
          ['Veins', 'Inferior rectal vein, to the internal pudendal vein, so to the [[inferior-vena-cava|IVC]]'],
          ['Lymph', 'Superficial [[inguinal-nodes|inguinal nodes]]'],
          ['Nerves', 'Inferior rectal branch of the [[pudendal-nerve|pudendal nerve]]. Feels pain, so haemorrhoids here can hurt'],
        ],
      },
    ],
  },
  uterus: {
    sections: [
      {
        title: 'Parts',
        source: "The Uterus (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Uterus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1259); Gray's Anatomy, 1918 (near p. 1260); The Cervix (TeachMeAnatomy)",
        rows: [
          ['Fundus', 'Above the openings of the [[uterine-tube|uterine tubes]]'],
          ['Body', 'From the fundus down to the isthmus. Its cavity is a flat triangle'],
          ['Isthmus', 'Narrow part between body and cervix'],
          ['Cervix', 'Upper (supravaginal) part, and a vaginal part that projects into the [[vagina|vagina]]'],
          ['Wall', 'Inside out: endometrium (lining), myometrium (smooth muscle), perimetrium (peritoneum)'],
          ['Openings', 'Internal os, into the body. External os, into the [[vagina|vagina]]'],
        ],
      },
      {
        title: 'Normal position',
        source: "The Uterus (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1262); Uterus - Complete Anatomy, Elsevier",
        rows: [
          ['Anteverted', 'The cervix is tilted forwards on the [[vagina|vagina]], at about a right angle'],
          ['Anteflexed', 'The body is bent forwards on the cervix, at the isthmus'],
          ['Full bladder', 'Pushes the uterus up and back'],
        ],
      },
      {
        title: 'Peritoneum and relations',
        source: "O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1259); Gray's Anatomy, 1918 (near p. 1262); Peritoneal (Abdominal) Cavity - Greater Sac & 3D Model (TeachMeAnatomy); Uterus - Complete Anatomy, Elsevier",
        rows: [
          ['In front', 'Vesicouterine pouch, then the [[urinary-bladder|bladder]].\nPeritoneum stops at the isthmus, so below it loose tissue joins the cervix to the bladder'],
          ['Behind', 'Rectouterine pouch with loops of bowel, then the [[rectum|rectum]].\nPeritoneum covers the body and upper cervix, and reaches the [[vagina|vagina]]'],
          ['Sides', '[[broad-ligament|Broad ligament]]. Beside the cervix: [[uterine-artery|uterine artery]] and [[ureter|ureter]]'],
        ],
      },
      {
        title: 'Supports',
        source: "The Uterus (TeachMeAnatomy); Ligaments of the Female Reproductive Tract (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1260); Gray's Anatomy, 1918 (near p. 1261); Uterus - Complete Anatomy, Elsevier",
        rows: [
          ['From below', 'Pelvic floor, mainly [[levator-ani|levator ani]]'],
          ['Cervix, to the side', '[[cardinal-ligament|Cardinal ligament]], to the side wall of the pelvis'],
          ['Cervix, to the back', '[[uterosacral-ligament|Uterosacral ligament]], to the sacrum'],
          ['Cervix, to the front', 'Pubocervical ligament, to the pubis'],
          ['Body', '[[round-ligament-of-uterus|Round ligament]], through the inguinal canal to the labium majus'],
        ],
      },
      {
        title: 'Uterine artery and ureter',
        source: "O'Rahilly, Basic Human Anatomy, chapter 32; O'Rahilly, Basic Human Anatomy, chapter 33; Gray's Anatomy, 1918 (near p. 615); Gray's Anatomy, 1918 (near p. 616); Arteries of the Pelvis - Internal Iliac, Pudendal & 3D Model (TeachMeAnatomy); Uterus - Complete Anatomy, Elsevier",
        rows: [
          ['Artery', 'From the [[internal-iliac-artery|internal iliac artery]] to the cervix, then up the side of the uterus in the [[broad-ligament|broad ligament]]'],
          ['Crossing', 'The [[uterine-artery|uterine artery]] passes above and in front of the [[ureter|ureter]], about 2 cm lateral to the cervix: "water under the bridge"'],
          ['End', 'Joins the [[ovarian-artery|ovarian artery]] near the [[uterine-tube|uterine tube]]'],
        ],
      },
      {
        title: 'Veins',
        source: 'The Uterus (TeachMeAnatomy); The Cervix (TeachMeAnatomy); Uterus - Complete Anatomy, Elsevier',
        rows: [['Veins', 'Plexus in the [[broad-ligament|broad ligament]], then the [[uterine-vein|uterine veins]] to the internal iliac veins']],
      },
      {
        title: 'Nerve supply',
        source: 'The Uterus (TeachMeAnatomy); Uterus - Complete Anatomy, Elsevier; Pudendal block in labour trial, 2020; Pain relief in labour review, 2025',
        rows: [
          ['Through', 'Uterovaginal plexus, from the inferior hypogastric plexus'],
          ['Parasympathetic', 'Pelvic splanchnic nerves, S2 to S4'],
          ['Labour pain', 'First stage, uterus and cervix: T10 to L1.\nSecond stage, perineum: [[pudendal-nerve|pudendal nerve]], S2 to S4'],
        ],
      },
    ],
  },
  'uterine-tube': {
    sections: [
      {
        title: 'Position',
        source: "The Fallopian (Uterine) Tubes (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1257); Uterine Tube - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Free upper edge of the [[broad-ligament|broad ligament]], in the part called the mesosalpinx'],
          ['Course', 'From the upper corner of the [[uterus|uterus]] to the side wall of the pelvis, arching over the [[ovary|ovary]]'],
          ['Isthmus', 'Narrow part next to the [[uterus|uterus]]'],
          ['Ampulla', 'Widest part'],
          ['Fimbriae', 'Fringe round the outer opening. One, the ovarian fimbria, is often longer and attached to the [[ovary|ovary]]'],
        ],
      },
      {
        title: 'Openings',
        source: "O'Rahilly, Basic Human Anatomy, chapter 35; Peritoneal (Abdominal) Cavity - Greater Sac & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1257)",
        rows: [
          ['Inner', 'Cavity of the [[uterus|uterus]]'],
          ['Outer', 'Peritoneal cavity, so infection can spread from the genital tract to the peritoneum'],
        ],
      },
      {
        title: 'Blood supply',
        source: "The Fallopian (Uterine) Tubes (TeachMeAnatomy); Uterine Tube - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 616); Gray's Anatomy, 1918 (near p. 1256); Gray's Anatomy, 1918 (near p. 714)",
        rows: [
          ['Arteries', '[[uterine-artery|Uterine artery]] from the inner end, [[ovarian-artery|ovarian artery]] from the outer end. They join'],
          ['Veins', '[[uterine-vein|Uterine]] and [[ovarian-vein|ovarian veins]]'],
          ['Lymph', 'Para-aortic nodes with the [[ovary|ovary]], and iliac nodes with the [[uterus|uterus]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "The Fallopian (Uterine) Tubes (TeachMeAnatomy); Uterine Tube - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1256)",
        rows: [['Through', 'Ovarian and uterovaginal plexuses']],
      },
    ],
  },
  ovary: {
    sections: [
      {
        title: 'Surfaces, ends and borders',
        source: "O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1254); Gray's Anatomy, 1918 (near p. 1255); The Ovaries (TeachMeAnatomy)",
        rows: [
          ['Lateral surface', 'Peritoneum of the side wall of the pelvis'],
          ['Medial surface', '[[uterine-tube|Uterine tube]] and its fimbriae'],
          ['Upper (tubal) end', 'Near the [[external-iliac-vein|external iliac vein]]. The [[suspensory-ligament-of-ovary|suspensory ligament]] is attached here'],
          ['Lower (uterine) end', '[[ovarian-ligament|Ovarian ligament]], to the [[uterus|uterus]] just behind and below the tube'],
          ['Front border', 'Hung from the back of the [[broad-ligament|broad ligament]] by the mesovarium, which carries vessels and nerves to the hilum'],
          ['Back border', 'Free, facing the [[ureter|ureter]]'],
        ],
      },
      {
        title: 'Peritoneum',
        source: "Ligaments of the Female Reproductive Tract (TeachMeAnatomy); The Ovaries (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1255)",
        rows: [
          ['Surface', 'Not covered by ordinary peritoneum. It has its own (germinal) epithelium'],
        ],
      },
      {
        title: 'Blood supply',
        source: "The Ovaries (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 612); Gray's Anatomy, 1918 (near p. 679); Gray's Anatomy, 1918 (near p. 1254); Ovary - Complete Anatomy, Elsevier",
        rows: [
          ['Artery', 'From the [[abdominal-aorta|aorta]], below the [[renal-arteries|renal arteries]]. Reaches the ovary in the [[suspensory-ligament-of-ovary|suspensory ligament]]'],
          ['Right vein', 'Right [[ovarian-vein|ovarian vein]], straight into the [[inferior-vena-cava|IVC]]'],
          ['Left vein', 'Left [[ovarian-vein|ovarian vein]], to the left renal vein'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "The Ovaries (TeachMeAnatomy); Ovary - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1256)",
        rows: [['Through', 'Ovarian plexus, along the [[ovarian-artery|ovarian artery]], with fibres from the pelvic plexuses']],
      },
    ],
  },
  vagina: {
    sections: [
      {
        title: 'Fornices',
        source: "The Vagina (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1264); Peritoneal (Abdominal) Cavity - Greater Sac & 3D Model (TeachMeAnatomy); Peritoneal fluid sampling study, 2020",
        rows: [
          ['What', 'Recess round the cervix: anterior, posterior and two lateral'],
          ['Posterior', 'Against the rectouterine pouch. A needle passed through it can sample fluid in the pouch'],
          ['Lateral', 'Close to the [[ureter|ureter]] and the [[uterine-artery|uterine artery]]'],
        ],
      },
      {
        title: 'Relations',
        source: "The Vagina (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 35; Gray's Anatomy, 1918 (near p. 1264); Vagina - Complete Anatomy, Elsevier",
        rows: [
          ['Front, upper', 'Cervix, base of the [[urinary-bladder|bladder]]'],
          ['Front, lower', 'Urethra, fused with the wall'],
          ['Sides', '[[levator-ani|Levator ani]], and the [[ureter|ureters]] near the top'],
          ['Behind, lowest part', '[[anal-canal|Anal canal]], across the [[perineal-body|perineal body]]'],
        ],
      },
      {
        title: 'Supports',
        source: "Vagina - Complete Anatomy, Elsevier; Ligaments of the Female Reproductive Tract (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1261); Gray's Anatomy, 1918 (near p. 423); Gray's Anatomy, 1918 (near p. 1264)",
        rows: [
          ['Upper part', '[[cardinal-ligament|Cardinal]] and [[uterosacral-ligament|uterosacral]] ligaments'],
          ['Middle part', '[[levator-ani|Levator ani]], as a sling'],
          ['Lower part', '[[perineal-body|Perineal body]] behind, and [[bulbospongiosus|bulbospongiosus]] round the opening'],
        ],
      },
      {
        title: 'Lining',
        source: "The Vagina (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1264)",
        rows: [['Lining', 'Stratified squamous epithelium, with no glands of its own']],
      },
      {
        title: 'Veins',
        source: 'The Vagina (TeachMeAnatomy); Vagina - Complete Anatomy, Elsevier',
        rows: [['Veins', 'Vaginal venous plexus, then the internal iliac veins']],
      },
    ],
  },
};
