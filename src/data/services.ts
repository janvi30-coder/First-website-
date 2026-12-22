import { IMAGES } from './company';

export type ServiceCategoryKey = 'composite-piping' | 'corrosion-protection' | 'industrial-maintenance' | 'frp-structural';

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  caption: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  shortName: string;
  category: ServiceCategoryKey;
  categoryLabel: string;
  categoryCode: 'A' | 'B' | 'C' | 'D';
  hasDetailedProfile: boolean;
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  overview: string;
  description: string[];
  scopeOfWork?: string[];
  keyFeatures?: string[];
  processSteps?: ProcessStep[];
  qualityAssurance?: string[];
  safetyEnvironment?: string[];
  applications?: string[];
  faqs?: ServiceFaq[];
  relatedSlugs: string[];
}

export interface ServiceCategory {
  key: ServiceCategoryKey;
  code: 'A' | 'B' | 'C' | 'D';
  name: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: 'composite-piping',
    code: 'A',
    name: 'Composite Piping',
    shortDescription:
      'FRP/GRP, HDPE butt fusion, PPH, and PVC/CPVC/UPVC pipeline installation, fabrication, and erection across industrial corridors.',
    image: IMAGES.compositePiping,
    imageAlt: 'HDPE pipeline butt fusion jointing and FRP piping rack inside an industrial chemical plant',
  },
  {
    key: 'corrosion-protection',
    code: 'B',
    name: 'Corrosion Protection',
    shortDescription:
      'Protective linings for storage tanks, trenches, and process vessels including FRP, HDPE geomembrane, PVC, AR brick, and rubber lining.',
    image: IMAGES.corrosionLining,
    imageAlt: 'Corrosion-resistant FRP resin lining and geomembrane sheeting inside an industrial containment basin',
  },
  {
    key: 'industrial-maintenance',
    code: 'C',
    name: 'Industrial Maintenance',
    shortDescription:
      'FRP tank installation, tank rehabilitation, composite equipment repairs, shutdown execution, and mechanical maintenance support.',
    image: IMAGES.frpTanks,
    imageAlt: 'Cylindrical FRP chemical storage tanks installed inside a concrete secondary containment dyke',
  },
  {
    key: 'frp-structural',
    code: 'D',
    name: 'FRP Structural Products',
    shortDescription:
      'Lightweight, corrosion-resistant FRP grating, handrails, walkways, fencing, and road divider installations built for harsh plant zones.',
    image: IMAGES.frpGrating,
    imageAlt: 'Safety-yellow FRP molded grating walkway and handrail platform above water treatment basins',
  },
];

export const SERVICES: ServiceItem[] = [
  // ================= A. COMPOSITE PIPING =================
  {
    slug: 'frp-grp-pipeline-installation',
    name: 'FRP / GRP Pipeline Installation & Laying',
    shortName: 'FRP / GRP Pipeline Installation',
    category: 'composite-piping',
    categoryLabel: 'Composite Piping',
    categoryCode: 'A',
    hasDetailedProfile: true,
    image: IMAGES.compositePiping,
    imageAlt: 'Industrial FRP and GRP composite pipelines aligned on steel pipe rack supports',
    seoTitle: 'FRP / GRP Pipeline Installation India | USBG Composite',
    seoDescription:
      'PAN India FRP and GRP pipeline installation and laying contractor for chemical, power, desalination, and ETP plants. Request a quote from USBG Composite.',
    primaryKeyword: 'FRP pipeline installation contractor India',
    overview:
      'USBG Composite Solutions executes FRP and GRP pipeline installation and laying for corrosive process fluids, cooling water, effluent lines, and utility networks across industrial facilities in India.',
    description: [
      'Fiberglass Reinforced Plastic (FRP) and Glass Reinforced Plastic (GRP) pipelines combine high strength-to-weight performance with broad resistance to acidic, alkaline, and saline media. They are engineered as an alternative to lined carbon steel or exotic alloys where external and internal corrosion routinely shorten service intervals.',
      'Our site teams handle both above-ground pipe rack erection and underground trench laying. From handling and stringing through butt-and-strap lamination, flange alignment, and support placement, execution follows project-approved isometric drawings and site quality plans. Systems are designed for long service life and dependable joint integrity when operated within rated pressure and temperature limits.',
    ],
    scopeOfWork: [
      'Unloading, visual inspection, and staging of FRP/GRP pipes, elbows, tees, and flanged spools',
      'Pipe rack erection, bracket alignment, sliding/guide support installation, and anchor fixing',
      'Underground trench bedding verification, lowering, backfilling coordination, and thrust block interface',
      'Butt-and-strap laminated jointing, bell-and-spigot assembly, and adhesive bonded joints',
      'Flange bolting with specified gaskets, torque sequencing, and tie-in to valves or storage tanks',
      'Hydrostatic pressure testing support, flushing assistance, and final handover documentation',
    ],
    keyFeatures: [
      'Composite matrix designed to resist corrosion in aggressive chemical and saline services',
      'Lightweight pipe spools that ease rigging inside congested operating plants',
      'Smooth internal bore designed to reduce friction losses and scaling buildup',
      'Adaptable jointing methods for straight runs, elevated racks, and confined trenches',
      'Execution capability during both greenfield construction and scheduled plant shutdowns',
    ],
    processSteps: [
      { step: '01', title: 'Site Survey & Material Check', caption: 'Verify routing, elevations, support spans, and incoming spool condition against drawings.' },
      { step: '02', title: 'Rigging & Fit-Up', caption: 'Position pipe lengths on padded slings and align ends accurately without inducing bending stress.' },
      { step: '03', title: 'Jointing & Lamination', caption: 'Execute surface grinding, resin-glass lamination or mechanical jointing under controlled conditions.' },
      { step: '04', title: 'Curing & Visual Check', caption: 'Allow complete cure per resin specification and inspect laminate uniformity and dimensions.' },
      { step: '05', title: 'Testing & Handover', caption: 'Support line hydrotesting, punch-list closure, and as-built redline documentation.' },
    ],
    qualityAssurance: [
      'Incoming inspection of pipe resin system, liner surface, wall thickness, and flanged faces',
      'Moisture, temperature, and cleanliness checks prior to jointing or field lamination',
      'Barcol hardness and visual laminate checks where specified by project quality plans',
      'Controlled bolt-torquing practices on FRP flanges to prevent local stress cracking',
      'Note: Specific standards referenced in the company brochure (such as ASTM D2996, D3517, D3262, AWWA C950) are subject to verification per tender.',
    ],
    safetyEnvironment: [
      'Permit-to-work authorization, daily toolbox talks, and task-specific PPE including respirators during grinding and resin handling',
      'Local dust extraction and controlled ventilation inside pipe trenches or enclosed galleries',
      'Safe rigging plans and exclusion zones for overhead pipe rack erection',
      'Proper containment and disposal of resin containers, cured trimmings, and empty packaging',
    ],
    applications: [
      'Chemical & Petrochemical Plants',
      'Desalination & Seawater Intake Lines',
      'Water & Wastewater Treatment (ETP/STP)',
      'Power Plants & Flue Gas Desulfurization Utilities',
      'Fertilizer & Acid Transfer Networks',
      'Mining & Mineral Processing Slurry Utilities',
    ],
    faqs: [
      {
        question: 'Can USBG install FRP/GRP pipelines inside an operating plant?',
        answer: 'Yes. Our field crews are structured to execute tie-ins and line replacements in both live plant corridors and scheduled shutdown windows, following plant permit-to-work protocols.',
      },
      {
        question: 'What jointing methods are used during FRP pipeline installation?',
        answer: 'Depending on the pipe design and site drawing, installation typically uses butt-and-strap field lamination, bell-and-spigot joints, or flanged bolted connections with compatible gaskets.',
      },
      {
        question: 'How should FRP pipes be supported on elevated racks?',
        answer: 'FRP pipes require wider saddle or cradle contact areas, proper guide spacing, and controlled restraint at anchors so thermal expansion and dead weight do not create localized stress.',
      },
      {
        question: 'Do you execute FRP piping projects outside Maharashtra?',
        answer: 'Yes. From our Bhiwandi, Mumbai head office and 14 corporate office locations, we mobilize crews across India based on project requirements.',
      },
    ],
    relatedSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'pph-pipeline-jointing-installation',
      'industrial-piping-fabrication-erection',
      'frp-lining-application',
    ],
  },
  {
    slug: 'hdpe-pipeline-butt-fusion-jointing',
    name: 'HDPE Pipeline Butt Fusion Jointing & Line Laying',
    shortName: 'HDPE Butt Fusion Jointing',
    category: 'composite-piping',
    categoryLabel: 'Composite Piping',
    categoryCode: 'A',
    hasDetailedProfile: true,
    image: IMAGES.compositePiping,
    imageAlt: 'Technicians operating a hydraulic HDPE butt fusion jointing machine on large industrial pipe',
    seoTitle: 'HDPE Butt Fusion Jointing Contractor India | USBG',
    seoDescription:
      'Precision HDPE pipeline butt fusion jointing and line laying services across India for ETP, chemical, water, and mining lines. Get a quote from USBG.',
    primaryKeyword: 'HDPE butt fusion jointing contractor India',
    overview:
      'Professional hydraulic HDPE butt fusion jointing, electrofusion interface, and trench or rack line laying for industrial effluent, process water, raw water, and slurry transport systems across India.',
    description: [
      'High-Density Polyethylene (HDPE) pipelines offer flexibility, toughness, and broad chemical resistance for buried and above-ground industrial services. Proper fusion quality determines long-term line performance, making disciplined machine alignment, facing, heating, and cooling control essential.',
      'USBG Composite Solutions deploys experienced fusion technicians with hydraulic butt fusion machines to fabricate continuous monolithic pipe strings designed for long service life and targets leak-free operation across demanding sites.',
    ],
    scopeOfWork: [
      'Pipe handling, inspection for scoring or UV wear, and alignment on roller stands',
      'Precision pipe-end facing, cleaning, heater-plate soaking, and controlled hydraulic fusion',
      'Fabrication and installation of stub ends, backing flanges, tees, bends, and reducers',
      'Line laying across open trenches, pipe racks, plant drains, and road crossings',
      'Bead inspection, joint numbering, fusion log maintenance, and hydrostatic test support',
    ],
    keyFeatures: [
      'Monolithic fused joints designed to match pipe wall integrity when executed properly',
      'Flexibility that accommodates minor soil movement and irregular terrain',
      'Strong resistance to scaling, biological growth, and industrial effluents',
      'Repeatable hydraulic parameter control for consistent fusion beads',
      'Rapid mobilization for remote project corridors and shutdown tie-ins',
    ],
    processSteps: [
      { step: '01', title: 'Setup & Clamping', caption: 'Secure HDPE pipes inside the hydraulic machine jaws and verify coaxial alignment.' },
      { step: '02', title: 'Facing & Cleaning', caption: 'Plane pipe ends flat and square, then wipe surfaces clean of dust, oil, and moisture.' },
      { step: '03', title: 'Heating & Soaking', caption: 'Apply the calibrated heater plate under controlled pressure until even melt beads form.' },
      { step: '04', title: 'Fusion & Cooling', caption: 'Remove heater plate swiftly, join ends under specified fusion pressure, and cool undisturbed.' },
      { step: '05', title: 'Bead Check & Laying', caption: 'Inspect dual bead uniformity, log joint details, and lower or erect pipe strings safely.' },
    ],
    qualityAssurance: [
      'Verification of heater plate temperature, drag pressure, and hydraulic gauge calibration before shift start',
      'Visual assessment of fusion bead symmetry, alignment offset, and absence of contamination',
      'Protection of fusion zones from wind, rain, and dust using temporary welding shelters where needed',
      'Joint traceability sheets maintained to support client QA inspections and hydrotesting',
    ],
    safetyEnvironment: [
      'Heat-resistant gloves and clear face protection near hot heating plates and molten polymer',
      'Electrical safety checks, insulated cabling, and dry staging around fusion generators',
      'Safe trench access, edge protection, and spotter coordination during pipe string lowering',
    ],
    applications: [
      'Water & Wastewater Treatment (ETP/STP)',
      'Industrial Raw Water & Fire Water Headers',
      'Chemical Effluent Conveyance',
      'Mining Tailings & Slurry Lines',
      'Power Plant Ash & Cooling Water Systems',
      'Desalination & Coastal Intake/Outfall Networks',
    ],
    faqs: [
      {
        question: 'Why is cooling time important in HDPE butt fusion jointing?',
        answer: 'Disturbing or pulling the pipe before the molten polymer solidifies weakens the fusion interface. Holding the joint under controlled cooling pressure supports structural consistency.',
      },
      {
        question: 'Can HDPE butt fusion be performed outdoors on site?',
        answer: 'Yes, provided dust, rain, and strong crosswinds are managed using temporary canopies or welding tents so pipe ends remain dry and heater temperatures stay stable.',
      },
      {
        question: 'Does USBG provide flanged tie-ins from HDPE to steel valves?',
        answer: 'Yes. We install stub ends with compatible backing flanges to connect HDPE pipelines smoothly to metallic valves, pumps, and vessel nozzles.',
      },
      {
        question: 'Do you handle both supply-assist erection and laying of client-issued HDPE pipes?',
        answer: 'Yes. Our scope is flexible and can be tailored to client-issued pipe erection, fusion jointing only, or turnkey laying support based on tender requirements.',
      },
    ],
    relatedSlugs: [
      'hdpe-membrane-sheet-application',
      'frp-grp-pipeline-installation',
      'pph-pipeline-jointing-installation',
      'pvc-cpvc-upvc-pipeline-jointing',
    ],
  },
  {
    slug: 'pph-pipeline-jointing-installation',
    name: 'PPH (Polypropylene Homopolymer) Pipeline Jointing & Installation',
    shortName: 'PPH Pipeline Jointing',
    category: 'composite-piping',
    categoryLabel: 'Composite Piping',
    categoryCode: 'A',
    hasDetailedProfile: true,
    image: IMAGES.compositePiping,
    imageAlt: 'Industrial thermoplastic piping corridor engineered for corrosive chemical transfer',
    seoTitle: 'PPH Pipeline Jointing Contractor India | USBG Composite',
    seoDescription:
      'Specialized PPH (Polypropylene Homopolymer) pipeline jointing and installation contractor for chemical, pharma, and pickling plants across India.',
    primaryKeyword: 'PPH pipeline jointing contractor India',
    overview:
      'Installation and thermal fusion jointing of PPH (Polypropylene Homopolymer) pipelines engineered for aggressive acids, caustic solutions, pickling lines, and moderate-temperature chemical processes.',
    description: [
      'Polypropylene Homopolymer (PPH) delivers higher stiffness and temperature resistance than standard polyethylene, making it a practical piping choice for chemical dosing, electroplating, acid pickling, and pharmaceutical effluent streams.',
      'USBG Composite Solutions executes butt fusion, socket fusion, and flanged PPH piping runs with close attention to thermal expansion loops, guided supports, and neat routing across congested process skids and overhead pipe racks.',
    ],
    scopeOfWork: [
      'Isometric routing review including allowance for thermal expansion loops and guide spacing',
      'Precision cutting, chamfering, butt fusion or socket fusion jointing of PPH pipes and fittings',
      'Flange stub installation and alignment with diaphragm, ball, or butterfly chemical valves',
      'Installation of cushioned clamps, metallic trays, and continuous support channels where specified',
      'Hydrostatic flushing/testing assistance and final punch-list verification',
    ],
    keyFeatures: [
      'Strong resistance to a wide range of acids, alkalis, and plating chemicals',
      'Smooth inner wall minimizing product holdup and deposits',
      'Clean jointing with low risk of chemical attack at seams when fused correctly',
      'Lightweight modular installation suitable for compact chemical and pharma skids',
    ],
    processSteps: [
      { step: '01', title: 'Material & Routing Check', caption: 'Verify pipe grade, fittings, expansion space, and support elevations.' },
      { step: '02', title: 'End Prep & Cleaning', caption: 'Square-cut pipe ends, deburr edges, and degrease fusion surfaces.' },
      { step: '03', title: 'Thermal Fusion', caption: 'Fuse joints using calibrated heating tools within PPH temperature and timing parameters.' },
      { step: '04', title: 'Support & Expansion Setup', caption: 'Install fixed anchors and sliding guides allowing controlled linear growth.' },
      { step: '05', title: 'Test & Sign-Off', caption: 'Assist with visual inspection, pressure test witnessing, and handover.' },
    ],
    qualityAssurance: [
      'Verification of clean pipe surfaces and compatible PPH resin grade fittings',
      'Continuous alignment monitoring to avoid sagging and trapped pockets',
      'Torque-controlled flange tightening to preserve gasket seating',
    ],
    safetyEnvironment: [
      'Strict hot-tool handling precautions and electrical grounding',
      'Permit-to-work discipline inside active electroplating, pickling, or chemical zones',
      'Housekeeping to keep thermoplastic shavings clear of open process drains',
    ],
    applications: [
      'Chemical & Petrochemical Plants',
      'Electroplating & Surface Treatment Lines',
      'Steel Pickling & Acid Recovery Units',
      'Pharmaceutical Industries',
      'Fertilizer Dosing & Effluent Lines',
    ],
    faqs: [
      {
        question: 'Where is PPH piping preferred over HDPE?',
        answer: 'PPH is commonly chosen when process temperatures are higher or where greater rigidity and chemical resistance to specific acids, solvents, or plating solutions are required.',
      },
      {
        question: 'How do you manage thermal expansion in PPH pipelines?',
        answer: 'Thermoplastics expand significantly with temperature shifts. We install proper expansion loops, directional guides, and cushioned supports in line with piping drawings.',
      },
      {
        question: 'Can PPH pipelines be installed during short plant shutdowns?',
        answer: 'Yes. Prefabricating spool sub-assemblies prior to downtime helps minimize in-plant shutdown execution hours.',
      },
    ],
    relatedSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'pvc-cpvc-upvc-pipeline-jointing',
      'frp-grp-pipeline-installation',
      'industrial-piping-fabrication-erection',
    ],
  },
  {
    slug: 'pvc-cpvc-upvc-pipeline-jointing',
    name: 'PVC / CPVC / UPVC Pipeline Jointing & Installation',
    shortName: 'PVC / CPVC / UPVC Piping',
    category: 'composite-piping',
    categoryLabel: 'Composite Piping',
    categoryCode: 'A',
    hasDetailedProfile: true,
    image: IMAGES.compositePiping,
    imageAlt: 'Organized industrial thermoplastic piping racks and flanged distribution lines',
    seoTitle: 'PVC, CPVC & UPVC Pipeline Jointing India | USBG',
    seoDescription:
      'Industrial PVC, CPVC, and UPVC pipeline jointing and installation contractor for chemical dosing, water treatment, and utility networks across India.',
    primaryKeyword: 'PVC CPVC pipeline jointing services India',
    overview:
      'Disciplined solvent-cement, threaded, and flanged installation of industrial PVC, CPVC, and UPVC pipelines for utility water, chemical dosing, scrubber circuits, and plant drainage systems.',
    description: [
      'Industrial PVC, CPVC, and UPVC piping systems offer economical corrosion protection for water treatment, chilled water, chemical transfer, and fume scrubbing loops. Selecting the right polymer grade and executing clean primer-and-solvent joints ensures dependable operation.',
      'Our installation crews follow disciplined end preparation, chamfering, proper solvent application, and adequate curing times before pressurization, delivering neat, serviceable piping runs on racks, walls, and utility trenches.',
    ],
    scopeOfWork: [
      'Layout marking, bracket/clamp mounting, and neat vertical and horizontal pipe routing',
      'Accurate cutting, chamfering, primer preparation, and solvent-cement jointing',
      'Flanged valve, sight glass, rotameter, and dosing pump tie-ins',
      'Thermal expansion compensation and hanger alignment for CPVC hot-service lines',
      'Leak-check witnessing and system commissioning support',
    ],
    keyFeatures: [
      'Clean, fast installation with minimal hot-work requirements',
      'Reliable resistance to mild-to-strong inorganic chemicals based on selected grade',
      'Neat maintainable assemblies with true-union valves and bolted flanged breaks',
      'Cost-effective service life for utility water, RO/DM, and ETP distribution',
    ],
    processSteps: [
      { step: '01', title: 'Layout & Brackets', caption: 'Mark straight routing paths and anchor corrosion-resistant clamps at recommended spans.' },
      { step: '02', title: 'Cut & Chamfer', caption: 'Cut square pipe ends, deburr internally, and bevel outer edges to prevent solvent scraping.' },
      { step: '03', title: 'Prime & Cement', caption: 'Apply compatible primer and solvent cement evenly, insert fully, and hold firmly to set.' },
      { step: '04', title: 'Cure & Support', caption: 'Observe curing intervals before handling loads or introducing test pressure.' },
      { step: '05', title: 'Pressure Check', caption: 'Support hydrotesting of completed loops targeting leak-free operation.' },
    ],
    qualityAssurance: [
      'Checking solvent cement expiration dates and matching grade to pipe polymer (PVC vs CPVC)',
      'Uniform full-depth insertion verified via witness marks on every socket',
      'Alignment checks to avoid residual twisting or strain at pump nozzles',
    ],
    safetyEnvironment: [
      'Adequate ventilation and skin/eye protection when using solvent primers and cements',
      'No open flames or welding sparks near solvent containers during active jointing',
      'Organized scrap segregation for clean site housekeeping',
    ],
    applications: [
      'Water & Wastewater Treatment (ETP/STP / RO / DM Plants)',
      'Chemical Dosing & Scrubbing Systems',
      'Pharmaceutical & Textile Utilities',
      'Food & Beverage Process Water Support',
      'Industrial Cooling & Utility Headers',
    ],
    faqs: [
      {
        question: 'Can the same solvent cement be used for PVC and CPVC pipes?',
        answer: 'No. CPVC requires dedicated CPVC primer and solvent cement rated for higher temperatures and polymer chemistry. We verify compatible consumables before starting work.',
      },
      {
        question: 'How long should solvent-cemented joints cure before hydrotesting?',
        answer: 'Cure times depend on pipe diameter, ambient temperature, and humidity. We follow the adhesive manufacturer guidelines prior to pressurizing any circuit.',
      },
      {
        question: 'Do you install both utility headers and fine chemical dosing lines?',
        answer: 'Yes. We execute main distribution headers as well as neat small-bore dosing lines, valve manifolds, and instrument tie-ins.',
      },
    ],
    relatedSlugs: [
      'pph-pipeline-jointing-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'pvc-lining',
      'industrial-piping-fabrication-erection',
    ],
  },
  {
    slug: 'industrial-piping-fabrication-erection',
    name: 'Industrial Piping Fabrication & Erection',
    shortName: 'Industrial Piping Fabrication',
    category: 'composite-piping',
    categoryLabel: 'Composite Piping',
    categoryCode: 'A',
    hasDetailedProfile: true,
    image: IMAGES.compositePiping,
    imageAlt: 'Industrial pipe racks and composite piping spool erection in a process facility',
    seoTitle: 'Industrial Piping Fabrication & Erection India | USBG',
    seoDescription:
      'Complete industrial piping fabrication and erection across composite and thermoplastic lines with shutdown mobilization across India. Contact USBG Composite.',
    primaryKeyword: 'industrial piping fabrication and erection contractor India',
    overview:
      'Spool fabrication, field routing, support assembly, and safe erection of industrial composite and thermoplastic piping networks for new projects, debottlenecking, and plant turnarounds.',
    description: [
      'Coordinating fabrication separately from erection introduces misalignment delays and extra downtime inside operating plants. USBG Composite Solutions combines spool fabrication and site erection under one accountable team.',
      'Working from client isometrics, P&IDs, or field sketches, our crews prefabricate manageable sub-assemblies, stage them neatly, and erect lines smoothly around existing steel structures, electrical trays, and process equipment.',
    ],
    scopeOfWork: [
      'Field measurement verification and isometric spool breakdown for tight corridors',
      'Prefabrication of FRP, HDPE, PPH, PVC, and CPVC manifolds, headers, and flanged spools',
      'Pipe support bracket fabrication interface, rack installation, and alignment',
      'Safe rigging, crane/chain-block lifting coordination, and equipment nozzle tie-ins',
      'Pre-commissioning flush support, hydrotest packs, and snag-list closure',
    ],
    keyFeatures: [
      'Single-source accountability spanning composite spool fabrication and field erection',
      'Reduced site congestion and shorter downtime through staged prefabrication',
      'Experienced handling around live operating plant utilities and pipe bridges',
      'Scalable manpower mobilization based on project timeline and peak windows',
    ],
    processSteps: [
      { step: '01', title: 'Field Verification', caption: 'Walk down tie-in points, obstructions, and existing nozzle orientations.' },
      { step: '02', title: 'Spool Fabrication', caption: 'Cut, assemble, laminate, or fuse repeatable spools in clean staging zones.' },
      { step: '03', title: 'Support Erection', caption: 'Fix racks, clamps, shoes, and guides in accordance with line elevations.' },
      { step: '04', title: 'Installation & Tie-In', caption: 'Lift spools, bolt flanges evenly, and complete final closing field joints.' },
      { step: '05', title: 'Inspection & Handover', caption: 'Verify line completeness, testing readiness, and marked-up drawings.' },
    ],
    qualityAssurance: [
      'Dimensional tolerance checks against isometric dimensions before dispatch to erection zone',
      'Nozzle stress-free alignment verification prior to final flange tightening',
      'Clear line numbering and directional flow tags if included in project scope',
    ],
    safetyEnvironment: [
      'Work-at-height harnesses, scaffold inspection checks, and barricaded lifting zones',
      'Daily toolbox briefings covering live-line hazards and adjacent hot work',
      'Clean material staging with unobstructed emergency access routes',
    ],
    applications: [
      'Chemical & Petrochemical Plants',
      'Oil & Gas Utility Corridors',
      'Power & Desalination Facilities',
      'Fertilizer & Steel Complexes',
      'Cement, Mining & Process Plants',
    ],
    faqs: [
      {
        question: 'Can USBG fabricate piping spools off-site or in a plant laydown area?',
        answer: 'Yes. Depending on project size and access, spools can be fabricated in designated plant laydown areas to speed up tie-in installation.',
      },
      {
        question: 'How do you handle congested live pipe racks?',
        answer: 'We perform detailed site walkdowns first, break runs into compact lifting spools, and schedule critical lifting activities with plant operations teams.',
      },
      {
        question: 'Do you take up composite piping alongside corrosion-protection linings?',
        answer: 'Yes. As a single-source contractor for composite piping and corrosion protection, we coordinate both scopes seamlessly on site.',
      },
    ],
    relatedSlugs: [
      'frp-grp-pipeline-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'pph-pipeline-jointing-installation',
      'plant-shutdown-maintenance',
    ],
  },

  // ================= B. CORROSION PROTECTION =================
  {
    slug: 'frp-lining-application',
    name: 'FRP Lining / FRP Application',
    shortName: 'FRP Lining / Application',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: true,
    image: IMAGES.corrosionLining,
    imageAlt: 'Smooth corrosion-resistant FRP lining applied inside an industrial containment tank',
    seoTitle: 'FRP Lining Contractor Mumbai & India | USBG Composite',
    seoDescription:
      'Industrial FRP lining contractor in Mumbai and PAN India for chemical tanks, RCC trenches, ETP pits, and floors. Request a quote from USBG Composite.',
    primaryKeyword: 'FRP lining contractor Mumbai India',
    overview:
      'Multi-layer FRP lining and protective fiberglass resin application over steel and RCC concrete substrates to shield chemical tanks, floors, trenches, sumps, and secondary containment dykes.',
    description: [
      'Concrete sumps, effluent channels, and mild steel storage vessels degrade rapidly when exposed to acids, alkalis, salts, and thermal cycling. FRP lining creates a continuous, seamless reinforced barrier bonded tightly to the prepared substrate.',
      'USBG Composite Solutions executes resin-system selection coordination (isophthalic, vinyl ester, or bisphenol options based on project specification), disciplined surface preparation, multi-ply glass mat reinforcement, and smooth resin-rich topcoat finishing designed for long service life.',
    ],
    scopeOfWork: [
      'Surface cleaning, moisture removal, grinding, or grit blasting of RCC and metallic substrates',
      'Crack filling, pinhole puttying, coving creation at wall-floor corners, and primer application',
      'Multi-layer FRP lamination with chopped strand mat (CSM) / woven roving and compatible resin',
      'Surface veil / tissue reinforcement and chemical-resistant resin-rich topcoat finish',
      'Spark/pinhole continuity checks (where specified) and final visual thickness verification',
    ],
    keyFeatures: [
      'Seamless monolithic protective barrier designed to minimize weak lap joints when properly cured',
      'Strong bond to both prepared concrete (RCC) and metallic process vessels',
      'Customizable layer build-up for chemical, abrasion, or immersion exposure',
      'Effective rehabilitation option to extend the working life of existing pits and tanks',
    ],
    processSteps: [
      { step: '01', title: 'Substrate Prep', caption: 'Clean, dry, grind or blast concrete/steel surfaces to remove laitance, oil, and rust.' },
      { step: '02', title: 'Primer & Coving', caption: 'Apply bonding primer, fill voids with putty, and form smooth rounded corner fillets.' },
      { step: '03', title: 'Mat Lamination', caption: 'Lay glass mat plies impregnated with catalyzed resin and roll out trapped air bubbles.' },
      { step: '04', title: 'Veil & Topcoat', caption: 'Apply surface veil and final resin-rich seal coat for uniform chemical protection.' },
      { step: '05', title: 'Cure & Inspection', caption: 'Allow complete cure, inspect finish continuity, and perform client-witnessed checks.' },
    ],
    qualityAssurance: [
      'Moisture testing on RCC substrates before primer application to reduce blistering risk',
      'Accurate resin-to-hardener proportioning and ply-by-ply consolidation inspections',
      'Holiday/spark detection or thickness spot checks where specified in project contracts',
    ],
    safetyEnvironment: [
      'Mandatory respiratory protection, gloves, eye shields, and forced air ventilation inside confined tanks',
      'Proper grounding, static control, and zero-ignition zones during resin curing',
      'Safe handling and authorized disposal of spent solvents and cured resin waste',
    ],
    applications: [
      'Acid & Alkali Storage Tank Interiors',
      'ETP / STP Equalization & Neutralization Tanks',
      'RCC Process Floors, Bund Walls & Chemical Trenches',
      'Electroplating & Pickling Area Containment',
      'Cooling Tower Basins & Clarifier Channels',
    ],
    faqs: [
      {
        question: 'Can FRP lining be applied over existing concrete ETP tanks?',
        answer: 'Yes. Once the concrete is cleaned, dried, repaired for loose spalls or cracks, and primed properly, FRP lining provides an effective chemical barrier over RCC structures.',
      },
      {
        question: 'What determines the resin type used in FRP lining?',
        answer: 'Resin selection depends on the exact chemical composition, concentration, operating temperature, and immersion conditions outlined in your plant specification.',
      },
      {
        question: 'Do you execute FRP lining across Maharashtra and other states?',
        answer: 'Yes. While headquartered in Bhiwandi, Mumbai, our teams travel across India for tank, floor, trench, and containment lining projects.',
      },
      {
        question: 'How important is surface preparation before lining?',
        answer: 'Surface preparation is critical. Dust, moisture, oil, or sharp corners can cause premature debonding or pinholes, so thorough prep and rounded coving come before lamination.',
      },
    ],
    relatedSlugs: [
      'hdpe-membrane-sheet-application',
      'ar-brick-lining',
      'pvc-lining',
      'frp-tank-repair-rehabilitation',
    ],
  },
  {
    slug: 'hdpe-membrane-sheet-application',
    name: 'HDPE Membrane Sheet Application (Geomembrane Lining)',
    shortName: 'HDPE Geomembrane Lining',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: true,
    image: IMAGES.corrosionLining,
    imageAlt: 'HDPE geomembrane sheet lining installed inside an industrial containment trench and basin',
    seoTitle: 'HDPE Membrane Lining Contractor India | USBG Composite',
    seoDescription:
      'Industrial HDPE geomembrane sheet lining contractor across India for ETP ponds, effluent basins, landfills, and chemical trenches. Request a quote.',
    primaryKeyword: 'HDPE membrane lining contractor India',
    overview:
      'Supply-assist installation and thermal seam welding of HDPE geomembrane sheets for effluent ponds, industrial lagoons, secondary containment dykes, and chemical-resistant concrete tank lining.',
    description: [
      'HDPE geomembrane liners act as low-permeability barriers separating industrial effluents, brines, slurries, and acidic liquids from surrounding soil, groundwater, and structural concrete.',
      'Our technicians lay out sheets to minimize cross-seams, execute dual-track wedge welding on straight runs and extrusion welding around corners, sumps, and pipe boots, and support seam integrity checks before commissioning.',
    ],
    scopeOfWork: [
      'Sub-base inspection, cleaning, and geotextile underlay placement where specified',
      'Panel layout planning, unrolling, wind-ballasting, and overlap positioning',
      'Hot-wedge dual-track seam welding and extrusion welding at detail corners and penetrations',
      'Anchor trench tuck-in or mechanical batten-strip termination on vertical concrete walls',
      'Visual inspection and non-destructive seam testing support prior to filling',
    ],
    keyFeatures: [
      'High chemical resistance and UV stability suitable for open ponds and covered pits',
      'Flexible membrane layout adaptable to irregular basins, slopes, and trenches',
      'Continuous thermally welded seams designed for reliable seepage containment',
      'Rapid area coverage compared to multi-stage wet resin linings on large lagoons',
    ],
    processSteps: [
      { step: '01', title: 'Base & Layout Check', caption: 'Ensure the subgrade or wall surface is smooth, dry, and free of sharp protrusions.' },
      { step: '02', title: 'Sheet Deployment', caption: 'Unroll geomembrane panels systematically with controlled overlaps and temporary sandbags.' },
      { step: '03', title: 'Wedge & Extrusion Welding', caption: 'Fuse long overlaps with hot-wedge welders and detail pipe boots or corners via extrusion.' },
      { step: '04', title: 'Termination & Anchoring', caption: 'Secure perimeter edges inside anchor trenches or using approved batten strips.' },
      { step: '05', title: 'Seam Verification', caption: 'Inspect welded seams visually and support air-channel or vacuum-box test checks.' },
    ],
    qualityAssurance: [
      'Pre-shift trial weld checks to verify welding temperature, pressure, and speed',
      'Strict surface wiping of overlap zones to avoid dirt inclusion inside seams',
      'Protection of completed liner surfaces from sharp tools, dropped steel, and heavy foot traffic',
    ],
    safetyEnvironment: [
      'Safe footwear, sun protection, and hydration protocols on open outdoor pond sites',
      'Slope safety harnesses and edge barricades during deep basin installation',
      'Responsible off-cut collection to prevent loose plastic sheets escaping into plant drains',
    ],
    applications: [
      'ETP / STP Holding Ponds & Equalization Basins',
      'Zero Liquid Discharge (ZLD) & Evaporation Ponds',
      'Industrial Containment Dykes & Chemical Trenches',
      'Mining Tailings & Leach Pads',
      'Fertilizer & Power Plant Ash Pond Liners',
    ],
    faqs: [
      {
        question: 'Can HDPE membrane sheets be installed over both soil ponds and concrete tanks?',
        answer: 'Yes. For soil ponds, panels are anchored into perimeter trenches; for concrete tanks, embed strips or mechanical batten systems secure the liner along walls and corners.',
      },
      {
        question: 'How are pipe penetrations sealed in a geomembrane liner?',
        answer: 'Pipe penetrations are fitted with custom HDPE boots or collars joined around the pipe and extrusion-welded to the primary sheet liner.',
      },
      {
        question: 'How are long seams checked for integrity?',
        answer: 'Dual-track wedge welds create an air channel allowing air-pressure testing support, while extrusion welds and patches can be checked via visual and vacuum-box procedures where specified.',
      },
    ],
    relatedSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-lining-application',
      'pvc-lining',
      'ar-brick-lining',
    ],
  },
  {
    slug: 'pvc-lining',
    name: 'PVC Lining',
    shortName: 'PVC Lining',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: true,
    image: IMAGES.corrosionLining,
    imageAlt: 'Industrial chemical containment surface protected with continuous thermoplastic lining',
    seoTitle: 'PVC Lining Contractor India | USBG Composite Solutions',
    seoDescription:
      'Industrial PVC lining contractor across India for electroplating tanks, chemical pits, scrubbers, and concrete basins. Request a quote from USBG.',
    primaryKeyword: 'PVC lining contractor India',
    overview:
      'Flexible and rigid PVC sheet lining services protecting electroplating baths, chemical tanks, fume scrubbers, concrete sumps, and secondary containment zones from corrosive attack.',
    description: [
      'Polyvinyl Chloride (PVC) lining offers dependable resistance to plating acids, caustics, pickling solutions, and industrial wash water. It serves as an economical protective barrier over both steel vessels and prepared concrete structures.',
      'USBG Composite Solutions delivers careful sheet cutting, adhesive bonding or mechanical anchoring, and hot-air thermal seam welding to produce neat, continuous internal tank protection designed for long service life.',
    ],
    scopeOfWork: [
      'Substrate cleaning, degreasing, crack filling, and leveling prior to lining',
      'Precision cutting and fitting of PVC sheets along tank floors, walls, baffles, and nozzles',
      'Adhesive bonding and hot-air welded seam joining with matching PVC welding rods',
      'Corner reinforcement strips and flange/nozzle termination detailing',
      'Visual seam inspection and spark/continuity testing support where specified',
    ],
    keyFeatures: [
      'Strong resistance to mineral acids, electroplating baths, and alkaline washes',
      'Clean finish that simplifies internal tank rinsing and sludge removal',
      'Adaptable to rectangular plating baths, sumps, and cylindrical steel tanks',
      'Straightforward local repairability during future maintenance shutdowns',
    ],
    processSteps: [
      { step: '01', title: 'Substrate Prep', caption: 'Clean and smooth steel or concrete surfaces; repair sharp edges and surface pits.' },
      { step: '02', title: 'Sheet Fitting', caption: 'Template and cut PVC sheets cleanly to minimize unnecessary seams.' },
      { step: '03', title: 'Bonding & Lay-Up', caption: 'Adhere sheets uniformly while expelling trapped air pockets.' },
      { step: '04', title: 'Hot-Air Welding', caption: 'Weld all butt and lap seams with compatible PVC rod and reinforce corners.' },
      { step: '05', title: 'Final Check', caption: 'Inspect welded seams, nozzle wraps, and overall finish prior to tank handover.' },
    ],
    qualityAssurance: [
      'Checks for full adhesive coverage and dry substrate prior to placement',
      'Consistent hot-air weld bead penetration without scorching or gaps',
      'Spark testing support on welded seams where contractually required',
    ],
    safetyEnvironment: [
      'Forced ventilation and respiratory protection inside enclosed tanks during adhesive application',
      'Safe electrical grounding for hot-air welding guns',
      'Organized waste management for PVC trimmings and empty adhesive containers',
    ],
    applications: [
      'Electroplating & Anodizing Tanks',
      'Chemical Storage & Dosing Pits',
      'Pickling & Neutralization Sumps',
      'Fume Scrubber Interiors & Ducts',
      'ETP / STP Concrete Channels',
    ],
    faqs: [
      {
        question: 'Where is PVC lining commonly used?',
        answer: 'PVC lining is widely used in electroplating tanks, anodizing baths, mild-to-strong acid sumps, neutralization pits, and fume handling equipment operating within PVC temperature ratings.',
      },
      {
        question: 'Can damaged PVC tank linings be repaired locally?',
        answer: 'Yes. Localized mechanical damage can generally be cleaned, patched, and hot-air welded during scheduled maintenance without relining the entire vessel.',
      },
      {
        question: 'Is PVC lining suitable for high-temperature solvents?',
        answer: 'PVC has defined temperature and solvent limits. Always confirm chemical composition and peak temperature against project specifications before choosing PVC over FRP, rubber, or AR brick.',
      },
    ],
    relatedSlugs: [
      'frp-lining-application',
      'hdpe-membrane-sheet-application',
      'rubber-lining',
      'ar-brick-lining',
    ],
  },
  {
    slug: 'ar-brick-lining',
    name: 'AR (Acid Resistant) Brick Lining',
    shortName: 'AR Brick Lining',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: true,
    image: IMAGES.corrosionLining,
    imageAlt: 'Corrosion-protected industrial containment trench prepared for heavy-duty acid-resistant lining',
    seoTitle: 'AR Brick Lining Contractor India | Acid Proof Lining',
    seoDescription:
      'Acid resistant (AR) brick and tile lining contractor across India for chemical floors, reactors, pickling tanks, and drains. Request a quote from USBG.',
    primaryKeyword: 'AR brick lining contractor India',
    overview:
      'Heavy-duty Acid Resistant (AR) brick and tile lining over protective membranes using chemical-resistant mortars for severe acid, thermal, and mechanical-abrasion zones across industrial plants.',
    description: [
      'Where concentrated acids combine with elevated temperatures, forklift traffic, or abrasive solids, single thin coatings or flexible sheets alone may suffer physical wear. AR brick lining acts as a rugged thermal and mechanical shield over an impervious membrane.',
      'USBG Composite Solutions installs acid-proof brick and tile floors, drains, sumps, trenches, and tank linings using disciplined bedding, tight chemical mortar pointing, and proper expansion joints tailored to project requirements.',
    ],
    scopeOfWork: [
      'Substrate leveling, slope verification toward drains, and drying preparation',
      'Application of specified impervious under-membrane (bitumen/mastic, FRP, or rubber/polymer sheet)',
      'Precision laying of AR bricks or tiles using acid-resistant mortar (silicate, furan, epoxy, or phenolic as specified)',
      'Chemical-resistant joint pointing, expansion joint sealing, and skirting/drain detailing',
      'Curing control, acid-wash neutralization where required, and clean handover',
    ],
    keyFeatures: [
      'Strong thermal shock and abrasion resistance under heavy industrial service',
      'Dual-barrier defense combining impervious membrane plus rigid brick armor',
      'Designed to protect structural concrete from severe acid spills and washdowns',
      'Suitable for chemical process floors, drains, pits, and agitated vessels',
    ],
    processSteps: [
      { step: '01', title: 'Substrate & Slope Check', caption: 'Verify substrate soundness, moisture condition, and drainage fall.' },
      { step: '02', title: 'Impervious Membrane', caption: 'Install the specified continuous barrier membrane before brickwork begins.' },
      { step: '03', title: 'AR Brick Laying', caption: 'Bed bricks/tiles evenly in chemical mortar with consistent narrow joints.' },
      { step: '04', title: 'Pointing & Expansion', caption: 'Fill and finish mortar joints cleanly and provide flexible expansion joints.' },
      { step: '05', title: 'Cure & Protection', caption: 'Protect finished flooring from premature traffic or chemical wash until fully cured.' },
    ],
    qualityAssurance: [
      'Verification of mortar batch mixing ratios, pot life, and ambient curing conditions',
      'Hollow-sound tap checks on laid floors to confirm uniform bedding adhesion',
      'Alignment and slope verification so spilled liquids drain cleanly without ponding',
    ],
    safetyEnvironment: [
      'Dust control while cutting bricks; protective goggles, gloves, and respirators during mortar mixing',
      'Ventilation and safe skin protection when working with chemical-resistant resins and primers',
      'Controlled housekeeping and disposal of cut brick debris and mortar residues',
    ],
    applications: [
      'Chemical & Petrochemical Process Floors',
      'Fertilizer & Acid Plants',
      'Steel Pickling Tanks & Acid Regeneration Areas',
      'Pharmaceutical Reactor Rooms & Effluent Drains',
      'Zinc & Copper Smelters / Electrolytic Tankhouses',
    ],
    faqs: [
      {
        question: 'Why is a membrane installed underneath AR brick lining?',
        answer: 'Brick mortar joints can allow minute seepage over long exposures. The underlying membrane serves as the primary liquid-tight barrier while the brick shields it from heat, impact, and abrasion.',
      },
      {
        question: 'What mortars are used with AR bricks?',
        answer: 'Depending on the chemicals and temperature specified, mortars commonly include epoxy, furan, potassium silicate, or phenolic systems.',
      },
      {
        question: 'How should chemical floors drain after brick lining?',
        answer: 'Checking slab slope before membrane work is critical so process fluids and wash water flow naturally toward lined trenches and sumps rather than pooling.',
      },
    ],
    relatedSlugs: [
      'frp-lining-application',
      'mastic-lining',
      'rubber-lining',
      'pvc-lining',
    ],
  },
  {
    slug: 'rubber-lining',
    name: 'Rubber Lining',
    shortName: 'Rubber Lining',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: true,
    image: IMAGES.corrosionLining,
    imageAlt: 'Industrial vessel and containment area prepared for abrasion and corrosion-resistant rubber lining',
    seoTitle: 'Rubber Lining Contractor India | USBG Composite Solutions',
    seoDescription:
      'Industrial rubber lining contractor across India for chemical storage tanks, slurry vessels, pipes, and scrubbers. Request a quote from USBG Composite.',
    primaryKeyword: 'rubber lining contractor India',
    overview:
      'Protective rubber lining application for steel storage tanks, slurry vessels, agitators, pipes, and scrubbers requiring combined corrosion resistance and impact or abrasion resilience.',
    description: [
      'Elastomeric rubber linings absorb mechanical shock and erosive slurry wear while shielding steel substrates from acids, brines, and corrosive process liquors. Depending on operating conditions, rubber sheets are applied to blast-cleaned surfaces with compatible primers and adhesives.',
      'USBG Composite Solutions supports both fresh site linings and maintenance relining during plant shutdowns, focusing on disciplined surface preparation, clean air-free rolling, tight seam lapping, and inspection readiness.',
    ],
    scopeOfWork: [
      'Grit/abrasive blasting of steel interiors to clean white/near-white metallic profile',
      'Dust removal followed by immediate primer and multi-coat adhesive application',
      'Precision cutting, lay-up, and stitched rolling of rubber lining sheets',
      'Nozzle neck wrapping, bevelled lap joints, and curing/vulcanization coordination per sheet system',
      'Holiday/spark testing support, hardness checks, and visual acceptance handover',
    ],
    keyFeatures: [
      'Combined chemical corrosion barrier and slurry/abrasion cushion',
      'Helps dampen impact and vibration inside aggressive mixing and storage vessels',
      'Suitable for complex internal geometries including baffles, cones, and nozzles',
      'Practical relining option during turnaround outages for aging steel tanks',
    ],
    processSteps: [
      { step: '01', title: 'Blasting & Inspection', caption: 'Blast steel surfaces cleanly, removing rust, scale, and oil while verifying weld smoothness.' },
      { step: '02', title: 'Priming & Bonding', caption: 'Apply specified primer and adhesive coats while monitoring humidity and open time.' },
      { step: '03', title: 'Sheet Application', caption: 'Lay rubber sheets systematically and roll thoroughly to eliminate trapped air.' },
      { step: '04', title: 'Curing / Vulcanization', caption: 'Complete required curing method (ambient/self-curing, steam, or chemical as specified).' },
      { step: '05', title: 'Continuity Testing', caption: 'Support visual checks, spark testing, and shore hardness verification before handover.' },
    ],
    qualityAssurance: [
      'Surface dew-point and cleanliness verification prior to priming steel vessels',
      'Close inspection of seam overlaps, nozzle faces, and corner radii',
      'Holiday/spark test witnessing where specified in the client quality plan',
    ],
    safetyEnvironment: [
      'Confined-space permits, continuous air monitoring, standby attendant, and spark-free lighting inside vessels',
      'Respiratory protection and strict ignition control during adhesive application',
      'Safe disposal of spent blast media, solvent wipes, and rubber off-cuts',
    ],
    applications: [
      'Zinc & Copper Smelters',
      'Mining & Mineral Processing Slurry Tanks',
      'Fertilizer & Phosphoric Acid Plants',
      'Desalination & DM Water Vessels',
      'Chemical Storage Tanks & Flue Gas Scrubbers',
    ],
    faqs: [
      {
        question: 'When is rubber lining preferred over FRP lining?',
        answer: 'Rubber lining is often selected when steel tanks face heavy slurry abrasion, mechanical impact, or specific chemical services where elastomeric resilience is advantageous.',
      },
      {
        question: 'Can rubber lining be completed inside existing plant tanks during a shutdown?',
        answer: 'Yes. With proper vessel isolation, confined-space clearance, blasting access, and ventilation, site rubber lining and patch repairs can be scheduled around plant turnarounds.',
      },
      {
        question: 'How are pinholes or unbonded spots detected?',
        answer: 'In addition to careful rolling and visual seam checks, high-voltage spark/holiday testing and gentle tap checks are commonly performed as specified by the client.',
      },
    ],
    relatedSlugs: [
      'frp-lining-application',
      'pvc-lining',
      'ar-brick-lining',
      'hdpe-membrane-sheet-application',
    ],
  },
  // --- Shorter pages WITHOUT detailed brochure profile (strict compliance rule) ---
  {
    slug: 'mastic-lining',
    name: 'Mastic Lining',
    shortName: 'Mastic Lining',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: false,
    image: IMAGES.corrosionLining,
    imageAlt: 'Corrosion protection surface preparation and lining work inside an industrial facility',
    seoTitle: 'Mastic Lining Services India | USBG Composite Solutions',
    seoDescription:
      'Industrial mastic lining services under our corrosion protection capability across India. Enquire with USBG Composite Solutions for project scope details.',
    primaryKeyword: 'mastic lining services India',
    overview:
      'USBG Composite Solutions offers Mastic Lining as part of our Corrosion Protection Services portfolio for industrial plants across India.',
    description: [
      'Mastic Lining is available through USBG Composite Solutions for live plant projects, new installations, and scheduled maintenance shutdowns. Detailed technical profiles, material specifications, and execution procedures are finalized jointly with clients against project-specific drawings and site conditions.',
      'Please reach out to our engineering team with your tank, trench, or floor drawings to discuss scope, mobilization timing, and quotation details.',
    ],
    relatedSlugs: ['ar-brick-lining', 'frp-lining-application', 'rubber-lining', 'pvc-lining'],
  },
  {
    slug: 'frp-lamination',
    name: 'FRP Lamination',
    shortName: 'FRP Lamination',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: false,
    image: IMAGES.corrosionLining,
    imageAlt: 'Composite FRP lamination and surface protection inside an industrial plant',
    seoTitle: 'FRP Lamination Services India | USBG Composite Solutions',
    seoDescription:
      'Industrial FRP lamination services across India under USBG Composite Solutions corrosion protection offerings. Contact us for project enquiries.',
    primaryKeyword: 'FRP lamination services India',
    overview:
      'USBG Composite Solutions offers FRP Lamination as part of our Corrosion Protection Services portfolio across industrial facilities in India.',
    description: [
      'FRP Lamination is executed based on client requirements for both new installations and repair work. Project-specific specifications, substrate requirements, and execution details are confirmed directly during technical evaluation prior to work commencement.',
      'Contact our Bhiwandi, Mumbai head office or nearest corporate office to share drawings and request a tailored quotation.',
    ],
    relatedSlugs: ['frp-lining-application', 'frp-tank-repair-rehabilitation', 'frp-grp-pipeline-installation'],
  },
  {
    slug: 'chemical-resistant-coating-systems',
    name: 'Chemical Resistant Coating Systems',
    shortName: 'Chemical Resistant Coatings',
    category: 'corrosion-protection',
    categoryLabel: 'Corrosion Protection',
    categoryCode: 'B',
    hasDetailedProfile: false,
    image: IMAGES.corrosionLining,
    imageAlt: 'Industrial surface prepared for chemical resistant protective coating systems',
    seoTitle: 'Chemical Resistant Coating Systems India | USBG Composite',
    seoDescription:
      'Chemical resistant coating systems executed PAN India by USBG Composite Solutions for industrial corrosion protection. Request a project quote.',
    primaryKeyword: 'chemical resistant coating systems India',
    overview:
      'USBG Composite Solutions provides Chemical Resistant Coating Systems as part of our Corrosion Protection Services offering across India.',
    description: [
      'Scope, surface preparation requirements, and coating system selection are determined strictly against client specifications and site operating conditions during tender review. Our workforce supports execution in both live industrial facilities and shutdown conditions.',
      'Share your project requirements with our team for a practical scope review and quotation.',
    ],
    relatedSlugs: ['frp-lining-application', 'pvc-lining', 'hdpe-membrane-sheet-application'],
  },

  // ================= C. INDUSTRIAL MAINTENANCE =================
  {
    slug: 'frp-tank-manufacturing-installation',
    name: 'FRP Tank Manufacturing & Installation',
    shortName: 'FRP Tank Manufacturing',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: true,
    image: IMAGES.frpTanks,
    imageAlt: 'Vertical cylindrical FRP chemical storage tanks installed inside a concrete containment area',
    seoTitle: 'FRP Tank Manufacturers & Installation India | USBG',
    seoDescription:
      'FRP tank manufacturing coordination and industrial installation across India for chemical, acid, and ETP storage. Request a quote from USBG Composite.',
    primaryKeyword: 'FRP tank manufacturers India',
    overview:
      'Custom FRP storage tank manufacturing and on-site installation for acids, alkalis, brines, demineralized water, and industrial process chemicals across India.',
    description: [
      'Fiberglass Reinforced Plastic (FRP) storage tanks offer high corrosion resistance and significantly lower handling weight than lined carbon steel vessels. They are built to fit vertical cylindrical, horizontal, or rectangular footprints inside chemical, fertilizer, water treatment, and pharmaceutical facilities.',
      'USBG Composite Solutions manages tank fabrication alignment and disciplined site installation—covering base preparation checks, rigging, vertical leveling, hold-down lugs, nozzle alignment, and manifold tie-in—designed for long service life under defined chemical duties.',
    ],
    scopeOfWork: [
      'Review of foundation flatness, concrete plinth level, and containment clearance',
      'Safe tank unloading, spreader-beam rigging, uprighting, and precise placement',
      'Anchor lug bolting, shim alignment, and level verification',
      'Installation of FRP ladders, platforms, nozzles, overflow lines, and vents where scoped',
      'Water fill/hydrotest witnessing support and piping tie-in coordination',
    ],
    keyFeatures: [
      'Lightweight composite shells easing crane sizing and rooftop or indoor erection',
      'Interior and exterior designed to resist corrosion in coastal and chemical plant climates',
      'Configurable nozzle positions, manways, sight-glass ports, and baffles',
      'Consistent workmanship aligned to client drawings and tank duty conditions',
    ],
    processSteps: [
      { step: '01', title: 'Foundation Check', caption: 'Confirm base level, flatness, plinth diameter, and bolt pocket alignment.' },
      { step: '02', title: 'Rigging & Placement', caption: 'Lift tanks strictly via designated lugs or padded slings without shell pinching.' },
      { step: '03', title: 'Level & Anchor', caption: 'Verify plumb verticality and tighten hold-down clamps uniformly.' },
      { step: '04', title: 'Nozzle & Accessory Fit', caption: 'Connect vents, manway covers, level gauges, and mating composite piping.' },
      { step: '05', title: 'Test & Handover', caption: 'Support water-fill leak checks and complete final installation checklist.' },
    ],
    qualityAssurance: [
      'Visual shell and internal corrosion-barrier inspection prior to placement',
      'Nozzle orientation, flange flatness, and bolt torque verification',
      'Note: Referenced standards in the brochure (such as ISO 9001:2015 / international standards) are subject to verification before launch.',
    ],
    safetyEnvironment: [
      'Approved lift plan, taglines, and clear exclusion zones during uprighting',
      'Fall-arrest gear during top-dome inspection, vent fitting, and handrail mounting',
      'Proper packaging disposal and clean dyke housekeeping after erection',
    ],
    applications: [
      'Chemical & Petrochemical Storage Yards',
      'Fertilizer & Acid Plants',
      'Water & Wastewater Treatment (ETP/STP / DM)',
      'Textile, Pulp & Paper Chemical Preparation',
      'Power Plants & Desalination Facilities',
    ],
    faqs: [
      {
        question: 'Can FRP tanks be installed inside existing containment dykes with tight access?',
        answer: 'Yes. Because FRP tanks are lighter than steel equivalents, rigging inside restricted plant yards is often more straightforward once lift clearance and pad flatness are checked.',
      },
      {
        question: 'What information is required to request a quote for an FRP tank?',
        answer: 'Helpful inputs include chemical stored, concentration, operating temperature, capacity (KL or liters), vertical/horizontal orientation, nozzle schedule, and installation city.',
      },
      {
        question: 'Do you also connect FRP piping manifolds to newly installed tanks?',
        answer: 'Yes. We provide single-source execution covering both tank installation and connecting FRP/HDPE/PPH/CPVC piping.',
      },
    ],
    relatedSlugs: [
      'frp-tank-repair-rehabilitation',
      'frp-grp-pipeline-installation',
      'frp-lining-application',
      'frp-grating-installation',
    ],
  },
  {
    slug: 'frp-tank-repair-rehabilitation',
    name: 'FRP Tank Repair & Rehabilitation',
    shortName: 'FRP Tank Repair',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: true,
    image: IMAGES.frpTanks,
    imageAlt: 'Industrial FRP chemical storage tanks inspected for rehabilitation and nozzle repair',
    seoTitle: 'FRP Tank Repair Contractor India | Rehabilitation | USBG',
    seoDescription:
      'On-site FRP tank repair and rehabilitation contractor across India for cracks, blisters, leaks, and damaged nozzles. Get rapid shutdown support.',
    primaryKeyword: 'FRP tank repair contractor India',
    overview:
      'On-site assessment, structural patch lamination, internal relining, and nozzle repair services to rehabilitate damaged FRP chemical storage tanks and vessels without full replacement.',
    description: [
      'Aging FRP tanks can develop surface blistering, stress cracks around nozzles, UV erosion on exterior domes, or localized chemical attack on the inner corrosion barrier. Timely composite repair avoids extended production stoppages and defers major capital replacement.',
      'USBG Composite Solutions mobilizes trained composite technicians during plant outages to inspect damage, grind back degraded laminate to sound glass, rebuild reinforcement plies with compatible resin, and restore barrier integrity.',
    ],
    scopeOfWork: [
      'Visual internal and external damage assessment covering blisters, crazing, cracks, and weeping',
      'Mechanical removal of degraded resin/laminate back to sound structural fiberglass',
      'Surface drying, degreasing, beveling, and stepped scarf-joint preparation',
      'Structural ply build-up, internal corrosion-barrier relining, and nozzle gusset reinforcement',
      'Exterior UV-resistant protective topcoat renewal and leak-test readiness support',
    ],
    keyFeatures: [
      'Targeted on-site rehabilitation that reduces asset replacement lead time',
      'Compatible resin and glass-mat build-ups matched to tank service media',
      'Fast crew mobilization suited to scheduled or urgent plant shutdowns',
      'Single-team execution inside tanks, domes, sumps, and connecting piping',
    ],
    processSteps: [
      { step: '01', title: 'Isolate & Inspect', caption: 'Confirm tank gas-free entry clearance and map every damaged laminate area.' },
      { step: '02', title: 'Cut & Grind Back', caption: 'Remove blistered, softened, or cracked glass down to clean structural substrate.' },
      { step: '03', title: 'Scarf & Rebuild', caption: 'Bevel repair edges and laminate stepped plies with compatible resin and mat.' },
      { step: '04', title: 'Barrier & Topcoat', caption: 'Apply surface veil and final chemical- or UV-resistant sealing coat.' },
      { step: '05', title: 'Cure & Verify', caption: 'Allow complete cure before visual inspection and water/hydrotest support.' },
    ],
    qualityAssurance: [
      'Strict surface dryness check before resin lamination to prevent trapped moisture',
      'Overlap margin inspection ensuring structural load transfers across repair edges',
      'Controlled catalyzation and visual cure check prior to vessel return to service',
    ],
    safetyEnvironment: [
      'Full confined-space entry protocol, continuous gas monitoring, and standby rescuer',
      'Dust extraction and respiratory protection during FRP grinding operations',
      'Ignition source isolation and forced ventilation until styrene/resin fumes clear',
    ],
    applications: [
      'Chemical & Acid Storage Tanks',
      'FRP Scrubbers & Absorption Towers',
      'ETP Reaction & Settling Vessels',
      'Industrial Brine & DM Water Tanks',
      'Pulp & Paper Bleach Chests',
    ],
    faqs: [
      {
        question: 'Can leaking FRP tank nozzles be repaired without scrapping the tank?',
        answer: 'In many cases, cracked or weeping nozzles can be reinforced or cut out and replaced with properly gusseted new nozzles after verifying surrounding shell soundness.',
      },
      {
        question: 'How quickly can USBG mobilize for an urgent tank repair?',
        answer: 'We support fast mobilization for shutdown and urgent repair requirements across India from our Bhiwandi headquarters and regional office network.',
      },
      {
        question: 'Does the tank need to be empty and cleaned before inspection?',
        answer: 'Yes. For safety and accurate assessment, the client must drain, flush, neutralize, isolate (blind), and certify the vessel gas-free prior to entry.',
      },
    ],
    relatedSlugs: [
      'frp-tank-manufacturing-installation',
      'frp-lining-application',
      'composite-equipment-repair',
      'plant-shutdown-maintenance',
    ],
  },
  // --- Shorter pages WITHOUT detailed brochure profile (strict compliance rule) ---
  {
    slug: 'composite-equipment-repair',
    name: 'Composite Equipment Repair',
    shortName: 'Composite Equipment Repair',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: false,
    image: IMAGES.frpTanks,
    imageAlt: 'Industrial composite process tanks and equipment maintained inside a plant yard',
    seoTitle: 'Composite Equipment Repair India | USBG Composite',
    seoDescription:
      'Composite equipment repair services across India for industrial plants and shutdown projects. Contact USBG Composite Solutions for scope discussion.',
    primaryKeyword: 'composite equipment repair India',
    overview:
      'USBG Composite Solutions provides Composite Equipment Repair as part of our Industrial Maintenance services across India.',
    description: [
      'Composite Equipment Repair is offered to support both live plant operations and planned maintenance shutdowns. Specific repair methods, resin materials, and inspection criteria are determined strictly against equipment condition and client specifications.',
      'Reach out to our team with photos, asset drawings, and shutdown dates to discuss mobilization and quotation.',
    ],
    relatedSlugs: ['frp-tank-repair-rehabilitation', 'plant-shutdown-maintenance', 'frp-lamination'],
  },
  {
    slug: 'plant-shutdown-maintenance',
    name: 'Plant Shutdown Maintenance',
    shortName: 'Plant Shutdown Maintenance',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: false,
    image: IMAGES.teamSafety,
    imageAlt: 'Industrial engineers reviewing shutdown maintenance drawings inside a plant corridor',
    seoTitle: 'Plant Shutdown Maintenance India | USBG Composite',
    seoDescription:
      'Fast mobilization for plant shutdown maintenance across India in composite piping and corrosion protection. Contact USBG Composite Solutions.',
    primaryKeyword: 'plant shutdown maintenance contractor India',
    overview:
      'USBG Composite Solutions provides Plant Shutdown Maintenance with flexible workforce deployment and fast mobilization for industrial facilities across India.',
    description: [
      'Our teams are structured to execute projects in live plants and shutdown conditions, focusing on safety, quality, transparent communication, and coordinated site execution. Detailed shutdown scopes, shifts, and deliverables are agreed directly with each plant team prior to mobilization.',
      'Contact us ahead of your turnaround window to plan workforce deployment and scope readiness.',
    ],
    relatedSlugs: ['mechanical-maintenance-support', 'frp-tank-repair-rehabilitation', 'industrial-piping-fabrication-erection'],
  },
  {
    slug: 'mechanical-maintenance-support',
    name: 'Mechanical Maintenance Support',
    shortName: 'Mechanical Maintenance Support',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: false,
    image: IMAGES.teamSafety,
    imageAlt: 'Industrial engineering team coordinating mechanical maintenance inside a process plant',
    seoTitle: 'Mechanical Maintenance Support India | USBG Composite',
    seoDescription:
      'Flexible mechanical maintenance support for industrial plants and shutdowns across India. Contact USBG Composite Solutions for details.',
    primaryKeyword: 'mechanical maintenance support India',
    overview:
      'USBG Composite Solutions offers Mechanical Maintenance Support as part of our Industrial Maintenance services for process plants across India.',
    description: [
      'Workforce deployment is scaled flexibly based on project requirements, live plant constraints, and shutdown schedules. Specific tasks, tools, and supervision structures are finalized against client scope documents prior to site mobilization.',
      'Speak with our operations team to align maintenance manpower with your upcoming schedule.',
    ],
    relatedSlugs: ['plant-shutdown-maintenance', 'industrial-equipment-installation', 'industrial-piping-fabrication-erection'],
  },
  {
    slug: 'industrial-equipment-installation',
    name: 'Industrial Equipment Installation',
    shortName: 'Equipment Installation',
    category: 'industrial-maintenance',
    categoryLabel: 'Industrial Maintenance',
    categoryCode: 'C',
    hasDetailedProfile: false,
    image: IMAGES.frpTanks,
    imageAlt: 'Industrial tanks and process equipment erected neatly inside a containment yard',
    seoTitle: 'Industrial Equipment Installation India | USBG Composite',
    seoDescription:
      'Industrial equipment installation services across India by USBG Composite Solutions. Contact us to discuss drawings and site mobilization.',
    primaryKeyword: 'industrial equipment installation India',
    overview:
      'USBG Composite Solutions provides Industrial Equipment Installation under our Industrial Maintenance capability for plants across India.',
    description: [
      'Equipment installation scopes are planned and executed strictly against client drawings, rigging constraints, and site safety procedures. Our teams coordinate transparently alongside plant project managers in both live facilities and turnaround windows.',
      'Send your installation drawings and timeline to request a project proposal.',
    ],
    relatedSlugs: ['frp-tank-manufacturing-installation', 'industrial-piping-fabrication-erection', 'mechanical-maintenance-support'],
  },

  // ================= D. FRP STRUCTURAL PRODUCTS =================
  {
    slug: 'frp-grating-installation',
    name: 'FRP Grating Installation',
    shortName: 'FRP Grating Installation',
    category: 'frp-structural',
    categoryLabel: 'FRP Structural Products',
    categoryCode: 'D',
    hasDetailedProfile: true,
    image: IMAGES.frpGrating,
    imageAlt: 'Safety-yellow FRP molded grating walkway installed over industrial water treatment basins',
    seoTitle: 'FRP Grating Installation India | USBG Composite Solutions',
    seoDescription:
      'Industrial FRP grating installation across India for walkways, trenches, platforms, and corrosive ETP zones. Request a quote from USBG Composite.',
    primaryKeyword: 'FRP grating installation India',
    overview:
      'Precision cutting, edge sealing, and hold-down installation of corrosion-resistant FRP molded and pultruded grating panels for industrial walkways, trench covers, stair treads, and platforms.',
    description: [
      'In coastal refineries, chemical tank farms, cooling towers, and ETP plants, galvanized steel grating corrodes rapidly—creating tripping risks and costly replacement cycles. FRP grating provides a lightweight, non-conductive alternative designed to resist corrosion in demanding industrial zones.',
      'USBG Composite Solutions installs safety-yellow, grey, or green FRP grating systems with neat field cutting around pipe penetrations, resin-sealed cut edges, and stainless-steel hold-down clips designed for secure footing.',
    ],
    scopeOfWork: [
      'Platform frame measurement, span checks, and panel cutting layout to reduce wastage',
      'Clean cutting around pipes, columns, valves, and irregular floor openings',
      'Resin edge-sealing of all cut faces to preserve moisture and chemical resistance',
      'Installation of SS hold-down clips (M-clips, C-clips, or J-clips) at specified centers',
      'Coordination with FRP stair tread nosings and toe-board/kickplate interfaces',
    ],
    keyFeatures: [
      'Non-corrosive fiberglass composite construction suited to wet and acidic areas',
      'Anti-slip gritted or meniscus top surface supporting safe operator footing',
      'Lightweight panels that can be handled safely without heavy cranes',
      'Electrically non-conductive and low maintenance over long service intervals',
    ],
    processSteps: [
      { step: '01', title: 'Span & Layout Check', caption: 'Verify bearing bar orientation against supporting beam spans and loading layout.' },
      { step: '02', title: 'Measure & Cut', caption: 'Mark pipe cutouts precisely and trim FRP panels using appropriate carbide/diamond blades.' },
      { step: '03', title: 'Edge Sealing', caption: 'Seal every exposed fiberglass cut edge with compatible resin before final fixing.' },
      { step: '04', title: 'Clip Fastening', caption: 'Anchor panels evenly using corrosion-resistant stainless steel hold-down clips.' },
      { step: '05', title: 'Walkdown Check', caption: 'Confirm flush seams, firm seating without rocking, and clean site handover.' },
    ],
    qualityAssurance: [
      'Checking bearing bar direction so load spans align directly across supporting steelwork',
      'Confirming zero exposed raw glass fibers left unsealed on cut edges',
      'Tightness check across hold-down clips and panel-to-panel edge alignment',
    ],
    safetyEnvironment: [
      'Respiratory masks, goggles, and sleeves during FRP cutting to manage airborne glass dust',
      'Full fall-protection harnesses and edge barricades over open sumps and elevated beams',
      'Immediate collection and safe disposal of FRP trimmings and dust',
    ],
    applications: [
      'Water & Wastewater Treatment (ETP/STP Basins)',
      'Chemical & Petrochemical Walkways',
      'Trench Covers & Drain Platforms',
      'Marine, Offshore & Desalination Jetties',
      'Electroplating & Acid Storage Dykes',
    ],
    faqs: [
      {
        question: 'Why must cut edges on FRP grating be sealed?',
        answer: 'Cutting exposes bare glass fibers. Sealing cut edges with compatible resin helps prevent moisture and aggressive chemicals from wicking into the panel laminate.',
      },
      {
        question: 'What fastener material is recommended for securing FRP grating?',
        answer: 'Stainless steel hold-down clips (M, C, or J clips depending on layout) are commonly recommended to match the corrosion resistance of the grating.',
      },
      {
        question: 'Can FRP grating be installed over existing concrete trenches?',
        answer: 'Yes. With smooth concrete rebate ledges and verified span spacing, FRP grating panels serve as easy-to-lift trench covers designed to resist corrosion.',
      },
    ],
    relatedSlugs: [
      'frp-handrail-walkway-installation',
      'frp-fencing-road-divider-installation',
      'frp-lining-application',
      'frp-tank-manufacturing-installation',
    ],
  },
  {
    slug: 'frp-handrail-walkway-installation',
    name: 'FRP Handrail & Walkway Installation',
    shortName: 'FRP Handrails & Walkways',
    category: 'frp-structural',
    categoryLabel: 'FRP Structural Products',
    categoryCode: 'D',
    hasDetailedProfile: true,
    image: IMAGES.frpGrating,
    imageAlt: 'Safety-yellow FRP handrails and elevated composite walkway platform in an industrial plant',
    seoTitle: 'FRP Handrail & Walkway Installation India | USBG',
    seoDescription:
      'Industrial FRP handrail and walkway installation contractor across India for chemical, ETP, power, and coastal facilities. Request a quote from USBG.',
    primaryKeyword: 'FRP handrail and walkway installation India',
    overview:
      'Complete installation of pultruded FRP handrail systems, toe boards, ladders, and elevated composite walkways engineered for high-visibility safety in corrosive and electrical zones.',
    description: [
      'Rusting painted handrails demand constant repainting and can weaken unexpectedly inside acidic, humid, or marine environments. Pultruded FRP handrails and walkways eliminate rust staining while offering electrical non-conductivity and strong visibility.',
      'USBG Composite Solutions erects integrated walkway assemblies combining FRP structural members, safety-yellow handrails, kickplates, and anti-slip grating decks with clean alignment across tank tops, clarifiers, and pipe bridges.',
    ],
    scopeOfWork: [
      'Measurement, layout marking, and anchoring of FRP base shoes or side-mount brackets',
      'Assembly of vertical stanchions, top rails, mid rails, and continuous kickplates/toe boards',
      'Installation of FRP walkway framing, cross-bracing, grating decks, and access stairs',
      'Resin-sealing of drilled holes and cut pultruded section ends',
      'Rigidity check, fastener verification, and safety walkdown handover',
    ],
    keyFeatures: [
      'Non-conductive alternative designed to resist corrosion compared to painted or galvanized steel railings',
      'High-visibility safety-yellow finish reducing ongoing repainting maintenance',
      'Neat modular bolted-and-bonded joints suitable for tight plant rooftops and tanks',
      'Coordinated installation alongside FRP grating and tank access platforms',
    ],
    processSteps: [
      { step: '01', title: 'Site Layout', caption: 'Mark stanchion spacing, corners, gate openings, and structural tie-in points.' },
      { step: '02', title: 'Anchor Brackets', caption: 'Fix base plates or side brackets using corrosion-resistant anchor bolts.' },
      { step: '03', title: 'Rail & Toe-Board Build', caption: 'Fit vertical posts, horizontal rails, elbows, and continuous kickplates.' },
      { step: '04', title: 'Seal & Fasten', caption: 'Seal all cut faces and bolt or bond joints securely for smooth rigidity.' },
      { step: '05', title: 'Final Check', caption: 'Verify plumb alignment, hand-feel smoothness, and firm rail stability.' },
    ],
    qualityAssurance: [
      'Post-spacing and rail-height checks matching site safety drawings',
      'Verification of sealed cut edges and complete bolt tightening at every joint',
      'Inspection of joints for smooth burr-free grip surfaces along walkways',
    ],
    safetyEnvironment: [
      'Lifelines, safety harnesses, and barricaded drop zones during elevated walkway assembly',
      'PPE including eye protection and dust masks during FRP cutting and drilling',
      'Clean walkway clearance and removal of loose hardware before handover',
    ],
    applications: [
      'ETP / STP Clarifier Bridges & Walkways',
      'Chemical Tank Farms & Bund Access Platforms',
      'Power Plants, Substations & Cable Corridors',
      'Desalination & Marine Coastal Facilities',
      'Fertilizer & Steel Plant Elevated Decks',
    ],
    faqs: [
      {
        question: 'Why choose FRP handrails near electrical substations or chemical tanks?',
        answer: 'FRP is electrically non-conductive and resists acid fumes, damp air, and salt spray without rusting or peeling.',
      },
      {
        question: 'Can FRP handrails be combined with existing concrete or steel walkways?',
        answer: 'Yes. Using base-mounted shoes or side-mounted stainless brackets, FRP handrails can be anchored onto concrete curbs, steel stringers, or new FRP structural decks.',
      },
      {
        question: 'Do you handle both grating decks and handrails together?',
        answer: 'Yes. Installing both under a single team ensures seamless post alignment, clean grating cutouts around stanchions, and coordinated safety handover.',
      },
    ],
    relatedSlugs: [
      'frp-grating-installation',
      'frp-fencing-road-divider-installation',
      'frp-tank-manufacturing-installation',
    ],
  },
  {
    slug: 'frp-fencing-road-divider-installation',
    name: 'FRP Fencing & Road Divider Installation',
    shortName: 'FRP Fencing & Dividers',
    category: 'frp-structural',
    categoryLabel: 'FRP Structural Products',
    categoryCode: 'D',
    hasDetailedProfile: true,
    image: IMAGES.frpGrating,
    imageAlt: 'High-visibility yellow FRP safety fencing and perimeter demarcation system in an industrial site',
    seoTitle: 'FRP Fencing & Road Divider Installation India | USBG',
    seoDescription:
      'FRP fencing and road divider installation designed to resist corrosion across India for industrial plants, electrical yards, and internal roads. Contact USBG Composite.',
    primaryKeyword: 'FRP fencing and road divider installation India',
    overview:
      'Installation of lightweight, corrosion-resistant FRP safety fencing, transformer yard barricades, and industrial road dividers engineered for visibility and low maintenance.',
    description: [
      'Industrial internal roads, electrical switchyards, and coastal plant boundaries require durable demarcation that does not rust away or pose conductive hazards. FRP fencing panels and composite road dividers offer bright, long-lasting visual separation with fast installation.',
      'USBG Composite Solutions installs neatly aligned perimeter fencing, machine/switchyard safety guards, and internal traffic dividers anchored cleanly to concrete aprons, curbs, or foundations.',
    ],
    scopeOfWork: [
      'Boundary alignment marking, post center layout, and ground surface verification',
      'Anchoring or grouting of FRP fence posts and base plates along straight and curved runs',
      'Assembly of FRP fencing panels, gates, latching hardware, and corner connectors',
      'Placement, alignment, and anchoring of FRP road dividers along internal plant routes',
      'Final line-straightness inspection and clean site handover',
    ],
    keyFeatures: [
      'Non-conductive material ideal around electrical yards, transformers, and cable zones',
      'Composite durability designed to resist rust in humid, coastal, and chemical campuses',
      'Pigmented high-visibility finish designed to reduce recurring painting costs',
      'Fast modular erection with minimal disruption to internal plant traffic',
    ],
    processSteps: [
      { step: '01', title: 'Marking & Layout', caption: 'Chalk-line perimeter boundaries, post centers, gate widths, and traffic flow lanes.' },
      { step: '02', title: 'Post Fixing', caption: 'Drill and anchor base plates or grout vertical posts neatly in plumb alignment.' },
      { step: '03', title: 'Panel & Divider Mount', caption: 'Fit fencing panels or interlock road dividers smoothly along marked lines.' },
      { step: '04', title: 'Hardware & Sealing', caption: 'Tighten corrosion-resistant fasteners and seal exposed cut ends.' },
      { step: '05', title: 'Final Walkdown', caption: 'Check structural stability, gate operation, and clear traffic visibility.' },
    ],
    qualityAssurance: [
      'String-line straightness and vertical plumb verification along completed runs',
      'Anchor torque and concrete edge-distance checks to prevent pull-out',
      'Inspection of smooth corners and safe clearance around pedestrian crossings',
    ],
    safetyEnvironment: [
      'Traffic cones, spotters, and temporary barricades during internal road installations',
      'Safety distance compliance and electrical permits when working near live switchyards',
      'Safe dust management during concrete drilling and FRP trimming',
    ],
    applications: [
      'Electrical Switchyards & Transformer Enclosures',
      'Internal Industrial Plant Roadways & Loading Bays',
      'Chemical Plant Perimeter Demarcation',
      'Coastal, Port & Desalination Campuses',
      'Water Treatment & Power Station Facilities',
    ],
    faqs: [
      {
        question: 'Why is FRP fencing preferred around transformers and electrical yards?',
        answer: 'FRP is electrically non-conductive and resists corrosion without requiring grounding like metallic chain-link or painted steel fencing.',
      },
      {
        question: 'Can FRP fencing be installed without halting internal plant vehicle traffic?',
        answer: 'Yes. Work is typically sequenced in short barricaded sections with clear spotter coordination to keep plant logistics moving safely.',
      },
      {
        question: 'Where can FRP road dividers be anchored?',
        answer: 'Composite road dividers can be anchored onto concrete or paved internal plant roads using suitable mechanical fasteners per site specifications.',
      },
    ],
    relatedSlugs: [
      'frp-handrail-walkway-installation',
      'frp-grating-installation',
      'frp-tank-manufacturing-installation',
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesByCategory(category: ServiceCategoryKey): ServiceItem[] {
  return SERVICES.filter((s) => s.category === category);
}
