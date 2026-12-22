import { COMPANY, IMAGES } from './company';

export interface CityLocation {
  slug: string;
  city: string;
  state: string;
  isHeadOffice: boolean;
  officeLabel: string;
  address: string;
  regionTag: string;
  seoTitle: string;
  seoDescription: string;
  heroHeading: string;
  intro: string;
  localBody: string[];
  industrialFocus: string[];
  nearbyCorridors: string;
  featuredServiceSlugs: string[];
  image: string;
}

export const LOCATIONS: CityLocation[] = [
  {
    slug: 'mumbai',
    city: 'Mumbai',
    state: 'Maharashtra',
    isHeadOffice: true,
    officeLabel: 'Head Office & Corporate Office',
    address: COMPANY.headOffice.full,
    regionTag: 'West India · Headquarters',
    seoTitle: 'FRP Lining & Piping Contractor Mumbai | USBG Composite',
    seoDescription:
      'USBG Composite Solutions headquarters in Bhiwandi, Mumbai. FRP/GRP piping, lining, HDPE butt fusion, and shutdown services across Maharashtra.',
    heroHeading: 'Composite Engineering & Corrosion Protection in Mumbai',
    intro:
      'From our head office in Bhiwandi, Mumbai (Maharashtra), USBG Composite Solutions coordinates engineering supervision, material planning, and rapid crew mobilization across the Mumbai Metropolitan Region, Thane-Belapur, Taloja, Ambernath, Dombivli, and PAN India project sites.',
    localBody: [
      'Mumbai and its surrounding MIDC belts host one of India’s densest concentrations of specialty chemical plants, pharmaceutical API manufacturers, electroplating units, refineries, and industrial ETP/ZLD stations. Coastal humidity paired with aggressive process effluents accelerates corrosion across mild steel pipelines, painted walkways, and concrete sumps.',
      'Being headquartered directly in Bhiwandi along the Kalyan Road industrial corridor enables responsive site surveys, face-to-face technical meetings with plant maintenance heads, and coordinated dispatch of HDPE fusion machines, lamination consumables, and trained crews.',
      'Whether supporting a new chemical tank farm installation in Taloja, relining an equalization basin in Ambernath, or executing FRP grating walkways along Thane-Belapur, our head office serves as the central execution hub for transparent communication and disciplined safety compliance.',
    ],
    industrialFocus: [
      'Chemical & Pharmaceutical API Plants',
      'Electroplating & Surface Finishing Units',
      'Oil, Gas & Coastal Tank Terminals',
      'Municipal & Industrial ETP / STP Facilities',
    ],
    nearbyCorridors: 'Bhiwandi, Thane-Belapur MIDC, Taloja MIDC, Ambernath, Dombivli, Tarapur, and Mahad',
    featuredServiceSlugs: [
      'frp-lining-application',
      'frp-grp-pipeline-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-grating-installation',
    ],
    image: IMAGES.heroPiping,
  },
  {
    slug: 'pune',
    city: 'Pune',
    state: 'Maharashtra',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Pune Corporate Office Street Address, PIN Code, Maharashtra]',
    regionTag: 'West India · Maharashtra',
    seoTitle: 'FRP Piping & Corrosion Protection Pune | USBG Composite',
    seoDescription:
      'Industrial FRP piping, HDPE butt fusion, PVC lining, and FRP grating installations serving Pune, Pimpri-Chinchwad, Chakan, and Ranjangaon.',
    heroHeading: 'Composite Piping & Lining Services in Pune',
    intro:
      'USBG Composite Solutions supports manufacturing, automotive surface-treatment, pharmaceutical, and utility facilities across Pune’s industrial belts with single-source composite piping and corrosion-protection execution.',
    localBody: [
      'Industrial estates around Pimpri-Chinchwad, Chakan, Bhosari, Talegaon, and Ranjangaon rely heavily on reliable paint-shop effluent lines, plating bath protection, utility water headers, and organized zero-liquid-discharge (ZLD) treatment plants. Conventional coated steel frequently struggles against washdown chemicals and continuous moisture.',
      'From our Maharashtra headquarters in nearby Bhiwandi and corporate office presence in Pune, we coordinate swift site walkdowns, isometric verification, and live-plant execution minimizing disruption to high-tempo manufacturing lines.',
      'Our scope across the Pune belt covers PVC/CPVC and PPH dosing lines, HDPE effluent headers, FRP tank installations, ETP tank linings, and high-visibility yellow FRP grating and handrail assemblies engineered for long, low-maintenance operation.',
    ],
    industrialFocus: [
      'Automotive Surface Treatment & Electroplating',
      'Pharmaceutical & Biotechnology Plants',
      'Food & Beverage Processing Utilities',
      'Industrial ETP / STP & ZLD Yards',
    ],
    nearbyCorridors: 'Pimpri-Chinchwad, Chakan MIDC, Bhosari, Ranjangaon, Talegaon, and Kurkumbh',
    featuredServiceSlugs: [
      'pvc-cpvc-upvc-pipeline-jointing',
      'pvc-lining',
      'pph-pipeline-jointing-installation',
      'frp-grating-installation',
    ],
    image: IMAGES.compositePiping,
  },
  {
    slug: 'surat',
    city: 'Surat',
    state: 'Gujarat',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Surat Corporate Office Street Address, PIN Code, Gujarat]',
    regionTag: 'West India · South Gujarat',
    seoTitle: 'FRP Lining & HDPE Piping Contractor Surat | USBG',
    seoDescription:
      'FRP lining, HDPE geomembrane, effluent piping, and FRP grating installations for textile, dyeing, and Hazira industrial plants in Surat.',
    heroHeading: 'Composite Solutions for Surat & Hazira Industries',
    intro:
      'Serving Surat’s dynamic textile wet-processing parks and the heavy industrial corridor of Hazira, USBG Composite Solutions delivers composite piping designed to resist corrosion, ETP tank linings, and industrial walkways.',
    localBody: [
      'South Gujarat’s industrial backbone blends massive textile dyeing and printing clusters in Pandesara, Sachin, and Kadodara with heavy petrochemical, steel, power, and port infrastructure in Hazira. Both sectors depend on resilient effluent handling and chemical-resistant containment.',
      'Coastal air combined with hot alkaline dye liquors and acidic pickling or process chemicals accelerates deterioration of concrete channels and bare steel grating. Our teams deploy FRP linings, HDPE geomembrane sheets, AR brick floors, and composite walkways designed to resist corrosion in continuous industrial exposure.',
      'Through coordinated scheduling from our Surat office and Mumbai hub, we support greenfield installations, urgent tank repairs, and planned shutdown tie-ins with transparent site reporting.',
    ],
    industrialFocus: [
      'Textile Dyeing, Printing & CETP/ETP Plants',
      'Petrochemical & Heavy Steel Plants (Hazira)',
      'Coastal Marine & Power Utilities',
      'Specialty Chemical Manufacturing',
    ],
    nearbyCorridors: 'Hazira, Sachin GIDC, Pandesara, Kadodara, Kim, and Vapi',
    featuredServiceSlugs: [
      'hdpe-membrane-sheet-application',
      'frp-lining-application',
      'hdpe-pipeline-butt-fusion-jointing',
      'ar-brick-lining',
    ],
    image: IMAGES.corrosionLining,
  },
  {
    slug: 'vadodara',
    city: 'Vadodara',
    state: 'Gujarat',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Vadodara Corporate Office Street Address, PIN Code, Gujarat]',
    regionTag: 'West India · Central Gujarat',
    seoTitle: 'FRP Piping & Corrosion Protection Vadodara | USBG',
    seoDescription:
      'FRP/GRP pipeline installation, tank rehabilitation, AR brick lining, and HDPE butt fusion for Vadodara, Nandesari, and Savli industrial plants.',
    heroHeading: 'Composite Engineering in Vadodara',
    intro:
      'Positioned along Gujarat’s premier chemical and engineering corridor, our Vadodara corporate office supports process plants, refineries, and fertilizer facilities with practical composite piping and corrosion-protection services.',
    localBody: [
      'Vadodara—spanning Nandesari, Makarpura, Savli, Waghodia, and nearby petrochemical hubs—has deep operational demand for reliable acid transfer piping, lined concrete equalization tanks, and skilled turnaround maintenance support.',
      'Managing separate vendors for FRP pipe erection, tank repair, and concrete lining often extends critical shutdown windows. USBG Composite Solutions streamlines execution by offering single-source coordination covering piping, linings, tank rehab, and structural FRP safety walkways.',
      'Our site teams prioritize clear pre-job walkdowns, disciplined resin preparation, documented inspection checkpoints, and strict permit-to-work adherence inside active chemical facilities.',
    ],
    industrialFocus: [
      'Petrochemical, Refinery & Chemical Complexes',
      'Fertilizer & Agrochemical Facilities',
      'Pharmaceutical & API Estates',
      'Power & Heavy Engineering Plants',
    ],
    nearbyCorridors: 'Nandesari GIDC, Makarpura, Savli, Waghodia, Halol, and Karjan',
    featuredServiceSlugs: [
      'frp-grp-pipeline-installation',
      'frp-tank-repair-rehabilitation',
      'ar-brick-lining',
      'industrial-piping-fabrication-erection',
    ],
    image: IMAGES.frpTanks,
  },
  {
    slug: 'bharuch',
    city: 'Bharuch',
    state: 'Gujarat',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Bharuch Corporate Office Street Address, PIN Code, Gujarat]',
    regionTag: 'West India · Gujarat Chemical Belt',
    seoTitle: 'FRP Piping & Lining Contractor Bharuch, Dahej & Ankleshwar',
    seoDescription:
      'Industrial FRP piping, PPH jointing, corrosion lining, and shutdown crews serving Bharuch, Ankleshwar, Dahej, and Panoli chemical estates.',
    heroHeading: 'Industrial Composite Services in Bharuch & Dahej',
    intro:
      'Bharuch anchors India’s largest specialty chemical and pharmaceutical clusters across Ankleshwar, Panoli, Jhagadia, and the coastal Dahej PCPIR. USBG Composite Solutions provides dedicated composite piping and lining execution across the entire belt.',
    localBody: [
      'Few regions place higher chemical corrosion demands on industrial assets than Bharuch district. Continuous acid storage, multi-product API synthesis, coastal desalination utilities, and stringent effluent containment require well-executed FRP, HDPE, PPH, and brick-lining systems.',
      'From tank farms in Dahej to tightly packed process blocks in Ankleshwar and Panoli, our crews understand how to execute safely around live chemical racks, confined concrete sumps, and high-accountability turnaround schedules.',
      'We deploy scalable manpower for piping installation, tank rehabilitation, geomembrane pond lining, and FRP grating installations tailored to each plant’s exact specifications.',
    ],
    industrialFocus: [
      'Specialty Chemical & Agrochemical Hubs',
      'Dahej PCPIR Petrochemicals & Desalination',
      'API & Bulk Drug Facilities (Ankleshwar / Panoli)',
      'Common Effluent Treatment & ZLD Networks',
    ],
    nearbyCorridors: 'Ankleshwar GIDC, Dahej PCPIR, Panoli, Jhagadia, Vilayat, and Palej',
    featuredServiceSlugs: [
      'frp-lining-application',
      'pph-pipeline-jointing-installation',
      'frp-grp-pipeline-installation',
      'ar-brick-lining',
    ],
    image: IMAGES.heroPiping,
  },
  {
    slug: 'jamnagar',
    city: 'Jamnagar',
    state: 'Gujarat',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Jamnagar Corporate Office Street Address, PIN Code, Gujarat]',
    regionTag: 'West India · Saurashtra Coast',
    seoTitle: 'Composite Piping & FRP Services Jamnagar | USBG',
    seoDescription:
      'Seawater-resistant FRP/GRP piping, HDPE butt fusion, rubber lining, and FRP walkways serving Jamnagar refineries, ports, and coastal industries.',
    heroHeading: 'Corrosion-Resistant Composite Solutions in Jamnagar',
    intro:
      'Supporting Saurashtra’s major refining, petrochemical, salt, power, and port infrastructure, USBG Composite Solutions executes durable composite piping and marine-grade corrosion protection across Jamnagar.',
    localBody: [
      'Operating along the Gulf of Kutch means continuous exposure to humid salt air, brackish or seawater cooling lines, and demanding coastal chemical processes. Traditional carbon steel handrails, fencing, and unlined utility headers require constant upkeep in these conditions.',
      'USBG Composite Solutions delivers FRP/GRP and HDPE pipeline installations, geomembrane basin linings, rubber linings for abrasive vessels, and non-corrosive safety-yellow FRP grating and handrail systems suited to coastal durability.',
      'Our team coordinates closely with plant safety and turnaround planners to support both greenfield utility projects and rapid shutdown interventions.',
    ],
    industrialFocus: [
      'Refining & Petrochemical Complexes',
      'Desalination & Seawater Utility Loops',
      'Marine Terminals, Jetties & Power Stations',
      'Mineral Salt & Chemical Processing',
    ],
    nearbyCorridors: 'Moti Khavdi, Sikka, Bedi Port, Dared GIDC, and Vadinar corridor',
    featuredServiceSlugs: [
      'frp-grp-pipeline-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-handrail-walkway-installation',
      'rubber-lining',
    ],
    image: IMAGES.frpGrating,
  },
  {
    slug: 'jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Jaipur Corporate Office Street Address, PIN Code, Rajasthan]',
    regionTag: 'North-West India · Rajasthan',
    seoTitle: 'FRP Piping & Corrosion Protection Jaipur | USBG Composite',
    seoDescription:
      'Industrial HDPE butt fusion, FRP piping, water treatment lining, and FRP structural installations across Jaipur, Bhiwadi, and Rajasthan.',
    heroHeading: 'Composite Engineering & Utility Piping in Jaipur',
    intro:
      'Serving Rajasthan’s central industrial and manufacturing hubs, our Jaipur corporate office coordinates composite piping, wastewater containment linings, and FRP structural installations for plants across the region.',
    localBody: [
      'From Sitapura, Vishwakarma, and Bagru around Jaipur to industrial corridors stretching toward Ajmer, Kishangarh, and Neemrana, facilities rely on efficient raw-water transport, ETP/STP basins targeting leak-free operation, and low-maintenance utility accessways.',
      'In arid climates with high ambient summer heat and hard mineral-heavy water, HDPE butt fusion pipelines and UV-stabilized composite walkways offer reliable long-term performance with minimal scaling or rust.',
      'USBG Composite Solutions provides structured project coordination, clean installation execution, and transparent technical communication for both industrial plants and utility contractors across Rajasthan.',
    ],
    industrialFocus: [
      'Water & Wastewater Treatment (ETP/STP / ZLD)',
      'Textile, Dyeing & Food Processing Units',
      'Engineering & Manufacturing Parks',
      'Chemical Storage & Utility Corridors',
    ],
    nearbyCorridors: 'Sitapura, Vishwakarma Industrial Area, Bagru, Kaladera, Kishangarh, and Neemrana',
    featuredServiceSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'hdpe-membrane-sheet-application',
      'pvc-cpvc-upvc-pipeline-jointing',
      'frp-grating-installation',
    ],
    image: IMAGES.compositePiping,
  },
  {
    slug: 'udaipur',
    city: 'Udaipur',
    state: 'Rajasthan',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Udaipur Corporate Office Street Address, PIN Code, Rajasthan]',
    regionTag: 'North-West India · South Rajasthan',
    seoTitle: 'Mining & Smelter Corrosion Protection Udaipur | USBG',
    seoDescription:
      'Rubber lining, AR brick lining, HDPE tailings piping, and FRP grating installations for Udaipur mining, smelter, and chemical plants.',
    heroHeading: 'Industrial Lining & Piping Services in Udaipur',
    intro:
      'Udaipur sits at the heart of India’s non-ferrous mining, zinc smelting, mineral beneficiation, and chemical sector. USBG Composite Solutions delivers rugged corrosion-protection linings and composite piping engineered for these demanding environments.',
    localBody: [
      'Zinc smelters, acid plants, fertilizer units, and mineral processing sites face a dual challenge: severe chemical attack alongside heavy slurry abrasion. Unprotected steel tanks and concrete cellhouse floors wear rapidly without specialized lining barriers.',
      'Our capabilities directly address this industrial profile through rubber lining, AR brick lining over impervious membranes, FRP tank installation and repair, and long-distance HDPE butt fusion slurry and raw-water pipelines.',
      'Non-conductive FRP grating and safety handrails also support operator safety across acidic tankhouses and electrical corridors throughout southern Rajasthan.',
    ],
    industrialFocus: [
      'Zinc & Non-Ferrous Smelters',
      'Mining & Mineral Beneficiation Plants',
      'Sulfuric Acid & Fertilizer Units',
      'Cement & Industrial Water Utilities',
    ],
    nearbyCorridors: 'Debari, Dariba, Madri, Kaladwas, Jhamarkotra, and Rajsamand',
    featuredServiceSlugs: [
      'rubber-lining',
      'ar-brick-lining',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-grating-installation',
    ],
    image: IMAGES.corrosionLining,
  },
  {
    slug: 'chittorgarh',
    city: 'Chittorgarh',
    state: 'Rajasthan',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Chittorgarh Corporate Office Street Address, PIN Code, Rajasthan]',
    regionTag: 'North-West India · Rajasthan',
    seoTitle: 'HDPE Piping & FRP Services Chittorgarh | USBG Composite',
    seoDescription:
      'Industrial HDPE pipeline fusion, rubber lining, AR brick lining, and shutdown maintenance support for cement and smelter plants in Chittorgarh.',
    heroHeading: 'Composite & Maintenance Support in Chittorgarh',
    intro:
      'Chittorgarh anchors major cement plants, zinc smelting complexes, power utilities, and mining operations. USBG Composite Solutions provides dependable composite piping, corrosion linings, and shutdown execution support across the district.',
    localBody: [
      'Large-scale cement and metallurgical operations require continuous water conveyance, reliable chemical containment for captive utilities, and disciplined execution during tight annual plant shutdown windows.',
      'Our field crews mobilize hydraulic HDPE butt fusion equipment, FRP lamination teams, and structural grating installers tailored directly to plant timelines and permit-to-work systems.',
      'From installing non-conductive FRP fencing around power switchyards to repairing composite equipment and lining effluent basins, our Chittorgarh presence supports regional industrial reliability.',
    ],
    industrialFocus: [
      'Integrated Cement Plants & Captive Power',
      'Zinc Smelting & Acid Handling Facilities',
      'Mining Raw-Water & Tailings Corridors',
      'Industrial Effluent & Containment Sumps',
    ],
    nearbyCorridors: 'Chanderiya, Nimbahera, Shambhupura, Chanderia Industrial Area, and Bhilwara belt',
    featuredServiceSlugs: [
      'hdpe-pipeline-butt-fusion-jointing',
      'rubber-lining',
      'frp-fencing-road-divider-installation',
      'plant-shutdown-maintenance',
    ],
    image: IMAGES.frpTanks,
  },
  {
    slug: 'indore',
    city: 'Indore',
    state: 'Madhya Pradesh',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Indore Corporate Office Street Address, PIN Code, Madhya Pradesh]',
    regionTag: 'Central India · Madhya Pradesh',
    seoTitle: 'FRP Piping & Lining Contractor Indore & Pithampur | USBG',
    seoDescription:
      'Industrial FRP/PPH piping, PVC/CPVC utility lines, and ETP tank linings serving Indore, Pithampur, Dewas, and Sanwer Road plants.',
    heroHeading: 'Composite Engineering Solutions in Indore & Pithampur',
    intro:
      'Serving Madhya Pradesh’s largest manufacturing corridor—including Pithampur, Dewas, and Sanwer Road—USBG Composite Solutions delivers corrosion-resistant piping, tank linings, and industrial safety walkways.',
    localBody: [
      'Indore and Pithampur host major pharmaceutical formulations, API plants, automotive component makers, food processors, and textile units. Every one of these sectors relies on clean utility piping, resilient chemical dosing lines, and leak-tight ETP/STP containment.',
      'USBG Composite Solutions executes PVC/CPVC/UPVC, PPH, and HDPE pipeline installations alongside FRP tank linings and grating trench covers designed to resist corrosion and simplify ongoing plant housekeeping.',
      'With flexible workforce deployment from our Indore office and central Maharashtra engineering team, we align smoothly with both new facility build-outs and scheduled maintenance outages.',
    ],
    industrialFocus: [
      'Pharmaceutical & API Manufacturing (Pithampur)',
      'Food, Beverage & Agro-Processing Plants',
      'Automotive Surface-Treatment & Engineering Units',
      'ETP / STP & ZLD Containment Systems',
    ],
    nearbyCorridors: 'Pithampur Industrial Area, Dewas, Sanwer Road, Ujjain, and Mhow',
    featuredServiceSlugs: [
      'pvc-cpvc-upvc-pipeline-jointing',
      'pph-pipeline-jointing-installation',
      'frp-lining-application',
      'frp-grating-installation',
    ],
    image: IMAGES.compositePiping,
  },
  {
    slug: 'bhopal',
    city: 'Bhopal',
    state: 'Madhya Pradesh',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Bhopal Corporate Office Street Address, PIN Code, Madhya Pradesh]',
    regionTag: 'Central India · Madhya Pradesh',
    seoTitle: 'FRP Lining & Piping Services Bhopal & Mandideep | USBG',
    seoDescription:
      'Industrial composite piping, FRP tank installation, corrosion lining, and FRP handrails serving Bhopal, Mandideep, and Govindpura units.',
    heroHeading: 'Composite Piping & Corrosion Protection in Bhopal',
    intro:
      'Our Bhopal corporate office supports industrial units across Govindpura, Mandideep, and central Madhya Pradesh with practical FRP, HDPE, thermoplastic piping, and protective lining services.',
    localBody: [
      'Facilities in Mandideep and Govindpura span heavy electrical manufacturing, pharmaceuticals, chemicals, textiles, and municipal water utilities. Corrosion protection for effluent channels, chemical tanks, and utility piping plays a direct role in uninterrupted plant operations.',
      'USBG Composite Solutions supplies skilled crews for HDPE butt fusion, FRP/GRP piping, tank repair and installation, protective resin or geomembrane linings, and non-conductive FRP fencing and walkways suited for electrical equipment zones.',
      'We focus on transparent technical scopes, disciplined safety practices, and clear coordination alongside plant engineering teams.',
    ],
    industrialFocus: [
      'Heavy Electrical & Engineering Plants',
      'Pharmaceutical & Chemical Units (Mandideep)',
      'Textile & Food Utility Centers',
      'Power & Municipal Water Infrastructure',
    ],
    nearbyCorridors: 'Mandideep, Govindpura Industrial Area, Raisen, Itarsi, and Vidisha',
    featuredServiceSlugs: [
      'frp-tank-manufacturing-installation',
      'frp-fencing-road-divider-installation',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-lining-application',
    ],
    image: IMAGES.frpTanks,
  },
  {
    slug: 'angul',
    city: 'Angul',
    state: 'Odisha',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Angul Corporate Office Street Address, PIN Code, Odisha]',
    regionTag: 'East India · Odisha Industrial Belt',
    seoTitle: 'Steel & Power Plant FRP Services Angul | USBG Composite',
    seoDescription:
      'AR brick lining, rubber lining, HDPE pipelines, and FRP grating installations for steel, smelter, mining, and power plants in Angul, Odisha.',
    heroHeading: 'Heavy Industrial Composite Services in Angul',
    intro:
      'Angul and the surrounding Talcher–Kalinga Nagar belt form one of eastern India’s most critical corridors for steel, aluminium, coal power, and mining operations. USBG Composite Solutions delivers corrosion-protection linings and composite piping built for heavy industrial duty.',
    localBody: [
      'Integrated steelworks, aluminium smelters, and captive thermal power plants in Odisha handle aggressive pickling acids, ash slurries, chemical regeneration tanks, and high-volume cooling water circuits across demanding operating schedules.',
      'Our team deploys AR brick lining, rubber lining, FRP lining, HDPE butt fusion pipeline laying, and FRP walkways and handrails designed to resist corrosion and tailored to metallurgical and power plant safety requirements.',
      'With scalable manpower mobilization suited to annual turnarounds and greenfield utility packages, our Angul corporate office supports responsive execution across Odisha.',
    ],
    industrialFocus: [
      'Integrated Steel & Pickling Complexes',
      'Aluminium Smelters & Captive Power Plants',
      'Mining, Coal Washeries & Slurry Pipelines',
      'Heavy Industrial Effluent & Ash Ponds',
    ],
    nearbyCorridors: 'Talcher, Banarpal, Meramandali, Dhenkanal, Jharsuguda, and Kalinga Nagar',
    featuredServiceSlugs: [
      'ar-brick-lining',
      'rubber-lining',
      'hdpe-pipeline-butt-fusion-jointing',
      'frp-handrail-walkway-installation',
    ],
    image: IMAGES.heroPiping,
  },
  {
    slug: 'visakhapatnam',
    city: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Visakhapatnam Corporate Office Street Address, PIN Code, Andhra Pradesh]',
    regionTag: 'South-East India · Coastal AP',
    seoTitle: 'FRP Piping & Marine Corrosion Protection Vizag | USBG',
    seoDescription:
      'Coastal FRP/GRP piping, HDPE lines, pharma ETP linings, and FRP grating serving Visakhapatnam steel, port, refinery, and pharma zones.',
    heroHeading: 'Coastal Composite Engineering in Visakhapatnam',
    intro:
      'Visakhapatnam combines steel, refining, fertilizers, shipbuilding, ports, and one of India’s premier pharmaceutical clusters. USBG Composite Solutions supports Vizag industries with seawater- and chemical-resistant composite piping, linings, and structural FRP products.',
    localBody: [
      'High coastal humidity and salt-laden winds along the Bay of Bengal sharply reduce the service life of painted steel piping, railings, and exposed structural platforms. Meanwhile, pharma and fertilizer estates around Parawada and Atchutapuram require strict corrosion containment for acids and solvents.',
      'We execute FRP/GRP seawater and process piping, HDPE butt fusion lines, FRP and AR brick linings, tank rehabilitation, and salt-resistant FRP grating walkways engineered to resist harsh coastal and chemical conditions.',
      'Our Visakhapatnam presence helps coordinate quick site inspections, structured HSE briefings, and dependable crew mobilization along coastal Andhra Pradesh.',
    ],
    industrialFocus: [
      'Steel, Refinery & Fertilizer Complexes',
      'Pharmaceutical & API Estates (Parawada / Atchutapuram)',
      'Marine, Port & Desalination Utilities',
      'Coastal Power & Tank Terminals',
    ],
    nearbyCorridors: 'Parawada (JNPC), Atchutapuram, Gajuwaka, Gangavaram, and Anakapalli',
    featuredServiceSlugs: [
      'frp-grp-pipeline-installation',
      'frp-grating-installation',
      'frp-lining-application',
      'hdpe-pipeline-butt-fusion-jointing',
    ],
    image: IMAGES.frpGrating,
  },
  {
    slug: 'chennai',
    city: 'Chennai',
    state: 'Tamil Nadu',
    isHeadOffice: false,
    officeLabel: 'Corporate Office',
    address: '[ADD: Confirmed Chennai Corporate Office Street Address, PIN Code, Tamil Nadu]',
    regionTag: 'South India · Tamil Nadu',
    seoTitle: 'FRP Piping & Corrosion Protection Chennai | USBG India',
    seoDescription:
      'FRP/GRP piping, desalination lines, electroplating PVC linings, and FRP walkways serving Chennai, Manali, Ennore, Sriperumbudur, and Oragadam.',
    heroHeading: 'Composite Piping & Lining Solutions in Chennai',
    intro:
      'From coastal petrochemicals and desalination plants in Manali and Ennore to automotive and industrial estates in Sriperumbudur and Oragadam, USBG Composite Solutions delivers composite engineering designed to resist corrosion across Chennai.',
    localBody: [
      'Chennai’s coastal industrial profile blends chloride-rich seawater environments with heavy petrochemical, fertilizer, power, automotive surface-treatment, and water-treatment infrastructure. Non-metallic piping and linings are essential for dependable multi-year operation.',
      'Our teams execute FRP/GRP and HDPE pipelines, PVC and FRP tank linings, AR brick chemical floors, FRP tank installations, and non-conductive FRP grating and handrail walkways across Tamil Nadu’s industrial belts.',
      'Backed by our Bhiwandi engineering hub and PAN India mobilization model, our Chennai corporate office delivers coordinated scheduling, transparent documentation, and disciplined site safety.',
    ],
    industrialFocus: [
      'Petrochemicals, Refineries & Fertilizers (Manali)',
      'Desalination & Coastal Power Utilities (Ennore)',
      'Automotive, Electroplating & Engineering (Oragadam)',
      'Industrial ETP / ZLD & Marine Infrastructure',
    ],
    nearbyCorridors: 'Manali, Ennore, Ambattur, Sriperumbudur, Oragadam, and Gummidipoondi',
    featuredServiceSlugs: [
      'frp-grp-pipeline-installation',
      'pvc-lining',
      'frp-handrail-walkway-installation',
      'hdpe-pipeline-butt-fusion-jointing',
    ],
    image: IMAGES.heroPiping,
  },
];

export function getLocationBySlug(slug: string): CityLocation | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}
