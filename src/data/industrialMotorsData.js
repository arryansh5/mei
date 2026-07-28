// ─── Industrial Motors Specialized Data ────────────────────────────

export const industrialMotorBrands = [
  {
    id: 'abb',
    name: 'ABB Motors & Drives',
    logo: '/abb-logo-png_seeklogo-1844.png',
    tagline: 'Global benchmark in IE3 & IE4 ultra-high energy efficiency 3-phase industrial motors',
    hpRange: '1.0 HP – 200 HP (0.75 kW – 160 kW)',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Cast Iron (M2BAX / M3BP Series)',
    warranty: '24 Months Official Warranty',
    popularModels: ['ABB M2BAX 132M', 'ABB M3BP 160L', 'ABB Process Performance 50HP'],
    features: [
      'IE3 Premium and IE4 Super Premium efficiency ratings for maximum energy savings',
      'Class H insulation system with vacuum pressure impregnation for long motor life',
      'VFD (Variable Frequency Drive) ready insulated bearings to prevent shaft current',
      'IP55 severe duty protection with labyrinth oil seals'
    ],
    bestFor: 'Continuous duty manufacturing, chemical processing, heavy water pumps, and steel mills.',
    badge: 'Global Leader',
    badgeColor: '#FF0000',
  },
  {
    id: 'siemens',
    name: 'Siemens Simotics (Innomotics)',
    logo: '/Siemens-Logo.png',
    tagline: 'German engineered high-performance 3-phase induction motors for industrial drives',
    hpRange: '0.75 kW – 160 kW (1.0 HP – 200 HP)',
    voltage: '415V 50/60Hz Universal Rating',
    frame: 'Cast Iron (1LE7 Series) & Aluminium (1LE0 Series)',
    warranty: '24 Months Global Warranty',
    popularModels: ['Siemens 1LE7 IE3 Series', 'Siemens Simotics SD Severe Duty', 'Siemens 1LE0 Aluminium Body'],
    features: [
      'IE3 Premium efficiency design engineered for heavy continuous industrial duty',
      'Ultra low vibration (Grade A) and whisper-quiet bearing technology',
      'Universal mounting (B3 foot, B5 flange, B14 face) with multi-position terminal box',
      'High thermal overload capacity with Class F winding temperature margins'
    ],
    bestFor: 'Automotive manufacturing, OEMs, HVAC blowers, lab centrifuges, and precision machinery.',
    badge: 'German Tech',
    badgeColor: '#009999',
  },
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Power)',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'India’s most trusted 3-phase industrial motor for heavy factory & processing applications',
    hpRange: '0.5 HP – 200 HP',
    voltage: '415V ± 10%, 50Hz',
    frame: 'Robust Cast Iron (ND / E Series)',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG ND132M', 'CG E160L', 'Crompton Premium IE3 20HP'],
    features: [
      'High starting torque 3-phase squirrel cage induction motor design',
      'Class F insulation with resin impregnation for harsh tropical ambient conditions',
      'Pre-lubricated re-greasable heavy duty ball & roller bearings',
      'Dual voltage star-delta compatible connections'
    ],
    bestFor: 'Textile mills, flour mills, rice mills, air compressors, and heavy water pumping.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  },
  {
    id: 'bharat-bijlee',
    name: 'Bharat Bijlee Electric Motors',
    logo: '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg',
    tagline: 'Pioneer Indian manufacturer of rugged 3-phase industrial motors and flame-proof motors',
    hpRange: '1.0 HP – 200 HP',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Cast Iron Heavy Enclosure',
    warranty: '18 Months Warranty',
    popularModels: ['Bharat Bijlee IE3 Series', 'BBL Flameproof Motors', 'BBL Crane Duty Motors'],
    features: [
      'Specialized flameproof (Ex d) and crane duty (S3/S4) motors for hazardous areas',
      'Heavy cast iron rib construction for high mechanical rigidity and cooling efficiency',
      'Vibration severity below IS/IEC standards for long bearing lifespan',
      'Custom shaft extensions and flange designs available'
    ],
    bestFor: 'Pharma processing, chemical plants, hazardous zone 1/2 areas, and crane hoists.',
    badge: 'Heavy Duty',
    badgeColor: '#10B981',
  }
];

export const industrialPhotos = [
  {
    id: 1,
    title: 'Industrial Motor & Variable Frequency Drive Set',
    subtitle: '415V IE3 Premium Efficiency 3-Phase Motor with Integrated VFD Control',
    image: '/Industrial Motors/electric-motor-and-drive-removebg-preview.png',
    category: 'Motor & Drive System',
    description: 'Featuring heavy-duty industrial 3-phase motor coupled with precision variable frequency speed drive (VFD), TEFC cast iron cooling fins, and top terminal box for digital speed control.',
    callouts: ['Integrated VFD Speed Drive', 'IE3 Premium Efficiency', 'IP55 Water & Dust Enclosure', '100% Copper Windings']
  },
  {
    id: 2,
    title: 'Heavy Duty IE3 3-Phase Induction Motor',
    subtitle: 'TEFC Cast Iron Enclosure with Dynamic Balanced Steel Shaft',
    image: '/motor.png',
    category: 'Full Motor Assembly',
    description: 'High performance industrial induction motor featuring deep heat-dissipating cooling fins, heavy mounting feet, and dynamic balanced rotor for smooth vibration-free operation.',
    callouts: ['Robust Cast Iron Shell', 'Dynamic Balanced Steel Shaft', 'Class F Insulation Winding', 'Continuous S1 Heavy Duty']
  },
  {
    id: 3,
    title: 'Cast Iron Industrial Motor & Top Junction Box',
    subtitle: 'IP55 Sealed Terminal Block for Heavy Industrial Operations',
    image: '/motor-.png',
    category: 'Internal & Junction Inspection',
    description: 'Close-up view of heavy duty cast iron housing, top-mounted sealed terminal junction box, ground terminal, and precision keyway drive shaft.',
    callouts: ['Top Sealed Terminal Box', 'IP55 Dust & Water Seal', 'Heavy Foot Mounting', 'Pre-lubricated Bearings']
  },
  {
    id: 4,
    title: 'High Torque Foot & Flange Mounted Industrial Motor',
    subtitle: 'Multi-mount B3/B5 Heavy Machine Drive Motor',
    image: '/m3.png',
    category: 'Mounting & Coupling',
    description: 'Dual foot and flange mounted industrial motor engineered for direct shaft coupling to heavy pumps, compressors, crushers, and industrial gearboxes.',
    callouts: ['B3/B5 Dual Mount Flange', 'Hardened Steel Keyway Shaft', 'High Starting Torque', 'VFD Speed Rated']
  },
  {
    id: 5,
    title: 'Industrial Drive & Cooling Fin Aerodynamic Body',
    subtitle: 'High Efficiency Heat Dissipation Fins for Continuous S1 Duty',
    image: '/m4.png',
    category: 'Thermal System',
    description: 'Aerodynamic surface fin geometry paired with external rear cooling fan to ensure cool continuous operation under 100% continuous duty cycles in high ambient temperatures.',
    callouts: ['TEFC Rear Cooling Fan', 'High Area Surface Fins', 'Class F Insulation Temp', 'Corrosion Enamel Coat']
  },
  {
    id: 6,
    title: 'MSME Machinery Induction Motor Unit',
    subtitle: 'Heavy Duty Industrial Motor for Compressors, Lathes & Pumps',
    image: '/images-removebg-preview.png',
    category: 'Machinery Integration',
    description: 'Industrial 3-phase motor assembly demonstrating sturdy foot mounting, durable polyurethane industrial finish, and high power-to-weight output.',
    callouts: ['Compact Power Density', 'Low Noise Operation (<70dB)', 'Solid Mounting Base', 'Vibration Isolator Ready']
  }
];

export const industrialLocationsAndConditions = [
  {
    id: 1,
    title: 'Manufacturing & Heavy Processing Facilities',
    condition: 'Continuous 24x7 Factory Operation with Dust & Humidity',
    whyBest: '3-phase power provides smooth 100% constant torque delivery without power dips, making it essential for heavy machinery like lathes, conveyors, crushers, and flour mills.',
    tag: 'Factory Duty',
    keyFeatures: ['IE3 Energy Savings', 'IP55 Sealed Enclosure', 'High Overload Tolerance']
  },
  {
    id: 2,
    title: 'Water Pumping Stations & Water Treatment Plants',
    condition: 'Continuous High Pressure Centrifugal & Submersible Pumping',
    whyBest: 'Industrial motors deliver constant RPM under fluctuating head pressure, ensuring efficient continuous water lifting for civic waterworks, sewage plants, and irrigation networks.',
    tag: 'Waterworks Duty',
    keyFeatures: ['Continuous S1 Duty', 'Labyrinth Oil Seals', 'VFD Speed Controlled']
  },
  {
    id: 3,
    title: 'Industrial HVAC, Compressors & Cold Storage Units',
    condition: 'High Ambient Temperatures & Extreme Continuous Thermal Duty',
    whyBest: 'TEFC cast iron body with Class F thermal insulation maintains low internal temperatures even when running air compressors and refrigeration units 20+ hours daily.',
    tag: 'HVAC & Cold Storage',
    keyFeatures: ['Class F Winding', 'Low Noise & Vibration', 'TOP Thermal Sensors']
  },
  {
    id: 4,
    title: 'Mining, Quarries & Material Handling Lines',
    condition: 'Vibration, Heavy Shock Loads & Airborne Abrasive Dust',
    whyBest: 'Heavy cast iron frame construction absorbs mechanical shock loads and protects internal stator windings from harsh airborne grit and outdoor weather exposure.',
    tag: 'Heavy Duty Mining',
    keyFeatures: ['Shock Resistant Frame', 'IP56 Dust Proof', 'High Starting Torque']
  }
];
