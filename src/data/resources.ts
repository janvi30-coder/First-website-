import { IMAGES } from './company';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ResourceArticle {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  publishedDate: string;
  readTime: string;
  author: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  sections: ArticleSection[];
  relatedServiceSlugs: string[];
}

export const RESOURCES: ResourceArticle[] = [
  {
    slug: 'frp-vs-steel-for-chemical-piping',
    title: 'FRP vs Steel for Chemical Piping: Practical Engineering Guide',
    shortTitle: 'FRP vs Steel for Chemical Piping',
    category: 'Composite Piping',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'FRP vs Steel for Chemical Piping | Industrial Guide',
    seoDescription:
      'Compare FRP/GRP and carbon or stainless steel piping on corrosion resistance, weight, installation speed, thermal limits, and lifecycle maintenance.',
    image: IMAGES.compositePiping,
    imageAlt: 'Industrial FRP composite piping installed alongside metallic structural pipe racks',
    excerpt:
      'How process engineers weigh corrosion resistance, installation weight, thermal limits, and total lifecycle cost when choosing between FRP/GRP and metallic piping.',
    sections: [
      {
        heading: 'Why Material Selection Matters in Corrosive Plants',
        paragraphs: [
          'Process piping represents a major capital asset inside chemical, fertilizer, desalination, and effluent treatment facilities. When carbon steel or even certain stainless alloys carry acids, chlorides, caustic streams, or salty cooling water, internal pitting and external atmospheric rust shorten replacement cycles and drive unplanned outages.',
          'Fiberglass Reinforced Plastic (FRP) and Glass Reinforced Plastic (GRP) composite pipelines solve many of those failure modes by replacing reactive metal walls with tailored thermoset resin matrices reinforced by continuous glass fibers. Yet steel remains superior in specific high-temperature, high-impact, or fire-exposed services. Evaluating both objectively leads to safer, lower-maintenance plants.',
        ],
      },
      {
        heading: 'Corrosion Resistance and Resin Selection',
        paragraphs: [
          'Bare carbon steel requires protective internal linings or exterior paint systems that degrade if scratched or exposed to chemical seepage. Stainless steel grades improve resistance to many media, yet chloride stress-corrosion cracking and localized pitting remain frequent headaches in coastal desalination and bleach plants.',
          'FRP piping does not rely on a thin external paint film to avoid rust. Instead, its internal resin-rich corrosion barrier directly faces the process fluid. Choosing an appropriate resin system—matched carefully to fluid concentration, pH, and temperature—delivers broad chemical resistance against hydrochloric acid, sulfuric acid, sodium hypochlorite, brines, and industrial effluents.',
        ],
        bullets: [
          'Always verify fluid composition, trace solvents, and peak upset temperatures before approving a resin grade.',
          'Remember that FRP external surfaces also resist salt spray and acidic fumes without recurring repainting.',
          'For strong oxidizing solvents or steam lines beyond polymer limits, metallic or specialized lined systems remain necessary.',
        ],
      },
      {
        heading: 'Weight, Rigging, and Installation Efficiency',
        paragraphs: [
          'FRP pipe spools weigh a fraction of equivalent-diameter carbon steel pipes. Inside crowded operating plants, rooftop chemical yards, or elevated pipe bridges, reduced weight lowers crane sizing demands and eases manual positioning with padded slings.',
          'Another practical advantage lies in field jointing inside restricted corridors. Where hot-work permits for steel welding delay execution near active chemical tanks, FRP butt-and-strap lamination or flanged assembly can often proceed with localized dust control and controlled ventilation—supporting tighter plant turnaround schedules.',
        ],
      },
      {
        heading: 'Supports, Thermal Expansion, and Mechanical Care',
        paragraphs: [
          'Installing FRP piping like steel is one of the most common field mistakes. Composite pipes require wider cradle or saddle supports rather than sharp steel edges that induce localized crushing. Guides must allow smooth axial thermal movement while restraining lateral sway.',
          'Flange bolting also requires disciplined torque sequencing and compatible elastomeric gaskets so bolt loads seal evenly without cracking composite stub faces. During lifting, operators must use wide nylon slings and avoid dropping tools onto unpressurized shells.',
        ],
      },
      {
        heading: 'Total Lifecycle Cost Perspective',
        paragraphs: [
          'While basic carbon steel may appear less expensive at initial purchase, lifecycle evaluations should account for periodic repainting, external rust remediation, internal lining renewals, shutdown downtime, and pump energy losses. FRP’s smooth inner bore helps limit scaling and friction buildup across long water and effluent lines.',
          'Working alongside a single-source composite piping contractor ensures isometric routing, support spacing, jointing technique, and hydrotest procedures are aligned right from project kick-off—maximizing the chance of dependable, long-term service.',
        ],
      },
    ],
    relatedServiceSlugs: ['frp-grp-pipeline-installation', 'industrial-piping-fabrication-erection'],
  },
  {
    slug: 'how-hdpe-butt-fusion-jointing-works',
    title: 'How HDPE Butt Fusion Jointing Works: Step-by-Step Field Guide',
    shortTitle: 'How HDPE Butt Fusion Jointing Works',
    category: 'Composite Piping',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'How HDPE Butt Fusion Jointing Works | Field Guide',
    seoDescription:
      'Step-by-step overview of hydraulic HDPE butt fusion jointing: alignment, facing, heating, soaking, fusion pressure, cooling, and field bead inspection.',
    image: IMAGES.heroPiping,
    imageAlt: 'Industrial HDPE and composite pipelines aligned along an organized process corridor',
    excerpt:
      'Inside the five controlled stages of hydraulic HDPE butt fusion—and the common site mistakes that compromise fusion bead integrity.',
    sections: [
      {
        heading: 'What Makes Butt Fusion Reliable',
        paragraphs: [
          'High-Density Polyethylene (HDPE) pipelines are valued across effluent treatment, raw water transmission, mining slurries, and chemical utility lines because they resist corrosion and flex slightly with soil movement. Unlike bolted or gasketed pipe systems, butt fusion melts both pipe ends together under controlled heat and hydraulic pressure.',
          'When executed accurately with matching pipe grades and calibrated equipment, the resulting monolithic joint is designed to carry axial and pressure loads reliably without introducing internal leak paths or rubber gaskets that wear out over time.',
        ],
      },
      {
        heading: 'Stage 1: Alignment and Clamping',
        paragraphs: [
          'Before any heating begins, both pipes must be supported level on roller stands so drag forces stay low and uniform. Clamping the pipe squarely inside the hydraulic fusion machine jaws ensures coaxial alignment. Technicians check for hi-lo mismatch around the circumference; excessive wall offset weakens the finished weld.',
        ],
      },
      {
        heading: 'Stage 2: Facing and Surface Cleaning',
        paragraphs: [
          'A motorized planer tool trims both pipe ends simultaneously until continuous, even shavings appear on each side. Facing removes oxidized outer polymer layers and helps produce parallel flat faces. Afterward, clean lint-free cloths wipe away dust or moisture—hands should never touch freshly faced ends because skin oils disrupt molecular fusion.',
        ],
      },
      {
        heading: 'Stage 3: Heating Plate Application and Soak',
        paragraphs: [
          'The calibrated heating plate is inserted cleanly between the faced pipe ends. Operators first bring the pipes gently against the plate at initial bead-up pressure until a uniform melt bead wraps around the entire circumference. Pressure then drops to heat-soak pressure so thermal energy penetrates evenly into the pipe wall without squeezing molten material out prematurely.',
        ],
      },
      {
        heading: 'Stage 4: Rapid Changeover and Cooling Under Pressure',
        paragraphs: [
          'At the end of the soak period, jaws open swiftly, the heater plate withdraws cleanly without scraping molten plastic, and the pipe ends join immediately at specified fusion pressure. Keeping the joint locked inside the machine throughout the full cooling duration is essential. Hurrying this step to move on to the next joint introduces internal voids and lowers joint toughness.',
        ],
      },
      {
        heading: 'Stage 5: Visual Inspection and Traceability',
        paragraphs: [
          'Once cooled, technicians inspect the dual rolled beads all around the pipe for smooth symmetry, even width, clean crease depth, and zero contamination. Recording machine settings, joint numbers, ambient conditions, and operator initials inside a joint log makes subsequent hydrostatic test checks and handover documentation clear for client QA engineers.',
        ],
        bullets: [
          'Use temporary welding shelters or wind screens during rain, dust storms, or strong crosswinds.',
          'Verify pipe SDR/wall thickness ratings match before fusing two pipes together.',
          'Never use forced water cooling to speed up cycle times unless specifically engineered and approved.',
        ],
      },
    ],
    relatedServiceSlugs: ['hdpe-pipeline-butt-fusion-jointing', 'hdpe-membrane-sheet-application'],
  },
  {
    slug: 'choosing-the-right-lining-for-acid-storage-tanks',
    title: 'Choosing the Right Lining for Acid Storage Tanks and Pits',
    shortTitle: 'Choosing Acid Storage Tank Linings',
    category: 'Corrosion Protection',
    publishedDate: 'March 2026',
    readTime: '7 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'Choosing Acid Tank Linings: FRP vs Rubber vs AR Brick',
    seoDescription:
      'Practical comparison of FRP lining, HDPE geomembrane, PVC lining, rubber lining, and AR brick lining for industrial acid tanks, sumps, and ETP floors.',
    image: IMAGES.corrosionLining,
    imageAlt: 'Corrosion-resistant protective lining application inside an industrial chemical containment tank',
    excerpt:
      'Comparing FRP, HDPE geomembrane, PVC, rubber, and AR brick lining systems against chemical duty, temperature, abrasion, and substrate type.',
    sections: [
      {
        heading: 'No Single Lining Fits Every Acid Duty',
        paragraphs: [
          'Selecting corrosion protection for concrete (RCC) sumps, chemical trenches, or mild steel storage tanks begins with four operational facts: exact chemical composition and concentration, peak and upset operating temperatures, mechanical wear or abrasion, and substrate condition. Over-looking any one factor invites premature blistering, cracking, or seepage.',
        ],
      },
      {
        heading: 'FRP Lining: Versatile Seamless Barrier',
        paragraphs: [
          'Fiberglass Reinforced Plastic (FRP) lining bonds directly to properly prepared steel and concrete substrates. Using multi-ply glass mats saturated in compatible thermoset resins (such as isophthalic, vinyl ester, or bisphenol systems specified by engineers), FRP forms a monolithic seamless coat that adapts smoothly around corners, baffle walls, and nozzle necks.',
          'FRP lining is frequently selected for ETP equalization tanks, acid/alkali bund walls, cooling basins, and moderate-duty chemical storage tanks where seamless liquid-tight protection is needed without heavy brick dead-load.',
        ],
      },
      {
        heading: 'HDPE Geomembrane & PVC Sheet Linings',
        paragraphs: [
          'For expansive outdoor effluent ponds, ZLD lagoons, and large containment dykes, HDPE geomembrane sheets offer faster deployment and reliable thermally welded dual-track seams. PVC lining serves well inside rectangular electroplating baths, anodizing tanks, scrubbers, and moderate-temperature acid pits where hot-air welding and straightforward local patching are valued.',
        ],
      },
      {
        heading: 'Rubber Lining: Corrosion Plus Abrasion Defense',
        paragraphs: [
          'Where steel vessels handle acidic slurries, agitators, or suspended solids—common in zinc/copper smelters, mining beneficiation, and phosphoric acid circuits—elastomeric rubber lining absorbs impact while shielding the steel shell. Thorough abrasive blasting and strict humidity/dew-point control are crucial prior to priming.',
        ],
      },
      {
        heading: 'AR (Acid Resistant) Brick Lining: Severe Thermal & Mechanical Shield',
        paragraphs: [
          'When concentrated acids meet elevated temperatures, fork-truck traffic, or heavy thermal cycling—such as steel pickling floors, fertilizer trenches, and chemical reactor rooms—no thin coating alone holds up reliably. AR brick or tile lining laid over an impervious barrier membrane protects the underlying seal from impact, abrasion, and heat.',
        ],
        bullets: [
          'Surface preparation (moisture control on concrete, blast profile on steel) governs lining bond life more than thickness alone.',
          'Rounded corner coving removes sharp stress points before applying FRP or sheet membranes.',
          'Always verify chemical compatibility charts for trace impurities and cleaning/CIP chemicals.',
        ],
      },
    ],
    relatedServiceSlugs: [
      'frp-lining-application',
      'ar-brick-lining',
      'rubber-lining',
      'hdpe-membrane-sheet-application',
    ],
  },
  {
    slug: 'what-to-plan-before-a-plant-shutdown',
    title: 'What to Plan Before a Plant Shutdown for Composite Work',
    shortTitle: 'Planning Before a Plant Shutdown',
    category: 'Industrial Maintenance',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'Plant Shutdown Planning for Composite & Lining Work',
    seoDescription:
      'Checklist for preparing industrial plants before shutdowns covering FRP piping tie-ins, tank repairs, confined-space permits, staging, and curing windows.',
    image: IMAGES.teamSafety,
    imageAlt: 'Industrial engineers reviewing shutdown scope drawings inside a plant corridor',
    excerpt:
      'Key preparation checkpoints—from gas-free vessel clearance to curing time realism—that help turnaround teams keep composite piping and lining jobs on schedule.',
    sections: [
      {
        heading: 'Why Pre-Shutdown Planning Protects Your Restart Date',
        paragraphs: [
          'Every hour of unplanned delay during an industrial turnaround carries steep production costs. Composite engineering work—such as FRP tank repairs, internal relining, HDPE/FRP line tie-ins, and grating replacements—often runs on the critical path alongside mechanical and electrical trades. Clear readiness before day one eliminates waiting time and rework.',
        ],
      },
      {
        heading: '1. Complete Walkdowns and Prefab Early',
        paragraphs: [
          'Bring the composite contractor inside well ahead of shutdown isolation to photograph access constraints, verify tie-in flange sizes, and check support clearances. Whenever space allows, prefabricating FRP, PPH, or HDPE spool sub-assemblies in a laydown yard slashes in-plant crane time once the unit shuts down.',
        ],
      },
      {
        heading: '2. Vessel Isolation, Cleaning, and Gas-Free Clearance',
        paragraphs: [
          'For internal FRP tank repairs, rubber lining, or concrete sump relining, contractors cannot begin until assets are fully drained, flushed, neutralized, positively isolated (blinded), and certified gas-free. Confirming access manways, lighting power, and exhaust blower positions before crews arrive saves an entire shift.',
        ],
      },
      {
        heading: '3. Respect Substrate Dryness and Resin Curing Times',
        paragraphs: [
          'One frequent shutdown friction point is underestimating drying and cure intervals. Concrete basins hold deep moisture after pressure washing, and thermoset resins require defined ambient cure periods before immersion or hydrostatic testing. Building realistic drying, lamination, cure, and inspection hold-points into the master schedule prevents rushed defects.',
        ],
      },
      {
        heading: '4. Trade Sequencing Around Hot Work and Dust',
        paragraphs: [
          'Grinding FRP laminates generates fine dust, while resin primers and solvent cements release flammable vapors. Sequencing nearby steel welding, sandblasting, and electrical testing away from active lamination bays keeps both teams safe and protects fresh lining finishes from spark damage or stray debris.',
        ],
        bullets: [
          'Assign dedicated material staging areas sheltered from rain, sun, and forklift traffic.',
          'Hold a joint daily shift-handover briefing reviewing permit status, punch points, and next-shift priorities.',
          'Align QA hold points (spark testing, Barcol checks, hydrotesting) cleanly ahead of box-up.',
        ],
      },
    ],
    relatedServiceSlugs: [
      'plant-shutdown-maintenance',
      'frp-tank-repair-rehabilitation',
      'industrial-piping-fabrication-erection',
    ],
  },
  {
    slug: 'frp-grating-vs-galvanized-steel-grating',
    title: 'FRP Grating vs Galvanized Steel Grating in Corrosive Zones',
    shortTitle: 'FRP vs Steel Grating Comparison',
    category: 'FRP Structural Products',
    publishedDate: 'March 2026',
    readTime: '5 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'FRP Grating vs Galvanized Steel Grating | Plant Guide',
    seoDescription:
      'Compare FRP molded grating and galvanized steel grating on corrosion resistance, slip safety, electrical insulation, installation weight, and upkeep.',
    image: IMAGES.frpGrating,
    imageAlt: 'Safety-yellow FRP molded grating walkway above industrial water treatment basins',
    excerpt:
      'Where fiberglass grating outperforms traditional steel platforms—and the installation details that keep walkways safe and rigid.',
    sections: [
      {
        heading: 'Hidden Corrosion Risks on Plant Walkways',
        paragraphs: [
          'Walkways, trench covers, and stair platforms above ETP clarifiers, cooling towers, electroplating bays, and coastal chemical dykes look solid from the top long after zinc coatings corrode away underneath. Replacing rusted panels repeatedly pulls maintenance budgets away from core plant equipment.',
        ],
      },
      {
        heading: 'Corrosion Resistance and Chemical Exposure',
        paragraphs: [
          'Galvanized steel performs well in dry indoor warehouses, yet acidic vapors, sodium hypochlorite splashes, and humid salt spray eventually strip protective zinc layers. Molded and pultruded FRP grating resists chemical attack throughout its cross-section rather than relying solely on a thin surface coating.',
        ],
      },
      {
        heading: 'Safety Advantages: Anti-Slip & Non-Conductive',
        paragraphs: [
          'Industrial FRP grating can be specified with gritted or meniscus surfaces designed to maintain traction when wet with wash water or process chemicals. In addition, FRP is electrically non-conductive—making it a practical choice near substations, transformer yards, electrolytic smelter tankhouses, and wet pumping stations.',
        ],
      },
      {
        heading: 'Installation Details That Matter',
        paragraphs: [
          'Proper FRP grating performance depends on matching bearing bar direction directly across supporting beam spans, anchoring panels firmly with stainless steel hold-down clips (M, C, or J clips), and sealing every field-cut edge with compatible resin so moisture cannot wick into exposed glass fibers.',
        ],
        bullets: [
          'Always verify load-span tables supplied by the grating manufacturer for heavy pedestrian or trolley routes.',
          'Pair elevated FRP grating walkways with matching pultruded handrails and kickplates.',
          'Use dust extraction and PPE whenever cutting fiberglass panels on site.',
        ],
      },
    ],
    relatedServiceSlugs: [
      'frp-grating-installation',
      'frp-handrail-walkway-installation',
      'frp-fencing-road-divider-installation',
    ],
  },
  {
    slug: 'pph-vs-pvc-cpvc-industrial-piping-guide',
    title: 'PPH vs PVC vs CPVC: Selecting Thermoplastic Piping for Industry',
    shortTitle: 'PPH vs PVC vs CPVC Piping Guide',
    category: 'Composite Piping',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    author: 'USBG Composite Solutions Engineering Team',
    seoTitle: 'PPH vs PVC vs CPVC Industrial Piping Guide | USBG',
    seoDescription:
      'Compare PPH, PVC, CPVC, and UPVC industrial piping for temperature limits, chemical compatibility, jointing methods, and plant support spacing.',
    image: IMAGES.compositePiping,
    imageAlt: 'Industrial thermoplastic piping corridor engineered for chemical transfer',
    excerpt:
      'Understanding temperature margins, chemical behavior, and jointing methods across PPH, PVC, CPVC, and UPVC process lines.',
    sections: [
      {
        heading: 'Choosing Among Common Industrial Thermoplastics',
        paragraphs: [
          'Non-metallic thermoplastic pipelines offer practical, lightweight corrosion protection for dosing loops, scrubbers, water treatment skids, and pickling baths. While PVC, CPVC, UPVC, and PPH look similar from a distance, their thermal ratings, stiffness, and jointing techniques differ significantly.',
        ],
      },
      {
        heading: 'UPVC / Industrial PVC',
        paragraphs: [
          'Industrial PVC/UPVC excels in ambient-temperature raw water, RO/DM distribution, cooling headers, and many dilute-to-moderate inorganic acids and alkalis. Solvent-cemented socket joints install quickly without hot-work permits, keeping capital cost low for utility headers.',
        ],
      },
      {
        heading: 'CPVC (Chlorinated PVC)',
        paragraphs: [
          'CPVC modifies the polymer structure with additional chlorine, raising its upper temperature tolerance above standard PVC while retaining straightforward solvent-cement jointing (using dedicated CPVC primer and cement—never standard PVC glue). It is widely chosen for hot chemical dosing, condensate recovery utilities, and warm scrubber loops.',
        ],
      },
      {
        heading: 'PPH (Polypropylene Homopolymer)',
        paragraphs: [
          'PPH brings strong chemical resistance against aggressive acids, plating solutions, and pickling liquors alongside higher stiffness and good fatigue behavior. Rather than solvent cement, PPH is joined via thermal butt fusion or socket fusion—creating continuous homogeneous joints free of adhesive attack paths.',
        ],
      },
      {
        heading: 'Thermal Expansion and Support Spacing',
        paragraphs: [
          'Every thermoplastic expands noticeably more than steel as fluid or ambient temperatures rise. Disciplined routing therefore includes expansion loops or offsets, sliding guided clamps rather than rigid tight grips, and cushioned pipe supports spaced appropriately for the fluid weight and maximum line temperature.',
        ],
        bullets: [
          'Never mix PVC and CPVC solvent cements during field installation.',
          'Respect adhesive curing times on PVC/CPVC lines before running hydrotests.',
          'Confirm fluid compatibility against trace solvents, which can soften certain thermoplastics rapidly.',
        ],
      },
    ],
    relatedServiceSlugs: [
      'pph-pipeline-jointing-installation',
      'pvc-cpvc-upvc-pipeline-jointing',
      'hdpe-pipeline-butt-fusion-jointing',
    ],
  },
];

export function getResourceBySlug(slug: string): ResourceArticle | undefined {
  return RESOURCES.find((r) => r.slug === slug);
}
