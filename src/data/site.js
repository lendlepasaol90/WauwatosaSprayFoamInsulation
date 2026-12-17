export const site = {
  name: 'Wauwatosa Spray Foam Insulation',
  url: 'https://wauwatosasprayfoaminsulation.com',
  city: 'Wauwatosa',
  state: 'WI',
  region: 'Wisconsin',
  county: 'Milwaukee County',
  zips: ['53213', '53222', '53226'],
  // Add a verified phone number / email here to switch on click-to-call and email links.
  phone: '',
  email: '',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '',
  mapQuery: 'Wauwatosa, Wisconsin',
  ogImage: '/images/og-wauwatosa-spray-foam-insulation.jpg',
};

// path is the page URL; file is the content/ file it is built from.
export const services = [
  { path: '/insulation/spray-foam/', file: 'insulation/spray-foam', nav: 'Spray Foam Insulation', short: 'Spray foam', img: 'wauwatosa-installer-floor-foam', alt: 'Installer in protective coveralls spraying foam insulation between floor framing', blurb: 'What spray foam does that other insulation cannot, and where it earns its price in an older Wauwatosa house.', kind: 'service' },
  { path: '/insulation/attic-spray-foam/', file: 'insulation/attic-spray-foam', nav: 'Attic Spray Foam Insulation', short: 'Attics', img: 'wauwatosa-open-cell-roof-deck', alt: 'Spray foam applied to the underside of a sloped roof deck between rafters', blurb: 'Roof deck, attic floor, kneewalls and the half-story rooms common in Tosa homes.', kind: 'service' },
  { path: '/insulation/residential/', file: 'insulation/residential', nav: 'Residential Spray Foam Insulation', short: 'Homes', img: 'wauwatosa-tudor-home-winter', alt: 'Brick and half-timbered house with snow on the lawn and evergreens', blurb: 'Bungalows, period revival homes, postwar Capes and newer builds, each insulated on its own terms.', kind: 'service' },
  { path: '/insulation/commercial/', file: 'insulation/commercial', nav: 'Commercial Spray Foam Insulation', short: 'Commercial', img: 'wauwatosa-commercial-steel-building', alt: 'Steel-framed building interior with metal wall panels and skylights', blurb: 'Storefronts, offices, clinics, shops and steel buildings, scheduled around your business.', kind: 'service' },
  { path: '/insulation/open-cell-spray-foam/', file: 'insulation/open-cell-spray-foam', nav: 'Open-Cell Spray Foam', short: 'Open-cell', img: 'wauwatosa-foamed-room-walls-ceiling', alt: 'Room with spray foam on every wall cavity and across the ceiling', blurb: 'Soft, expansive foam for deep, dry cavities and quieter rooms.', kind: 'service' },
  { path: '/insulation/closed-cell-spray-foam/', file: 'insulation/closed-cell-spray-foam', nav: 'Closed-Cell Spray Foam', short: 'Closed-cell', img: 'wauwatosa-basement-wall-foam', alt: 'Basement with spray foam applied to the foundation walls behind framing', blurb: 'Dense foam for foundations, rim joists, shallow framing and steel.', kind: 'service' },
  { path: '/insulation/blown-in/', file: 'insulation/blown-in', nav: 'Blown-In Insulation', short: 'Blown-in', img: 'wauwatosa-blown-in-attic', alt: 'Loose-fill insulation streaming from a hose onto an attic floor', blurb: 'Attic top-ups and dense-packed walls for houses that cannot be opened up.', kind: 'service' },
  { path: '/insulation/new-construction/', file: 'insulation/new-construction', nav: 'New Construction Spray Foam', short: 'New construction', img: 'wauwatosa-new-construction-foam-room', alt: 'Newly framed room with spray foam in the walls and ceiling and a window opening', blurb: 'Additions, rebuilds and new homes, insulated between rough-in and drywall.', kind: 'service' },
  { path: '/insulation/garage/', file: 'insulation/garage', nav: 'Garage Spray Foam Insulation', short: 'Garages', img: 'wauwatosa-garage-framing', alt: 'Garage under construction with open stud walls, a water heater and an overhead door', blurb: 'Rooms over garages, detached garages behind older homes, and workshops.', kind: 'service' },
  { path: '/guides/spray-foam-insulation-cost/', file: 'guides/spray-foam-insulation-cost', nav: 'Spray Foam Insulation Cost', short: 'Cost guide', img: 'wauwatosa-attic-installer-respirator', alt: 'Insulation worker in a respirator and safety glasses holding a drill in an attic', blurb: 'What moves the price of an insulation job, and how to read an estimate line by line.', kind: 'guide' },
  { path: '/guides/open-cell-vs-closed-cell-spray-foam/', file: 'guides/open-cell-vs-closed-cell-spray-foam', nav: 'Open-Cell vs. Closed-Cell Spray Foam', short: 'Foam comparison', img: 'wauwatosa-closed-cell-floor-bays', alt: 'Installer spraying foam into floor joist bays', blurb: 'The two foams compared on the properties that matter in a cold, old-house city.', kind: 'guide' },
];

export const serviceOptions = [
  'Spray Foam Insulation', 'Attic Spray Foam Insulation', 'Residential Insulation', 'Commercial Insulation',
  'Open-Cell Spray Foam', 'Closed-Cell Spray Foam', 'Blown-In Insulation', 'New Construction Insulation',
  'Garage Insulation', 'Other',
];
