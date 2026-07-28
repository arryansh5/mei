// ─── Submersible Pumps Specialized Data ────────────────────────────

export const submersiblePumpBrands = [
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Consumer)',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'India’s premier 4" & 6" deep borewell oil/water filled submersible pumps',
    hpRange: '1.0 HP – 50 HP (0.75 kW – 37 kW)',
    voltage: '220V 1-Phase / 415V 3-Phase, 50Hz',
    frame: 'Stainless Steel SS-304 Motor Shell & Noryl/SS Hydraulic Stages',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG 4" Borewell 2.0HP', 'CG 6" Submersible 10HP', 'Crompton Deep Well 25HP'],
    features: [
      'High head delivery up to 450 meters engineered for deep groundwater extraction',
      'Water lubricated thrust bearing pad assembly handling extreme downward hydraulic loads',
      'CED anti-corrosion treated cast iron pump bowl with engineering polymer impellers',
      '100% pure copper water-filled winding withstands wide voltage drops (180V - 240V 1-Ph / 300V - 440V 3-Ph)'
    ],
    bestFor: 'Deep tube well irrigation, multi-story apartment sumps, rural water supply schemes, and commercial complexes.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  },
  {
    id: 'kirloskar',
    name: 'Kirloskar Brothers Limited (KBL)',
    logo: '/kirlosker.png',
    tagline: 'Heavy-duty agricultural & industrial borewell submersible pump sets',
    hpRange: '1.0 HP – 50 HP',
    voltage: '220V Single Phase / 415V 3-Phase',
    frame: 'Heavy SS-304 Shell & Dynamically Balanced SS Impellers',
    warranty: '24 Months Official Warranty',
    popularModels: ['Kirloskar KU4 3.0HP', 'Kirloskar KS6 15HP', 'Kirloskar Submersible 30HP'],
    features: [
      'Advanced sand guard seal system preventing sand abrasion damage to internal motor bushings',
      'High hydraulic efficiency per stage delivering maximum discharge LPM at deep water depths',
      'Integrated non-return valve (NRV) preventing water hammer shock during shut-down',
      'Designed for continuous S1 submerged operation'
    ],
    bestFor: 'Agricultural tube wells, river intake pumping, industrial process water, and municipal waterworks.',
    badge: 'Heavy Duty',
    badgeColor: '#10B981',
  },
  {
    id: 'cri',
    name: 'C.R.I. Submersible Pumps',
    logo: '/cri.png',
    tagline: 'Energy-efficient stainless steel 4" & 6" borewell submersible pumps',
    hpRange: '1.0 HP – 40 HP',
    voltage: '220V 1-Phase / 415V 3-Phase',
    frame: 'All SS-304 Construction & Floating Impeller Design',
    warranty: '24 Months Official Warranty',
    popularModels: ['CRI 4" Borewell 1.5HP', 'CRI 6" Stainless Steel 12.5HP', 'CRI Deep Well 20HP'],
    features: [
      'Floating impeller design reducing starting friction torque and enabling sand handling capability',
      'BEE star rated energy efficiency delivering lower electricity cost per m³ water pumped',
      'High grade synthetic rubber water lubricated radial bearings',
      'IP68 100% water submerged seal rating'
    ],
    bestFor: 'Farm tube well irrigation, high-rise building sumps, housing societies, and industrial plants.',
    badge: 'Energy Saver',
    badgeColor: '#0066FF',
  },
  {
    id: 'ksb',
    name: 'KSB Submersible Pumps',
    logo: '/ksb_tech_pvt_ltd_logo-removebg-preview.png',
    tagline: 'German engineered high-capacity deep well submersible pumps',
    hpRange: '3.0 HP – 50 HP',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Stainless Steel / Bronze Fitted Submersible Hydraulic Unit',
    warranty: '24 Months Official Warranty',
    popularModels: ['KSB UPA Series 6"', 'KSB Submersible 15HP', 'KSB Heavy Industrial Deep Well 40HP'],
    features: [
      'IE3 Premium efficiency motor integration for low industrial power consumption',
      'Precision ground multi-stage centrifugal impellers delivering stable pressure head curves',
      'Heavy duty water-lubricated Kingsbury type thrust bearing pads',
      'Compliant with international ISO 9906 hydraulic performance acceptance standards'
    ],
    bestFor: 'Municipal water supply, mine dewatering, thermal power plants, and industrial waterworks.',
    badge: 'German Tech',
    badgeColor: '#009999',
  }
];

export const submersiblePhotos = [
  {
    id: 1,
    title: '4" & 6" Deep Borewell Submersible Pump & Motor Set Assembly',
    subtitle: '415V 3-Phase Multi-Stage Stainless Steel Submersible Pump with Water-Filled Motor',
    image: '/Submersible Pumps/23-removebg-preview.png',
    category: 'Full Pump & Motor Assembly',
    description: 'Featuring heavy-duty SS-304 stainless steel motor casing, multi-stage centrifugal hydraulic pump bowl, suction strainer screen, integrated NRV check valve, and submersible power cable lead.',
    callouts: ['IP68 100% Submerged Rating', 'Head up to 450m Delivery', 'SS-304 Anti-Corrosion Shell', 'Sand-Guard Bushing System']
  },
  {
    id: 2,
    title: 'Multi-Stage Submersible Impellers & Diffuser Bowl Detail',
    subtitle: 'High Grade Noryl / SS Floating Impeller Hydraulic Stages',
    image: '/Submersible Pumps/23-removebg-preview.png',
    category: 'Hydraulic Mechanism Detail',
    description: 'Detailed view of the multi-stage floating impeller architecture, diffusers, stainless steel spline drive shaft, and suction strainer.',
    callouts: ['Multi-Stage Floating Impellers', 'Sand Resistant Hydraulic Stages', 'Built-in NRV Check Valve', 'SS Spline Drive Shaft']
  },
  {
    id: 3,
    title: 'Water-Filled Submersible Motor Winding & Thrust Bearing',
    subtitle: '100% Electrolytic Copper Winding & Kingsbury Water Thrust Pads',
    image: '/motor-.png',
    category: 'Internal Motor Architecture',
    description: 'Close-up view of the water-lubricated motor winding wire, stainless steel rotor shaft, carbon-ceramic mechanical seal, and bottom thrust bearing assembly.',
    callouts: ['Water-Filled Copper Winding', 'Kingsbury Thrust Pads', 'Mechanical Shaft Seal', 'Stainless Steel Rotor']
  },
  {
    id: 4,
    title: 'Agricultural Deep Tube Well Submersible Pump Unit',
    subtitle: 'Continuous 415V 3-Phase Submersible for Deep Ground Irrigation',
    image: '/m3.png',
    category: 'Agricultural Tube Well',
    description: 'High pressure multi-stage submersible pump set engineered for continuous 24x7 farm tube well pumping across deep water tables.',
    callouts: ['Continuous 24x7 Duty', 'High Discharge Output', 'Wide Voltage Tolerance', 'Deep Well Capability']
  },
  {
    id: 5,
    title: 'Heavy Duty Submersible Power Cable & Control Panel Set',
    subtitle: '3-Core Flat Submersible Cable & Auto-Switch Starter Panel',
    image: '/m4.png',
    category: 'Control & Cable System',
    description: 'Weatherproof 3-core flat submersible cable paired with digital control panel featuring ammeter, voltmeter, dry-run sensor, and overload protection.',
    callouts: ['3-Core Submersible Cable', 'Dry-Run Sensor Protection', 'Digital Control Panel', 'Overload Cutout']
  },
  {
    id: 6,
    title: 'Commercial Housing Sump & Borewell Submersible Unit',
    subtitle: 'Slim Profile 4" Submersible Pump for Building Water Tanks',
    image: '/images-removebg-preview.png',
    category: 'Building Sump Duty',
    description: 'Compact 4" borewell submersible water pump demonstrating sturdy SS construction, low noise operation, and reliable daily sump transfer.',
    callouts: ['Compact 4" Bore Fit', 'Low Noise Operation', 'High Head Delivery', 'Automatic Float Switch Ready']
  }
];

export const submersibleLocationsAndConditions = [
  {
    id: 1,
    title: 'Agricultural Deep Tube Wells & Crop Irrigation',
    condition: 'Groundwater Extraction from Deep Aquifers (100m – 450m Water Depths)',
    whyBest: 'Multi-stage hydraulic impellers generate immense head pressure to lift water from deep borewells, supplying thousands of liters per hour to crops under wide rural voltage drops.',
    tag: 'Deep Well Irrigation',
    keyFeatures: ['Head Range up to 450m', 'Wide Voltage Tolerance', 'Sand Guard Protection']
  },
  {
    id: 2,
    title: 'Multi-Story Residential Apartments & Housing Societies',
    condition: 'Continuous Water Supply from Deep Borewells to Sump Tanks',
    whyBest: '100% silent underwater operation eliminates noise pollution in residential complexes, while high-efficiency stage impellers reduce monthly electricity bills.',
    tag: 'Residential Water Supply',
    keyFeatures: ['100% Silent Operation', 'BEE Star Energy Rated', 'Automatic Level Switch']
  },
  {
    id: 3,
    title: 'Municipal Waterworks & Rural Drinking Schemes',
    condition: 'Continuous 24x7 Clean Water Supply to Overhead Distribution Reservoirs',
    whyBest: 'Water-filled copper windings and Kingsbury thrust bearings ensure continuous 24x7 running without overheating or mechanical failure.',
    tag: 'Municipal Waterworks',
    keyFeatures: ['Continuous 24x7 Duty', 'Kingsbury Thrust Bearing', 'SS-304 Shell']
  },
  {
    id: 4,
    title: 'Industrial Dewatering, Mines & Construction Sites',
    condition: 'High Pressure Water Extraction in Harsh Mining & Excavation Depths',
    whyBest: 'SS-304 stainless steel construction resists abrasive silt and mineralized groundwater, preventing internal shell corrosion and wear.',
    tag: 'Mine Dewatering',
    keyFeatures: ['SS-304 Corrosion Proof', 'High Pressure Stage Head', 'IP68 Submerged Sealed']
  }
];
