import type { DetailField } from '../types/anatomy';
import { DUCT_CARDS } from './examDucts';
import { HEAD_NECK_CARDS } from './examHeadNeck';
import { ORGAN_CARDS } from './examOrgans';
import { CHEST_CARDS } from './examChest';
import { PELVIS_CARDS } from './examPelvis';
import { PULSE_CARDS } from './examPulses';

/** A heading on a card with short rows under it: what the row is about, then the fact. Links as in RichText. */
export interface ExamSection {
  title: string;
  source: string;
  rows: Array<[label: string, text: string]>;
}

export interface ExamCard {
  /** Fields of the record whose facts are all in the sections below, so the card does not say them twice */
  replaces?: DetailField[];
  sections: ExamSection[];
}

const TMA_PANCREAS = 'Pancreas - Duct System, Vasculature & 3D Model (TeachMeAnatomy)';
const KENHUB_PANCREAS = 'Kenhub, pancreas';
const WIKI_PANCREAS = 'Wikipedia, Pancreas';
const WIKI_RADIAL = 'Wikipedia, Radial artery';

/**
 * Three sample cards, for a first look at the layout, the abdominal organs and the pulse points. DRAFT: nobody medical has checked these facts, and
 * they need better sources than Wikipedia before they go live.
 */
export const EXAM_CARDS: Record<string, ExamCard> = {
  ...ORGAN_CARDS,
  ...PULSE_CARDS,
  ...CHEST_CARDS,
  ...PELVIS_CARDS,
  ...DUCT_CARDS,
  ...HEAD_NECK_CARDS,
  'biceps-brachii': {
    sections: [
      {
        title: 'Relations',
        source: 'Wikipedia, Biceps; TeachMeAnatomy, upper arm',
        rows: [
          ['Behind', '[[brachialis|Brachialis]], [[coracobrachialis|coracobrachialis]]'],
          ['At the elbow', '[[brachial-artery|Brachial artery]] is medial to the tendon'],
          ['Aponeurosis', 'Roof of the cubital fossa, over the [[brachial-artery|brachial artery]] and [[median-nerve|median nerve]]'],
        ],
      },
    ],
  },
  pancreas: {
    replaces: ['landmarks'],
    sections: [
      {
        title: 'Position',
        source: `${TMA_PANCREAS}; ${KENHUB_PANCREAS}`,
        rows: [
          ['Level', 'L1 to L2'],
          ['Peritoneum', 'Retroperitoneal, except the tail'],
          ['Parts', 'Head, uncinate process, neck, body, tail'],
        ],
      },
      {
        title: 'Relations, part by part',
        source: `${TMA_PANCREAS}; ${KENHUB_PANCREAS}; ${WIKI_PANCREAS}`,
        rows: [
          ['Head', 'Sits in the curve of the [[duodenum|duodenum]].\nBehind: IVC, [[bile-duct|bile duct]]'],
          ['Uncinate', 'In front: [[superior-mesenteric-artery|SMA]], SMV'],
          ['Neck', 'In front: pylorus.\nBehind: the [[hepatic-portal-vein|portal vein]] forms here'],
          [
            'Body',
            'In front: [[stomach|stomach]], across the omental bursa.\nBehind: aorta, start of the [[superior-mesenteric-artery|SMA]], left renal vein, left [[kidney|kidney]], left suprarenal gland.\nAbove: splenic artery.\nBelow: duodenojejunal flexure',
          ],
          ['Tail', 'Reaches the hilum of the [[spleen|spleen]], in the splenorenal ligament'],
          ['Front', 'The transverse mesocolon attaches here'],
        ],
      },
      {
        title: 'Omental bursa',
        source:
          'Peritoneal and Retroperitoneal Anatomy, RadioGraphics, 2012 (PDF); Intraperitoneal anatomy pictorial review, Journal of Clinical Imaging Science, 2023; Visualization of the omental bursa, Surgical and Radiologic Anatomy, 2015; Neglected Anatomical Areas in Ovarian Cancer, Cancers, 2024; Kenhub, omental bursa; Wikipedia, Lesser sac; Wikipedia, Omental foramen',
        rows: [
          ['Pancreas', 'Part of its back wall'],
          ['Front wall', 'Lesser omentum, [[stomach|stomach]], gastrocolic ligament'],
          ['Superior recess', 'Up behind the [[liver|liver]], round the left side of the caudate lobe, to the diaphragm.\nLeft: the gastropancreatic fold, then the splenic recess'],
          ['Splenic recess', 'Left, between the [[stomach|stomach]] and the ligaments of the [[spleen|spleen]]'],
          ['Inferior recess', 'Down, between the [[stomach|stomach]] in front and the body of the pancreas and transverse mesocolon behind'],
          ['Way in', 'Epiploic foramen.\nIn front: hepatoduodenal ligament.\nBehind: IVC.\nAbove: caudate lobe.\nBelow: first part of the [[duodenum|duodenum]]'],
        ],
      },
      {
        title: 'Blood supply',
        source: `${TMA_PANCREAS}; ${KENHUB_PANCREAS}`,
        rows: [
          ['Head', 'Superior pancreaticoduodenal arteries (from the gastroduodenal) and inferior (from the [[superior-mesenteric-artery|SMA]])'],
          ['Body, tail', 'Branches of the splenic artery'],
          ['Veins', 'Head to the SMV and [[hepatic-portal-vein|portal vein]]. Body and tail to the splenic vein'],
          ['Lymph', 'Along the arteries, to the coeliac and superior mesenteric nodes'],
        ],
      },
      {
        title: 'Nerve supply',
        source: `${KENHUB_PANCREAS}; Thoracoscopic splanchnicectomy, Journal of Minimal Access Surgery, 2009; Fluoroscopy-Guided Splanchnic Nerve Block, Cureus, 2022`,
        rows: [
          ['Sympathetic', 'Greater (T5 to T9) and lesser (T10 to T11) splanchnic nerves'],
          ['Parasympathetic', '[[vagus-nerve|Vagus nerve]]'],
          ['Through', 'Coeliac and superior mesenteric plexuses'],
        ],
      },
      {
        title: 'Ducts',
        source: TMA_PANCREAS,
        rows: [['Main duct', 'Joins the [[bile-duct|bile duct]], opens at the major duodenal papilla']],
      },
    ],
  },
  'radial-artery': {
    sections: [
      {
        title: 'Where to feel the pulse',
        source: "TeachMeAnatomy, arteries of the upper limb; Gray's Anatomy, 1918 (near p. 592); Gray's Anatomy, 1918 (near p. 1331)",
        rows: [
          ['Where', 'In the radial pulse groove, at the front of the wrist'],
          ['Medial', 'Tendon of [[flexor-carpi-radialis|flexor carpi radialis]]'],
          ['Lateral', 'Tendon of [[brachioradialis|brachioradialis]]'],
          ['Floor', 'Lower end of the [[radius|radius]]'],
        ],
      },
      {
        title: 'Anatomical snuffbox',
        source: 'TeachMeAnatomy, anatomical snuffbox',
        rows: [
          ['Medial', 'Tendon of extensor pollicis longus'],
          ['Lateral', 'Tendons of abductor pollicis longus and extensor pollicis brevis'],
          ['Above', 'Styloid process of the [[radius|radius]]'],
          ['Floor', '[[scaphoid|Scaphoid]], [[trapezium|trapezium]]'],
        ],
      },
      {
        title: 'Branches and end',
        source: WIKI_RADIAL,
        rows: [
          ['Elbow', 'Radial recurrent'],
          ['Wrist', 'Palmar carpal, superficial palmar, dorsal carpal'],
          ['Hand', 'First dorsal metacarpal, princeps pollicis, radialis indicis'],
          ['End', 'The [[deep-palmar-arch|deep palmar arch]], joined by the deep branch of the [[ulnar-artery|ulnar artery]]'],
        ],
      },
    ],
  },
};
