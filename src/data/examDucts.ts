import type { ExamCard } from './examSections';

const TMA_GB = 'Gallbladder - Biliary Tree, Gallstones & 3D Model (TeachMeAnatomy)';
const TMA_CALOT = "Calot's Triangle - Borders, Contents & 3D Model (TeachMeAnatomy)";
const TMA_ADRENAL = 'Adrenal Glands - Location, Structure & 3D Model (TeachMeAnatomy)';
const ELS_BILE = 'Bile Duct - Complete Anatomy, Elsevier';
const ELS_CHD = 'Common Hepatic Duct - Complete Anatomy, Elsevier';
const ELS_EXTRA = 'Extrahepatic Bile Ducts - Complete Anatomy, Elsevier';
const ELS_ADRENAL = 'Suprarenal Gland - Complete Anatomy, Elsevier';
const ELS_MEDULLA = 'Medulla of Suprarenal Gland - Complete Anatomy, Elsevier';
const BHA_27 = "O'Rahilly, Basic Human Anatomy, chapter 27";
const BHA_28 = "O'Rahilly, Basic Human Anatomy, chapter 28";
const BHA_29 = "O'Rahilly, Basic Human Anatomy, chapter 29";
const gray = (...pages: number[]) => pages.map((p) => `Gray's Anatomy, 1918 (near p. ${p})`).join('; ');
const DUCT_ARTERIES = 'Arterial supply of the extrahepatic bile ducts, Clinical Anatomy, 1999 (PubMed abstract)';
const DUCT_VEINS = 'Biliary tract anatomy and venous drainage, Journal of Clinical and Experimental Hepatology, 2014 (PubMed Central abstract)';
const DUCT_VESSELS = 'Vascular network of the extrahepatic bile duct, Transplant International, 2022';
const CBD_STONES = 'Surgery for common bile duct stones, World Journal of Gastrointestinal Endoscopy, 2024';
const DUCT_NERVES = 'Innervation of the gallbladder, World Journal of Gastroenterology, 2007 (PubMed Central abstract)';
const ABDOMINAL_NODES = 'Abdominal lymph nodes, Journal of the Korean Society of Radiology, 2022';
const JUNCTION = 'Imaging of the pancreaticobiliary duodenal junction, Oncology Letters, 2024';
const ODDI = 'Sphincter of Oddi and its dysfunction, Saudi Journal of Gastroenterology, 2008';
const HEPATIC_SURGERY = 'Anatomy of Hepatic Resectional Surgery, Surgical Clinics of North America, 2016';
const BILIARY_MRCP = 'Biliary tree variation on MRCP, Anatomy & Cell Biology, 2020';
const DIFFICULT_LC = 'The difficult laparoscopic cholecystectomy, BMC Surgery, 2025';
const CYSTIC_MRCP = 'Anatomical Variations of Cystic Ducts in Magnetic Resonance Cholangiopancreatography and Clinical Implications (PMC4897729, full text)';
const CYSTIC_SURGERY = 'Anatomical variations of cystic artery, cystic duct, and gall bladder (PMC10406088, full text)';
const ADRENAL_ESSAY = 'Posterior retroperitoneal adrenalectomy, an anatomical essay, Cancers, 2024';
const ADRENALECTOMY = 'Techniques for adrenalectomy, Medical Bulletin of Sisli Etfal Hospital, 2020';
const PHRENIC_VEIN = 'Left inferior phrenic vein, Scientific Reports, 2022';
const ADRENAL_ZONES = 'The adrenal gland and primary aldosteronism, Frontiers in Endocrinology, 2026';

/**
 * Exam facts of the bile ducts and the suprarenal gland. DRAFT: written from the sources named, and nobody medical has checked them.
 */
export const DUCT_CARDS: Record<string, ExamCard> = {
  'bile-duct': {
    replaces: ['course'],
    sections: [
      {
        title: 'Position',
        source: [ELS_BILE, gray(1198), TMA_GB, JUNCTION].join('; '),
        rows: [
          ['Starts', 'Where the [[cystic-duct|cystic duct]] joins the [[hepatic-ducts|common hepatic duct]]'],
          ['Ends', 'Second part of the [[duodenum|duodenum]]'],
          ['Length', 'About 7.5 cm. Sources range from 4 to 10 cm'],
          ['Parts', 'Supraduodenal, retroduodenal, pancreatic, and a short part in the duodenal wall'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: [ELS_BILE, gray(1198, 1170, 1155), BHA_28, BHA_27, "O'Rahilly, Basic Human Anatomy, chapter 26", JUNCTION, 'A Clinical Overview of Acute and Chronic Pancreatitis, Cureus, 2021'].join('; '),
        rows: [
          ['Supraduodenal', 'In the free right edge of the lesser omentum (hepatoduodenal ligament), as part of the portal triad.\nLeft: [[hepatic-artery|hepatic artery]].\nBehind: [[hepatic-portal-vein|portal vein]], then the epiploic foramen and the [[inferior-vena-cava|IVC]]'],
          ['Retroduodenal', 'In front: first part of the [[duodenum|duodenum]].\nBehind: [[hepatic-portal-vein|portal vein]].\nLeft: gastroduodenal artery'],
          ['Pancreatic', 'In a groove on the back of the head of the [[pancreas|pancreas]], or buried in it.\nBehind: [[inferior-vena-cava|IVC]].\nLeft, near its end: main pancreatic duct'],
          ['In the wall', 'Runs through the wall of the [[duodenum|duodenum]] at a slant, with the main pancreatic duct'],
        ],
      },
      {
        title: 'Ampulla and sphincter',
        source: [gray(1199), BHA_27, BHA_28, TMA_GB, ELS_BILE, JUNCTION, ODDI, 'Perspectives on sphincter of Oddi dysfunction, Clinical and Experimental Gastroenterology, 2016'].join('; '),
        rows: [
          ['Ampulla of Vater', 'Hepatopancreatic ampulla: the short channel where the bile duct and main pancreatic duct unite'],
          ['Opens at', 'Major duodenal papilla, on the medial side of the second part of the [[duodenum|duodenum]]'],
          ['Variation', 'In some people the two ducts open separately'],
          ['Sphincter of Oddi', 'Smooth muscle round the end of the bile duct, the end of the pancreatic duct and the ampulla'],
          ['After a meal', 'Cholecystokinin relaxes it, and bile flows out'],
        ],
      },
      {
        title: 'Artery, veins, lymph',
        source: [DUCT_ARTERIES, DUCT_VEINS, DUCT_VESSELS, CBD_STONES, gray(711), ABDOMINAL_NODES].join('; '),
        rows: [
          ['Arteries', 'Branches of the [[cystic-artery|cystic]], right [[hepatic-artery|hepatic]], gastroduodenal and posterior superior pancreaticoduodenal arteries'],
          ['Pattern', "Two small arteries run along its sides, at 3 and 9 o'clock"],
          ['Veins', 'Small veins round the duct, to branches of the [[hepatic-portal-vein|portal vein]] above and pancreaticoduodenal veins below'],
          ['Lymph', 'Hepatic nodes along the duct, and pancreaticoduodenal nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: [gray(986), BHA_28, DUCT_NERVES, TMA_GB].join('; '),
        rows: [
          ['Through', 'Hepatic plexus, from the coeliac plexus and the [[vagus-nerve|vagus nerve]]'],
          ['Pain', 'Travels with the sympathetic (splanchnic) nerves'],
        ],
      },
    ],
  },
  'hepatic-ducts': {
    sections: [
      {
        title: 'Right, left and common',
        source: [ELS_EXTRA, ELS_CHD, HEPATIC_SURGERY, gray(1197), BHA_28].join('; '),
        rows: [
          ['Right duct', 'Drains the right side of the [[liver|liver]]. Formed by an anterior and a posterior branch'],
          ['Left duct', 'Drains the left side of the [[liver|liver]]'],
          ['Common duct', 'Starts at the porta hepatis, where the right and left ducts meet'],
          ['Peritoneum', 'The common duct runs down between the layers of the lesser omentum'],
        ],
      },
      {
        title: 'Relations',
        source: [gray(1192, 605), ELS_CHD, CBD_STONES, HEPATIC_SURGERY, DIFFICULT_LC, CYSTIC_MRCP, CYSTIC_SURGERY].join('; '),
        rows: [
          ['Porta hepatis', 'Duct in front on the right, [[hepatic-artery|hepatic artery]] on the left, [[hepatic-portal-vein|portal vein]] behind'],
          ['Left', 'Proper [[hepatic-artery|hepatic artery]]'],
          ['Behind', '[[hepatic-portal-vein|Portal vein]]. The right [[hepatic-artery|hepatic artery]] usually crosses between them'],
          ['Right', 'The [[cystic-duct|cystic duct]] usually joins on this side'],
        ],
      },
      {
        title: 'Artery, lymph, nerves',
        source: [CBD_STONES, DUCT_VEINS, BHA_28, gray(706, 986), ABDOMINAL_NODES].join('; '),
        rows: [
          ['Arteries', 'Right [[hepatic-artery|hepatic artery]] and [[cystic-artery|cystic artery]]'],
          ['Lymph', 'Hepatic nodes, in the lesser omentum'],
          ['Nerves', 'Hepatic plexus, from the coeliac plexus and the [[vagus-nerve|vagus nerve]]'],
        ],
      },
      {
        title: 'Variations',
        source: [BILIARY_MRCP, HEPATIC_SURGERY].join('; '),
        rows: [
          ['Three ducts meet', 'No single right duct: its two branches and the left duct join at one point, in about 1 in 9 people'],
          ['Branch on its own', 'A right branch can open into the left or the common hepatic duct'],
        ],
      },
    ],
  },
  'cystic-duct': {
    replaces: ['landmarks'],
    sections: [
      {
        title: "Hepatobiliary (Calot's) triangle",
        source: [TMA_CALOT, DIFFICULT_LC, CBD_STONES, 'When Critical View of Safety Fails, Medicina, 2023', 'Accessory right hepatic artery and aberrant bile duct in the hepatocystic triangle: a rare case with clinical implications. (Folia Morphol (Warsz) 2022, PubMed abstract)'].join('; '),
        rows: [
          ['Medial', '[[hepatic-ducts|Common hepatic duct]]'],
          ['Below', 'Cystic duct'],
          ['Above', 'Used today: lower surface of the [[liver|liver]].\nCalot, 1891: [[cystic-artery|cystic artery]]'],
          ['Contents', '[[cystic-artery|Cystic artery]], cystic lymph node (of Lund), and a variable length of the right [[hepatic-artery|hepatic artery]]'],
          ['Sometimes', 'An extra (accessory) bile duct from the right side of the [[liver|liver]]'],
        ],
      },
      {
        title: 'Relations',
        source: [gray(1198), TMA_GB, 'Cystic Artery - Complete Anatomy, Elsevier', 'Surgical anatomy of the cystic artery: A systematic review with meta-analysis. (Ann Anat 2025, PubMed abstract)', CYSTIC_MRCP, CYSTIC_SURGERY].join('; '),
        rows: [
          ['Starts', 'Neck of the [[gallbladder|gallbladder]]'],
          ['Ends', 'Usually joins the right side of the [[hepatic-ducts|common hepatic duct]], at a sharp angle'],
          ['Above', '[[cystic-artery|Cystic artery]], in most people'],
        ],
      },
      {
        title: 'Artery, veins, lymph',
        source: [gray(682, 706), TMA_GB, 'Cystic Artery - Complete Anatomy, Elsevier', 'Vasculobiliary anatomy in laparoscopic cholecystectomy, Journal of Minimal Access Surgery, 2017'].join('; '),
        rows: [
          ['Artery', '[[cystic-artery|Cystic artery]]'],
          ['Veins', 'Cystic veins, which run beside the duct to the [[hepatic-portal-vein|portal vein]] or its right branch'],
          ['Lymph', 'Cystic node, then hepatic nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: [DUCT_NERVES, gray(986), TMA_GB].join('; '),
        rows: [
          ['Through', 'Hepatic plexus, from the coeliac plexus and the [[vagus-nerve|vagus nerve]]'],
        ],
      },
      {
        title: 'Where it can join',
        source: [CYSTIC_MRCP, CYSTIC_SURGERY].join('; '),
        rows: [
          ['Low', 'Joins the lower third of the [[hepatic-ducts|common hepatic duct]], in about 1 in 10 people'],
          ['Medial', 'Crosses in front of or behind the [[hepatic-ducts|common hepatic duct]] and joins its left side, in 10 to 18%'],
          ['Parallel', 'Runs beside the [[hepatic-ducts|common hepatic duct]] before joining, so the two are easily confused'],
        ],
      },
    ],
  },
  'suprarenal-gland': {
    sections: [
      {
        title: 'Position',
        source: [TMA_ADRENAL, ELS_ADRENAL, BHA_29, gray(1278), ADRENAL_ESSAY].join('; '),
        rows: [
          ['Where', 'On the upper pole of each [[kidney|kidney]], towards its medial side and front'],
          ['Peritoneum', 'Retroperitoneal'],
          ['Coverings', 'Its own capsule, then fat, then the renal fascia it shares with the [[kidney|kidney]]'],
          ['Shape', 'Right: pyramid.\nLeft: crescent, and a little higher'],
        ],
      },
      {
        title: 'Relations of the right gland',
        source: [gray(1278), ELS_ADRENAL, BHA_29, TMA_ADRENAL].join('; '),
        rows: [
          ['In front', '[[inferior-vena-cava|IVC]] medially, right lobe and bare area of the [[liver|liver]] laterally'],
          ['Behind', 'Right crus of the [[diaphragm|diaphragm]]'],
          ['Below', 'Upper pole of the right [[kidney|kidney]]'],
        ],
      },
      {
        title: 'Relations of the left gland',
        source: [gray(1279), ELS_ADRENAL, BHA_29, TMA_ADRENAL].join('; '),
        rows: [
          ['In front', 'Upper part: [[stomach|stomach]] and sometimes the [[spleen|spleen]], across the omental bursa.\nLower part: [[pancreas|pancreas]] and splenic artery'],
          ['Behind', 'Medially: left crus of the [[diaphragm|diaphragm]].\nLaterally: left [[kidney|kidney]]'],
        ],
      },
      {
        title: 'Arteries',
        source: [TMA_ADRENAL, ELS_ADRENAL, gray(610, 1280), ADRENALECTOMY, ADRENAL_ESSAY].join('; '),
        rows: [
          ['Superior', 'From the inferior phrenic artery. Often several'],
          ['Middle', 'From the [[abdominal-aorta|aorta]]'],
          ['Inferior', 'From the [[renal-arteries|renal artery]]'],
        ],
      },
      {
        title: 'Veins and lymph',
        source: [TMA_ADRENAL, ELS_ADRENAL, ELS_MEDULLA, BHA_29, gray(1280, 712), ADRENAL_ESSAY, ADRENALECTOMY, PHRENIC_VEIN].join('; '),
        rows: [
          ['Number', 'Three arteries, but usually one vein'],
          ['Right vein', 'Short, straight into the [[inferior-vena-cava|IVC]]'],
          ['Left vein', 'Longer, down to the left renal vein. The left inferior phrenic vein often joins it'],
          ['Lymph', 'Lateral aortic (lumbar) nodes'],
        ],
      },
      {
        title: 'Cortex and medulla',
        source: [TMA_ADRENAL, ELS_ADRENAL, ELS_MEDULLA, gray(1280), ADRENAL_ZONES, ADRENAL_ESSAY].join('; '),
        rows: [
          ['Cortex', 'Outer, yellow. From mesoderm'],
          ['Its zones', 'From outside in.\nGlomerulosa: aldosterone.\nFasciculata: cortisol.\nReticularis: androgens'],
          ['Medulla', 'Inner, dark red-brown. From the neural crest. Its chromaffin cells make adrenaline and noradrenaline'],
        ],
      },
      {
        title: 'Nerve supply',
        source: [TMA_ADRENAL, ELS_ADRENAL, BHA_29, gray(987)].join('; '),
        rows: [
          ['Medulla', 'Preganglionic sympathetic fibres end directly on its cells, which act like a sympathetic ganglion'],
          ['Through', 'Splanchnic nerves, mainly the greater, and the coeliac and suprarenal plexuses'],
        ],
      },
    ],
  },
};
