import type { ExamCard } from './examSections';

/**
 * Exam facts of the abdominal organs. DRAFT: written from the sources named, and nobody medical has checked them.
 */
export const ORGAN_CARDS: Record<string, ExamCard> = {
  liver: {
    sections: [
      {
        title: 'Position',
        source: "Liver Anatomy - Lobes, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1188); Gray's Anatomy, 1918 (near p. 1189)",
        rows: [
          ['Where', 'Right hypochondrium and epigastrium, reaching into the left hypochondrium'],
          ['Surfaces', 'Diaphragmatic: smooth, under the [[diaphragm|diaphragm]].\nVisceral: faces down and back, shaped by the organs it touches'],
          ['Peritoneum', 'Covers it, except the bare area, the bed of the [[gallbladder|gallbladder]] and the porta hepatis'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: "Liver Anatomy - Lobes, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1189)",
        rows: [
          ['Left lobe', '[[stomach|Stomach]], [[oesophagus|oesophagus]]'],
          ['Quadrate lobe', 'Pylorus, first part of the [[duodenum|duodenum]], transverse [[colon|colon]]'],
          ['Right lobe', 'Right colic flexure, right [[kidney|kidney]], right [[suprarenal-gland|suprarenal gland]], second part of the [[duodenum|duodenum]]'],
          ['Caudate lobe', 'Between the [[inferior-vena-cava|IVC]] and the fissure for the ligamentum venosum'],
          ['Bare area', 'Directly against the [[diaphragm|diaphragm]], with no peritoneum between'],
          ['Porta hepatis', 'Hepatic artery, [[hepatic-portal-vein|portal vein]], [[hepatic-ducts|hepatic ducts]], nerves and lymph vessels. Not the hepatic veins'],
        ],
      },
      {
        title: 'Ligaments and spaces',
        source: "Liver Anatomy - Lobes, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1192); Peritoneal (Abdominal) Cavity - Greater Sac & 3D Model (TeachMeAnatomy); Morison's pouch review, 2023; Point-of-care ultrasound guidance, 2020",
        rows: [
          ['Falciform', 'To the front abdominal wall. The round ligament runs in its free edge'],
          ['Coronary, triangular', 'To the [[diaphragm|diaphragm]]'],
          ['Lesser omentum', 'To the lesser curvature of the [[stomach|stomach]] and the first part of the [[duodenum|duodenum]].\nFree edge: [[hepatic-portal-vein|portal vein]], hepatic artery, [[bile-duct|bile duct]]'],
          ['Subphrenic spaces', 'Between liver and [[diaphragm|diaphragm]], split into right and left by the falciform ligament'],
          ["Morison's pouch", 'Between the liver and the right [[kidney|kidney]]. Lowest point of the upper abdomen when lying flat'],
        ],
      },
      {
        title: 'Veins and lymph',
        source: "Liver Anatomy - Lobes, Blood Supply & 3D Model (TeachMeAnatomy); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 680); Gray's Anatomy, 1918 (near p. 711)",
        rows: [
          ['Veins', 'Hepatic veins, straight into the [[inferior-vena-cava|IVC]]'],
          ['Lymph', 'Mostly hepatic nodes, then coeliac nodes'],
          ['Lymph, back part', 'Phrenic and posterior mediastinal nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Liver Anatomy - Lobes, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1194)",
        rows: [
          ['Sympathetic', 'Coeliac plexus'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
          ['Through', 'Hepatic plexus, along the vessels at the porta hepatis'],
          ['Capsule', 'Lower intercostal nerves'],
        ],
      },
    ],
  },
  gallbladder: {
    sections: [
      {
        title: 'Position',
        source: "Gallbladder - Biliary Tree, Gallstones & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1197)",
        rows: [
          ['Where', 'In a fossa on the underside of the [[liver|liver]], at the edge of the quadrate lobe'],
          ['Peritoneum', 'Covers the fundus and the lower surface. The upper surface is fixed to the [[liver|liver]]'],
          ['Parts', 'Fundus, body, neck'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: "Gray's Anatomy, 1918 (near p. 1197); Gallbladder - Biliary Tree, Gallstones & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1198)",
        rows: [
          ['Fundus', 'In front: abdominal wall.\nBehind: transverse [[colon|colon]]'],
          ['Body', 'Above: [[liver|liver]].\nBelow and behind: transverse [[colon|colon]], [[duodenum|duodenum]]'],
          ['Neck', 'Continues as the [[cystic-duct|cystic duct]]'],
          ["Hartmann's pouch", 'At the neck. Stones often lodge here'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Gallbladder - Biliary Tree, Gallstones & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 605); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 711)",
        rows: [
          ['Artery', '[[cystic-artery|Cystic artery]], usually from the right hepatic artery'],
          ['Veins, neck', 'Cystic veins to the [[hepatic-portal-vein|portal vein]]'],
          ['Veins, rest', 'Straight into the [[liver|liver]]'],
          ['Lymph', 'Cystic node at the neck, then hepatic and coeliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: 'Gallbladder - Biliary Tree, Gallstones & 3D Model (TeachMeAnatomy)',
        rows: [
          ['Sympathetic', 'Coeliac plexus, which also carries sensation'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]: squeezes the gallbladder, relaxes the sphincter of Oddi'],
          ['After a meal', 'Mostly emptied by cholecystokinin, a hormone'],
        ],
      },
    ],
  },
  stomach: {
    sections: [
      {
        title: 'Position',
        source: "Stomach Anatomy - Regions, Curvatures & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1162)",
        rows: [
          ['Where', 'Epigastrium and left hypochondrium'],
          ['Level', 'Cardia about T11, pylorus about L1'],
          ['Parts', 'Cardia, fundus, body, pylorus'],
          ['Peritoneum', 'Covers it, except a small area behind the cardia'],
        ],
      },
      {
        title: 'Relations',
        source: "Stomach Anatomy - Regions, Curvatures & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1162)",
        rows: [
          ['In front', '[[diaphragm|Diaphragm]], left lobe of the [[liver|liver]], front abdominal wall'],
          ['Behind', 'Across the omental bursa: [[pancreas|pancreas]], [[spleen|spleen]], left [[kidney|kidney]], left [[suprarenal-gland|suprarenal gland]], transverse mesocolon'],
          ['Above', '[[oesophagus|Oesophagus]], left dome of the [[diaphragm|diaphragm]]'],
          ['Lesser curvature', 'Lesser omentum, to the [[liver|liver]]'],
          ['Greater curvature', 'Greater omentum below, gastrosplenic ligament on the left'],
        ],
      },
      {
        title: 'Arteries',
        source: "Stomach Anatomy - Regions, Curvatures & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1167)",
        rows: [
          ['Lesser curvature', 'Left gastric, from the [[coeliac-trunk|coeliac trunk]].\nRight gastric, from the proper [[hepatic-artery|hepatic artery]]'],
          ['Greater curvature', 'Left gastro-omental, from the splenic artery.\nRight gastro-omental, from the gastroduodenal artery'],
          ['Fundus', 'Short gastric arteries, from the splenic artery'],
        ],
      },
      {
        title: 'Veins and lymph',
        source: "Stomach Anatomy - Regions, Curvatures & 3D Model (TeachMeAnatomy); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 681); Stomach - Complete Anatomy, Elsevier",
        rows: [
          ['Gastric veins', 'To the [[hepatic-portal-vein|portal vein]]'],
          ['Short gastric, left gastro-omental', 'To the splenic vein'],
          ['Right gastro-omental', 'To the SMV'],
          ['Lymph', 'Gastric and gastro-omental nodes along the curvatures, then coeliac nodes.\nFundus: pancreaticosplenic nodes, then coeliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Stomach Anatomy - Regions, Curvatures & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1167)",
        rows: [
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]: anterior trunk mainly left, posterior trunk mainly right'],
          ['Sympathetic', 'T6 to T9, by the greater splanchnic nerve and coeliac plexus'],
        ],
      },
    ],
  },
  duodenum: {
    sections: [
      {
        title: 'Position',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1169)",
        rows: [
          ['Shape', 'C around the head of the [[pancreas|pancreas]], about 25 cm long'],
          ['Parts', 'Superior (D1), descending (D2), horizontal (D3), ascending (D4)'],
          ['Level', 'D1 at L1, D2 from L1 to L3, D3 at L3, D4 up to L2'],
          ['Peritoneum', 'Covers the start of D1. The rest is retroperitoneal'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: "Gray's Anatomy, 1918 (near p. 1169); Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170)",
        rows: [
          ['D1', 'In front: quadrate lobe of the [[liver|liver]], [[gallbladder|gallbladder]].\nBehind: gastroduodenal artery, [[bile-duct|bile duct]], [[hepatic-portal-vein|portal vein]].\nBelow: head and neck of the [[pancreas|pancreas]]'],
          ['D2', 'In front: [[liver|liver]], transverse [[colon|colon]], small intestine.\nBehind: hilum of the right [[kidney|kidney]], [[iliopsoas|psoas]].\nMedial: head of the [[pancreas|pancreas]], [[bile-duct|bile duct]].\nLateral: right colic flexure'],
          ['D3', 'In front: [[superior-mesenteric-artery|SMA]], SMV, root of the mesentery.\nBehind: [[inferior-vena-cava|IVC]], [[abdominal-aorta|aorta]].\nAbove: head of the [[pancreas|pancreas]]'],
          ['D4', 'Left of the [[abdominal-aorta|aorta]].\nBehind: left [[iliopsoas|psoas]], left renal vessels'],
          ['End', 'Duodenojejunal flexure, held up by the suspensory muscle of the duodenum'],
        ],
      },
      {
        title: 'Inside D2',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170)",
        rows: [
          ['Major papilla', 'Opening of the [[bile-duct|bile duct]] and the main pancreatic duct, on the medial wall'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 710)",
        rows: [
          ['Above the papilla', 'Gastroduodenal artery, by the superior pancreaticoduodenal arteries'],
          ['Below the papilla', 'Inferior pancreaticoduodenal artery, from the [[superior-mesenteric-artery|SMA]]'],
          ['Veins', 'To the [[hepatic-portal-vein|portal vein]], directly or by the SMV'],
          ['Lymph', 'Pancreaticoduodenal nodes, then superior mesenteric nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 1170); O'Rahilly, Basic Human Anatomy, chapter 27; Superior Mesenteric Plexus - Complete Anatomy, Elsevier; Duodenum - Complete Anatomy, Elsevier",
        rows: [
          ['Through', 'Coeliac and superior mesenteric plexuses'],
        ],
      },
    ],
  },
  jejunum: {
    sections: [
      {
        title: 'Position',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170); Gray's Anatomy, 1918 (near p. 1171); Jejunum - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Mostly the upper left of the abdomen and around the navel'],
          ['Starts', 'Duodenojejunal flexure'],
          ['Peritoneum', 'Covered, and hung from the back wall by the mesentery'],
        ],
      },
      {
        title: 'How to tell it from ileum',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy)",
        rows: [
          ['Wall', 'Thicker, and redder'],
          ['Arteries', 'Few arcades, long vasa recta'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 607); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 710)",
        rows: [
          ['Arteries', 'Jejunal arteries, from the [[superior-mesenteric-artery|SMA]], running in the mesentery'],
          ['Veins', 'To the SMV'],
          ['Lymph', 'Nodes in the mesentery, then superior mesenteric nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 1177); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['Through', 'Superior mesenteric plexus, with fibres of the [[vagus-nerve|vagus nerve]]'],
        ],
      },
    ],
  },
  ileum: {
    sections: [
      {
        title: 'Position',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1171); Gray's Anatomy, 1918 (near p. 1179); Small Intestine - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Mostly the lower right of the abdomen, and the pelvis'],
          ['Ends', 'Ileocaecal valve, at the [[caecum|caecum]]'],
          ['Peritoneum', 'Covered, and hung from the back wall by the mesentery'],
        ],
      },
      {
        title: 'How to tell it from jejunum',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1170); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy)",
        rows: [
          ['Wall', 'Thinner, and pinker'],
          ['Arteries', 'Many arcades, short vasa recta'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Small Intestine - Duodenum, Jejunum, Ileum & 3D Model (TeachMeAnatomy); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 607); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 710)",
        rows: [
          ['Arteries', 'Ileal arteries, from the [[superior-mesenteric-artery|SMA]].\nLast part: also the ileocolic artery'],
          ['Veins', 'To the SMV'],
          ['Lymph', 'Nodes in the mesentery, then superior mesenteric nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 1177); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['Through', 'Superior mesenteric plexus, with fibres of the [[vagus-nerve|vagus nerve]]'],
        ],
      },
    ],
  },
  caecum: {
    replaces: ['landmarks', 'variants'],
    sections: [
      {
        title: 'Position',
        source: "Cecum - Position, Vasculature & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1177); Gray's Anatomy, 1918 (near p. 1180)",
        rows: [
          ['Where', 'Right iliac fossa. The pouch where the large intestine begins, below the ileocaecal junction'],
          ['Peritoneum', 'Usually covered, unlike the ascending [[colon|colon]]'],
          ['Above', 'Continues as the ascending [[colon|colon]]'],
        ],
      },
      {
        title: 'Relations',
        source: "Gray's Anatomy, 1918 (near p. 1177)",
        rows: [
          ['In front', 'Abdominal wall, greater omentum, sometimes small intestine'],
          ['Behind', '[[iliopsoas|Iliacus]] and [[iliopsoas|psoas]]'],
        ],
      },
      {
        title: 'Openings',
        source: "Cecum - Position, Vasculature & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1179)",
        rows: [
          ['Ileocaecal valve', 'Where the [[ileum|ileum]] enters'],
          ['Appendix', 'The [[appendix|appendix]] opens from the back and medial side, below the valve'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Cecum - Position, Vasculature & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 607); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 710)",
        rows: [
          ['Arteries', 'Anterior and posterior caecal, from the ileocolic branch of the [[superior-mesenteric-artery|SMA]]'],
          ['Veins', 'Ileocolic vein to the SMV'],
          ['Lymph', 'Ileocolic nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Cecum - Position, Vasculature & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['Through', 'Superior mesenteric plexus, sympathetic and [[vagus-nerve|vagus nerve]]'],
        ],
      },
    ],
  },
  appendix: {
    sections: [
      {
        title: 'Position',
        source: "Appendix - Position, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1179)",
        rows: [
          ['Base', 'On the back and medial side of the [[caecum|caecum]], below the ileocaecal opening'],
          ['Peritoneum', 'Covered, and hung from the mesoappendix'],
        ],
      },
      {
        title: 'Where the tip can lie',
        source: "Appendix - Position, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1178)",
        rows: [
          ['Most common', 'Behind the [[caecum|caecum]]'],
          ['Near the caecum', 'Below it, or along its lateral side'],
          ['Near the ileum', 'In front of it, behind it or below it'],
          ['Pelvic', 'Down over the pelvic brim'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Appendix - Position, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1179); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 710)",
        rows: [
          ['Artery', 'Appendicular artery, in the mesoappendix. From the ileocolic branch of the [[superior-mesenteric-artery|SMA]]'],
          ['Veins', 'Appendicular vein, in the mesoappendix, towards the SMV'],
          ['Lymph', 'Node in the mesoappendix, then ileocolic nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Appendix - Position, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['Through', 'Superior mesenteric plexus, sympathetic and [[vagus-nerve|vagus nerve]]'],
          ['Early pain', 'Felt around the navel, from T10'],
        ],
      },
    ],
  },
  colon: {
    sections: [
      {
        title: 'Position and peritoneum',
        source: "Colon - Segments, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1180); Gray's Anatomy, 1918 (near p. 1182)",
        rows: [
          ['Ascending', 'Retroperitoneal, from the [[caecum|caecum]] to the right colic flexure'],
          ['Transverse', 'Covered, hung from the transverse mesocolon. The most mobile part'],
          ['Descending', 'Retroperitoneal in most people'],
          ['Sigmoid', 'Covered, hung from the sigmoid mesocolon. Ends at S3'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: "Colon - Segments, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1180); Gray's Anatomy, 1918 (near p. 1181); Gray's Anatomy, 1918 (near p. 1182); Colon - Complete Anatomy, Elsevier",
        rows: [
          ['Ascending', 'In front: small intestine, greater omentum, abdominal wall.\nBehind: [[iliopsoas|iliacus]], [[quadratus-lumborum|quadratus lumborum]], [[transversus-abdominis|transversus abdominis]], right [[kidney|kidney]], [[iliohypogastric-nerve|iliohypogastric]] and [[ilioinguinal-nerve|ilioinguinal]] nerves'],
          ['Right flexure', 'Under the right lobe of the [[liver|liver]]'],
          ['Transverse', 'Above: [[liver|liver]], [[gallbladder|gallbladder]], [[stomach|stomach]], lower end of the [[spleen|spleen]].\nIn front: greater omentum, abdominal wall.\nBehind: second part of the [[duodenum|duodenum]], head of the [[pancreas|pancreas]], small intestine'],
          ['Left flexure', 'Below the [[spleen|spleen]], by the tail of the [[pancreas|pancreas]]. Higher than the right.\nHeld to the [[diaphragm|diaphragm]] by the phrenicocolic ligament'],
          ['Descending', 'In front: small intestine, greater omentum, abdominal wall.\nBehind: left [[kidney|kidney]], [[quadratus-lumborum|quadratus lumborum]], [[transversus-abdominis|transversus abdominis]], [[iliopsoas|iliacus]], [[iliohypogastric-nerve|iliohypogastric]] and [[ilioinguinal-nerve|ilioinguinal]] nerves'],
          ['Sigmoid', 'In front: [[urinary-bladder|bladder]], and in women the uterus, often with small intestine between.\nBehind: [[rectum|rectum]], sacrum, left external iliac vessels'],
        ],
      },
      {
        title: 'Arteries',
        source: "Colon - Segments, Blood Supply & 3D Model (TeachMeAnatomy); Superior Mesenteric Artery - Position, Branches & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 609); Gray's Anatomy, 1918 (near p. 610)",
        rows: [
          ['Ascending', 'Ileocolic and right colic, from the [[superior-mesenteric-artery|SMA]]'],
          ['Transverse', 'Mainly the middle colic, from the [[superior-mesenteric-artery|SMA]]'],
          ['Its two ends', 'Right: right colic, from the [[superior-mesenteric-artery|SMA]].\nLeft: left colic, from the [[inferior-mesenteric-artery|IMA]]'],
          ['Descending', 'Left colic, from the [[inferior-mesenteric-artery|IMA]]'],
          ['Sigmoid', 'Sigmoid arteries, from the [[inferior-mesenteric-artery|IMA]]'],
          ['Marginal artery', 'Joins them all along the colon'],
        ],
      },
      {
        title: 'Veins and lymph',
        source: "Colon - Segments, Blood Supply & 3D Model (TeachMeAnatomy); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 682); Gray's Anatomy, 1918 (near p. 681); Gray's Anatomy, 1918 (near p. 711)",
        rows: [
          ['SMV', 'Ascending and transverse colon'],
          ['Inferior mesenteric vein', 'Descending and sigmoid colon. Usually joins the splenic vein'],
          ['Lymph', 'Ascending and transverse: superior mesenteric nodes.\nDescending and sigmoid: inferior mesenteric nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Colon - Segments, Blood Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['To the first two thirds of the transverse', 'Superior mesenteric plexus, with [[vagus-nerve|vagus nerve]] fibres'],
          ['From there on', 'Inferior mesenteric plexus.\nParasympathetic: pelvic splanchnic nerves.\nSympathetic: lumbar splanchnic nerves'],
        ],
      },
    ],
  },
  spleen: {
    sections: [
      {
        title: 'Position',
        source: "Spleen - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1149); Gray's Anatomy, 1918 (near p. 1155); Gray's Anatomy, 1918 (near p. 1283)",
        rows: [
          ['Where', 'Upper left of the abdomen, under the [[diaphragm|diaphragm]]'],
          ['Peritoneum', 'Covers it, except at the hilum'],
        ],
      },
      {
        title: 'Relations',
        source: "Spleen - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1282); Gray's Anatomy, 1918 (near p. 1162); Gray's Anatomy, 1918 (near p. 1217); Gray's Anatomy, 1918 (near p. 1283); Gray's Anatomy, 1918 (near p. 1181)",
        rows: [
          ['Outer side', '[[diaphragm|Diaphragm]], then the left lung and ribs 9 to 11'],
          ['In front', '[[stomach|Stomach]]'],
          ['Medial', 'Left [[kidney|kidney]]'],
          ['Below', 'Left colic flexure, on the phrenicocolic ligament'],
          ['Hilum', 'Tail of the [[pancreas|pancreas]]'],
        ],
      },
      {
        title: 'Ligaments',
        source: "Spleen - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1155); Gray's Anatomy, 1918 (near p. 605); Gray's Anatomy, 1918 (near p. 681); Gray's Anatomy, 1918 (near p. 1283)",
        rows: [
          ['Gastrosplenic', 'To the greater curvature of the [[stomach|stomach]]. Holds the short gastric and left gastro-omental vessels'],
          ['Splenorenal', 'To the left [[kidney|kidney]]. Holds the splenic vessels'],
          ['Also in it', 'Tail of the [[pancreas|pancreas]]'],
          ['Between them', 'The omental bursa reaches the spleen here'],
        ],
      },
      {
        title: 'Artery, veins, lymph',
        source: "Spleen - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 605); Abdominal Veins - Portal, Systemic Drainage & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 681); Gray's Anatomy, 1918 (near p. 711); Vascular diseases of the spleen, 2017",
        rows: [
          ['Artery', 'Splenic artery, from the [[coeliac-trunk|coeliac trunk]]'],
          ['Its branches', 'Several, often about five, which do not join each other'],
          ['Vein', 'Splenic vein. Joins the SMV behind the neck of the [[pancreas|pancreas]] to form the [[hepatic-portal-vein|portal vein]]'],
          ['Lymph', 'Pancreaticosplenic nodes, then coeliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Spleen - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 987)",
        rows: [
          ['Through', 'Coeliac plexus'],
        ],
      },
    ],
  },
  kidney: {
    sections: [
      {
        title: 'Relations in front',
        source: "Kidneys - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1216); Gray's Anatomy, 1918 (near p. 1217)",
        rows: [
          ['Right', '[[suprarenal-gland|Suprarenal gland]], [[liver|liver]], second part of the [[duodenum|duodenum]], right colic flexure, small intestine'],
          ['Left', '[[suprarenal-gland|Suprarenal gland]], [[stomach|stomach]], [[spleen|spleen]], [[pancreas|pancreas]], left colic flexure, [[jejunum|jejunum]]'],
        ],
      },
      {
        title: 'Relations behind',
        source: "Kidneys - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1217); Gray's Anatomy, 1918 (near p. 1218)",
        rows: [
          ['Muscles', '[[diaphragm|Diaphragm]], [[iliopsoas|psoas]], [[quadratus-lumborum|quadratus lumborum]], [[transversus-abdominis|transversus abdominis]]'],
          ['Nerves', 'Subcostal, [[iliohypogastric-nerve|iliohypogastric]], [[ilioinguinal-nerve|ilioinguinal]]'],
          ['Ribs', 'Right: 12th.\nLeft: 11th and 12th'],
        ],
      },
      {
        title: 'Coverings',
        source: "Kidneys - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1220)",
        rows: [
          ['From inside out', 'Renal capsule, perirenal fat, renal fascia, pararenal fat'],
          ['Renal fascia', 'Also encloses the [[suprarenal-gland|suprarenal gland]]'],
        ],
      },
      {
        title: 'Artery, veins, lymph',
        source: "Kidneys - Position, Structure & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 610); Gray's Anatomy, 1918 (near p. 679); Gray's Anatomy, 1918 (near p. 712)",
        rows: [
          ['Arteries', '[[renal-arteries|Renal arteries]], from the [[abdominal-aorta|aorta]] just below the [[superior-mesenteric-artery|SMA]].\nRight: longer, runs behind the [[inferior-vena-cava|IVC]]'],
          ['Veins', 'Renal veins, in front of the arteries, to the [[inferior-vena-cava|IVC]].\nLeft: longer, crosses in front of the [[abdominal-aorta|aorta]] below the [[superior-mesenteric-artery|SMA]]'],
          ['Lymph', 'Lateral aortic nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 1225)",
        rows: [
          ['Through', 'Renal plexus, from the coeliac plexus and the lesser and least splanchnic nerves'],
        ],
      },
    ],
  },
  ureter: {
    sections: [
      {
        title: 'Course',
        source: "Ureters - Anatomical Course, Neurovascular Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1226)",
        rows: [
          ['Abdomen', 'Retroperitoneal, down the front of [[iliopsoas|psoas]]'],
          ['Pelvic brim', 'Crosses in front of the [[common-iliac-artery|common iliac artery]] where it divides'],
          ['Pelvis', 'Down the side wall, then forward and medially to the [[urinary-bladder|bladder]]'],
          ['Bladder wall', 'Passes through at a slant, which stops urine flowing back'],
        ],
      },
      {
        title: 'Relations',
        source: "Gray's Anatomy, 1918 (near p. 1226); Ureters - Anatomical Course, Neurovascular Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 616); O'Rahilly, Basic Human Anatomy, chapter 33; Laparoscopic hysterectomy study, 2022",
        rows: [
          ['Both sides', 'In front: testicular or ovarian vessels'],
          ['Right', 'In front: [[duodenum|duodenum]] at its start, right colic and ileocolic vessels, mesentery, end of the [[ileum|ileum]].\nMedial: [[inferior-vena-cava|IVC]]'],
          ['Left', 'In front: left colic vessels, sigmoid [[colon|colon]] and its mesocolon'],
          ['In women', 'Passes under the uterine artery'],
          ['Near the ovary', 'In women, beside the ovarian vessels at the brim, then just behind the ovary'],
          ['In men', 'The ductus deferens crosses over it'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Ureters - Anatomical Course, Neurovascular Supply & 3D Model (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1227); Gray's Anatomy, 1918 (near p. 712)",
        rows: [
          ['Upper part', 'Renal artery'],
          ['Middle', 'Testicular or ovarian artery, and the [[abdominal-aorta|aorta]]'],
          ['Pelvic part', 'Vesical arteries'],
          ['Veins', 'Follow the arteries'],
          ['Lymph', 'Upper: lateral aortic nodes.\nMiddle: common iliac nodes.\nPelvic: internal iliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: 'Ureters - Anatomical Course, Neurovascular Supply & 3D Model (TeachMeAnatomy)',
        rows: [
          ['Through', 'Renal, testicular or ovarian, and hypogastric plexuses'],
          ['Pain', 'Felt from T11 to L2'],
        ],
      },
    ],
  },
};
