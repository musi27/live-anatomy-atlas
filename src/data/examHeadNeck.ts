import type { ExamCard } from './examSections';

/**
 * Exam facts of the head and neck organs. DRAFT: written from the sources named, and nobody medical has checked them.
 */
export const HEAD_NECK_CARDS: Record<string, ExamCard> = {
  'thyroid-gland': {
    sections: [
      {
        title: 'Position',
        source: "O'Rahilly, Basic Human Anatomy, chapter 50; Gray's Anatomy, 1918 (near p. 1270); Thyroid Gland - Location, Blood Supply & 3D Model, TeachMeAnatomy",
        rows: [
          ['Parts', 'Right and left lobes, joined by the isthmus. A pyramidal lobe sometimes rises from the isthmus, a remnant of the thyroglossal duct'],
          ['Level', 'C5 to T1'],
          ['Capsule', 'Fibrous capsule on the gland, then a sheath of pretracheal fascia'],
        ],
      },
      {
        title: 'Relations, surface by surface',
        source: "Thyroid Gland - Location, Blood Supply & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1270); O'Rahilly, Basic Human Anatomy, chapter 50",
        rows: [
          ['Front and side', '[[sternothyroid|Sternothyroid]], [[sternohyoid|sternohyoid]], superior belly of [[omohyoid|omohyoid]], [[sternocleidomastoid|sternocleidomastoid]]'],
          ['Medial', 'Larynx, pharynx, [[trachea|trachea]], [[oesophagus|oesophagus]].\nNerves: external laryngeal and [[recurrent-laryngeal-nerve|recurrent laryngeal nerve]]'],
          ['Behind', 'Carotid sheath: [[common-carotid-artery|common carotid artery]], [[internal-jugular-vein|internal jugular vein]], [[vagus-nerve|vagus nerve]].\nAlso the [[parathyroid-glands|parathyroid glands]] and prevertebral muscles'],
          ['Isthmus', 'Inferior thyroid veins run down from its lower border, in front of the [[trachea|trachea]]'],
        ],
      },
      {
        title: 'Arteries and the nerves beside them',
        source: "Thyroid Gland - Location, Blood Supply & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 552); O'Rahilly, Basic Human Anatomy, chapter 50; Gray's Anatomy, 1918 (near p. 549)",
        rows: [
          ['Superior thyroid', 'First branch of the [[external-carotid-artery|external carotid artery]], to the upper pole.\nBeside it: external laryngeal nerve, to [[cricothyroid|cricothyroid]]'],
          ['Inferior thyroid', 'From the thyrocervical trunk of the [[subclavian-artery|subclavian artery]], to the back and lower part.\nBeside it: [[recurrent-laryngeal-nerve|recurrent laryngeal nerve]]'],
          ['Thyroid ima', 'Sometimes present. Usually from the brachiocephalic trunk, up the front of the [[trachea|trachea]] to the isthmus'],
        ],
      },
      {
        title: 'Veins and lymph',
        source: "Thyroid Gland - Location, Blood Supply & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 50; Thyroid Gland - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 698)",
        rows: [
          ['Superior, middle veins', 'To the [[internal-jugular-vein|internal jugular vein]]'],
          ['Inferior veins', 'To the brachiocephalic veins'],
          ['Lymph', 'Upwards: [[cervical-lymph-nodes|deep cervical nodes]].\nDownwards: paratracheal nodes.\nIsthmus: prelaryngeal and pretracheal nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: 'Thyroid Gland - Location, Blood Supply & 3D Model, TeachMeAnatomy; Thyroid Gland - Complete Anatomy, Elsevier',
        rows: [
          ['Sympathetic', '[[cervical-sympathetic-trunk|Cervical sympathetic ganglia]]. Hormone release is controlled by the [[pituitary-gland|pituitary gland]], not by nerves'],
        ],
      },
    ],
  },
  'parathyroid-glands': {
    sections: [
      {
        title: 'Position',
        source: "Parathyroid Glands - Blood Supply, Nerves & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 50; Parathyroid Glands - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1272)",
        rows: [
          ['Number', 'Usually four, two on each side. Two to six is possible'],
          ['Size', 'About 6 mm long, flat and oval'],
          ['Where', 'On the back of the lobes of the [[thyroid-gland|thyroid gland]], outside its own capsule but inside the pretracheal fascia'],
          ['Superior pair', 'Middle of the back edge of the lobe, near the lower border of the cricoid cartilage'],
          ['Inferior pair', 'Near the lower pole. The position varies, and can be as low as the superior mediastinum'],
        ],
      },
      {
        title: 'Blood supply',
        source: 'Parathyroid Glands - Complete Anatomy, Elsevier; Parathyroid Glands - Blood Supply, Nerves & 3D Model, TeachMeAnatomy',
        rows: [
          ['Arteries', 'Inferior thyroid artery. The superior pair sometimes also from the superior thyroid artery'],
          ['Veins', 'To the thyroid veins, through the plexus on the [[thyroid-gland|thyroid gland]]'],
          ['Lymph', 'Paratracheal nodes, then [[cervical-lymph-nodes|deep cervical nodes]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: 'Parathyroid Glands - Blood Supply, Nerves & 3D Model, TeachMeAnatomy; Parathyroid Glands - Complete Anatomy, Elsevier',
        rows: [
          ['Sympathetic', '[[cervical-sympathetic-trunk|Cervical sympathetic ganglia]], by the thyroid branches. They act on the vessels. Hormone release follows blood calcium'],
        ],
      },
    ],
  },
  'parotid-gland': {
    sections: [
      {
        title: 'Position and bed',
        source: "Parotid Gland - Position, Vasculature & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 48; Gray's Anatomy, 1918 (near p. 1133); Gray's Anatomy, 1918 (near p. 1134)",
        rows: [
          ['Above', 'Zygomatic arch'],
          ['In front', 'Ramus of the [[mandible|mandible]], [[masseter|masseter]], [[medial-pterygoid|medial pterygoid]]'],
          ['Behind', 'External ear canal, mastoid process, [[sternocleidomastoid|sternocleidomastoid]]'],
          ['Lower end', 'Just behind and below the angle of the [[mandible|mandible]]'],
          ['Deep', 'Styloid process and its muscles, [[digastric|digastric]]'],
          ['Deeper still', '[[internal-carotid-artery|internal carotid artery]], [[internal-jugular-vein|internal jugular vein]], [[glossopharyngeal-nerve|glossopharyngeal nerve]], [[vagus-nerve|vagus nerve]]'],
          ['Surface', 'Skin, fascia, branches of the great auricular nerve, parotid lymph nodes'],
          ['Capsule', 'From the deep cervical fascia. It is tough and limits swelling, which causes pain'],
        ],
      },
      {
        title: 'Inside the gland, outside to inside',
        source: "O'Rahilly, Basic Human Anatomy, chapter 48; Parotid Gland - Complete Anatomy, Elsevier; Glossopharyngeal Nerve (CN IX) - Course & 3D Model, TeachMeAnatomy; Parotid Gland - Position, Vasculature & 3D Model, TeachMeAnatomy",
        rows: [
          ['Facial nerve', '[[facial-nerve|CN VII]] splits into five branches: temporal, zygomatic, buccal, marginal mandibular, cervical. It separates the superficial and deep parts, but does not supply the gland'],
          ['Retromandibular vein', 'Formed here by the superficial temporal and maxillary veins'],
          ['External carotid', 'The [[external-carotid-artery|external carotid artery]] ends here as the maxillary and superficial temporal arteries'],
        ],
      },
      {
        title: 'Parotid duct',
        source: "Parotid Gland - Position, Vasculature & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 48; Gray's Anatomy, 1918 (near p. 1134)",
        rows: [
          ['Course', 'From the front of the gland, across [[masseter|masseter]], then through [[buccinator|buccinator]]'],
          ['Opens', 'Inside the cheek, opposite the upper second molar'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Parotid Gland - Position, Vasculature & 3D Model, TeachMeAnatomy; Parotid Gland - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1134)",
        rows: [
          ['Arteries', 'Branches of the [[external-carotid-artery|external carotid artery]]: posterior auricular and superficial temporal'],
          ['Veins', 'Retromandibular vein and external jugular vein'],
          ['Lymph', 'Parotid nodes, on and in the gland, then [[cervical-lymph-nodes|deep cervical nodes]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Glossopharyngeal Nerve (CN IX) - Course & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 48; Parotid Gland - Position, Vasculature & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1134)",
        rows: [
          ['Secretomotor path', '[[glossopharyngeal-nerve|CN IX]], tympanic nerve, lesser petrosal nerve, otic ganglion (synapse), auriculotemporal nerve of [[trigeminal-nerve|CN V3]], gland'],
          ['Sympathetic', '[[cervical-sympathetic-trunk|Superior cervical ganglion]], along the [[external-carotid-artery|external carotid artery]]'],
          ['Sensation', 'Gland: auriculotemporal nerve.\nCapsule and skin over it: great auricular nerve'],
        ],
      },
    ],
  },
  'submandibular-gland': {
    sections: [
      {
        title: 'Position',
        source: "Submandibular Gland - Structure, Vasculature & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1135); O'Rahilly, Basic Human Anatomy, chapter 49; Submandibular Gland - Complete Anatomy, Elsevier",
        rows: [
          ['Where', 'Submandibular triangle: between the [[mandible|mandible]] and the two bellies of [[digastric|digastric]]'],
          ['Superficial part', 'The larger part, below [[mylohyoid|mylohyoid]], against the inner side of the [[mandible|mandible]]'],
          ['Deep part', 'Above [[mylohyoid|mylohyoid]], between it and [[hyoglossus|hyoglossus]], in the floor of the mouth'],
        ],
      },
      {
        title: 'Relations',
        source: "Gray's Anatomy, 1918 (near p. 1135); Submandibular Gland - Structure, Vasculature & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 49; O'Rahilly, Basic Human Anatomy, chapter 50; Submandibular Gland - Complete Anatomy, Elsevier",
        rows: [
          ['Skin side', 'Skin, [[platysma|platysma]], deep fascia, facial vein, marginal mandibular branch of [[facial-nerve|CN VII]], submandibular lymph nodes'],
          ['Medial side', '[[mylohyoid|Mylohyoid]], [[hyoglossus|hyoglossus]], [[digastric|digastric]]'],
          ['Back', 'The facial artery runs in a groove here, then turns round the lower edge of the [[mandible|mandible]]'],
          ['Deep part', 'Above: lingual nerve and submandibular ganglion.\nBelow: [[hypoglossal-nerve|hypoglossal nerve]]'],
        ],
      },
      {
        title: 'Submandibular duct',
        source: "Submandibular Gland - Structure, Vasculature & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1136); O'Rahilly, Basic Human Anatomy, chapter 49",
        rows: [
          ['Course', 'About 5 cm. From the deep part, forwards between [[mylohyoid|mylohyoid]] and [[hyoglossus|hyoglossus]], then beside [[genioglossus|genioglossus]]'],
          ['Lingual nerve', 'Starts lateral to the duct, hooks under it, then runs up on its medial side'],
          ['Opens', 'Sublingual papilla, beside the frenulum of the [[tongue|tongue]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Submandibular Gland - Structure, Vasculature & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1136); Submandibular Gland - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 697)",
        rows: [
          ['Arteries', 'Branches of the facial artery, including the submental, and of the lingual artery'],
          ['Veins', 'Facial and lingual veins, to the [[internal-jugular-vein|internal jugular vein]]'],
          ['Lymph', 'Submandibular nodes, then [[cervical-lymph-nodes|deep cervical nodes]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 49; Submandibular Gland - Structure, Vasculature & 3D Model, TeachMeAnatomy",
        rows: [
          ['Secretomotor path', '[[facial-nerve|CN VII]], chorda tympani, lingual nerve of [[trigeminal-nerve|CN V3]], submandibular ganglion (synapse), gland'],
          ['Sympathetic', '[[cervical-sympathetic-trunk|Superior cervical ganglion]], along the facial artery'],
        ],
      },
    ],
  },
  tongue: {
    replaces: ['surgical_notes'],
    sections: [
      {
        title: 'Parts',
        source: "O'Rahilly, Basic Human Anatomy, chapter 51; Gray's Anatomy, 1918 (near p. 1125); Gray's Anatomy, 1918 (near p. 1126); Tongue - TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1129); Mucosa of Tongue - Complete Anatomy, Elsevier",
        rows: [
          ['Front two thirds', 'In the mouth. Rough, with papillae'],
          ['Back third', 'Faces the throat. Smoother, with the lingual tonsil'],
          ['Border between', 'Sulcus terminalis, a V with the foramen cecum at its point, where the [[thyroid-gland|thyroid]] began'],
          ['Root', 'Attached to the [[mandible|mandible]] and [[hyoid-bone|hyoid bone]]. Muscles, vessels and nerves enter here'],
          ['Under surface', 'Frenulum in the midline, with a deep lingual vein on each side'],
          ['To the epiglottis', 'One median and two lateral folds. The valleculae lie between them'],
        ],
      },
      {
        title: 'Papillae',
        source: "O'Rahilly, Basic Human Anatomy, chapter 51; Mucosa of Tongue - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 1126)",
        rows: [
          ['Filiform', 'Narrow, and the most numerous. No taste buds'],
          ['Fungiform', 'Rounded, mostly at the tip and sides. Taste buds'],
          ['Vallate', '8 to 12 large ones in a V, just in front of the sulcus terminalis. Taste buds'],
          ['Foliate', 'Folds at the back of the side edges. Taste buds'],
        ],
      },
      {
        title: 'Muscles',
        source: "Tongue - TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1130); Gray's Anatomy, 1918 (near p. 1131)",
        rows: [
          ['Intrinsic', 'Superior and inferior longitudinal, transverse, vertical. Change the shape'],
          ['Genioglossus', 'From the [[mandible|mandible]]. Sticks the tongue out and pulls it down'],
          ['Hyoglossus', 'From the [[hyoid-bone|hyoid bone]]. Pulls it down'],
          ['Styloglossus', 'From the styloid process. Pulls it up and back'],
          ['Palatoglossus', 'From the soft palate. Lifts the back'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Tongue - TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 51; Gray's Anatomy, 1918 (near p. 1132)",
        rows: [
          ['Movement', '[[hypoglossal-nerve|CN XII]], except palatoglossus: [[vagus-nerve|CN X]]'],
          ['Front two thirds', 'Touch: lingual nerve, from [[trigeminal-nerve|CN V3]].\nTaste: chorda tympani, from [[facial-nerve|CN VII]]'],
          ['Back third', 'Touch and taste: [[glossopharyngeal-nerve|CN IX]], which also supplies the vallate papillae'],
          ['By the epiglottis', 'Touch and taste: internal laryngeal nerve, from [[vagus-nerve|CN X]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 49; Tongue - TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 648)",
        rows: [
          ['Artery', 'Lingual, from the [[external-carotid-artery|external carotid artery]]. It runs deep to [[hyoglossus|hyoglossus]]'],
          ['Veins', 'Lingual veins, to the [[internal-jugular-vein|internal jugular vein]]'],
        ],
      },
      {
        title: 'Lymph, part by part',
        source: "Lymphatic Drainage of the Head and Neck - 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 697); Tongue - TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 696); O'Rahilly, Basic Human Anatomy, chapter 51; Factors influencing contralateral lymph node metastasis from oral carcinoma (Head Neck 1999, PubMed abstract)",
        rows: [
          ['Tip', 'Submental nodes'],
          ['Sides', 'Submandibular and [[cervical-lymph-nodes|deep cervical nodes]]'],
          ['Back third', 'Straight to the [[cervical-lymph-nodes|deep cervical nodes]]'],
          ['Across the midline', 'Lymph vessels of the two sides join across the midline. Cancer can spread to both sides of the neck'],
        ],
      },
    ],
  },
  'inner-middle-ear': {
    sections: [
      {
        title: 'Middle ear: walls',
        source: "O'Rahilly, Basic Human Anatomy, chapter 44; Middle Ear - Parts, Bones & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 1040); Gray's Anatomy, 1918 (near p. 1042)",
        rows: [
          ['Roof', 'Tegmen tympani. Above it: middle cranial fossa'],
          ['Floor', 'Thin bone over the [[internal-jugular-vein|internal jugular vein]]'],
          ['Lateral', 'Eardrum, with the epitympanic recess above its level'],
          ['Medial', 'Promontory (first turn of the cochlea), oval window above it, round window below it, bulge of the [[facial-nerve|facial nerve]] canal'],
          ['Front', 'Auditory tube, canal for tensor tympani. Beyond it: [[internal-carotid-artery|internal carotid artery]]'],
          ['Back', 'Aditus to the mastoid antrum, pyramid holding stapedius'],
        ],
      },
      {
        title: 'Middle ear: contents',
        source: "Middle Ear - Parts, Bones & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 44; Gray's Anatomy, 1918 (near p. 1045); Gray's Anatomy, 1918 (near p. 1046); Gray's Anatomy, 1918 (near p. 1042); Glossopharyngeal Nerve (CN IX) - Course & 3D Model, TeachMeAnatomy",
        rows: [
          ['Malleus', 'Handle fixed to the eardrum. Head in the epitympanic recess, joined to the incus'],
          ['Incus', 'Body joins the malleus. Long limb joins the stapes'],
          ['Stapes', 'Base fills the oval window'],
          ['Tensor tympani', 'To the handle of the malleus. Tightens the eardrum. Nerve: [[trigeminal-nerve|CN V3]]'],
          ['Stapedius', 'To the neck of the stapes. Nerve: [[facial-nerve|CN VII]]'],
          ['Both muscles', 'Dampen loud sounds'],
          ['Auditory tube', 'To the nasopharynx. Evens out air pressure, and lets throat infections in'],
          ['Sensation', 'Tympanic plexus on the promontory, mainly [[glossopharyngeal-nerve|CN IX]]'],
        ],
      },
      {
        title: 'Inner ear: bony part, filled with perilymph',
        source: "O'Rahilly, Basic Human Anatomy, chapter 44; Bony Labyrinth - Complete Anatomy, Elsevier; Inner Ear - Bony, Membranous Labyrinth & 3D Model, TeachMeAnatomy",
        rows: [
          ['Cochlea', 'Hearing. Coils about 2.5 turns round the modiolus.\nScala vestibuli starts at the vestibule. Scala tympani ends at the round window. They meet at the tip'],
          ['Vestibule', 'The middle part. The oval window is in its lateral wall'],
          ['Semicircular canals', 'Anterior, posterior and lateral, at right angles, behind and above the vestibule. Each has a swelling, the ampulla'],
        ],
      },
      {
        title: 'Inner ear: membranous part, filled with endolymph',
        source: "Inner Ear - Bony, Membranous Labyrinth & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 44",
        rows: [
          ['Cochlear duct', 'Hearing. Holds the organ of Corti, on the basilar membrane'],
          ['Utricle, saccule', 'In the vestibule. Sense gravity and straight-line movement'],
          ['Semicircular ducts', 'In the canals, opening into the utricle. Sense turning of the head'],
        ],
      },
      {
        title: 'Blood and nerve supply of the inner ear',
        source: "Bony Labyrinth, Cochlear Part - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 580); Inner Ear - Bony, Membranous Labyrinth & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 44; Gray's Anatomy, 1918 (near p. 1059); Gray's Anatomy, 1918 (near p. 1058); Microsurgical Anatomy of the Labyrinthine Artery (Turk Neurosurg 2015, PubMed abstract); Microsurgical Anatomy of the Labyrinthine Artery: A Cadaveric Microdissection Study (Medicina 2026, PubMed abstract)",
        rows: [
          ['Artery', 'Labyrinthine artery, usually from the anterior inferior cerebellar artery, sometimes straight from the [[vertebral-basilar-artery|basilar artery]]'],
          ['Way in', 'Internal acoustic meatus, with [[facial-nerve|CN VII]] and [[vestibulocochlear-nerve|CN VIII]]'],
          ['Cochlear nerve', 'Hearing. Spiral ganglion, in the modiolus'],
          ['Vestibular nerve', 'Balance. Vestibular ganglion, in the internal acoustic meatus'],
        ],
      },
    ],
  },
  'vestibular-folds': {
    sections: [
      {
        title: 'False and true cords compared',
        source: "Laryngeal Folds - Vocal, Vestibular Folds & 3D Model, TeachMeAnatomy; Vestibular Fold - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 53; Gray's Anatomy, 1918 (near p. 1079); Gray's Anatomy, 1918 (near p. 1081)",
        rows: [
          ['Made of', 'False: mucosa over the [[vestibular-ligament|vestibular ligament]].\nTrue: mucosa over the vocal ligament and vocalis muscle'],
          ['Ligament from', 'False: lower edge of the [[quadrangular-membrane|quadrangular membrane]].\nTrue: upper edge of the [[conus-elasticus|conus elasticus]], the cricothyroid ligament'],
          ['Job', 'False: protect the airway.\nTrue: make the voice'],
          ['Gap between', 'The rima glottidis lies between the true [[vocal-folds|vocal cords]], not the false ones. It is the narrowest part of the larynx'],
        ],
      },
      {
        title: 'Nerve and blood supply',
        source: "O'Rahilly, Basic Human Anatomy, chapter 53; Larynx - Cartilages, Muscles & 3D Model, TeachMeAnatomy; Larynx - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 698)",
        rows: [
          ['Sensation', 'Internal laryngeal nerve, from the superior laryngeal branch of the [[vagus-nerve|vagus nerve]]. Below the true cords: [[recurrent-laryngeal-nerve|recurrent laryngeal nerve]]'],
          ['Artery', 'Superior laryngeal, from the superior thyroid artery. It enters with the internal laryngeal nerve'],
          ['Lymph', 'Upper [[cervical-lymph-nodes|deep cervical nodes]]'],
        ],
      },
    ],
  },
  'third-molars': {
    sections: [
      {
        title: 'Position',
        source: "O'Rahilly, Basic Human Anatomy, chapter 51; Gray's Anatomy, 1918 (near p. 1118)",
        rows: [
          ['Where', 'The last tooth in each quarter of the mouth'],
        ],
      },
      {
        title: 'Nearby structures',
        source: "Imaging of third molars review, 2020; O'Rahilly, Basic Human Anatomy, chapter 51; Mandible - Structure, Attachments & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 48; Lingual nerve systematic review, 2023; Gray's Anatomy, 1918 (near p. 174)",
        rows: [
          ['Upper', 'Floor of the maxillary sinus, close above the roots'],
          ['Lower, below the roots', 'Mandibular canal, with the inferior alveolar nerve and artery'],
          ['Lower, tongue side', 'Lingual nerve, just under the lining of the mouth. It touches the bone in some people'],
          ['Lower, behind', 'Ramus of the [[mandible|mandible]]'],
        ],
      },
      {
        title: 'Nerve supply',
        source: "Posterior Superior Alveolar Nerve - Complete Anatomy, Elsevier; O'Rahilly, Basic Human Anatomy, chapter 48; Gingival Nerves - Complete Anatomy, Elsevier; Gray's Anatomy, 1918 (near p. 893); Trigeminal Nerve (CN V) - Course, Divisions & 3D Model, TeachMeAnatomy",
        rows: [
          ['Upper tooth', 'Posterior superior alveolar nerve, from the maxillary nerve, [[trigeminal-nerve|CN V2]]'],
          ['Upper gum', 'Cheek side: posterior superior alveolar nerve.\nPalate side: greater palatine nerve'],
          ['Lower tooth', 'Inferior alveolar nerve, from the mandibular nerve, [[trigeminal-nerve|CN V3]]'],
          ['Lower gum', 'Tongue side: lingual nerve.\nCheek side: buccal nerve'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Gray's Anatomy, 1918 (near p. 562); O'Rahilly, Basic Human Anatomy, chapter 48; Gray's Anatomy, 1918 (near p. 561)",
        rows: [
          ['Upper', 'Posterior superior alveolar artery, from the maxillary artery'],
          ['Lower', 'Inferior alveolar artery, from the maxillary artery'],
        ],
      },
    ],
  },
  'pituitary-gland': {
    sections: [
      {
        title: 'Relations',
        source: "Pituitary Gland (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 43; Gray's Anatomy, 1918 (near p. 148); Cavernous Sinus - Contents, Borders & 3D Model, TeachMeAnatomy; Gray's Anatomy, 1918 (near p. 659)",
        rows: [
          ['Above', 'Diaphragma sellae, a fold of dura pierced by the stalk. Then the [[optic-nerve|optic chiasm]]'],
          ['Below and in front', 'Sphenoidal sinus, the route for surgery through the nose'],
          ['Behind', 'Dorsum sellae, then the [[vertebral-basilar-artery|basilar artery]] and the pons of the [[brainstem|brainstem]]'],
          ['Each side', '[[cavernous-sinus|Cavernous sinus]]. Intercavernous sinuses join the two, in front of and behind the gland'],
        ],
      },
      {
        title: 'In the cavernous sinus',
        source: "Cavernous Sinus - Contents, Borders & 3D Model, TeachMeAnatomy; O'Rahilly, Basic Human Anatomy, chapter 43; Gray's Anatomy, 1918 (near p. 658)",
        rows: [
          ['Inside it', '[[internal-carotid-artery|internal carotid artery]] with its sympathetic plexus, and [[abducens-nerve|CN VI]] lateral to the artery'],
          ['In its lateral wall, top to bottom', '[[oculomotor-nerve|CN III]], [[trochlear-nerve|CN IV]], [[trigeminal-nerve|CN V1]], [[trigeminal-nerve|CN V2]]'],
        ],
      },
      {
        title: 'Lobes',
        source: "Pituitary Gland (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 43",
        rows: [
          ['Anterior lobe', "Adenohypophysis. Gland tissue, from Rathke's pouch in the roof of the embryo's mouth.\nParts: pars distalis, intermedia, tuberalis"],
          ['Posterior lobe', 'Neurohypophysis. Nerve tissue, grown down from the floor of the third ventricle'],
          ['Stalk', 'Infundibulum, to the hypothalamus. Carries axons from the supraoptic and paraventricular nuclei to the posterior lobe'],
          ['Posterior lobe stores', 'ADH and oxytocin, made in the hypothalamus'],
        ],
      },
      {
        title: 'Blood supply',
        source: "Pituitary Gland (TeachMeAnatomy); O'Rahilly, Basic Human Anatomy, chapter 43; Meningohypophyseal Trunk - Complete Anatomy, Elsevier; Veins of the cavernous sinus review, 2016",
        rows: [
          ['Superior hypophyseal', 'From the [[internal-carotid-artery|internal carotid artery]], to the stalk and the capillaries of the portal system'],
          ['Portal system', 'First capillaries at the stalk, then portal veins, then second capillaries in the anterior lobe. Carries the hypothalamic hormones down'],
          ['Inferior hypophyseal', 'From the cavernous part of the [[internal-carotid-artery|internal carotid artery]], by the meningohypophyseal trunk, to the posterior lobe'],
          ['Veins', 'Hypophyseal veins, to the [[cavernous-sinus|cavernous sinus]]'],
        ],
      },
    ],
  },
};
