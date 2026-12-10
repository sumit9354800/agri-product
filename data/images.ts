/**
 * All site photography in one place.
 *
 * Today these point at Unsplash placeholders. To use real photos:
 *   1. Put the file in /public/images/... (e.g. /public/images/hero/farm.jpg)
 *   2. Replace the URL below with the local path: "/images/hero/farm.jpg"
 * Nothing else needs to change.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // Page heroes & sections
  hero: u("1550989460-0adf9ea622e2", 2400), // [Client to replace] own farm / packhouse photo
  farmField: u("1560493676-04071c5f467b"),
  farmerHarvest: u("1530507629858-e4977d30e9e0"),
  farmerField: u("1520052203542-d3095f1b6cf0"),
  farmerPlough: u("1620901433789-1d2f85a93653"),
  marketStall: u("1488459716781-31db52582fe9"),
  vegMarket: u("1542838132-92c53300491e"),
  spicesSpread: u("1596040033229-a9821ebd058d"),
  port: u("1578575437130-527eed3abbec"),
  containers: u("1678182451047-196f22a4143e"),
  warehouse: u("1553413077-190dd305871c"),
  cartons: u("1587293852726-70cdb56c2866"),

  // Categories
  catRice: u("1586201375761-83865001e31c", 1200),
  catSpices: u("1581600140682-d4e68c8cde32", 1200),
  catFruits: u("1574709755254-fcd942d09d5a", 1200),
  catVegetables: u("1618512496248-a07fe83aa8cb", 1200),
  catAgro: u("1788629071924-37c53b52eeb7", 1200),

  // Products
  basmati: u("1586201375761-83865001e31c", 1200),
  basmati2: u("1536304993881-ff6e9eefa2a6", 1200),
  whiteRice: u("1686820740687-426a7b9b2043", 1200),
  parboiled: u("1723475158232-819e29803f4d", 1200),
  brokenRice: u("1770617474928-3c7554a51941", 1200),
  riceFlour: u("1705147289789-6df2593f1b1e", 1200),
  poha: u("1723475158229-894679ca024e", 1200),
  cardamom: u("1622824497447-b284a5493027", 1200),
  cardamom2: u("1763558049571-a6d12a85472e", 1200),
  pepper: u("1777483997189-9d934b0f177d", 1200),
  pomegranate: u("1574709755254-fcd942d09d5a", 1200),
  pomegranate2: u("1760333949041-1c6e16f1c72c", 1200),
  pomegranate3: u("1654648742474-7f22ca616d0b", 1200),
  banana: u("1603833665858-e61d17a86224", 1200),
  banana2: u("1571771894821-ce9b6c11b08e", 1200),
  grapes: u("1596363505729-4190a9506133", 1200),
  grapes2: u("1767416901111-0296234e0f77", 1200),
  watermelon: u("1587049352846-4a222e784d38", 1200),
  papaya: u("1517282009859-f000ec3b26fe", 1200),
  onion: u("1618512496248-a07fe83aa8cb", 1200),
  onion2: u("1760368104753-fe0994f94ff3", 1200),
  garlic: u("1580201092675-a0a6a6cafbb1", 1200),
  tomato: u("1582284540020-8acbe03f4924", 1200),
  capsicum: u("1525607551316-4a8e16d1f9ba", 1200),
  chilli: u("1576763595295-c0371a32af78", 1200),
  cucumber: u("1449300079323-02e209d9d3a6", 1200),
  coconut: u("1560769680-ba2f3767c785", 1200),
  bananaLeaf: u("1528207620916-db0d5aab17cb", 1200),
  peanut: u("1549978113-29eb25c8177f", 1200),
  peanut2: u("1575399872095-9363bf262e64", 1200),
  wheat: u("1574323347407-f5e1ad6d020b", 1200),
  wheatField: u("1529511582893-2d7e684dd128", 1200),
  maize: u("1578652903016-b78571b87410", 1200),
  maize2: u("1551754655-cd27e38d2076", 1200),
  chickpeas: u("1788629071924-37c53b52eeb7", 1200),
  chickpeas2: u("1644432757699-bb5a01e8fb0e", 1200),
  toorDal: u("1594900799266-0e56587ba586", 1200),
  greenGram: u("1788629531508-c0d971473c37", 1200),
  greenGram2: u("1788629531025-51f8fec9def1", 1200),
  millets: u("1768729339998-909158957162", 1200),
  milletField: u("1602018342965-6dd19657e145", 1200),
  jaggery: u("1788238025855-55581a2ed354", 1200),
  sesame: u("1778048840964-d221d23b86ee", 1200),
} as const;
