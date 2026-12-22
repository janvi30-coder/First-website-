import { IMAGES } from './company';

/**
 * Portfolio project placeholders.
 * COMPLIANCE NOTE: Do not replace these with invented clients, capacities, or project counts.
 * Populate each [ADD: ...] field with verified project photographs and client-approved details.
 */
export interface ProjectPlaceholder {
  slug: string;
  title: string;
  category: string;
  locationPlaceholder: string;
  sectorPlaceholder: string;
  yearPlaceholder: string;
  summaryPlaceholder: string;
  image: string;
  imageAlt: string;
  scopePlaceholder: string[];
  outcomePlaceholder: string;
  relatedServiceSlug: string;
}

export const PROJECTS: ProjectPlaceholder[] = [
  {
    slug: 'composite-piping-case-study-placeholder',
    title: '[ADD: FRP / GRP Pipeline Installation Project Title]',
    category: 'Composite Piping',
    locationPlaceholder: '[ADD: City, State]',
    sectorPlaceholder: '[ADD: Client Industry Sector]',
    yearPlaceholder: '[ADD: Year]',
    summaryPlaceholder:
      '[ADD: Verified 2-sentence project summary describing line media, approximate diameter/length, and execution window. Confirm client permission before publishing.]',
    image: IMAGES.compositePiping,
    imageAlt: 'Representative industrial composite piping image — replace with verified project photo',
    scopePlaceholder: [
      '[ADD: Verified scope item — e.g., pipe laying, lamination, rack erection]',
      '[ADD: Verified jointing method or hydrotest support detail]',
      '[ADD: Verified shutdown / live-plant coordination detail]',
    ],
    outcomePlaceholder:
      '[ADD: Verified factual outcome approved by the client — do not publish unverified performance percentages.]',
    relatedServiceSlug: 'frp-grp-pipeline-installation',
  },
  {
    slug: 'hdpe-butt-fusion-case-study-placeholder',
    title: '[ADD: HDPE Pipeline Butt Fusion Project Title]',
    category: 'Composite Piping',
    locationPlaceholder: '[ADD: City, State]',
    sectorPlaceholder: '[ADD: Client Industry Sector]',
    yearPlaceholder: '[ADD: Year]',
    summaryPlaceholder:
      '[ADD: Verified project overview covering HDPE pipe size, fusion machine scope, and trench/rack laying requirements.]',
    image: IMAGES.heroPiping,
    imageAlt: 'Representative industrial pipeline corridor image — replace with verified project photo',
    scopePlaceholder: [
      '[ADD: Verified scope item — e.g., hydraulic butt fusion jointing]',
      '[ADD: Verified flange stub-end tie-in scope]',
      '[ADD: Verified testing and inspection handover item]',
    ],
    outcomePlaceholder: '[ADD: Verified factual handover outcome approved by the client.]',
    relatedServiceSlug: 'hdpe-pipeline-butt-fusion-jointing',
  },
  {
    slug: 'corrosion-lining-case-study-placeholder',
    title: '[ADD: FRP / Corrosion Protection Lining Project Title]',
    category: 'Corrosion Protection',
    locationPlaceholder: '[ADD: City, State]',
    sectorPlaceholder: '[ADD: Client Industry Sector]',
    yearPlaceholder: '[ADD: Year]',
    summaryPlaceholder:
      '[ADD: Verified summary describing lined asset type (tank, trench, ETP pit, or floor), substrate (RCC or MS), and lining system used.]',
    image: IMAGES.corrosionLining,
    imageAlt: 'Representative corrosion-resistant lining photo — replace with verified project photo',
    scopePlaceholder: [
      '[ADD: Verified surface preparation scope]',
      '[ADD: Verified lining system layers / geomembrane / brick detail]',
      '[ADD: Verified inspection method performed on site]',
    ],
    outcomePlaceholder: '[ADD: Verified factual completion summary approved by the client.]',
    relatedServiceSlug: 'frp-lining-application',
  },
  {
    slug: 'frp-tank-rehabilitation-case-study-placeholder',
    title: '[ADD: FRP Tank Installation or Rehabilitation Title]',
    category: 'Industrial Maintenance',
    locationPlaceholder: '[ADD: City, State]',
    sectorPlaceholder: '[ADD: Client Industry Sector]',
    yearPlaceholder: '[ADD: Year]',
    summaryPlaceholder:
      '[ADD: Verified description covering tank capacity, chemical service, shutdown mobilization window, and repair or erection scope.]',
    image: IMAGES.frpTanks,
    imageAlt: 'Representative FRP storage tanks photo — replace with verified project photo',
    scopePlaceholder: [
      '[ADD: Verified tank rigging, alignment, or structural repair scope]',
      '[ADD: Verified nozzle / internal barrier restoration item]',
      '[ADD: Verified safety & confined-space execution note]',
    ],
    outcomePlaceholder: '[ADD: Verified client-approved handover statement.]',
    relatedServiceSlug: 'frp-tank-repair-rehabilitation',
  },
  {
    slug: 'frp-grating-walkway-case-study-placeholder',
    title: '[ADD: FRP Grating & Handrail Platform Project Title]',
    category: 'FRP Structural Products',
    locationPlaceholder: '[ADD: City, State]',
    sectorPlaceholder: '[ADD: Client Industry Sector]',
    yearPlaceholder: '[ADD: Year]',
    summaryPlaceholder:
      '[ADD: Verified summary describing elevated walkway, trench cover, or safety handrail installation scope and site area.]',
    image: IMAGES.frpGrating,
    imageAlt: 'Representative FRP grating and handrail photo — replace with verified project photo',
    scopePlaceholder: [
      '[ADD: Verified grating panel cutting and edge-sealing scope]',
      '[ADD: Verified handrail / toe-board erection scope]',
      '[ADD: Verified stainless steel fastener and alignment inspection]',
    ],
    outcomePlaceholder: '[ADD: Verified client-approved completion note.]',
    relatedServiceSlug: 'frp-grating-installation',
  },
];

export function getProjectBySlug(slug: string): ProjectPlaceholder | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
