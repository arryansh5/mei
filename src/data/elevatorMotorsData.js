// ─── Elevator Motors Specialized Data ────────────────────────────

export const elevatorMotorBrands = [
  {
    id: 'bharat-bijlee',
    name: 'Bharat Bijlee Greenstar PM Gearless',
    logo: '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg',
    tagline: 'India’s leader in permanent magnet gearless elevator traction machines & geared lift motors',
    hpRange: '3.7 kW – 45 kW (4 Passenger – 30 Passenger / 2000 kg)',
    voltage: '415V 3-Phase VFD Inverter Driven',
    frame: 'Compact PM Gearless & Geared Cast Iron Traction Machine',
    warranty: '24 Months Official Warranty',
    popularModels: ['Bharat Bijlee Greenstar Green-1', 'BBL PM-180 Gearless', 'BBL Geared Lift Machine'],
    features: [
      'Permanent magnet synchronous motor (PMSM) technology delivering up to 50% energy savings',
      'Dual circuit independent shoe brakes compliant with EN-81 elevator safety norms',
      'Ultra smooth acceleration & deceleration curves with zero floor level overshoot',
      'Whisper-quiet operation (<50 dB) with maintenance-free sealed bearings'
    ],
    bestFor: 'Residential apartment lifts, commercial office buildings, hospitals, and high-rise elevators.',
    badge: 'India Leader',
    badgeColor: '#10B981',
  },
  {
    id: 'siemens',
    name: 'Siemens Simotics Elevator Drives',
    logo: '/Siemens-Logo.png',
    tagline: 'German engineered high-precision 3-phase elevator traction motors & VVVF drive systems',
    hpRange: '5.5 kW – 45 kW',
    voltage: '415V 50/60Hz Universal 3-Phase',
    frame: 'Cast Iron Elevator Traction Frame with Encoder Interface',
    warranty: '24 Months Global Warranty',
    popularModels: ['Siemens 1LE7 Lift Motor', 'Siemens Simotics Elevator Drive', 'Siemens VVVF Inverter Set'],
    features: [
      'IE3 Premium efficiency combined with precise closed-loop rotary encoder feedback',
      'Smooth S-curve acceleration profile ensuring maximum rider comfort',
      'High thermal overload capacity rated for high frequency residential & office floor stops',
      'Low noise and zero vibration transmission into building structures'
    ],
    bestFor: 'High-speed passenger lifts, hospital bed elevators, and premium commercial towers.',
    badge: 'German Tech',
    badgeColor: '#009999',
  },
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Power) Lift Motors',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'Rugged Indian manufactured 3-phase geared elevator motors for goods & passenger lifts',
    hpRange: '3.7 kW – 30 kW',
    voltage: '415V ± 10%, 50Hz 3-Phase',
    frame: 'Cast Iron Frame with Worm Gear Reducer Adapter',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG Lift Series 7.5HP', 'CG Geared Traction Motor 10HP', 'Crompton Heavy Freight Motor'],
    features: [
      'High starting torque design engineered for heavy static payload acceleration',
      'Dual shoe electromagnetic safety brake with manual emergency release lever',
      'Class F insulation winding with resin impregnation for high ambient lift shafts',
      'Suitable for star-delta or VVVF variable speed drive controllers'
    ],
    bestFor: 'Industrial goods lifts, factory freight elevators, automobile lifts, and MSME buildings.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  },
  {
    id: 'abb',
    name: 'ABB Elevator Traction Motors',
    logo: '/abb-logo-png_seeklogo-1844.png',
    tagline: 'Global standard in energy-efficient PM gearless & VVVF elevator drive motors',
    hpRange: '3.7 kW – 45 kW',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Cast Iron Compact Traction Housing',
    warranty: '24 Months Official Warranty',
    popularModels: ['ABB M3AA Elevator Series', 'ABB PM Gearless Traction Machine', 'ABB Lift Drive Set'],
    features: [
      'High power density gearless traction machine requiring zero machine room space (MRL)',
      'Dual independent safety brake system certified to European lift standards',
      'Integrated absolute encoder interface for accurate floor positioning',
      'Class H winding insulation for high continuous thermal duty'
    ],
    bestFor: 'Machine-room-less (MRL) elevators, high-speed towers, and heavy passenger lifts.',
    badge: 'Global Leader',
    badgeColor: '#FF0000',
  }
];

export const elevatorPhotos = [
  {
    id: 1,
    title: 'PM Gearless & Geared Elevator Traction Machine Assembly',
    subtitle: '415V 3-Phase High Torque Elevator Traction Motor with Dual Circuit Safety Brake',
    image: '/elevator motor/1-removebg-preview.png',
    category: 'Full Traction Assembly',
    description: 'Featuring heavy-duty blue industrial enamel cast iron motor casing, traction sheave pulley, dual circuit electromagnetic fail-safe brake, terminal box with encoder port, and heavy mounting base.',
    callouts: ['Dual Circuit Safety Brake', 'PM Gearless / Geared Sheave', 'VVVF Inverter Compatible', 'Silent (<50dB) Operation']
  },
  {
    id: 2,
    title: 'Elevator Motor Traction Sheave Pulley & Brake Housing',
    subtitle: 'Hardened Steel Sheave Pulley for Multi-Rope Elevator Suspension',
    image: '/elevator motor/1.webp',
    category: 'Traction Sheave Detail',
    description: 'Detailed view of the precision machined traction sheave grooves accommodating steel wire elevator ropes, backed by heavy-duty shoe brakes and manual release lever.',
    callouts: ['Multi-Rope Sheave Grooves', 'Manual Emergency Brake Release', 'Zero Floor Overshoot', 'Heavy Axle Shaft']
  },
  {
    id: 3,
    title: 'Elevator Motor Terminal Junction Box & Encoder Interface',
    subtitle: 'IP54 Sealed Terminal Box & Closed-Loop Speed Encoder Port',
    image: '/motor-.png',
    category: 'Internal & Control Architecture',
    description: 'Close-up view of the junction box housing 3-phase power studs, brake coil wiring leads, thermal protection cutouts, and rotary encoder connection port for VVVF drive control.',
    callouts: ['Rotary Encoder Interface', 'Class F Temp Winding', 'Thermal Overload Sensors', 'IP54 Dust Seal']
  },
  {
    id: 4,
    title: 'Heavy Duty Freight Elevator Motor Unit',
    subtitle: 'High Torque Foot & Flange Mount for Industrial Goods Lifts',
    image: '/m3.png',
    category: 'Goods & Freight Lift Duty',
    description: 'Heavy 3-phase induction motor engineered for direct coupling to industrial goods elevator gearboxes handling heavy static payload lifts up to 3000 kg.',
    callouts: ['High Starting Payload Torque', 'S3/S4 Intermittent Duty', 'Dual Brake Shoes', 'Heavy Base Feet']
  },
  {
    id: 5,
    title: 'Elevator Motor Cooling Fins & Aerodynamic Body',
    subtitle: 'TEFC Aerodynamic Cooling Body for High Frequency Floor Stops',
    image: '/m4.png',
    category: 'Thermal System',
    description: 'Aerodynamic fin geometry paired with external cooling fan to dissipate heat during intense multi-floor residential and commercial elevator travel.',
    callouts: ['High Area Cooling Fins', 'TEFC Fan Cooled', 'Class F Insulation Winding', 'Polyurethane Enamel']
  },
  {
    id: 6,
    title: 'Compact Machine-Room-Less (MRL) Elevator Motor Unit',
    subtitle: 'Slim Profile PM Gearless Motor for Shaft-Mounted Elevator Installations',
    image: '/images-removebg-preview.png',
    category: 'MRL Shaft Installation',
    description: 'Slim compact profile permanent magnet motor designed to fit inside standard elevator shaft walls without requiring a dedicated machine room above the building.',
    callouts: ['MRL Shaft Mounted', '50% Energy Savings', 'Compact Power Density', 'Zero Floor Drift']
  }
];

export const elevatorLocationsAndConditions = [
  {
    id: 1,
    title: 'Residential Apartments & Commercial Towers',
    condition: 'Continuous Passenger Movement with High Frequency Floor Stops',
    whyBest: 'PM gearless & VVVF driven 3-phase elevator motors deliver ultra-smooth acceleration and jerk-free stopping, providing 100% comfort and up to 50% lower electricity bills.',
    tag: 'Passenger Lift Duty',
    keyFeatures: ['50% Energy Savings', 'Jerk-Free S-Curve', 'Dual Safety Brakes']
  },
  {
    id: 2,
    title: 'Hospitals & Healthcare Stretcher Lifts',
    condition: 'Silent Operation (<50 dB) with Precision Floor Leveling',
    whyBest: 'Closed-loop rotary encoder feedback ensures zero millimeter floor level discrepancy, allowing smooth wheeling of hospital stretchers and bed lifts.',
    tag: 'Hospital Stretcher Lift',
    keyFeatures: ['Zero Floor Level Overshoot', 'Silent (<50dB) Bearings', 'Emergency Power Lowering']
  },
  {
    id: 3,
    title: 'Industrial Goods Lifts & Factory Freight Elevators',
    condition: 'Heavy Static Payload Acceleration (1000 kg – 3000 kg)',
    whyBest: 'High starting torque 3-phase geared traction motors easily lift heavy forklift trucks, pallet loads, and raw materials across multi-floor factories.',
    tag: 'Industrial Freight Lift',
    keyFeatures: ['High Payload Starting Torque', 'Robust Cast Iron Frame', 'Heavy Duty Brake Shoes']
  },
  {
    id: 4,
    title: 'Automobile Parking Systems & Vehicle Lifts',
    condition: 'Vertical Car Parking Towers & Hydraulic/Traction Hoists',
    whyBest: 'Heavy duty traction machines provide rock-solid holding torque for multi-tier automated car parking towers and service station vehicle hoists.',
    tag: 'Car Parking Tower',
    keyFeatures: ['Rock-Solid Holding Torque', 'VFD Speed Rated', 'Intermittent Duty S3']
  }
];
