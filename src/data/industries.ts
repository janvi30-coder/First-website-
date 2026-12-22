import { IMAGES } from './company';

export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  challenges: string[];
  solutions: string[];
  relatedServiceSlugs: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'chemical-plants',
    name: 'Chemical & Petrochemical Plants',
    shortName: 'Chemical & Petrochemical',
    seoTitle: 'Composite Solutions for Chemical Plants | USBG India',
    seoDescription:
      'FRP/GRP piping, corrosion linings, AR brick floors, and tank rehabilitation for chemical and petrochemical plants across India.',
    image: IMAGES.heroPiping,
    imageAlt: 'Chemical and petrochemical plant featuring elevated composite pipeline racks',
    overview:
      'Chemical and petrochemical complexes expose piping, storage tanks, floors, and drains to concentrated acids, alkalis, salts, and solvent vapors. Composite systems and protective linings help extend asset reliability across harsh processing corridors.',
    challenges: [
      'Rapid internal corrosion of carbon steel transfer headers handling acids and brines',
      'Spill degradation on concrete bund walls, process trenches, and pump foundations',
      'Tight shutdown windows requiring disciplined live-plant tie-in coordination',
    ],
    solutions: [
      'FRP/GRP, PPH, and HDPE composite piping installations built to plant isometric drawings',
      'FRP lining, AR brick lining, and PVC lining for tanks, sumps, and process floors',
      'FRP grating, walkways, and handrails replacing corroded steel platforms',
    ],
    relatedServiceSlugs: [
      'frp-grp-pipeline-installation',
      'frp-lining-application',
      'ar-brick-lining',
      'pph-pipeline-jointing-installation',
    ],
  },
  {
    slug: 'fertilizer-industries',
    name: 'Fertilizer Industries',
    shortName: 'Fertilizer Industries',
    seoTitle: 'FRP Piping & Lining for Fertilizer Plants | USBG India',
    seoDescription:
      'Corrosion-resistant FRP piping, tank installation, rubber lining, and geomembrane systems for Indian fertilizer plants.',
    image: IMAGES.frpTanks,
    imageAlt: 'FRP chemical storage tanks inside a fertilizer processing containment area',
    overview:
      'Fertilizer manufacturing involves phosphoric acid, sulfuric acid, urea solutions, and abrasive slurry streams that steadily attack conventional metal equipment and concrete containment structures.',
    challenges: [
      'Acidic effluent channels and equalization tanks requiring continuous chemical barriers',
      'Corrosive storage vessels and transfer headers across high-humidity plant zones',
      'Large outdoor containment ponds demanding dependable seepage protection',
    ],
    solutions: [
      'FRP tank manufacturing coordination, installation, and on-site nozzle rehabilitation',
      'HDPE geomembrane sheet lining for lagoons and effluent trenches',
      'Rubber lining and AR brick lining for severe acid and abrasive vessels',
    ],
    relatedServiceSlugs: [
      'frp-tank-manufacturing-installation',
      'rubber-lining',
      'hdpe-membrane-sheet-application',
      'ar-brick-lining',
    ],
  },
  {
    slug: 'oil-and-gas',
    name: 'Oil & Gas',
    shortName: 'Oil & Gas',
    seoTitle: 'Composite Engineering for Oil & Gas Plants | USBG India',
    seoDescription:
      'FRP piping, HDPE utility lines, corrosion protection linings, and safety-grade FRP walkways for oil and gas facilities in India.',
    image: IMAGES.heroPiping,
    imageAlt: 'Oil and gas industrial corridor equipped with piping utilities designed to resist corrosion',
    overview:
      'Upstream, refining, and petrochemical utility circuits in India rely on composite piping for seawater cooling, produced water, fire-water headers, and effluent handling, alongside corrosion-resistant walkways.',
    challenges: [
      'High-salinity coastal exposure causing external pitting on painted steel racks and handrails',
      'Stringent permit-to-work and hot-work restrictions inside operating hydrocarbon zones',
      'Coordinated shutdown turnarounds needing reliable crew mobilization',
    ],
    solutions: [
      'Lightweight FRP/GRP and HDPE butt fusion piping runs installed cleanly with minimal hot work',
      'Non-conductive, anti-slip FRP grating and safety-yellow handrail walkways',
      'Shutdown-ready composite tank repair and protective lining execution',
    ],
    relatedServiceSlugs: [
      'frp-grp-pipeline-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-grating-installation',
      'plant-shutdown-maintenance',
    ],
  },
  {
    slug: 'power-plants',
    name: 'Power Plants',
    shortName: 'Power Plants',
    seoTitle: 'FRP Piping & Structural Services for Power Plants | USBG',
    seoDescription:
      'FRP/GRP cooling water lines, HDPE butt fusion, FGD linings, and non-conductive FRP fencing and handrails for power plants across India.',
    image: IMAGES.frpGrating,
    imageAlt: 'Non-conductive safety-yellow FRP walkway platform inside a power plant utility zone',
    overview:
      'Thermal and industrial captive power plants manage demineralized water, cooling towers, ash water, and flue gas scrubbing chemicals—alongside electrical switchyards requiring non-conductive structural barriers.',
    challenges: [
      'Corrosion across DM water storage, regeneration lines, and cooling tower basins',
      'Conductive hazards near transformers, cable trays, and electrical switchyards',
      'Abrasive ash-slurry and seawater circulation headers requiring durable pipe runs',
    ],
    solutions: [
      'FRP/GRP and HDPE butt fusion pipeline laying for utility and cooling loops',
      'FRP lining and rubber lining across basins, ducts, and chemical storage tanks',
      'FRP fencing, road dividers, grating, and handrail installations around electrical yards',
    ],
    relatedServiceSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-fencing-road-divider-installation',
      'frp-handrail-walkway-installation',
      'frp-lining-application',
    ],
  },
  {
    slug: 'water-wastewater-etp-stp',
    name: 'Water & Wastewater Treatment (ETP/STP)',
    shortName: 'Water & Wastewater (ETP/STP)',
    seoTitle: 'FRP Piping, Lining & Grating for ETP & STP | USBG India',
    seoDescription:
      'Complete FRP lining, HDPE geomembrane, thermoplastic piping, and FRP grating installations for ETP, STP, and ZLD plants across India.',
    image: IMAGES.frpGrating,
    imageAlt: 'FRP grating walkway spanning industrial wastewater clarification basins',
    overview:
      'Effluent and sewage treatment plants combine corrosive chemical dosing, damp vapor zones, concrete basins, and outdoor equalization lagoons—making composite piping, linings, and walkways ideal for long-term serviceability.',
    challenges: [
      'Chemical erosion of concrete equalization tanks, sumps, and neutralization pits',
      'Constant moisture accelerating rust on steel clarifier bridges and trench covers',
      'Seepage control requirements across ZLD ponds and sludge holding lagoons',
    ],
    solutions: [
      'HDPE geomembrane sheet lining and FRP tank/pit lining for reliable containment',
      'PVC/CPVC/UPVC dosing headers and HDPE/FRP effluent transmission lines',
      'FRP grating covers, clarifier walkways, and safety handrails designed to resist corrosion',
    ],
    relatedServiceSlugs: [
      'hdpe-membrane-sheet-application',
      'frp-lining-application',
      'pvc-cpvc-upvc-pipeline-jointing',
      'frp-grating-installation',
    ],
  },
  {
    slug: 'cement-plants',
    name: 'Cement Plants',
    shortName: 'Cement Plants',
    seoTitle: 'Composite Piping & Maintenance for Cement Plants | USBG',
    seoDescription:
      'HDPE pipelines, FRP grating, chemical-resistant utility repairs, and shutdown maintenance support for cement plants across India.',
    image: IMAGES.compositePiping,
    imageAlt: 'Heavy-duty HDPE pipeline butt fusion work serving industrial utility corridors',
    overview:
      'Cement manufacturing complexes rely on continuous water utilities, chemical admixtures, dust-suppression headers, and safe elevated walkways across sprawling quarry-to-kiln campuses.',
    challenges: [
      'Abrasive dust and industrial washdown degrading exposed painted walkways and guards',
      'Utility water and raw-water pipeline layouts spanning long undulating plant terrain',
      'Tight annual kiln shutdown schedules requiring rapid crew deployment',
    ],
    solutions: [
      'Flexible HDPE pipeline butt fusion and line laying across long utility corridors',
      'Low-maintenance FRP grating, handrails, fencing, and internal road dividers',
      'Scheduled shutdown mechanical and composite maintenance support',
    ],
    relatedServiceSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-fencing-road-divider-installation',
      'plant-shutdown-maintenance',
      'mechanical-maintenance-support',
    ],
  },
  {
    slug: 'steel-plants',
    name: 'Steel Plants',
    shortName: 'Steel Plants',
    seoTitle: 'Acid Pickling & FRP Solutions for Steel Plants | USBG',
    seoDescription:
      'AR brick lining, PPH piping, rubber lining, and FRP walkways for steel plant pickling lines and acid recovery units across India.',
    image: IMAGES.corrosionLining,
    imageAlt: 'Acid-resistant containment lining protecting structural concrete inside a steel processing plant',
    overview:
      'Integrated steel plants operate hydrochloric and sulfuric acid pickling lines, acid regeneration units, cooling circuits, and heavy-duty chemical floors exposed to severe thermal and corrosive loads.',
    challenges: [
      'Concentrated hot acids destroying concrete trenches around pickling baths',
      'Continuous fume exposure corroding steel gratings and access railings',
      'Abrasive process slurries and effluent headers needing reliable containment',
    ],
    solutions: [
      'AR brick lining over impervious membranes for pickling floors, trenches, and drains',
      'PPH and FRP/GRP piping systems for acid dosing, fume scrubbing, and transfer lines',
      'Rubber lining and FRP tank rehabilitation during planned turnaround windows',
    ],
    relatedServiceSlugs: [
      'ar-brick-lining',
      'pph-pipeline-jointing-installation',
      'rubber-lining',
      'frp-handrail-walkway-installation',
    ],
  },
  {
    slug: 'zinc-copper-smelters',
    name: 'Zinc & Copper Smelters',
    shortName: 'Zinc & Copper Smelters',
    seoTitle: 'Corrosion Protection for Zinc & Copper Smelters | USBG',
    seoDescription:
      'FRP lining, AR brick floors, rubber lining, and FRP grating installations for electrolytic zinc and copper smelters in India.',
    image: IMAGES.corrosionLining,
    imageAlt: 'Industrial chemical barrier lining inside a non-ferrous smelter containment basin',
    overview:
      'Non-ferrous metallurgical smelters handle sulfuric acid byproducts, electrolytic cellhouse mists, and acidic process liquors where structural protection and electrical safety are paramount.',
    challenges: [
      'Continuous acid mist accelerating metallic degradation inside electrolytic tankhouses',
      'Combined corrosion and high abrasion in leach tanks, settlers, and launders',
      'Electrical insulation demands along elevated operator inspection walkways',
    ],
    solutions: [
      'AR brick, FRP, and rubber linings protecting concrete floors, sumps, and steel vessels',
      'FRP/GRP and HDPE composite piping across acid and effluent circuits',
      'Non-conductive FRP grating decks, stair treads, and handrail assemblies',
    ],
    relatedServiceSlugs: [
      'rubber-lining',
      'ar-brick-lining',
      'frp-lining-application',
      'frp-grating-installation',
    ],
  },
  {
    slug: 'mining-mineral-processing',
    name: 'Mining & Mineral Processing',
    shortName: 'Mining & Mineral Processing',
    seoTitle: 'HDPE Piping & Lining for Mining Plants | USBG India',
    seoDescription:
      'HDPE butt fusion pipelines, geomembrane liners, rubber lining, and FRP structural access products for mining and mineral processing in India.',
    image: IMAGES.compositePiping,
    imageAlt: 'Large-diameter HDPE pipeline fusion assembly suited for mining water and slurry lines',
    overview:
      'Mining and beneficiation plants transport abrasive slurries, acidic leach liquors, and process water over long distances and store tailings inside engineered containment basins.',
    challenges: [
      'Long-distance slurry and raw-water pipelines crossing uneven terrain',
      'Abrasive wear inside thickeners, agitators, and transfer sumps',
      'Strict environmental containment requirements for tailings and leach ponds',
    ],
    solutions: [
      'Continuous HDPE butt fusion jointing and trench/surface line laying',
      'HDPE geomembrane sheet lining with dual-track seam welding for ponds and dykes',
      'Rubber lining and FRP tank rehabilitation to handle abrasive process media',
    ],
    relatedServiceSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'hdpe-membrane-sheet-application',
      'rubber-lining',
      'frp-tank-repair-rehabilitation',
    ],
  },
  {
    slug: 'pharmaceutical-industries',
    name: 'Pharmaceutical Industries',
    shortName: 'Pharmaceutical Industries',
    seoTitle: 'Composite Piping & Lining for Pharma Plants | USBG',
    seoDescription:
      'PPH, CPVC, FRP piping, acid-proof floors, and ETP tank linings for API and pharmaceutical manufacturing plants across India.',
    image: IMAGES.frpTanks,
    imageAlt: 'Clean industrial FRP chemical storage tanks serving pharmaceutical effluent and utilities',
    overview:
      'API and bulk-drug manufacturing sites require reliable corrosion protection across solvent-contaminated effluents, acidic mother liquors, scrubbers, and dedicated ETP/ZLD systems.',
    challenges: [
      'Diverse chemical streams requiring verified polymer and resin compatibility',
      'Strict containment expectations targeting leak-free operation for underground drains, trenches, and tank farms',
      'Tight housekeeping and safety discipline inside regulated manufacturing campuses',
    ],
    solutions: [
      'PPH, PVC/CPVC/UPVC, and FRP piping for dosing, scrubbing, and ETP networks',
      'FRP lining and AR brick lining for reactor room floors, drains, and equalization pits',
      'Custom FRP storage tank installation and timely local tank repair',
    ],
    relatedServiceSlugs: [
      'pph-pipeline-jointing-installation',
      'pvc-cpvc-upvc-pipeline-jointing',
      'frp-lining-application',
      'ar-brick-lining',
    ],
  },
  {
    slug: 'pulp-and-paper',
    name: 'Pulp & Paper',
    shortName: 'Pulp & Paper',
    seoTitle: 'FRP Tanks, Piping & Lining for Pulp & Paper | USBG India',
    seoDescription:
      'Corrosion-resistant FRP piping, tank rehabilitation, linings, and safety-yellow walkways for pulp and paper mills across India.',
    image: IMAGES.frpTanks,
    imageAlt: 'FRP storage vessels installed in a wet process chemical zone',
    overview:
      'Pulp bleaching, chemical recovery, and high-humidity wet-end zones create steady corrosive conditions for stock pipes, bleach chests, floors, and steel walkways.',
    challenges: [
      'Warm, humid bleach chemical environments corroding coated steel assets',
      'Periodic maintenance needs on FRP storage chests, hoods, and effluent trenches',
      'Slippery wet floors requiring durable, anti-slip raised platforms',
    ],
    solutions: [
      'FRP/GRP pipeline installation and FRP tank repair & rehabilitation',
      'FRP lining and HDPE geomembrane containment for mill effluent basins',
      'Anti-slip FRP grating walkways and handrails designed to resist corrosion',
    ],
    relatedServiceSlugs: [
      'frp-tank-repair-rehabilitation',
      'frp-grp-pipeline-installation',
      'frp-grating-installation',
      'frp-lining-application',
    ],
  },
  {
    slug: 'desalination',
    name: 'Desalination',
    shortName: 'Desalination',
    seoTitle: 'FRP & HDPE Piping for Desalination Plants | USBG India',
    seoDescription:
      'Seawater-resistant FRP/GRP piping, HDPE butt fusion lines, rubber-lined vessels, and coastal FRP structural products across India.',
    image: IMAGES.heroPiping,
    imageAlt: 'Large-diameter composite pipelines designed to resist corrosion serving coastal desalination facilities',
    overview:
      'Desalination plants continuously pump seawater, concentrated brine reject, and pretreatment chemicals—demanding non-metallic piping and structural solutions designed to resist chloride pitting.',
    challenges: [
      'Severe chloride corrosion attacking carbon and even certain stainless steel components',
      'Coastal salt-spray winds degrading painted handrails, fences, and steel platforms',
      'Large-diameter intake, brine reject, and RO chemical dosing headers',
    ],
    solutions: [
      'FRP/GRP and HDPE pipeline installation for seawater and brine service',
      'FRP lining, rubber lining, and PVC/CPVC dosing piping across pretreatment zones',
      'Salt-resistant FRP grating, walkways, handrails, and campus fencing',
    ],
    relatedServiceSlugs: [
      'frp-grp-pipeline-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-handrail-walkway-installation',
      'rubber-lining',
    ],
  },
  {
    slug: 'marine-and-offshore',
    name: 'Marine & Offshore',
    shortName: 'Marine & Offshore',
    seoTitle: 'Corrosion-Resistant FRP Solutions for Marine Sites | USBG',
    seoDescription:
      'Marine-grade FRP grating, handrails, fencing, and composite piping installations engineered for Indian ports and coastal plants.',
    image: IMAGES.frpGrating,
    imageAlt: 'Yellow FRP grating and handrail walkway designed to resist corrosion for coastal marine facilities',
    overview:
      'Ports, coastal tank terminals, jetties, and marine utility yards battle relentless salt-laden humidity that rapidly rusts structural steel accessways and painted pipelines.',
    challenges: [
      'Continuous salt spray accelerating structural corrosion and maintenance repainting',
      'Heavy-weight steel platforms straining jetty or dockside rigging operations',
      'Safe slip-resistant walkways required in wet tidal and washdown zones',
    ],
    solutions: [
      'Anti-slip FRP grating decks, stair treads, handrails, and perimeter fencing',
      'FRP/GRP and HDPE coastal utility pipelines designed to resist corrosion',
      'Protective composite linings and targeted on-site maintenance support',
    ],
    relatedServiceSlugs: [
      'frp-grating-installation',
      'frp-handrail-walkway-installation',
      'frp-fencing-road-divider-installation',
      'frp-grp-pipeline-installation',
    ],
  },
  {
    slug: 'electroplating',
    name: 'Electroplating',
    shortName: 'Electroplating',
    seoTitle: 'PVC, PPH & FRP Lining for Electroplating Units | USBG',
    seoDescription:
      'PVC lining, PPH piping, FRP acid floors, and non-conductive FRP grating for electroplating and anodizing plants in India.',
    image: IMAGES.corrosionLining,
    imageAlt: 'Chemical containment floor and trench prepared for electroplating corrosion protection',
    overview:
      'Electroplating, galvanizing, and anodizing facilities operate concentrated acid, chrome, zinc, and caustic baths that demand chemically tight tanks, spill floors, fume ducting, and safe wet walkways.',
    challenges: [
      'Spills and drag-out drips steadily attacking bare concrete plating floors',
      'Small-bore chemical transfer and fume scrubber piping exposed to aggressive vapors',
      'Wet floor conductivity and slipping risks along bath inspection aisles',
    ],
    solutions: [
      'PVC lining, FRP lining, and AR brick lining for baths, pits, and process floors',
      'PPH and PVC/CPVC piping runs for dosing, circulation, and scrubber loops',
      'Non-conductive, anti-slip FRP grating platforms along plating tank rows',
    ],
    relatedServiceSlugs: [
      'pvc-lining',
      'pph-pipeline-jointing-installation',
      'frp-lining-application',
      'frp-grating-installation',
    ],
  },
  {
    slug: 'textile',
    name: 'Textile',
    shortName: 'Textile',
    seoTitle: 'ETP Lining & Composite Piping for Textile Mills | USBG',
    seoDescription:
      'FRP/HDPE lining, ETP geomembrane ponds, chemical dosing piping, and FRP grating installations for textile dyeing and processing units.',
    image: IMAGES.frpGrating,
    imageAlt: 'FRP grating walkway spanning effluent treatment tanks serving textile wet processing',
    overview:
      'Textile wet-processing, dyeing, and ZLD effluent centers manage alkaline bleaching washes, acid neutralizers, hot dye liquors, and large-volume equalization basins requiring dependable containment.',
    challenges: [
      'High-volume dye-house effluent requiring concrete tank protection targeting leak-free containment',
      'Frequent piping wear across chemical dosing, softener, and RO/ZLD circuits',
      'Corrosive damp environments degrading painted walkways above treatment tanks',
    ],
    solutions: [
      'HDPE geomembrane sheet lining and FRP lining for ETP/ZLD basins and sumps',
      'PVC/CPVC, PPH, and HDPE piping for chemical dosing and effluent headers',
      'FRP tanks, grating decks, and safety handrails across treatment yards',
    ],
    relatedServiceSlugs: [
      'hdpe-membrane-sheet-application',
      'frp-lining-application',
      'pvc-cpvc-upvc-pipeline-jointing',
      'frp-grating-installation',
    ],
  },
  {
    slug: 'food-and-beverage',
    name: 'Food & Beverage',
    shortName: 'Food & Beverage',
    seoTitle: 'Utility Piping & ETP Lining for Food Plants | USBG India',
    seoDescription:
      'Corrosion-resistant utility piping, ETP tank linings, and anti-slip FRP trench covers for food and beverage facilities in India.',
    image: IMAGES.compositePiping,
    imageAlt: 'Clean industrial utility piping and thermoplastic distribution racks',
    overview:
      'Food, dairy, sugar, and beverage facilities operate intensive CIP washdowns, effluent treatment plants, and water utility lines where durable drains, tanks, and clean utilities designed to resist corrosion matter.',
    challenges: [
      'Frequent acidic/caustic CIP effluent eroding concrete drains and sumps',
      'Wet washdown corridors needing non-rusting, slip-resistant trench grating',
      'Utility water and RO/ETP distribution requiring low-maintenance non-metallic piping',
    ],
    solutions: [
      'PVC/CPVC/UPVC and HDPE utility pipelines for water and effluent handling',
      'FRP lining and geomembrane containment for plant ETP equalization tanks',
      'Easy-to-clean FRP grating trench covers and composite access walkways',
    ],
    relatedServiceSlugs: [
      'pvc-cpvc-upvc-pipeline-jointing',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-lining-application',
      'frp-grating-installation',
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
