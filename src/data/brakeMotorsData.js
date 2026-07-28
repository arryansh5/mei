// ─── Brake Motors Specialized Data ────────────────────────────

export const brakeMotorBrands = [
  {
    id: 'crompton',
    name: 'Crompton Greaves (CG Power)',
    logo: '/crompton-greaves7677.logowik.com-removebg-preview.png',
    tagline: 'India’s most reliable fail-safe electromagnetic brake motors for hoists & cranes',
    hpRange: '0.25 HP – 50 HP (0.18 kW – 37 kW)',
    voltage: '415V ± 10%, 50Hz 3-Phase (Rectified DC Brake)',
    frame: 'Cast Iron (BM / KBM Series) & Aluminium Frame',
    warranty: '12 - 24 Months Official Warranty',
    popularModels: ['CG BM-90L Brake Motor', 'CG KBM-112M Hoist Motor', 'Crompton 10HP Crane Brake Motor'],
    features: [
      'Fail-safe electromagnetic brake applies instantly upon power cut-off for total safety',
      'Fast response braking time (<0.1 seconds) engineered for high frequency stop-start cycles',
      'Asbestos-free friction liner disks for high wear resistance and zero environmental hazard',
      'Manual release lever option available for emergency lowering during power failure'
    ],
    bestFor: 'EOT cranes, wire rope hoists, goods elevators, inclined conveyors, and indexing tables.',
    badge: 'Top Seller',
    badgeColor: '#E31837',
  },
  {
    id: 'siemens',
    name: 'Siemens Simotics Brake Motors',
    logo: '/Siemens-Logo.png',
    tagline: 'German engineered high-precision electromagnetic brake motors for factory automation',
    hpRange: '0.18 kW – 37 kW (0.25 HP – 50 HP)',
    voltage: '415V 50/60Hz Universal 3-Phase',
    frame: 'Cast Iron (1LE7) & Aluminium (1LE0) Frame with Integrated Brake',
    warranty: '24 Months Global Warranty',
    popularModels: ['Siemens 1LE7 Brake Motor', 'Siemens Simotics GP 5HP Brake', 'Siemens KBM Series'],
    features: [
      'IE3 Premium efficiency combined with high holding torque electromagnetic brake unit',
      'Adjustable air-gap brake disk mechanism for precise positioning and long service interval',
      'Quiet brake actuation with sound-dampened armature plates',
      'High thermal capacity with Class F winding temperature margins'
    ],
    bestFor: 'Automotive conveyors, automated storage/retrieval systems (ASRS), and packaging machinery.',
    badge: 'German Tech',
    badgeColor: '#009999',
  },
  {
    id: 'abb',
    name: 'ABB Brake Motors',
    logo: '/abb-logo-png_seeklogo-1844.png',
    tagline: 'Global standard in heavy industrial fail-safe brake motors for material handling',
    hpRange: '0.5 HP – 50 HP (0.37 kW – 37 kW)',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Cast Iron M2AA / M3AA Brake Series',
    warranty: '24 Months Official Warranty',
    popularModels: ['ABB M2AA Brake Motor', 'ABB M3AA 132M Brake', 'ABB Heavy Duty Crane Motor'],
    features: [
      'High holding torque up to 500 Nm with instant spring-applied brake release',
      'DC brake coil fed via built-in bridge rectifier inside terminal box',
      'IP55 severe duty protection with dust-proof brake enclosure',
      'VFD compatible winding for smooth deceleration and soft stop integration'
    ],
    bestFor: 'Steel plant cranes, port container handling, heavy winches, and inclined belt drives.',
    badge: 'Global Leader',
    badgeColor: '#FF0000',
  },
  {
    id: 'bharat-bijlee',
    name: 'Bharat Bijlee Crane & Brake Motors',
    logo: '/bharat-bijlee-electric-motor-business-abb-group-business-thumbnail.jpg',
    tagline: 'Specialized Indian manufacturer of S3/S4 crane duty and fail-safe electromagnetic brake motors',
    hpRange: '0.5 HP – 50 HP',
    voltage: '415V, 50Hz 3-Phase',
    frame: 'Cast Iron Heavy Crane Duty Frame',
    warranty: '18 Months Warranty',
    popularModels: ['Bharat Bijlee Crane Duty Brake Motor', 'BBL S4 Hoist Motor', 'BBL Fail-Safe Brake Unit'],
    features: [
      'Intermittent duty S3/S4 ratings (40% / 60% CDF) tailored for high start-stop frequencies',
      'Heavy cast iron rib construction designed to absorb mechanical braking shocks',
      'Heavy-duty friction disc rated for thousands of braking cycles before adjustment',
      'Dual shaft extension options for handwheel attachment'
    ],
    bestFor: 'Overhead traveling cranes, construction hoists, winches, and heavy material handling.',
    badge: 'Heavy Duty',
    badgeColor: '#10B981',
  }
];

export const brakePhotos = [
  {
    id: 1,
    title: 'Fail-Safe Electromagnetic Brake Motor Assembly',
    subtitle: '415V 3-Phase Motor with Rear Spring-Applied DC Electromagnetic Brake Unit',
    image: '/Brake Motors/1-removebg-preview.png',
    category: 'Full Motor & Brake Inspection',
    description: 'Featuring heavy-duty blue painted cast iron housing, rear-mounted spring-applied fail-safe electromagnetic brake disk, top junction box with integrated DC rectifier, and keyway steel drive shaft.',
    callouts: ['Fail-Safe DC Spring Brake', 'IP55 Water & Dust Protection', 'Fast Response (<0.1s)', 'Dynamic Balanced Rotor']
  },
  {
    id: 2,
    title: 'Industrial Motor & Brake Disk Mechanism Detail',
    subtitle: 'High Holding Torque Friction Disks & Manual Release Lever',
    image: '/Brake Motors/1.jpg',
    category: 'Brake Mechanism Detail',
    description: 'Detailed view of the internal electromagnetic brake coil assembly, non-asbestos friction disks, air-gap adjustment studs, and emergency manual release lever.',
    callouts: ['Non-Asbestos Friction Disks', 'Manual Emergency Release', 'Adjustable Air-Gap', 'High Holding Torque']
  },
  {
    id: 3,
    title: 'Brake Motor Rectifier Terminal Box & Winding Connections',
    subtitle: 'Integrated AC-to-DC Rectifier Block & Brass Terminal Studs',
    image: '/motor-.png',
    category: 'Internal Architecture',
    description: 'Close-up view of the junction box housing the full-wave/half-wave DC rectifier module supplying power to the brake coil, along with heavy copper winding leads.',
    callouts: ['Integrated DC Rectifier Block', 'Class F Temp Rated Winding', 'Ground Safety Stud', 'Heavy Duty Frame']
  },
  {
    id: 4,
    title: 'High Torque Foot & Flange Mounted Brake Motor',
    subtitle: 'B3/B5 Dual Mount Design for Crane Hoists & Conveyor Coupling',
    image: '/m3.png',
    category: 'Mounting & Coupling',
    description: 'Dual foot and flange mounted brake motor engineered for direct coupling to crane gearboxes, hoist winches, goods lifts, and inclined conveyors.',
    callouts: ['B3/B5 Dual Mounting', 'Instant Stop Torque', 'VFD Speed Rated', 'Heavy Shaft Keyway']
  },
  {
    id: 5,
    title: 'Brake Motor Cooling Fins & Rear Fan Housing',
    subtitle: 'TEFC Aerodynamic Cooling Body for High Frequency Stop-Start Cycles',
    image: '/m4.png',
    category: 'Thermal System',
    description: 'Aerodynamic surface fin geometry paired with external cooling fan to dissipate heat during intense intermittent S3/S4 stop-start operation.',
    callouts: ['TEFC Rear Cooling Fan', 'High Cooling Fin Area', 'S3/S4 Intermittent Duty', 'Polyurethane Finish']
  },
  {
    id: 6,
    title: 'Compact MSME Machinery Brake Motor Unit',
    subtitle: 'Precision Fail-Safe Brake Motor for Packaging & Indexing Machines',
    image: '/images-removebg-preview.png',
    category: 'OEM Integration',
    description: 'Compact 3-phase brake motor demonstrating sturdy foot mounting, durable finish, and rapid zero-drift braking response.',
    callouts: ['Zero Position Drift', 'Low Noise Output (<68dB)', 'Compact Power Density', 'Vibration Isolator Ready']
  }
];

export const brakeLocationsAndConditions = [
  {
    id: 1,
    title: 'Overhead Cranes, Hoists & Elevators',
    condition: 'Vertical Lifting with Mandatory Instant Fail-Safe Holding Torque',
    whyBest: 'Spring-applied fail-safe brake automatically clamps the drive shaft the exact millisecond power drops, preventing catastrophic load drop in cranes, hoists, and lifts.',
    tag: 'Crane & Hoist Duty',
    keyFeatures: ['Instant Fail-Safe Clamp', 'High Holding Torque', 'Manual Emergency Lever']
  },
  {
    id: 2,
    title: 'Inclined Conveyors & Material Handling Lines',
    condition: 'High Load Conveyors Requiring Zero Rollback on Stop',
    whyBest: 'High static holding torque prevents inclined conveyor belts from sliding backward under heavy tons of material when stopped.',
    tag: 'Conveyor Duty',
    keyFeatures: ['Zero Rollback Security', 'Fast Response (<0.1s)', 'IP55 Dust Proof']
  },
  {
    id: 3,
    title: 'Packaging Machinery & Indexing Tables',
    condition: 'Rapid High Frequency Start-Stop Cycles (1000+ per hour)',
    whyBest: 'Adjustable air-gap friction liners and fast AC/DC rectifier switching deliver millimetric positioning accuracy on automated packaging and indexing lines.',
    tag: 'Packaging & Indexing',
    keyFeatures: ['Millimetric Positioning', 'High Start-Stop Rating', 'Non-Asbestos Liners']
  },
  {
    id: 4,
    title: 'Machine Tools, Lathes & Woodworking Machinery',
    condition: 'Emergency Operator Safety Stop & Quick Tool Replacement',
    whyBest: 'Rapid emergency stopping brings heavy rotating spindles and saw blades to a complete standstill within fractions of a second, ensuring maximum operator safety.',
    tag: 'Machine Tool Safety',
    keyFeatures: ['Emergency Operator Stop', 'TEFC Fan Cooled', 'Class F Insulation']
  }
];
