import type { ExamCard } from './examSections';

/**
 * Exam facts of the chest organs. DRAFT: written from the sources named, and nobody medical has checked them.
 */
export const CHEST_CARDS: Record<string, ExamCard> = {
  'right-atrium': {
    sections: [
      {
        title: 'Position and relations',
        source: "Heart Anatomy (TeachMeAnatomy); Right Atrium | Complete Anatomy; Gray's Anatomy, 1918 (near p. 527); Gray's Anatomy, 1918 (near p. 525); Right Lung - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 642); Gray's Anatomy, 1918 (near p. 533); Gray's Anatomy, 1918 (near p. 529)",
        rows: [
          ['Forms', 'Right surface of the heart, the upper right of the front, and a small part of the base'],
          ['To its right', '[[right-lung|Right lung]] and pleura, with the right phrenic nerve running down the [[pericardium|pericardium]]'],
          ['Behind', 'Root of the [[right-lung|right lung]]'],
          ['Behind and left', '[[left-atrium|Left atrium]], across the interatrial septum'],
          ['Auricle', 'Points forward and left, over the root of the [[aortic-arch|aorta]]'],
        ],
      },
      {
        title: 'Inside',
        source: "Chambers of the Heart (TeachMeAnatomy); Right Atrium | Complete Anatomy; Gray's Anatomy, 1918 (near p. 529); Gray's Anatomy, 1918 (near p. 531); O'Rahilly, Basic Human Anatomy, chapter 23; AV nodal artery within the triangle of Koch (Pacing Clin Electrophysiol, 1998, PubMed abstract)",
        rows: [
          ['Crista terminalis', 'Muscle ridge between the smooth back part and the rough front part.\nOutside, a groove marks it: the sulcus terminalis'],
          ['Behind the ridge', 'Sinus venarum: smooth, takes in the venae cavae'],
          ['In front of the ridge', 'Pectinate muscles, which also line the auricle'],
          ['Fossa ovalis', 'Dip in the interatrial septum, above the opening of the [[inferior-vena-cava|IVC]]. What is left of the foramen ovale.\nIts raised rim is the limbus'],
          ['Triangle of Koch', 'Septal cusp of the [[tricuspid-valve|tricuspid valve]], opening of the [[coronary-sinus|coronary sinus]], tendon of Todaro. Marks the AV node'],
        ],
      },
      {
        title: 'Openings',
        source: "Gray's Anatomy, 1918 (near p. 529); Right Atrium | Complete Anatomy; Gray's Anatomy, 1918 (near p. 530); O'Rahilly, Basic Human Anatomy, chapter 23; Gray's Anatomy, 1918 (near p. 643); Anterior Cardiac Veins - Complete Anatomy, Elsevier; Chambers of the Heart (TeachMeAnatomy)",
        rows: [
          ['SVC', 'At the top, with no valve'],
          ['IVC', 'At the lowest part, with a small flap (Eustachian valve)'],
          ['Coronary sinus', 'Between the [[inferior-vena-cava|IVC]] and the [[tricuspid-valve|tricuspid valve]], with a small flap (Thebesian valve)'],
          ['Small veins', 'Anterior cardiac veins, and tiny veins from the heart wall'],
          ['Way out', '[[tricuspid-valve|Tricuspid valve]], to the [[right-ventricle|right ventricle]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Gray's Anatomy, 1918 (near p. 547); O'Rahilly, Basic Human Anatomy, chapter 23; Right Coronary Artery - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 642); Coronary Circulation (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 718); Heart - Complete Anatomy, Elsevier",
        rows: [
          ['Artery', '[[right-coronary-artery|Right coronary artery]]'],
          ['SA node', 'Usually the [[right-coronary-artery|right coronary]], otherwise the circumflex branch of the [[left-coronary-artery|left coronary]]'],
          ['AV node', 'Usually the [[right-coronary-artery|right coronary]]'],
          ['Veins', 'Small cardiac vein to the [[coronary-sinus|coronary sinus]]. Some open straight into the atrium'],
          ['Lymph', 'Tracheobronchial nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 985); Gray's Anatomy, 1918 (near p. 538); Heart - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Through', 'Cardiac plexus, then along the coronary arteries'],
          ['Sympathetic', 'Upper thoracic cord, mainly T1 to T5, by the sympathetic trunks'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
        ],
      },
    ],
  },
  'right-ventricle': {
    sections: [
      {
        title: 'Position and relations',
        source: "Gray's Anatomy, 1918 (near p. 531); Heart - Complete Anatomy, Elsevier; Heart Anatomy (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 526); O'Rahilly, Basic Human Anatomy, chapter 23; Gray's Anatomy, 1918 (near p. 528); Pericardium - Complete Anatomy, Elsevier; Right Ventricle - Complete Anatomy, Elsevier",
        rows: [
          ['Forms', 'Most of the front and lower border, and part of the diaphragmatic surface'],
          ['In front', '[[sternum|Sternum]], across the [[pericardium|pericardium]]'],
          ['Below', 'Central tendon of the [[diaphragm|diaphragm]], across the [[pericardium|pericardium]]'],
          ['Behind and left', '[[left-ventricle|Left ventricle]], across the interventricular septum'],
          ['In cross-section', 'Crescent-shaped, because the septum bulges into it'],
        ],
      },
      {
        title: 'Inside',
        source: "Chambers of the Heart (TeachMeAnatomy); Right Ventricle - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Right Atrioventricular Valve - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 532); Septomarginal Trabecula - Complete Anatomy, Elsevier; Interventricular Septum - Complete Anatomy, Elsevier",
        rows: [
          ['Inflow part', 'Rough, with muscle ridges (trabeculae carneae)'],
          ['Outflow part', 'Conus arteriosus (infundibulum): smooth, up to the pulmonary valve'],
          ['Between them', 'Supraventricular crest'],
          ['Papillary muscles', 'Anterior (the largest), posterior and septal'],
          ['Moderator band', 'From the septum to the base of the anterior papillary muscle. Carries the right bundle branch'],
          ['Septum', 'Mostly muscle. The small upper part is thin and membranous'],
        ],
      },
      {
        title: 'Openings',
        source: "Right Ventricle - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 531); Valves of the Heart (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 532)",
        rows: [
          ['In', '[[tricuspid-valve|Tricuspid valve]], from the [[right-atrium|right atrium]]'],
          ['Out', 'Pulmonary valve, with three cusps, to the [[pulmonary-arteries|pulmonary trunk]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Gray's Anatomy, 1918 (near p. 547); Coronary Circulation (TeachMeAnatomy); Right Coronary Artery - Complete Anatomy, Elsevier; Left Coronary Artery - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 642); Coronary Sinus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 643); Anterior Cardiac Veins - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 718); Heart - Complete Anatomy, Elsevier",
        rows: [
          ['Mainly', '[[right-coronary-artery|Right coronary artery]]. Its marginal branch runs along the lower border'],
          ['Strip by the septum', 'Anterior interventricular artery (LAD), from the [[left-coronary-artery|left coronary]]'],
          ['Veins', 'Small and middle cardiac veins to the [[coronary-sinus|coronary sinus]].\nAnterior cardiac veins straight to the [[right-atrium|right atrium]]'],
          ['Lymph', 'Tracheobronchial nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 985); Gray's Anatomy, 1918 (near p. 538); Heart - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Through', 'Cardiac plexus, then along the coronary arteries'],
          ['Sympathetic', 'Upper thoracic cord, mainly T1 to T5, by the sympathetic trunks'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
        ],
      },
    ],
  },
  'left-atrium': {
    sections: [
      {
        title: 'Position and relations',
        source: "Gray's Anatomy, 1918 (near p. 527); Heart - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Left Atrium - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 533); Right Atrium | Complete Anatomy; Chambers of the Heart (TeachMeAnatomy); Embryology and anatomy of the left atrial appendage (Interv Cardiol Clin, 2014, PubMed abstract); Left atrial appendage morphology and stroke (Echocardiography, 2026, PubMed abstract)",
        rows: [
          ['Forms', 'Most of the base of the heart. Its auricle forms the top of the left border'],
          ['Level', 'T5 to T8'],
          ['Behind', 'Oblique sinus of the [[pericardium|pericardium]], then the [[oesophagus|oesophagus]] and descending [[aortic-arch|aorta]]'],
          ['In front', 'Ascending [[aortic-arch|aorta]] and [[pulmonary-arteries|pulmonary trunk]], across the transverse sinus'],
          ['Right and in front', '[[right-atrium|Right atrium]], across the interatrial septum'],
          ['Auricle', 'Points forward, over the root of the [[pulmonary-arteries|pulmonary trunk]]. A common place for clots in atrial fibrillation'],
        ],
      },
      {
        title: 'Inside',
        source: "Gray's Anatomy, 1918 (near p. 534); O'Rahilly, Basic Human Anatomy, chapter 23; Left Atrium - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 533)",
        rows: [
          ['Walls', 'Smooth. Pectinate muscles only in the auricle'],
          ['Septum', 'A shallow mark, just above the level of the fossa ovalis of the [[right-atrium|right atrium]]'],
          ['No crista terminalis', 'Unlike the [[right-atrium|right atrium]]'],
        ],
      },
      {
        title: 'Openings',
        source: "Gray's Anatomy, 1918 (near p. 533); Left Atrium - Complete Anatomy, Elsevier; Chambers of the Heart (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['In', 'Four pulmonary veins, two on each side.\nThe two left ones sometimes join first'],
          ['Out', '[[mitral-valve|Mitral valve]], to the [[left-ventricle|left ventricle]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Gray's Anatomy, 1918 (near p. 547); Coronary Circulation (TeachMeAnatomy); Left Coronary Artery - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 642); Gray's Anatomy, 1918 (near p. 643); Coronary Sinus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 718); Heart - Complete Anatomy, Elsevier",
        rows: [
          ['Artery', 'Mainly the circumflex branch of the [[left-coronary-artery|left coronary artery]]'],
          ['Veins', 'Great cardiac vein and oblique vein of the left atrium, to the [[coronary-sinus|coronary sinus]]'],
          ['Lymph', 'Tracheobronchial nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 985); Gray's Anatomy, 1918 (near p. 538); Heart - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Through', 'Cardiac plexus, then along the coronary arteries'],
          ['Sympathetic', 'Upper thoracic cord, mainly T1 to T5, by the sympathetic trunks'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
        ],
      },
    ],
  },
  'left-ventricle': {
    sections: [
      {
        title: 'Position and relations',
        source: "Gray's Anatomy, 1918 (near p. 534); Left Ventricle - Complete Anatomy, Elsevier; Heart Anatomy (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 525); Left Lung - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 528); Pericardium - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Right Ventricle - Complete Anatomy, Elsevier",
        rows: [
          ['Forms', 'Apex, left surface, most of the diaphragmatic surface, and a strip of the front'],
          ['To its left', '[[left-lung|Left lung]] and pleura, with the left phrenic nerve running down the [[pericardium|pericardium]]'],
          ['Below', '[[diaphragm|Diaphragm]], across the [[pericardium|pericardium]]'],
          ['Right and in front', '[[right-ventricle|Right ventricle]], across the interventricular septum'],
          ['Grooves', 'Anterior interventricular: LAD and great cardiac vein.\nPosterior interventricular: posterior interventricular artery and middle cardiac vein'],
        ],
      },
      {
        title: 'Inside',
        source: "Gray's Anatomy, 1918 (near p. 535); Left Ventricle - Complete Anatomy, Elsevier; Chambers of the Heart (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 23; Superior Papillary Muscle of Left Ventricle - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 537); Interventricular Septum - Complete Anatomy, Elsevier",
        rows: [
          ['Inflow part', 'Rough, with trabeculae carneae, most of all at the apex'],
          ['Outflow part', 'Aortic vestibule: smooth, just below the aortic valve'],
          ['Papillary muscles', 'Two: anterior and posterior. Both send cords to both cusps of the [[mitral-valve|mitral valve]]'],
          ['Septum', 'Mostly thick muscle. The membranous part is thin, near the aortic opening'],
          ['Conducting tissue', 'The AV bundle runs by the membranous septum. Its left branch goes down the left side of the septum'],
        ],
      },
      {
        title: 'Openings',
        source: "Left Ventricle - Complete Anatomy, Elsevier; Chambers of the Heart (TeachMeAnatomy); Valves of the Heart (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 535)",
        rows: [
          ['In', '[[mitral-valve|Mitral valve]], from the [[left-atrium|left atrium]]'],
          ['Out', 'Aortic valve, with three cusps, to the ascending [[aortic-arch|aorta]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 23; Gray's Anatomy, 1918 (near p. 547); Coronary Circulation (TeachMeAnatomy); Right Coronary Artery - Complete Anatomy, Elsevier; Heart - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 643); Coronary Sinus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 718)",
        rows: [
          ['Front and apex', 'Anterior interventricular artery (LAD), from the [[left-coronary-artery|left coronary]]'],
          ['Left side and back', 'Circumflex branch of the [[left-coronary-artery|left coronary]], with its left marginal branch'],
          ['Lower wall', 'Posterior interventricular artery, usually from the [[right-coronary-artery|right coronary]]'],
          ['Septum', 'Front two thirds: LAD.\nBack third: posterior interventricular artery'],
          ['Veins', 'Great and middle cardiac veins and the posterior vein of the left ventricle, to the [[coronary-sinus|coronary sinus]]'],
          ['Lymph', 'Tracheobronchial nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Gray's Anatomy, 1918 (near p. 985); Gray's Anatomy, 1918 (near p. 538); Heart - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Mechanisms of cardiac pain (Compr Physiol, 2015, PubMed abstract)",
        rows: [
          ['Through', 'Cardiac plexus, then along the coronary arteries'],
          ['Sympathetic', 'Upper thoracic cord, mainly T1 to T5, by the sympathetic trunks'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
          ['Heart pain', 'Felt in the chest, left shoulder and inner side of the left arm. Fibres run with the sympathetic nerves to T1 to T5'],
        ],
      },
    ],
  },
  'mitral-valve': {
    sections: [
      {
        title: 'Position',
        source: "Gray's Anatomy, 1918 (near p. 1311); Left Atrioventricular Valve - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 534); O'Rahilly, Basic Human Anatomy, chapter 23; Right Atrioventricular Valve - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Behind the [[sternum|sternum]], on the left, at the 4th costal cartilage'],
          ['Size', 'Admits two fingers. Smaller than the [[tricuspid-valve|tricuspid valve]]'],
          ['Next to it', 'The aortic opening, in front and to the right. The anterior cusp lies between the two'],
        ],
      },
      {
        title: 'Cusps and cords',
        source: "Gray's Anatomy, 1918 (near p. 534); Left Atrioventricular Valve - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Gray's Anatomy, 1918 (near p. 535); Superior Papillary Muscle of Left Ventricle - Complete Anatomy, Elsevier; Valves of the Heart (TeachMeAnatomy)",
        rows: [
          ['Anterior cusp', 'Also called aortic. In front and to the right'],
          ['Posterior cusp', 'Also called mural. Fixed to about two thirds of the ring'],
          ['Anterior papillary muscle', 'Also called anterolateral. From the front wall of the [[left-ventricle|left ventricle]]'],
          ['Posterior papillary muscle', 'Also called posteromedial. From the lower (diaphragmatic) wall of the [[left-ventricle|left ventricle]]'],
          ['Cords', 'From each papillary muscle to both cusps'],
          ['Job', 'The papillary muscles tighten as the ventricle contracts, so the cusps cannot turn back into the [[left-atrium|left atrium]]'],
        ],
      },
      {
        title: 'Blood supply of the papillary muscles',
        source: 'Anterolateral papillary muscle rupture, a case report (Cases Journal, 2008, PubMed abstract); Isolated right coronary lesion and papillary muscle rupture (J Cardiothorac Surg, 2012, PubMed abstract)',
        rows: [
          ['Anterior', 'Two sources: LAD and circumflex, both from the [[left-coronary-artery|left coronary]]'],
        ],
      },
      {
        title: 'Where to listen',
        source: "Left Atrioventricular Valve - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Valves of the Heart (TeachMeAnatomy)",
        rows: [
          ['Place', 'Apex: left 5th intercostal space, midclavicular line'],
          ['Sound', 'Closes with the [[tricuspid-valve|tricuspid valve]] at the start of systole: the first heart sound'],
        ],
      },
    ],
  },
  'tricuspid-valve': {
    sections: [
      {
        title: 'Position',
        source: "Gray's Anatomy, 1918 (near p. 1312); Right Atrioventricular Valve - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 531); O'Rahilly, Basic Human Anatomy, chapter 23; Right Atrium | Complete Anatomy",
        rows: [
          ['Where', 'Behind the [[sternum|sternum]], at or just right of the midline, at the 4th intercostal space'],
          ['Size', 'Larger than the [[mitral-valve|mitral valve]]'],
          ['Next to it', 'The AV node and AV bundle lie close to the septal cusp'],
        ],
      },
      {
        title: 'Cusps',
        source: "Gray's Anatomy, 1918 (near p. 531); Superior Leaflet of Right Atrioventricular Valve - Complete Anatomy, Elsevier; Inferior Leaflet of Right Atrioventricular Valve - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Anterior', 'The largest. Between the opening and the conus arteriosus'],
          ['Posterior', 'Along the right margin and lower (diaphragmatic) side of the opening'],
          ['Septal', 'Along the interventricular septum'],
        ],
      },
      {
        title: 'Papillary muscles and cords',
        source: "Gray's Anatomy, 1918 (near p. 532); Right Atrioventricular Valve - Complete Anatomy, Elsevier; Valves of the Heart (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Anterior, the largest', 'To the anterior and posterior cusps'],
          ['Posterior', 'To the posterior and septal cusps'],
          ['Septal, the smallest', 'To the septal and anterior cusps'],
          ['Job', 'They tighten as the ventricle contracts, so the cusps cannot turn back into the [[right-atrium|right atrium]]'],
        ],
      },
      {
        title: 'Where to listen',
        source: "Right Atrioventricular Valve - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Valves of the Heart (TeachMeAnatomy)",
        rows: [
          ['Place', 'Lower left edge of the [[sternum|sternum]], about the 4th intercostal space'],
          ['Sound', 'Closes with the [[mitral-valve|mitral valve]] at the start of systole: the first heart sound'],
        ],
      },
    ],
  },
  pericardium: {
    sections: [
      {
        title: 'Layers, from outside in',
        source: "Pericardium (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 526); O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Fibrous', 'Tough outer bag. Hardly stretches'],
          ['Serous, parietal', 'Lines the inside of the fibrous layer'],
          ['Pericardial cavity', 'Thin film of fluid'],
          ['Serous, visceral', 'Covers the heart. Also called the epicardium'],
        ],
      },
      {
        title: 'Relations',
        source: "Gray's Anatomy, 1918 (near p. 525); Pericardium - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 22; Left Lung - Complete Anatomy, Elsevier; Pericardiacophrenic Veins - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 23; Pericardium (TeachMeAnatomy)",
        rows: [
          ['In front', '[[sternum|Sternum]], with the edges of the lungs and pleura between'],
          ['Bare area', 'Lower left part of the [[sternum|sternum]] and the nearby costal cartilages (about the 4th and 5th), with no lung in front'],
          ['Behind', 'Main bronchi, [[oesophagus|oesophagus]], descending [[aortic-arch|aorta]]'],
          ['Each side', 'Pleura and lung. The phrenic nerve and pericardiacophrenic vessels run between pericardium and pleura'],
          ['Below', 'Central tendon of the [[diaphragm|diaphragm]], joined to it'],
        ],
      },
      {
        title: 'Sinuses',
        source: "Heart Anatomy (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 23; Visceral Layer of Serous Pericardium - Complete Anatomy, Elsevier; Pericardium (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 526)",
        rows: [
          ['Transverse', 'Behind the ascending [[aortic-arch|aorta]] and [[pulmonary-arteries|pulmonary trunk]], in front of the [[superior-vena-cava|SVC]], above the [[left-atrium|left atrium]]'],
          ['Its use', 'Surgeons pass a clamp through it to close the two great arteries'],
          ['Oblique', 'Dead end behind the [[left-atrium|left atrium]], between the pulmonary veins. Open below'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Pericardiacophrenic Artery - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 526); Gray's Anatomy, 1918 (near p. 600); Pericardial Branches of Aorta - Complete Anatomy, Elsevier; Pericardiacophrenic Veins - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 667); Gray's Anatomy, 1918 (near p. 717); O'Rahilly, Basic Human Anatomy, chapter 24",
        rows: [
          ['Mainly', 'Pericardiacophrenic artery, from the [[internal-thoracic-artery|internal thoracic]]'],
          ['Back', 'Small branches of the thoracic [[aortic-arch|aorta]]'],
          ['Veins', 'Pericardiacophrenic veins to the brachiocephalic veins.\nSome to the [[azygos-vein|azygos vein]]'],
          ['Lymph', 'Mediastinal nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Pericardium (TeachMeAnatomy); Pericardium - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 526); O'Rahilly, Basic Human Anatomy, chapter 23",
        rows: [
          ['Fibrous and parietal layers', 'Phrenic nerves, C3 to C5'],
          ['Visceral layer', '[[vagus-nerve|Vagus]] and sympathetic fibres. Does not feel pain'],
          ['Pain', 'Behind the [[sternum|sternum]], and can spread to the shoulder'],
        ],
      },
    ],
  },
  trachea: {
    sections: [
      {
        title: 'Position',
        source: "O'Rahilly, Basic Human Anatomy, chapter 21; Tracheobronchial Tree (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1084); A reappraisal of adult thoracic surface anatomy (Clin Anat, 2012, PubMed abstract)",
        rows: [
          ['Course', 'Midline, leaning slightly right at its lower end'],
          ['Length', 'About 11 cm'],
          ['Where it divides', 'Sternal angle, T4/T5.\nOn CT scans usually a little lower, T5 to T6'],
          ['Carina', 'Ridge inside, where it divides. A landmark in bronchoscopy'],
        ],
      },
      {
        title: 'Relations in the neck',
        source: "Gray's Anatomy, 1918 (near p. 1084); Trachea - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 24; Gray's Anatomy, 1918 (near p. 1145)",
        rows: [
          ['In front', 'Isthmus of the [[thyroid-gland|thyroid]], inferior thyroid veins, [[sternohyoid|sternohyoid]], [[sternothyroid|sternothyroid]]'],
          ['Behind', '[[oesophagus|Oesophagus]]'],
          ['Each side', 'Lobe of the [[thyroid-gland|thyroid]], [[common-carotid-artery|common carotid artery]]'],
          ['In the groove', '[[recurrent-laryngeal-nerve|Recurrent laryngeal nerve]], between trachea and [[oesophagus|oesophagus]]'],
        ],
      },
      {
        title: 'Relations in the chest',
        source: "Gray's Anatomy, 1918 (near p. 1084); Trachea - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 21; Tracheobronchial Tree (TeachMeAnatomy)",
        rows: [
          ['In front', 'Manubrium, thymus, left brachiocephalic vein, [[aortic-arch|aortic arch]], brachiocephalic trunk, left [[common-carotid-artery|common carotid]]'],
          ['Behind', '[[oesophagus|Oesophagus]]'],
          ['Right', '[[right-lung|Right lung]] and pleura, right [[vagus-nerve|vagus]], [[azygos-vein|azygos vein]]'],
          ['Left', '[[aortic-arch|Aortic arch]], left [[common-carotid-artery|common carotid]], left [[subclavian-artery|subclavian]], left [[recurrent-laryngeal-nerve|recurrent laryngeal nerve]]'],
        ],
      },
      {
        title: 'Main bronchi',
        source: "Gray's Anatomy, 1918 (near p. 1085); Right Main Bronchus - Complete Anatomy, Elsevier; Tracheobronchial Tree (TeachMeAnatomy); Left Main Bronchus - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 21",
        rows: [
          ['Right', 'The [[azygos-vein|azygos vein]] arches over it. Gives off the upper lobe bronchus just before or at the hilum'],
          ['Left', 'Passes under the [[aortic-arch|aortic arch]], in front of the [[oesophagus|oesophagus]] and descending aorta'],
          ['Reach the lung at', 'Right: T5.\nLeft: T6'],
          ['Divide into', 'Right: three lobar bronchi.\nLeft: two'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Trachea - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 21; Tracheobronchial Tree (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1087); Gray's Anatomy, 1918 (near p. 717)",
        rows: [
          ['Arteries', 'Neck: inferior thyroid arteries.\nChest and bronchi: bronchial arteries'],
          ['Veins', 'Trachea: inferior thyroid veins.\nBronchi: bronchial veins'],
          ['Lymph', 'Paratracheal and [[mediastinal-nodes|tracheobronchial nodes]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Tracheobronchial Tree (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 21; Trachea - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1087)",
        rows: [
          ['Feeling', '[[vagus-nerve|Vagus]], through the [[recurrent-laryngeal-nerve|recurrent laryngeal nerves]]'],
          ['Muscle and glands', '[[vagus-nerve|Vagus]] and sympathetic trunks'],
        ],
      },
    ],
  },
  'right-lung': {
    sections: [
      {
        title: 'Position and surfaces',
        source: "O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 1097); Right Lung - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1094); Lungs (TeachMeAnatomy)",
        rows: [
          ['Compared with the left', 'Shorter, wider and heavier'],
          ['Apex', 'Rises into the neck, about 2.5 cm above the inner third of the clavicle'],
          ['By the apex', 'In front: [[subclavian-artery|subclavian artery]].\nBehind: sympathetic trunk, T1 nerve'],
          ['Base', 'On the right dome of the [[diaphragm|diaphragm]], with the [[liver|liver]] below'],
          ['Costal surface', 'Against the ribs and intercostal muscles, across the pleura'],
        ],
      },
      {
        title: 'Hilum',
        source: "Gray's Anatomy, 1918 (near p. 1097); O'Rahilly, Basic Human Anatomy, chapter 22; Right Main Bronchus - Complete Anatomy, Elsevier; Right Lung - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 24",
        rows: [
          ['Front to back', 'Upper pulmonary vein, [[pulmonary-arteries|pulmonary artery]], bronchus'],
          ['Top to bottom', 'Upper lobe bronchus, [[pulmonary-arteries|pulmonary artery]], rest of the main bronchus, lower pulmonary vein'],
          ['In front of it', '[[superior-vena-cava|SVC]], [[right-atrium|right atrium]], phrenic nerve'],
          ['Behind it', 'Right [[vagus-nerve|vagus nerve]]'],
          ['Above and below', 'Above: arch of the [[azygos-vein|azygos vein]].\nBelow: pulmonary ligament, a fold of pleura'],
        ],
      },
      {
        title: 'More marks on the inner surface',
        source: "Gray's Anatomy, 1918 (near p. 1095); Right Lung - Complete Anatomy, Elsevier",
        rows: [
          ['Oesophagus', 'Groove behind the hilum'],
          ['IVC', 'Hollow low down, near the groove for the [[oesophagus|oesophagus]]'],
        ],
      },
      {
        title: 'Surface markings',
        source: "Oblique fissure of the lung, GPnotebook; Palpation of the Respiratory System, Cureus, 2021; Surface anatomy of the pulmonary fissures on CT (Clin Anat, 2012, PubMed abstract); Gray's Anatomy, 1918 (near p. 1311); O'Rahilly, Basic Human Anatomy, chapter 22; Superior Lobe of Right Lung - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1310); Gray's Anatomy, 1918 (near p. 1090); Pleurae (TeachMeAnatomy)",
        rows: [
          ['Oblique fissure', 'From about the spine of T4 behind, round the side, to rib 6 in the midclavicular line.\nOn CT it usually starts near rib 5.\nWith the hand on the head, it follows the inner edge of the [[scapula|scapula]]'],
          ['Horizontal fissure', 'From the oblique fissure at the midaxillary line, forward along the 4th costal cartilage'],
          ['Front edge', 'Sternoclavicular joint, then the midline at the sternal angle, then straight down to the 6th costal cartilage'],
          ['Lower edge', 'Rib 6 midclavicular, rib 8 midaxillary, T10 behind'],
          ['Lower edge of the pleura', 'Rib 8 midclavicular, rib 10 midaxillary, T12 behind'],
          ['Pleural recesses', 'Costodiaphragmatic, along the lower edge. Costomediastinal, behind the [[sternum|sternum]]. Fluid can collect there'],
        ],
      },
      {
        title: 'Blood supply and lymph',
        source: "Lungs (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 600); Posterior Mediastinum (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1100)",
        rows: [
          ['Blood for gas exchange', 'In: right [[pulmonary-arteries|pulmonary artery]].\nOut: two pulmonary veins to the [[left-atrium|left atrium]]'],
          ['Blood for the lung itself', 'Usually one bronchial artery, often from a posterior intercostal artery'],
          ['Bronchial vein', 'To the [[azygos-vein|azygos vein]]'],
          ['Lymph', 'Nodes at the hilum, then [[mediastinal-nodes|tracheobronchial nodes]], then the bronchomediastinal trunk'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 1100); Lungs (TeachMeAnatomy); Right Lung - Complete Anatomy, Elsevier; Pleurae (TeachMeAnatomy); Pleura - Complete Anatomy, Elsevier",
        rows: [
          ['Through', 'Pulmonary plexuses, in front of and behind the hilum'],
          ['Vagus', 'Narrows the bronchi, makes mucus'],
          ['Sympathetic', 'Widens the bronchi'],
          ['Pleura on the lung', 'Does not feel pain'],
          ['Pleura on the wall', 'Feels pain: [[intercostal-nerves|intercostal nerves]] and phrenic nerve. Phrenic pain is felt at the shoulder'],
        ],
      },
    ],
  },
  'left-lung': {
    sections: [
      {
        title: 'Position and surfaces',
        source: "Gray's Anatomy, 1918 (near p. 1097); Lungs - Complete Anatomy, Elsevier; Left Lung - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 1094)",
        rows: [
          ['Compared with the right', 'Longer, narrower and lighter'],
          ['Apex', 'Rises into the neck, about 2.5 cm above the inner third of the clavicle'],
          ['By the apex', 'In front: [[subclavian-artery|subclavian artery]].\nBehind: sympathetic trunk, T1 nerve'],
          ['Base', 'On the left dome of the [[diaphragm|diaphragm]], with the [[stomach|stomach]], [[spleen|spleen]] and left lobe of the [[liver|liver]] below'],
          ['Lingula', 'Tongue of the upper lobe, between the cardiac notch and the oblique fissure. Matches the middle lobe of the [[right-lung|right lung]]'],
        ],
      },
      {
        title: 'Hilum',
        source: "Gray's Anatomy, 1918 (near p. 1097); O'Rahilly, Basic Human Anatomy, chapter 22; Left Main Bronchus - Complete Anatomy, Elsevier; Left Lung - Complete Anatomy, Elsevier; Superior Mediastinum (TeachMeAnatomy)",
        rows: [
          ['Front to back', 'Upper pulmonary vein, [[pulmonary-arteries|pulmonary artery]], bronchus'],
          ['Top to bottom', '[[pulmonary-arteries|Pulmonary artery]], bronchus, lower pulmonary vein'],
          ['In front of it', 'Phrenic nerve'],
          ['Behind it', 'Descending [[aortic-arch|aorta]], left [[vagus-nerve|vagus nerve]]'],
          ['Above and below', 'Above: [[aortic-arch|aortic arch]].\nBelow: pulmonary ligament, a fold of pleura'],
        ],
      },
      {
        title: 'More marks on the inner surface',
        source: "Gray's Anatomy, 1918 (near p. 1095); Left Lung - Complete Anatomy, Elsevier",
        rows: [
          ['Oesophagus', 'Shallow mark low down'],
        ],
      },
      {
        title: 'Surface markings',
        source: "Oblique fissure of the lung, GPnotebook; Palpation of the Respiratory System, Cureus, 2021; Surface anatomy of the pulmonary fissures on CT (Clin Anat, 2012, PubMed abstract); Gray's Anatomy, 1918 (near p. 1311); O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 1310); Left Lung - Complete Anatomy, Elsevier; Pleurae (TeachMeAnatomy)",
        rows: [
          ['Oblique fissure', 'From about the spine of T3 behind, round the side, to rib 6 in the midclavicular line.\nOn CT it usually starts near rib 4.\nWith the hand on the head, it follows the inner edge of the [[scapula|scapula]]'],
          ['Front edge', 'As on the right down to the 4th costal cartilage. Then it curves out around the heart and back to the 6th: the cardiac notch'],
          ['Lower edge', 'Rib 6 midclavicular, rib 8 midaxillary, T10 behind'],
          ['Lower edge of the pleura', 'Rib 8 midclavicular, rib 10 midaxillary, T12 behind'],
          ['Pleural recesses', 'Costodiaphragmatic, along the lower edge. Costomediastinal, behind the [[sternum|sternum]]. Fluid can collect there'],
        ],
      },
      {
        title: 'Blood supply and lymph',
        source: "Lungs (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 600); Gray's Anatomy, 1918 (near p. 1100)",
        rows: [
          ['Blood for gas exchange', 'In: left [[pulmonary-arteries|pulmonary artery]].\nOut: two pulmonary veins to the [[left-atrium|left atrium]]'],
          ['Blood for the lung itself', 'Usually two bronchial arteries, from the thoracic [[aortic-arch|aorta]]'],
          ['Bronchial vein', 'To the accessory [[azygos-vein|hemiazygos vein]]'],
          ['Lymph', 'Nodes at the hilum, then [[mediastinal-nodes|tracheobronchial nodes]], then the bronchomediastinal trunk'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 22; Gray's Anatomy, 1918 (near p. 1100); Lungs (TeachMeAnatomy); Left Lung - Complete Anatomy, Elsevier; Pleurae (TeachMeAnatomy); Pleura - Complete Anatomy, Elsevier",
        rows: [
          ['Through', 'Pulmonary plexuses, in front of and behind the hilum'],
          ['Vagus', 'Narrows the bronchi, makes mucus'],
          ['Sympathetic', 'Widens the bronchi'],
          ['Pleura on the lung', 'Does not feel pain'],
          ['Pleura on the wall', 'Feels pain: [[intercostal-nerves|intercostal nerves]] and phrenic nerve. Phrenic pain is felt at the shoulder'],
        ],
      },
    ],
  },
  oesophagus: {
    sections: [
      {
        title: 'Parts and course',
        source: "Esophagus - Complete Anatomy, Elsevier; Oesophagus (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 1146); Gray's Anatomy, 1918 (near p. 1145); O'Rahilly, Basic Human Anatomy, chapter 20; Morphology of the esophageal hiatus (J Neurogastroenterol Motil, 2020, PubMed abstract)",
        rows: [
          ['Parts', 'Cervical, thoracic, and abdominal. The abdominal part is only about 1.25 cm'],
          ['Bends', 'Left in the neck, back to the midline at about T5, left again to reach the [[diaphragm|diaphragm]]'],
          ['Hiatus', 'In the right crus of the [[diaphragm|diaphragm]], with the two vagal trunks'],
          ['Muscle', 'Upper third: striated.\nMiddle third: mixed.\nLower third: smooth'],
        ],
      },
      {
        title: 'Relations in the neck',
        source: "Gray's Anatomy, 1918 (near p. 1145); O'Rahilly, Basic Human Anatomy, chapter 24; Esophagus - Complete Anatomy, Elsevier; Oesophagus (TeachMeAnatomy)",
        rows: [
          ['In front', '[[trachea|Trachea]], with the [[recurrent-laryngeal-nerve|recurrent laryngeal nerves]] in the groove between'],
          ['Behind', '[[cervical-vertebrae|Cervical vertebrae]], [[longus-colli|longus colli]]'],
          ['To its left', '[[thoracic-duct|Thoracic duct]]'],
        ],
      },
      {
        title: 'Relations in the chest',
        source: "Gray's Anatomy, 1918 (near p. 1146); O'Rahilly, Basic Human Anatomy, chapter 21; Oesophagus (TeachMeAnatomy)",
        rows: [
          ['In front', 'From above down: [[trachea|trachea]], [[trachea|left main bronchus]], [[pericardium|pericardium]] with the [[left-atrium|left atrium]], [[diaphragm|diaphragm]]'],
          ['Behind', '[[thoracic-vertebrae|Thoracic vertebrae]], [[thoracic-duct|thoracic duct]], [[azygos-vein|hemiazygos veins]]. Low down, the descending [[aortic-arch|aorta]]'],
          ['To its left', '[[aortic-arch|Aortic arch]], left [[subclavian-artery|subclavian artery]], [[thoracic-duct|thoracic duct]], pleura. Lower down, the descending aorta'],
          ['To its right', 'Pleura, [[azygos-vein|azygos vein]]'],
        ],
      },
      {
        title: 'Relations in the abdomen',
        source: "Gray's Anatomy, 1918 (near p. 1146); Oesophagus (TeachMeAnatomy); Gray's Anatomy, 1918 (near p. 911); Gray's Anatomy, 1918 (near p. 910); O'Rahilly, Basic Human Anatomy, chapter 24",
        rows: [
          ['In front', 'Left lobe of the [[liver|liver]], anterior vagal trunk (mainly left [[vagus-nerve|vagus]])'],
          ['Behind', 'Left crus of the [[diaphragm|diaphragm]], posterior vagal trunk (mainly right [[vagus-nerve|vagus]])'],
          ['Peritoneum', 'On the front and left of this part only. The rest of the oesophagus has none'],
        ],
      },
      {
        title: 'Level of each narrowing',
        source: "Esophagus - Complete Anatomy, Elsevier; Oesophagus (TeachMeAnatomy); Left Main Bronchus - Complete Anatomy, Elsevier; Esophageal emergencies, Insights into Imaging, 2020; Imaging in Esophageal Cancer, Indian Journal of Radiology and Imaging, 2025; Gray's Anatomy, 1918 (near p. 547)",
        rows: [
          ['Start', 'C6, made by cricopharyngeus'],
          ['Aortic arch and left main bronchus', 'About T4 to T5'],
          ['Diaphragm', 'T10, at the hiatus'],
        ],
      },
      {
        title: 'Blood supply, part by part',
        source: "Oesophagus (TeachMeAnatomy); Esophagus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 600); Gray's Anatomy, 1918 (near p. 682)",
        rows: [
          ['Neck', 'Artery: inferior thyroid.\nVeins: inferior thyroid, to the brachiocephalic veins'],
          ['Chest', 'Arteries: oesophageal branches of the thoracic [[aortic-arch|aorta]], bronchial arteries.\nVeins: [[azygos-vein|azygos and hemiazygos]]'],
          ['Abdomen', 'Arteries: left gastric, left inferior phrenic.\nVeins: left gastric, to the [[hepatic-portal-vein|portal vein]]'],
        ],
      },
      {
        title: 'Lymph, part by part',
        source: "Oesophagus (TeachMeAnatomy); Esophagus - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 719)",
        rows: [
          ['Neck', 'Deep [[cervical-lymph-nodes|cervical nodes]]'],
          ['Chest', 'Posterior mediastinal nodes'],
          ['Abdomen', 'Left gastric nodes, then coeliac nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Esophagus - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 21; Posterior Mediastinum (TeachMeAnatomy); Oesophagus (TeachMeAnatomy)",
        rows: [
          ['Upper third', '[[recurrent-laryngeal-nerve|Recurrent laryngeal nerves]], from the [[vagus-nerve|vagus]]'],
          ['Below that', 'Oesophageal plexus, from both [[vagus-nerve|vagus nerves]]'],
          ['Sympathetic', 'Sympathetic trunks and greater splanchnic nerves'],
          ['Pain', 'Behind the [[sternum|sternum]] or in the epigastrium. Can feel like heart pain'],
        ],
      },
    ],
  },
};
