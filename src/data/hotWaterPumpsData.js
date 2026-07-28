// ─── Hot Water Circulation Pumps Specialized Data ────────────────────────────

export const hotWaterPumpBrands = [
  {
    id: 'ksb',
    name: 'KSB SYT Hot Water & Thermal Oil Pumps',
    logo: '/ksb_tech_pvt_ltd_logo-removebg-preview.png',
    tagline: 'German engineered high temperature thermal fluid & hot water circulation pumps',
    hpRange: '0.5 HP – 20 HP (0.37 kW – 15 kW)',
    voltage: '415V 50/60Hz 3-Phase',
    frame: 'Nodular Cast Iron (JS 1025) / Stainless Steel Casing (up to 350°C)',
    warranty: '24 Months Official Warranty',
    popularModels: ['KSB Etanorm SYT 3.0HP', 'KSB Etabloc SYT 7.5HP', 'KSB Hot Water Circulator 15HP'],
    features: [
      'Engineered specifically for hot water & thermic fluid temperatures up to 350°C without external cooling',
      'Air-cooled seal chamber separating hot pump casing from motor bearings',
      'SiC/SiC mechanical face seal with Viton O-rings preventing fluid leakage',
      'ISO 2858 compliant back pull-out design for rapid servicing without removing piping'
    ],
    bestFor: 'Industrial boiler feed, thermal oil loops, textile heat exchangers, and chemical hot fluid processing.',
    badge: 'German Tech',
    badgeColor: '#009999',
  },
  {
    id: 'grundfos',
    name: 'Grundfos Hot Water Circulators',
    logo: '/Grundfos-logo.png',
    tagline: 'Global benchmark in energy-efficient in-line hot water circulation pumps',
    hpRange: '0.5 HP – 15 HP',
    voltage: '220V 1-Phase / 415V 3-Phase',
    frame: 'Cast Iron / Bronze Casing In-Line Housing',
    warranty: '24 Months Official Warranty',
    popularModels: ['Grundfos TP Hot Water Series', 'Grundfos MAGNA3 Circulator', 'Grundfos Solar Hot Water Pump'],
    features: [
      'In-line pipe mounting geometry for space-saving direct installation inside boiler rooms',
      'Variable speed ECM drive motor adjusting flow output dynamically based on heat demand',
      'Canned rotor design requiring zero mechanical shaft seal maintenance',
      'Built-in thermal protection with Class H winding temperature endurance'
    ],
    bestFor: 'Hotel central hot water systems, commercial solar water heating, district heating, and HVAC loops.',
    badge: 'Global Leader',
    badgeColor: '#FF0000',
  },
  {
    id: 'wilo',
    name: 'Wilo High Temp Circulation Pumps',
    logo: '/wilo-20132635.logowik.com-removebg-preview.png',
    tagline: 'High-efficiency German in-line & end-suction hot water pumps for industrial heating',
    hpRange: '0.5 HP – 20 HP',
    voltage: '415V 3-Phase / 220V 1-Phase',
    frame: 'Cataphoresis Coated Cast Iron / Stainless Steel Housing',
    warranty: '24 Months Official Warranty',
    popularModels: ['Wilo-Stratos MAXO-Z', 'Wilo-VeroLine-IPL', 'Wilo Industrial Heating Pump 10HP'],
    features: [
      'Cataphoresis anti-corrosion coating preventing rust under high humidity and condensation',
      'Handles water temperatures from -20°C up to +140°C with high efficiency',
      'Ultra low vibration motor bearings delivering whisper-quiet indoor operation',
      'Integrated BMS (Building Management System) 0-10V control interface'
    ],
    bestFor: 'Hospital hot water supply, commercial laundry plants, food processing, and solar heat networks.',
    badge: 'Premium',
    badgeColor: '#10B981',
  },
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Consumer) Hot Water Monoblock',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'Robust Indian manufactured hot water centrifugal monoblock pumps for boilers & laundries',
    hpRange: '0.5 HP – 15 HP',
    voltage: '220V 1-Phase / 415V 3-Phase',
    frame: 'Cast Iron Volute with Viton High-Temp Mechanical Seal',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG Hot Water Monoblock 2HP', 'CG High Temp Circulator 5HP', 'Crompton Boiler Feed 10HP'],
    features: [
      'High temperature Viton mechanical seals withstand water temperatures up to 120°C',
      '100% electrolytic copper winding with Class F insulation margins',
      'High head delivery up to 60 meters for multi-story hotel hot water distribution',
      'Heavy cast iron pump casing with CED anti-rust internal coating'
    ],
    bestFor: 'Commercial laundries, boiler feed water, dye houses, and hotel kitchen hot water lines.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  }
];

export const hotWaterPhotos = [
  {
    id: 1,
    title: 'High Temperature Centrifugal Hot Water Circulation Pump Assembly',
    subtitle: '415V 3-Phase High Temp Thermal Motor Coupled Hot Water Centrifugal Pump',
    image: '/Hot water pumps/hot-water-pump-500x500-removebg-preview.png',
    category: 'Full Pump & Motor Assembly',
    description: 'Featuring heavy-duty blue painted cast iron motor frame, high-temperature volute pump casing with Viton mechanical seal, air cooling fins, and top junction box.',
    callouts: ['High Temp Viton Seal (-20°C to +200°C)', 'Class H High Temp Winding', 'IP55 Water & Dust Enclosure', 'Boiler & Solar Heat Ready']
  },
  {
    id: 2,
    title: 'Hot Water Volute Casing & Silicon Carbide Shaft Seal Detail',
    subtitle: 'Thermal Expansion Tolerant Volute Chamber & Viton Mechanical Face Seal',
    image: '/Hot water pumps/hot-water-pump-500x500-removebg-preview.png',
    category: 'Hydraulic Mechanism Detail',
    description: 'Detailed view of the thermal expansion tolerant volute chamber, SiC/SiC mechanical face seal with Viton O-rings, and heat-dissipating shaft spacer.',
    callouts: ['Heat Dissipating Shaft Spacer', 'SiC/SiC Mechanical Seal', 'Viton High-Temp O-Rings', 'Dynamic Balanced Impeller']
  },
  {
    id: 3,
    title: 'Hot Water Motor Junction Box & Class H Winding Detail',
    subtitle: 'Class H High Temperature Copper Winding & Sealed Terminal Block',
    image: '/motor-.png',
    category: 'Internal Architecture',
    description: 'Close-up view of the top junction box housing Class H temperature rated copper winding leads, thermal cutoff sensors, and heavy ground terminal stud.',
    callouts: ['Class H 180°C Rated Copper Coil', 'Thermal Cutoff Protector', 'IP55 Sealed Terminal Block', 'Heavy Duty Base']
  },
  {
    id: 4,
    title: 'Commercial Boiler Feed & Solar Heat Circulation Pump Unit',
    subtitle: 'Continuous 415V 3-Phase Pump for High Temperature Heat Loops',
    image: '/m3.png',
    category: 'Boiler & Solar Duty',
    description: 'Industrial hot water centrifugal pump set engineered for continuous 24x7 pumping of boiling water and heat transfer fluids to steam boilers and solar panels.',
    callouts: ['Continuous 24x7 Thermal Duty', 'Boiler Feed Approved', 'Wide Voltage Tolerance', 'Heavy Duty Base Feet']
  },
  {
    id: 5,
    title: 'Hot Water Motor Cooling Fins & TEFC Rear Fan',
    subtitle: 'Aerodynamic Fin Surface Area for Continuous Thermal Duty in Boiler Rooms',
    image: '/m4.png',
    category: 'Thermal Cooling System',
    description: 'Aerodynamic surface fin geometry paired with external cooling fan to ensure cool continuous operation inside hot boiler rooms and plant enclosures.',
    callouts: ['TEFC Rear Cooling Fan', 'High Cooling Fin Surface', 'Class H Temp Winding', 'Polyurethane Paint Finish']
  },
  {
    id: 6,
    title: 'Compact Hotel & Commercial Laundry Hot Water Circulator Unit',
    subtitle: 'In-Line Hot Water Circulation Pump for Domestic & Commercial Showers',
    image: '/images-removebg-preview.png',
    category: 'Hotel & Laundry Duty',
    description: 'Compact high-head hot water pump demonstrating sturdy mounting base, whisper-quiet motor operation, and instant hot water return capability.',
    callouts: ['Compact In-Line Power', 'Whisper-Quiet (<60dB)', 'Instant Hot Water Return', 'Vibration Isolator Ready']
  }
];

export const hotWaterLocationsAndConditions = [
  {
    id: 1,
    title: 'Industrial Boiler Feed & Steam Generators',
    condition: 'Continuous Feed of Pressurized Hot Water (90°C – 180°C) to Boilers',
    whyBest: 'Viton and Silicon Carbide mechanical seals paired with air-cooled spacer chambers prevent seal burnout under continuous boiling water pressure.',
    tag: 'Boiler Feed Duty',
    keyFeatures: ['High Temp Viton Seal', 'Air-Cooled Spacer Chamber', 'Continuous S1 Duty']
  },
  {
    id: 2,
    title: 'Hotels, Hospitals & Commercial Solar Heating',
    condition: 'Continuous Hot Water Recirculation Across Multi-Story Buildings',
    whyBest: 'Instant hot water loop recirculation eliminates water waste at taps, while low-vibration bearings keep noise below 60 dB in guest rooms.',
    tag: 'Hotel Solar Heating',
    keyFeatures: ['Instant Hot Water Return', 'Whisper-Quiet (<60dB)', 'Class H Insulation']
  },
  {
    id: 3,
    title: 'Commercial Laundries & Textile Dyeing Plants',
    condition: 'Pumping Hot Alkaline Wash Water & Dye Liquors (80°C – 130°C)',
    whyBest: 'CED anti-rust coated cast iron and SS-316 impellers withstand hot chemical detergents and dye solutions without internal erosion.',
    tag: 'Laundry & Dye Duty',
    keyFeatures: ['Chemical Detergent Proof', 'SS-316 / CI Impeller', 'High Head Delivery']
  },
  {
    id: 4,
    title: 'District Heating & HVAC Hot Water Circulation Loops',
    condition: 'High-Volume Hot Water Circulation Across Heating Networks',
    whyBest: 'High efficiency hydraulic volutes deliver maximum LPM flow rate per watt, lowering seasonal heating energy expenses for large buildings.',
    tag: 'HVAC Hot Water Loop',
    keyFeatures: ['High LPM Flow Output', 'Variable Speed Ready', 'ISO 2858 Compliant']
  }
];
