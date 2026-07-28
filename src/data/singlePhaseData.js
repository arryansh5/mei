// ─── Single Phase Motors Specialized Data ────────────────────────────

export const singlePhaseMotorBrands = [
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Power)',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'India’s most trusted single phase motor brand for heavy agricultural & industrial duty',
    hpRange: '0.5 HP – 3.0 HP',
    voltage: '220V – 240V, 50Hz',
    frame: 'Cast Iron (GF / GD Series) & Aluminium Body',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG GF-80', 'CG GD-90L', 'Crompton Super Flow 1HP'],
    features: [
      'High starting torque Capacitor Start Capacitor Run (CSCR) motor design',
      'Class F insulation with vacuum pressure impregnation for long coil life',
      'Pre-lubricated double shielded ball bearings for low noise and vibration',
      'Dual voltage compatibility and thermal overload protection (TOP)'
    ],
    bestFor: 'Agriculture borewells, heavy air compressors, domestic pump sets, and commercial flour mills.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  },
  {
    id: 'siemens',
    name: 'Siemens / Innomotics',
    logo: '/Siemens-Logo.png',
    tagline: 'German engineered high-performance single phase motors for OEM machinery integration',
    hpRange: '0.37 kW – 2.2 kW (0.5 HP – 3.0 HP)',
    voltage: '230V 50/60Hz Universal Rating',
    frame: 'Aluminium 1LA Series Frame',
    warranty: '24 Months Global Warranty',
    popularModels: ['Siemens 1LA7 Single Phase', 'Siemens Simotics GP 1HP'],
    features: [
      'IE3 Premium efficiency design for global export machinery',
      'Ultra low vibration (Grade A) and whisper-quiet bearing technology',
      'Universal mounting (B3, B5, B14) with reversible terminal block',
      'High overload capacity with Class H insulation wire'
    ],
    bestFor: 'OEM machinery builders, medical equipment, lab centrifuges, and precision blowers.',
    badge: 'German Tech',
    badgeColor: '#009999',
  }
];

export const singlePhasePhotos = [
  {
    id: 1,
    title: 'Single Phase Heavy Duty Green Motor (Front Inspection)',
    subtitle: 'High Torque Cast Iron 1-Phase Motor with Top Eye Bolt & IP55 Enclosure',
    image: '/Single phase motors/1.jpeg',
    category: 'Full Motor Assembly',
    description: 'Featuring heavy-duty green painted cast iron casing, deep heat dissipating cooling fins, side junction box with capacitor, top lifting eye bolt, and keyway steel drive shaft.',
    callouts: ['Robust Cast Iron Shell', 'IP55 Water & Dust Protection', 'Dual Capacitor Box', 'Dynamic Balanced Rotor']
  },
  {
    id: 2,
    title: 'Industrial Motor Shaft & Flange Coupling Mount',
    subtitle: 'Precision Machined Keyway Shaft for Direct Drive Machinery',
    image: '/Single phase motors/2.jpeg',
    category: 'Component Inspection',
    description: 'Close-up view of precision ground steel shaft, dual shielded ball bearings, and mounting flange for direct connection to industrial equipment.',
    callouts: ['Hardened Steel Shaft', 'Shielded Ball Bearings', 'Precision Keyway Slot', 'Multi-mount Flange']
  },
  {
    id: 3,
    title: 'Terminal Box & Capacitor Housing Architecture',
    subtitle: 'Dual Capacitor Wiring & Heavy Duty Copper Winding Connections',
    image: '/Single phase motors/3.jpeg',
    category: 'Internal Architecture',
    description: 'Detailed view of the top-mounted capacitor enclosure housing starting & running capacitors, along with brass studs and copper winding lead connectors for quick wiring.',
    callouts: ['Start & Run Capacitors', 'Thermal Cutout Sensor', 'Flame Retardant Block', 'Sealed Rubber Gaskets']
  },
  {
    id: 4,
    title: 'Cast Iron Cooling Fins & Heat Dissipation Enclosure',
    subtitle: 'TEFC (Totally Enclosed Fan Cooled) Heavy-Duty Design',
    image: '/Single phase motors/4.jpeg',
    category: 'Thermal System',
    description: 'Aerodynamic cooling fin geometry paired with external rear cooling fan to ensure cool continuous operation under 100% duty cycles.',
    callouts: ['TEFC External Fan', 'High Area Cooling Fins', 'IP55 Sealed Housing', 'Class F Temp Rated']
  },
  {
    id: 5,
    title: 'Monoblock Water Pump & Single Phase Motor Assembly',
    subtitle: 'Direct Coupled Centrifugal Pump Set for Agricultural & Domestic Lifting',
    image: '/Single phase motors/5.jpeg',
    category: 'Real-world Application',
    description: 'Single phase electric motor coupled with a high discharge centrifugal water pump inside a modern pump room, demonstrating smooth continuous operation.',
    callouts: ['Direct Centrifugal Coupling', 'Vibration Isolator Base', 'Zero Leakage Mechanical Seal', 'Silent Operation (<65dB)']
  },
  {
    id: 6,
    title: 'High Efficiency 1-Phase Motor Side Profile',
    subtitle: 'Cast Iron Heavy Duty Motor for Workshop Compressors & Machinery',
    image: '/Single phase motors/6.jpeg',
    category: 'Side Profile',
    description: 'Heavy duty motor assembly showing sturdy mounting feet, grounding terminal, and durable green industrial polyurethane enamel coat.',
    callouts: ['Solid Foot Mounting', 'Grounding Terminal Bolt', 'Anti-corrosion Enamel', '100% Copper Windings']
  }
];

export const singlePhaseLocationsAndConditions = [
  {
    id: 'agricultural',
    title: 'Agricultural Fields & Rural Irrigation Borewells',
    icon: 'Tractor',
    tag: 'Wide Voltage Range (160V – 260V)',
    condition: 'Fluctuating rural electricity, high dust exposure, open farm sheds, and long continuous pumping cycles.',
    whyBest: 'Equipped with Capacitor Start Capacitor Run (CSCR) technology, single phase motors generate high starting torque even when line voltage drops down to 160V. Their IP55 weather-proof cast iron frame prevents dust and moisture from damaging internal windings.',
    keyFeatures: ['Starts easily on 160V low voltage', 'IP55 Rain & Dust Seal', 'Thermal Overload Protector prevents coil burn']
  },
  {
    id: 'domestic',
    title: 'Domestic Water Tanks & Residential Buildings',
    icon: 'Home',
    tag: 'Standard 230V Single-Phase Grid',
    condition: 'Standard 220V–240V household single phase outlets, silent residential operation, automated overhead tank filling.',
    whyBest: 'Plugs directly into standard single-phase residential electricity without requiring 3-phase commercial line setup. Features low noise precision ball bearings and auto-cutoff thermal protection.',
    keyFeatures: ['Plugs into standard 230V wall socket', 'Whisper-quiet acoustic design', 'Maintenance-free pre-lubricated bearings']
  },
  {
    id: 'workshops',
    title: 'Small Workshops, MSME Units & Flour Mills',
    icon: 'Factory',
    tag: 'High Inertia Load & Frequent Starts',
    condition: 'Air compressors, woodworking saws, metal grinding machines, lathes, dough mixers, and commercial flour mills.',
    whyBest: 'Single phase capacitor-start motors provide up to 250% starting torque compared to running torque. This enables smooth acceleration when starting under heavy machinery loads without tripping circuit breakers.',
    keyFeatures: ['250% High Starting Torque', 'Heavy duty centrifugal switch', 'Continuous S1 rating for 24/7 duty']
  },
  {
    id: 'coastal',
    title: 'Damp, Coastal & High-Humidity Operating Zones',
    icon: 'CloudRain',
    tag: 'High Humidity & Salt Moisture',
    condition: 'Coastal water plants, basement sumps, laundry units, textile dyeing units, and humid agricultural greenhouses.',
    whyBest: 'Constructed with Class F dual-coated copper wire impregnated with anti-moisture resin varnish. The outer casing is coated with anti-corrosion epoxy polyurethane paint, preventing rust and insulation breakdown.',
    keyFeatures: ['Class F Vacuum Varnish Impregnation', 'Anti-corrosion C3 paint coating', 'Rust-proof stainless steel keyway shaft']
  },
  {
    id: 'high-temp',
    title: 'Unstable Supply & High Ambient Temperature Zones',
    icon: 'Thermometer',
    tag: 'Ambient Temps Up To 50°C',
    condition: 'Hot factory roofs, boilerplate feed environments, metal workshops, and unventilated machinery rooms.',
    whyBest: 'Features an oversized external cooling fan with streamlined air shrouds. Fitted with a Bimetallic Thermal Overload Protector (TOP) embedded inside the winding head to instantly cut power if internal temp exceeds safe limits.',
    keyFeatures: ['Built-in Thermal Overload Protector (TOP)', 'High airflow dynamic cooling fan', 'Heat dissipation ribbed frame']
  }
];

export const singlePhaseTechnicalSpecs = [
  { hp: '0.25 HP (0.18 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '1.8 A', capStart: '60-80 MFD', capRun: '10 MFD', frame: '63 / 71', weight: '6.5 kg' },
  { hp: '0.50 HP (0.37 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '3.2 A', capStart: '80-100 MFD', capRun: '15 MFD', frame: '71 / 80', weight: '9.2 kg' },
  { hp: '1.00 HP (0.75 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '5.8 A', capStart: '120-150 MFD', capRun: '25 MFD', frame: '80 / 90S', weight: '13.5 kg' },
  { hp: '1.50 HP (1.10 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '8.2 A', capStart: '150-200 MFD', capRun: '35 MFD', frame: '90L', weight: '17.0 kg' },
  { hp: '2.00 HP (1.50 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '10.5 A', capStart: '200-250 MFD', capRun: '45 MFD', frame: '90L / 100L', weight: '21.0 kg' },
  { hp: '3.00 HP (2.20 kW)', pole: '2 / 4 Pole', rpm: '2880 / 1440', current: '14.8 A', capStart: '250-300 MFD', capRun: '60 MFD', frame: '100L', weight: '26.5 kg' },
];
