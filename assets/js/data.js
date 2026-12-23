/* All editable content lives here. Contact details, prices, reviews and offers are SAMPLE content. */
const SITE = {
  name: 'Skytravel',
  tagline: 'Discover More. Experience Everything.',
  currency: 'QAR ',
  locale: 'en-US',
  formEndpoint: '',            // POST URL for real enquiries. Empty = demo mode, nothing is sent.
  phone: '+974 0000 0000',
  whatsapp: '97400000000',     // digits only, with country code
  email: 'hello@example.com',
  address: 'Your Office, Building & Street, Doha, Qatar',
  mapQuery: 'Doha, Qatar',
  hours: [['Sunday – Thursday', '8:00 am – 8:00 pm'], ['Saturday', '10:00 am – 6:00 pm'], ['Friday', 'Closed']],
  social: [['Instagram', '#'], ['Facebook', '#'], ['YouTube', '#'], ['LinkedIn', '#']]
};

/* id, group name, brand name, brand (buttons), accent name, accent, light background, dark background */
const THEMES = [
  ['earth', 'Warm Earth', 'Terracotta', '#B65F43', 'Sage', '#82977D', '#FAF5F0', '#2A1A15'],
  ['luxury', 'Luxury', 'Burgundy', '#702F3B', 'Champagne', '#DCC49E', '#FBF8F3', '#26121A'],
  ['corporate', 'Modern Corporate', 'Navy', '#183653', 'Orange', '#E78A36', '#F7F8FA', '#0C1D2E'],
  ['nature', 'Nature', 'Forest Green', '#315B43', 'Rose', '#C98791', '#F7F8F4', '#14271D'],
  ['minimal', 'Minimal', 'Black', '#252525', 'Warm White', '#F7F3EB', '#FBF9F5', '#141414'],
  ['ocean', 'Ocean', 'Teal', '#176D70', 'Coral', '#E98269', '#F5F9F8', '#0A2A2C'],
  ['creative', 'Creative', 'Purple', '#68458B', 'Yellow', '#EBCB4B', '#F9F7FC', '#22152F'],
  ['softlux', 'Soft Luxury', 'Mocha', '#806454', 'Dusty Pink', '#D8AAB0', '#FAF6F4', '#2A201B'],
  ['fresh', 'Fresh', 'Mint', '#A5CDBB', 'Charcoal', '#303B3B', '#F4F9F7', '#1C2424'],
  ['elegant', 'Elegant', 'Olive', '#73794A', 'Cream', '#E9DFC6', '#FAF8F0', '#23250F']
];

/* Mixkit video id, title, category */
const VIDEOS = [
  ['4149', 'Golden Dunes', 'Desert experiences'],
  ['1564', 'Island Shores', 'Beach escapes'],
  ['4396', 'Alpine Summits', 'Mountain walkthrough'],
  ['5360', 'Limestone Peaks', 'Nature trails'],
  ['51500', 'Coast From Above', 'Resort walkthrough']
];

/* Unsplash photo ids */
const PH = {
  dubai: '1512453979798-5ea266f8880c', abudhabi: '1767268857719-fb82b2360afe', maldives: '1601999705946-fbf42c3c6c66',
  maldives2: '1609601540898-52ca92508901', thailand: '1770198304885-4a2e22587f31', bali: '1633820313053-fa030b13ef94',
  singapore: '1686455746285-4a921419bc6c', malaysia: '1577931683033-1059552104e0', switzerland: '1729010733988-637a20cc5e37',
  france: '1633982341410-a6dbc348f9d5', italy: '1601445862636-aa4cae12f5c3', turkey: '1641128324972-af3212f0f6bd',
  georgia: '1594766722982-fb4cd139ee7c', azerbaijan: '1689188930114-6a6824a21390', saudi: '1738006996164-2dc95ae765bf',
  kerala: '1602216056096-3b40cc0c9944', kashmir: '1595815771614-ade9d652a65d', himachal: '1616942986550-ea6469c08530',
  goa: '1713777072955-f9e9d0657df4', rajasthan: '1477587458883-47145ed94245', andaman: '1586359716568-3e1907e4cf9f',
  coorg: '1762004456291-016c26cc59c9', ooty: '1638886540342-240980f60d25', munnar: '1711192702535-eac61a78ecb0',
  family: '1597524678053-5e6fef52d8a3', honeymoon: '1701401942416-bea590efe2ad', luxury: '1540541338287-41700207dee6',
  adventure: '1551632811-561732d1e306', group: '1511632765486-a01980e01a18', budget: '1526772662000-3f88f10405ff',
  weekend: '1779279307459-d6df7aecc388', corporate: '1542744173-8e7e53415bb0', pilgrimage: '1706186839147-0d708602587b',
  custom: '1578894381163-e72c17f2d45f', wildlife: '1577971132997-c10be9372519', culture: '1680204832081-6769d42b7a53',
  desert: '1638024510305-c36fcc0bf3b1', cruise: '1559599746-8823b38544c6', roadtrip: '1558728056-cbe0d30b4871',
  hotel: '1641133639375-f71c3c1220a1', resort: '1610641818989-c2051b5e2cfd', office: '1568359415705-47e98104af04',
  resort2: '1520250497591-112f2f40a3f4', hotel2: '1718942899965-4fc10607d805', pool: '1488345979593-09db0f85545f',
  couple: '1497414826197-4166f61a8e14',
  doha: '1647252257220-b0e9118c56d5', souq: '1656792318812-078fa1078f85', pearl: '1694505519057-faefe6c350a8',
  inland: '1763811939297-c62d890b987f', katara: '1647252285041-9b2886aff1c6', museum: '1646205028122-20f84a986a02',
  zubarah: '1647850556274-0db5b3b57dfa', lusail: '1700901742651-6b353164caf3', dhow: '1562823083-3f86817ec7a2',
  corniche: '1669300884869-e6e11c67c031', camel: '1594924718090-284232024404', umrah: '1693590614566-1d3ea9ef32f7'
};
const CREDITS = 'David Rodrigo, Marcel L., Upgraded Points, Shai Pal, Margo Evardson, Stefan Meier, VacationTravelInsider, Mohd Jon Ramlan, Patrick Federi, Ignacio Giri, Dimitry B, Ramzi Belaidi, Mike Swigunski, Adil Sattarov, Jens Aber, Nature Photographer, Isa, Alik Ghosh, Rohit Sardar, Aditya Siva, tatonomusic, Projeto Café Gato-Mourisco, mugi jo, zablanca_clicks, Lawrence Crayton, Melanie Rosillo Galvan, Paolo Nicolello, Toomas Tartes, Helena Lopes, Simon English, Chun Wang, Campaign Creators, Martijn Vonk, Charlotte Noelle, redcharlie, Maneesh Shahani, Haris khan, Alonso Reyes, Ryan Stone, Takafumi Yamashita, Fabio Fistarol, Agencia INNN, Sara Dubler, Michael Lock, Alex Bertha, Nathan Dumlao, Visit Qatar, Emre, Fasrin Ahamad, rishi, Popup Agency, Rowen Smith, Hongbin, Abuli Munavary, Sam Riz';

/* id, name, country, region, days, nights, description */
const DESTINATIONS = [
  ['doha', 'Doha', 'Qatar', 'qa', 3, 2, 'Corniche walks, dhow cruises and a skyline over the bay.'],
  ['inland', 'Inland Sea', 'Qatar', 'qa', 2, 1, 'Dune drives to Khor Al Adaid, where the desert meets the Gulf.'],
  ['souq', 'Souq Waqif', 'Qatar', 'qa', 1, 0, 'Lantern-lit lanes, spice stalls and Qatari cooking.'],
  ['pearl', 'The Pearl', 'Qatar', 'qa', 1, 0, 'Marina dining and the pastel canals of Qanat Quartier.'],
  ['katara', 'Katara', 'Qatar', 'qa', 1, 0, 'A cultural village of galleries, mosaics and seafront.'],
  ['museum', 'Museum of Islamic Art', 'Qatar', 'qa', 1, 0, 'Fourteen centuries of art beside the Doha harbour.'],
  ['zubarah', 'Al Zubarah', 'Qatar', 'qa', 1, 0, 'A UNESCO-listed fort and old pearling town in the north.'],
  ['lusail', 'Lusail', 'Qatar', 'qa', 1, 0, 'Waterfront boulevards beneath the crescent towers.'],
  ['dubai', 'Dubai', 'United Arab Emirates', 'int', 5, 4, 'Skyline evenings, desert drives and world-class shopping.'],
  ['abudhabi', 'Abu Dhabi', 'United Arab Emirates', 'int', 4, 3, 'Grand mosques, island resorts and a calm waterfront.'],
  ['maldives', 'Maldives', 'Maldives', 'int', 5, 4, 'Overwater villas above clear, shallow lagoons.'],
  ['thailand', 'Thailand', 'Thailand', 'int', 6, 5, 'Limestone islands, night markets and temple towns.'],
  ['bali', 'Bali', 'Indonesia', 'int', 6, 5, 'Rice terraces, jungle retreats and sunset temples.'],
  ['singapore', 'Singapore', 'Singapore', 'int', 4, 3, 'A garden city made for families and food lovers.'],
  ['malaysia', 'Malaysia', 'Malaysia', 'int', 5, 4, 'Twin towers, cool highlands and tropical coasts.'],
  ['switzerland', 'Switzerland', 'Switzerland', 'int', 7, 6, 'Alpine villages, mirror lakes and scenic railways.'],
  ['france', 'France', 'France', 'int', 7, 6, 'Parisian boulevards, river cruises and vineyards.'],
  ['italy', 'Italy', 'Italy', 'int', 8, 7, 'Coastal villages, Roman ruins and long lunches.'],
  ['turkey', 'Turkey', 'Türkiye', 'int', 7, 6, 'Balloons over Cappadocia and bazaars in Istanbul.'],
  ['georgia', 'Georgia', 'Georgia', 'int', 5, 4, 'Caucasus peaks, old-town lanes and warm hospitality.'],
  ['azerbaijan', 'Azerbaijan', 'Azerbaijan', 'int', 4, 3, 'Flame Towers, a walled old city and Caspian air.'],
  ['saudi', 'Saudi Arabia', 'Saudi Arabia', 'int', 5, 4, 'AlUla’s carved tombs and vast desert silence.'],
  ['kerala', 'Kerala', 'India', 'in', 6, 5, 'Houseboats, palm-lined backwaters and spice hills.'],
  ['kashmir', 'Kashmir', 'India', 'in', 6, 5, 'Shikara rides on Dal Lake beneath snow peaks.'],
  ['himachal', 'Himachal Pradesh', 'India', 'in', 7, 6, 'Mountain towns, pine forests and high passes.'],
  ['goa', 'Goa', 'India', 'in', 4, 3, 'Golden beaches, Portuguese quarters and easy evenings.'],
  ['rajasthan', 'Rajasthan', 'India', 'in', 7, 6, 'Palaces, forts and desert camps under the stars.'],
  ['andaman', 'Andaman', 'India', 'in', 6, 5, 'White sand, coral reefs and island hopping.'],
  ['coorg', 'Coorg', 'India', 'in', 4, 3, 'Coffee estates, misty mornings and waterfalls.'],
  ['ooty', 'Ooty', 'India', 'in', 4, 3, 'Blue hills, a toy train and colonial-era gardens.'],
  ['munnar', 'Munnar', 'India', 'in', 4, 3, 'Endless tea gardens and cool Western Ghats air.']
].map(([id, name, country, region, days, nights, desc]) => ({ id, name, country, region, days, nights, desc }));

const HOTEL_STD = 'Hand-checked 4★ hotels (or similar) on a twin or double sharing basis, with daily breakfast.';
const PACKAGES = [
  { id: 'family', name: 'Family Holiday Packages', title: 'Singapore Family Discovery', dest: 'Singapore', country: 'Singapore', type: 'Family', days: 5, nights: 4, price: 3290, img: 'singapore', gallery: ['singapore', 'family', 'malaysia', 'hotel'],
    highlights: ['Gardens by the Bay', 'Sentosa day out', 'Night Safari'],
    overview: 'An easy-paced city break built around children and grandparents alike, with short transfers, central hotels and plenty of room to rest between big days.',
    itinerary: [['Arrive in Singapore', 'Airport welcome, hotel check-in and an evening stroll along Marina Bay.'], ['City and Gardens', 'Merlion Park, Chinatown and the Cloud Forest at Gardens by the Bay.'], ['Sentosa Island', 'A full day of beaches and attractions on Sentosa.'], ['Zoo and Night Safari', 'Morning at leisure, then the zoo and the Night Safari.'], ['Departure', 'Breakfast, last-minute shopping and airport transfer.']],
    transport: 'Private airport transfers and shared air-conditioned coach for sightseeing.' },
  { id: 'honeymoon', name: 'Honeymoon Packages', title: 'Bali Romantic Retreat', dest: 'Bali', country: 'Indonesia', type: 'Honeymoon', days: 6, nights: 5, price: 4990, img: 'bali', gallery: ['bali', 'honeymoon', 'pool', 'couple'],
    highlights: ['Private pool villa', 'Sunset dinner', 'Couples spa'],
    overview: 'Rice terraces, jungle villas and slow evenings by the sea, planned so the two of you only need to turn up.',
    itinerary: [['Arrive in Bali', 'Airport welcome and private transfer to Ubud.'], ['Ubud', 'Rice terraces, a water temple and a couples spa.'], ['Villa Day', 'Time in your pool villa with a floating breakfast.'], ['To the Coast', 'Transfer south with a clifftop temple at sunset.'], ['At Your Pace', 'Beach day and a candlelit seafood dinner.'], ['Departure', 'Private transfer to the airport.']],
    transport: 'Private car with driver for transfers and touring.', hotel: 'Three nights Ubud pool villa and two nights beach resort (or similar).' },
  { id: 'luxury', name: 'Luxury Holidays', title: 'Swiss Alpine Grandeur', dest: 'Switzerland', country: 'Switzerland', type: 'Luxury', days: 7, nights: 6, price: 12900, img: 'switzerland', gallery: ['switzerland', 'hotel', 'weekend', 'roadtrip'],
    highlights: ['First-class rail pass', 'Mountain excursion', 'Lake cruise'],
    overview: 'Lake Lucerne to the high Alps in first class, with hand-picked hotels and private guiding where it matters.',
    itinerary: [['Zürich to Lucerne', 'Private transfer and an old-town orientation walk.'], ['Mount Titlis', 'Cable cars to the glacier and a lakeside dinner.'], ['Lake Cruise', 'First-class steamer on Lake Lucerne.'], ['To Interlaken', 'Scenic rail journey over the Brünig Pass.'], ['Jungfraujoch', 'Excursion to the Top of Europe.'], ['Lauterbrunnen', 'Valley of waterfalls with a private guide.'], ['Departure', 'Rail transfer to Zürich airport.']],
    transport: 'First-class Swiss rail pass and private airport transfer on arrival.', hotel: 'Six nights in 5★ lakeside and mountain-view hotels (or similar).' },
  { id: 'adventure', name: 'Adventure Tours', title: 'Himachal High Trails', dest: 'Himachal Pradesh', country: 'India', type: 'Adventure', days: 7, nights: 6, price: 1690, img: 'himachal', gallery: ['himachal', 'adventure', 'budget', 'roadtrip'],
    highlights: ['Guided day treks', 'River rafting', 'Mountain camp'],
    overview: 'Pine forests, river valleys and a night under canvas, led by local mountain guides.',
    itinerary: [['Chandigarh to Manali', 'A scenic drive along the Beas river.'], ['Old Manali', 'Acclimatise with village walks and temples.'], ['Solang Valley', 'Adventure activities, weather permitting.'], ['Ridge Trek', 'Guided day trek through cedar forest.'], ['Kullu Rafting', 'Graded rafting stretch with safety briefing.'], ['Mountain Camp', 'Riverside camp with bonfire.'], ['Return', 'Drive back to Chandigarh for departure.']],
    transport: 'Private vehicle from Chandigarh, in northern India, for the full route.', hotel: 'Five nights mountain hotel and one night deluxe camp (or similar).' },
  { id: 'group', name: 'Group Tours', title: 'Turkey Group Explorer', dest: 'Turkey', country: 'Türkiye', type: 'Group', days: 7, nights: 6, price: 4890, img: 'turkey', gallery: ['turkey', 'group', 'culture', 'hotel'],
    highlights: ['Tour leader', 'Cappadocia', 'Bosphorus cruise'],
    overview: 'A fixed-departure group journey with a tour leader from start to finish: Istanbul’s landmarks and Cappadocia’s valleys, without the planning.',
    itinerary: [['Arrive Istanbul', 'Group welcome and dinner.'], ['Old City', 'Hagia Sophia, Blue Mosque and the Grand Bazaar.'], ['Bosphorus', 'Cruise between two continents.'], ['Fly to Cappadocia', 'Domestic flight and valley sunset.'], ['Cappadocia', 'Optional balloon flight, cave churches and pottery town.'], ['Back to Istanbul', 'Free afternoon and farewell dinner.'], ['Departure', 'Airport transfer.']],
    transport: 'Coach touring plus one return domestic flight.' },
  { id: 'budget', name: 'Budget Travel', title: 'Goa Easy Escape', dest: 'Goa', country: 'India', type: 'Budget', days: 4, nights: 3, price: 750, img: 'goa', gallery: ['goa', 'resort', 'honeymoon', 'culture'],
    highlights: ['Beachside stay', 'North Goa tour', 'Breakfast included'],
    overview: 'Sun, sand and old Portuguese lanes at a friendly price.',
    itinerary: [['Arrive Goa', 'Transfer and beach evening.'], ['North Goa', 'Forts and beaches on a shared tour.'], ['Old Goa', 'Churches, Latin quarter and river cruise.'], ['Departure', 'Airport or station transfer.']],
    transport: 'Shared transfers and shared sightseeing coach.', hotel: 'Three nights in a 3★ beachside hotel (or similar) with breakfast.' },
  { id: 'weekend', name: 'Weekend Getaways', title: 'Inland Sea Desert Weekend', dest: 'Inland Sea', country: 'Qatar', type: 'Weekend', days: 2, nights: 1, price: 690, img: 'inland', gallery: ['inland', 'camel', 'desert', 'doha'],
    highlights: ['Dune drive', 'Overnight camp', 'BBQ dinner'],
    overview: 'One night under the stars where the dunes meet the sea, a short drive from Doha.',
    itinerary: [['Doha to Khor Al Adaid', 'Afternoon dune drive, camel ride, sunset and barbecue dinner at camp.'], ['Desert Morning', 'Sunrise, breakfast and the drive back to Doha.']],
    transport: '4x4 pick-up and drop-off in Doha.', hotel: 'One night in a desert camp tent (or similar) with dinner and breakfast.' },
  { id: 'corporate', name: 'Corporate Travel', title: 'Dubai Business and Incentive', dest: 'Dubai', country: 'United Arab Emirates', type: 'Corporate', days: 4, nights: 3, price: 2990, img: 'dubai', gallery: ['dubai', 'corporate', 'desert', 'hotel2'],
    highlights: ['Meeting venue', 'Desert gala dinner', 'Group visas'],
    overview: 'Offsites and incentive trips with venue, visas and logistics handled by one coordinator.',
    itinerary: [['Arrival', 'Group transfer and welcome briefing.'], ['Conference', 'Half-day venue session and city tour.'], ['Desert Evening', 'Dune drive and private camp dinner.'], ['Departure', 'Check-out and airport transfer.']],
    transport: 'Private group coach throughout.' },
  { id: 'pilgrimage', name: 'Religious & Pilgrimage Tours', title: 'Umrah from Doha', dest: 'Makkah', country: 'Saudi Arabia', type: 'Pilgrimage', days: 5, nights: 4, price: 3490, img: 'umrah', gallery: ['umrah', 'saudi', 'hotel', 'hotel2'],
    highlights: ['Stay near the Haram', 'Guided Umrah', 'Madinah option'],
    overview: 'A considerate, family-friendly Umrah programme with help on permits and transfers. Requirements change, so we confirm the current rules before you book.',
    itinerary: [['Doha to Jeddah', 'Arrival, transfer to Makkah and check-in.'], ['Umrah', 'Guided Umrah rites.'], ['Makkah', 'Prayers at your own pace.'], ['Ziyarah', 'Visits to historic sites in and around Makkah.'], ['Departure', 'Transfer to Jeddah for the flight home.']],
    transport: 'Private coach between Jeddah and Makkah.', hotel: 'Four nights hotel within reach of the Haram (or similar).' },
  { id: 'custom', name: 'Customized Holidays', title: 'Kerala, Designed Around You', dest: 'Kerala', country: 'India', type: 'Custom', days: 6, nights: 5, price: 1450, img: 'kerala', gallery: ['kerala', 'munnar', 'culture', 'resort2'],
    highlights: ['Private houseboat', 'Tea hills', 'Flexible dates'],
    overview: 'A starting outline you can reshape: more hills, more beach, slower days or a longer houseboat stay.',
    itinerary: [['Kochi', 'Fort Kochi walk and a Kathakali performance.'], ['To Munnar', 'Waterfalls and spice gardens on the way.'], ['Munnar', 'Tea museum and estate viewpoints.'], ['Thekkady', 'Spice plantation and lake.'], ['Alleppey Houseboat', 'Overnight cruise on the backwaters.'], ['Departure', 'Drive to Kochi airport.']],
    transport: 'Private car with driver for the whole trip.', hotel: 'Four hotel nights and one private houseboat night (or similar).' }
  ,
  { id: 'dohacity', name: 'Doha City Breaks', title: 'Doha Highlights', dest: 'Doha', country: 'Qatar', type: 'City Break', days: 3, nights: 2, price: 1190, img: 'corniche', gallery: ['corniche', 'souq', 'katara', 'pearl'],
    highlights: ['Dhow cruise', 'Souq Waqif evening', 'Museum of Islamic Art'],
    overview: 'Two nights to see the city at an easy pace, ideal for visiting family and stopover guests.',
    itinerary: [['Arrive in Doha', 'Hotel check-in and an evening in Souq Waqif.'], ['City Highlights', 'Museum of Islamic Art, Katara, The Pearl and a sunset dhow cruise.'], ['Lusail and Departure', 'A morning on the Lusail waterfront before your transfer.']],
    transport: 'Private car with driver.', hotel: 'Two nights in a 4★ city hotel (or similar) with breakfast.' },
  { id: 'heritage', name: 'Qatar Day Tours', title: 'North Qatar Heritage Trail', dest: 'Al Zubarah', country: 'Qatar', type: 'Day Tour', days: 1, nights: 0, price: 320, img: 'zubarah', gallery: ['zubarah', 'museum', 'dhow', 'doha'],
    highlights: ['Al Zubarah Fort', 'Coastal drive', 'Local lunch'],
    overview: 'A day out of the city to the old pearling coast and its UNESCO-listed fort.',
    itinerary: [['Doha to Al Zubarah', 'Morning drive north, guided visit to the fort and archaeological site, lunch and return.']],
    transport: 'Pick-up and drop-off in Doha.', hotel: 'No overnight stay: this is a day tour.' }
];
const INCLUDED = ['Accommodation as described', 'Daily breakfast', 'Transfers and sightseeing as listed', 'Trip coordinator and on-tour support'];
const EXCLUDED = ['Flights unless stated in your quote', 'Visa fees and travel insurance', 'Meals not mentioned', 'Optional entry tickets, tips and personal expenses'];

/* name, photo, line, destination to link */
const EXPERIENCES = [
  ['Beach Escapes', 'goa', 'Sand, reefs and slow afternoons', 'bali'], ['Mountain Adventures', 'adventure', 'Trails, passes and clear air', 'himachal'],
  ['Romantic Getaways', 'honeymoon', 'Made for two', 'bali'], ['Wildlife Experiences', 'wildlife', 'Safaris led by naturalists', ''],
  ['Cultural Journeys', 'culture', 'Festivals, craft and heritage', 'rajasthan'], ['Luxury Retreats', 'luxury', 'Quiet, private, exceptional', 'bali'],
  ['Desert Safaris', 'camel', 'Dunes and starlit camps', 'inland'], ['Cruise Holidays', 'cruise', 'Wake up somewhere new', 'singapore'],
  ['Road Trips', 'roadtrip', 'The route is the reward', ''], ['Family Adventures', 'family', 'Fun for every age', 'singapore']
];

const WHY = [
  ['pin', 'Carefully Selected Destinations', 'Places and hotels we would be happy to send our own families to.'],
  ['sliders', 'Customized Travel Plans', 'Itineraries shaped around your pace, interests and budget.'],
  ['compass', 'Experienced Travel Assistance', 'Practical guidance on seasons, visas, routes and timing.'],
  ['tag', 'Transparent Pricing', 'Itemised quotes that show what is included and what is not.'],
  ['chat', 'Customer Support', 'A named contact before you leave and while you are away.'],
  ['layers', 'Complete Travel Coordination', 'Flights, stays, transfers and activities in one plan.']
];

/* photo, category, caption */
const GALLERY = [
  ['switzerland', 'Destinations', 'Alpine village, Switzerland'], ['corniche', 'Destinations', 'Dhows and the Museum of Islamic Art, Doha'], ['hotel', 'Hotels', 'A room with a view'],
  ['souq', 'Culture', 'Souq Waqif, Doha'], ['himachal', 'Mountains', 'Himachal snowline'], ['resort2', 'Resorts', 'Poolside palms'],
  ['group', 'Travellers', 'Golden hour together'], ['turkey', 'Destinations', 'Balloons over Cappadocia'], ['andaman', 'Beaches', 'Andaman sands'],
  ['culture', 'Culture', 'Kathakali performer'], ['inland', 'Beaches', 'Inland Sea, Qatar'], ['munnar', 'Mountains', 'Munnar tea gardens'],
  ['italy', 'Destinations', 'Positano evening'], ['family', 'Travellers', 'Family by the sea'], ['hotel2', 'Hotels', 'Ocean-facing suite'], ['france', 'Destinations', 'Paris at sunset']
];

/* name, destination, package, feedback, rating */
const TESTIMONIALS = [
  ['Sample Traveller A', 'Bali', 'Honeymoon Packages', 'Everything was arranged before we even thought to ask. The villa and the sunset dinner were the highlight of our year.', 5],
  ['Sample Family B', 'Singapore', 'Family Holiday Packages', 'Short transfers and a relaxed plan meant the children and grandparents both had a wonderful time.', 5],
  ['Sample Traveller C', 'Kerala', 'Customized Holidays', 'We changed the plan twice and the team simply reshaped it. The houseboat night was unforgettable.', 5],
  ['Sample Group D', 'Turkey', 'Group Tours', 'A well-run group trip with a helpful tour leader and clear information every evening.', 4]
];

/* label, title, text, photo, package id */
const OFFERS = [
  ['Seasonal Offer', 'Desert Season in Qatar', 'Complimentary camel ride on selected camp nights.', 'camel', 'weekend'],
  ['Honeymoon Deal', 'Two Hearts, One Villa', 'Candlelit dinner and spa credit for newlyweds.', 'couple', 'honeymoon'],
  ['Family Offer', 'Kids Stay Longer', 'Child-without-bed savings on city breaks.', 'family', 'family'],
  ['International Package', 'Istanbul & Cappadocia', 'Group departure with a free airport lounge pass.', 'turkey', 'group'],
  ['Early Booking', 'Plan 2027 Today', 'Save up to 10% when you book 90 days ahead.', 'kerala', 'custom']
];
