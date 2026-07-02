export interface ClinicLocation {
  id: string
  name: string
  address: string
  city: string
  state: string
  zip: string
  phone: string
  hours: string[]
  mapUrl: string
  coordinates: { lat: number; lng: number }
  services: string[]
  description: string
  image: string
  parkingInfo: string
  transitInfo: string
}

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    id: 'midtown-manhattan',
    name: 'Midtown Manhattan',
    address: '25 W 45th St, Suite 507',
    city: 'New York',
    state: 'NY',
    zip: '10036',
    phone: '(347) 997-0221',
    hours: [
      'Monday – Friday: 7:00 AM – 8:00 PM',
      'Saturday: 8:00 AM – 5:00 PM',
      'Sunday: By appointment',
    ],
    mapUrl: 'https://maps.google.com/?q=25+W+45th+St,+New+York,+NY+10036',
    coordinates: { lat: 40.7561364, lng: -73.9806852 },
    services: [
      'Orthopedic Physical Therapy',
      'Manual Therapy',
      'Post-Surgical Rehabilitation',
      'Acupuncture',
      'Sports Rehabilitation',
    ],
    description:
      'Our Midtown Manhattan clinic is conveniently located in the heart of the city, just steps from Bryant Park. We serve patients from across Manhattan, offering a full range of physical therapy services in a modern, welcoming environment.',
    image: '/images/locations/midtown.jpg',
    parkingInfo: 'Parking garages available on 45th and 46th Streets. Metered street parking nearby.',
    transitInfo: 'B/D/F/M trains to 47-50 Sts Rockefeller Ctr. 1/2/3 and N/Q/R/W trains to Times Sq-42 St.',
  },
  {
    id: 'woodside-queens',
    name: 'Woodside, Queens',
    address: '41-35 67th St, 1st Floor',
    city: 'Woodside',
    state: 'NY',
    zip: '11377',
    phone: '(347) 997-0221',
    hours: [
      'Monday – Friday: 7:00 AM – 8:00 PM',
      'Saturday: 8:00 AM – 4:00 PM',
      'Sunday: Closed',
    ],
    mapUrl: 'https://maps.google.com/?q=41-35+67th+St,+Woodside,+NY+11377',
    coordinates: { lat: 40.7489, lng: -73.9037 },
    services: [
      'Orthopedic Physical Therapy',
      'Geriatric PT',
      'Balance & Fall Prevention',
      'Neurological Rehabilitation',
      'Home Exercise Programs',
    ],
    description:
      'Our Woodside clinic serves the diverse communities of Queens with accessible, high-quality physical therapy. Located on the first floor with no stairs, this clinic is particularly accessible for older adults and patients with mobility challenges.',
    image: '/images/locations/woodside.jpg',
    parkingInfo: 'Free street parking available on 67th St and surrounding streets.',
    transitInfo: '7 train to 69th St-Fisk Ave. Q47, Q18, Q38 bus routes nearby.',
  },
  {
    id: 'astoria-lic',
    name: 'Astoria / Long Island City',
    address: '23-08 30th Ave',
    city: 'Long Island City',
    state: 'NY',
    zip: '11102',
    phone: '(347) 997-0221',
    hours: [
      'Monday – Friday: 7:00 AM – 7:00 PM',
      'Saturday: 9:00 AM – 3:00 PM',
      'Sunday: Closed',
    ],
    mapUrl: 'https://maps.google.com/?q=23-08+30th+Ave,+Long+Island+City,+NY+11102',
    coordinates: { lat: 40.7713, lng: -73.9325 },
    services: [
      'Orthopedic Physical Therapy',
      'Sports Rehabilitation',
      'Pelvic Floor Therapy',
      'Manual Therapy',
      'Therapeutic Exercise',
    ],
    description:
      'Our Astoria/LIC location serves the vibrant communities of northern Queens. This clinic is popular with active adults and athletes seeking high-performance rehabilitation as well as patients managing chronic conditions.',
    image: '/images/locations/astoria.jpg',
    parkingInfo: 'Street parking available. Metered parking on 30th Ave.',
    transitInfo: 'N/W trains to 30th Ave. Q69, Q100, Q102 bus routes.',
  },
]

export const IN_HOME_SERVICE_AREAS = [
  {
    borough: 'Manhattan',
    neighborhoods: [
      'Midtown', 'Upper East Side', 'Upper West Side', 'Harlem', 'Washington Heights',
      'Chelsea', 'Greenwich Village', 'Lower East Side', 'Financial District', 'Tribeca',
    ],
  },
  {
    borough: 'Brooklyn',
    neighborhoods: [
      'Park Slope', 'Bay Ridge', 'Flatbush', 'Williamsburg', 'Bushwick',
      'Crown Heights', 'Sunset Park', 'Bensonhurst', 'Sheepshead Bay', 'Canarsie',
    ],
  },
  {
    borough: 'Queens',
    neighborhoods: [
      'Astoria', 'Long Island City', 'Woodside', 'Jackson Heights', 'Flushing',
      'Jamaica', 'Forest Hills', 'Sunnyside', 'Rego Park', 'Howard Beach',
    ],
  },
  {
    borough: 'Bronx',
    neighborhoods: [
      'Riverdale', 'Fordham', 'Pelham Parkway', 'Mott Haven', 'Hunts Point',
      'Norwood', 'Morris Heights', 'Co-op City', 'Throgs Neck', 'City Island',
    ],
  },
  {
    borough: 'Staten Island',
    neighborhoods: [
      'St. George', 'Stapleton', 'New Dorp', 'Tottenville', 'Great Kills',
      'Eltingville', 'Annadale', 'Richmond Valley', 'Mariner\'s Harbor', 'Willowbrook',
    ],
  },
]
