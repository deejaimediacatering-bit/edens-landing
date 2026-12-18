// ─────────────────────────────────────────────────────────────
//  EDEN'S LANDING — all site content lives in this one file.
//  Change text, hours, phone, team bios or reviews here and
//  every page updates automatically.
// ─────────────────────────────────────────────────────────────

// Images currently load from the old website's CDN.
// Run `npm run images` once to download them into /public/images,
// then set USE_LOCAL_IMAGES to true so the site no longer depends on the old host.
const USE_LOCAL_IMAGES = false;
const CDN = 'https://irp.cdn-website.com/7397d992/dms3rep/multi/opt/';
export const img = (file: string) =>
  USE_LOCAL_IMAGES ? `/images/${decodeURIComponent(file).replace(/[^a-zA-Z0-9._-]/g, '-')}` : CDN + file;

export const site = {
  name: "Eden's Landing",
  tagline: 'Organic Grocer in Mullumbimby. Fresh and local fruit & veg, since 1991.',
  description:
    "Eden's Landing is a family-run organic grocer in Mullumbimby, Byron Shire — local, seasonal and organic fruit & veg, deli and wholefoods since 1991.",
  url: 'https://www.edenslandingmullumbimby.com.au',
  email: 'Edenslanding2482@gmail.com',
  phone: '(02) 6684 1007',
  phoneHref: 'tel:+61266841007',
  address: 'Shop 4, 97-99 Stuart St, Mullumbimby NSW 2482',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Eden%27s+Landing+97-99+Stuart+St+Mullumbimby+NSW+2482',
  mapEmbed: 'https://www.google.com/maps?q=97-99+Stuart+St,+Mullumbimby+NSW+2482&output=embed',
  instagram: 'https://www.instagram.com/edenslandingmullum/',
  facebook: 'https://www.facebook.com/edenslanding/',
  // Where the sign-up and contact forms send to (e.g. a Formspree URL).
  // Leave empty if hosting on Netlify — Netlify Forms will pick them up automatically.
  formEndpoint: '',
  logo: img('Edens_Landing_Logo-removebg-preview-1a245aed-1920w.png'),
};

export const hours = [
  { day: 'Mon - Fri', label: 'Open all day', time: '8AM — 6PM' },
  { day: 'Saturday', label: 'Limited hours', time: '9AM — 2PM' },
  { day: 'Sunday', label: '', time: 'Closed' },
];

export const nav = [
  { label: 'Home', href: '/' },
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'Our Story', href: '/who-we-are' },
      { label: 'What We Believe', href: '/what-we-believe' },
    ],
  },
  { label: 'Recipes', href: '/recipes' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const pillars = {
  seasonal: {
    title: 'Seasonal',
    text: "We let the sun and rain shape our meals. Eating in sync with what is being harvested each week, throughout the seasons. Salads in summer, soups in winter, that kind of thing.",
  },
  organic: {
    title: 'Organic',
    text: "Because it's better for the health of our planet, our farmers and our families. Certified, regenerative, bio-dynamic, small scale, and backyards are all part of the mix.",
  },
  local: {
    title: 'Local',
    text: "Supporting our local food bowl means visiting as many farms as we can, so when we can't find it organic nearby we favour our local growers before shipping anything in.",
  },
  community: {
    title: 'Community',
    text: 'From the growers who nourish the land to the people who fill our shop with life each day. By supporting local, we strengthen the connection between food, people, and place.',
  },
};

export const reviews = [
  { name: 'noam co', text: 'Absolutely love this place! The quality of the organic vegetables is top-notch always fresh, vibrant, and full of flavor. The team here is simply amazing: super friendly, helpful, and genuinely passionate about what they do. Exceptional service every time I visit. Highly recommended to anyone who appreciates high-quality produce and great vibes!' },
  { name: 'Cassie Douglas', text: "The freshest, yummiest, local organic produce and staff are always so helpful and friendly. What I love about Edens Landing is that they have everything all in the one store and many of the products are cheaper than you'll find elsewhere. This place is loved by the locals of the town and it's easy to see why." },
  { name: 'Hannah Troy', text: 'By far the most amazing fruit and vegetable shop! It has the most friendly and welcoming team of people working there that provide such a great vibe and energy. The produce is the best with so many options of locally grown and organic. There are also so many great products beautifully presented throughout the store which I love!' },
  { name: 'Eva Sumpter', text: 'Edens landing has such great enthusiastic staff, that are so helpful and friendly. I always feel warmly welcomed and cared for. I love the variety of health foods, organic & spray free produce available. It’s my favourite place to get my food goodies, even the times I make it to the farmers markets.' },
  { name: 'T Campbell', text: 'Great friendly service, huge range of delicious and healthy produce and really tidy and organised store. Music is always 👌' },
  { name: 'Samantha Doyle', text: 'Excellent local grocery with high quality produce! Their handmade dips and deli assortments are delicious. Staff are always super friendly and helpful too.' },
  { name: 'Dominick Little', text: 'With great gratitude to a wonderful family who have created a beautiful environment of local comunity and a vibrant health food sanctuary' },
];

export const team = [
  {
    name: 'Ricky-Bell Zikhron', role: 'co-owner / Director', nickname: 'Ricky', photo: '',
    snack: 'Vine-leaves stuffed with rice, fresh fruit salad, Happify bars, pecans',
    hobbies: 'Tea ceremonies, pilates, having dinner with beloved friends, travelling the world and exploring new places.',
    loveLabel: 'i love Mullumbimby because...',
    love: 'The great vibes people walk in with, and the tunes my staff put on create such a fun atmosphere. The team are always kind and welcoming. The range of products are impressive and yummy, with plenty of variety to choose from. On site dips are a real high quality and absolutely delicious.',
  },
  {
    name: 'Amir Zikhron', role: 'co-owner / farmers market man', nickname: 'Amir', photo: img('IMG_6208-349w.png'),
    snack: 'Any tropical fruit, loco love chocolate, drinking coconut water.',
    hobbies: 'Qi-gong, music, travelling, being in nature, experiencing gourmet food.',
    love: 'It aligns with all aspects of our lifestyle. The abundance of amazing produce and healthy food, Interacting with the community and supporting each other are things I value highly.',
  },
  {
    name: 'Ethan Zikhron', role: 'son / employee', nickname: 'Ethlord', photo: img('ETHAN1-351w.jpeg'),
    snack: "Watermelon, any raw cheese available from the deli, or Ceres' coconut bites.",
    hobbies: 'Cooking, play soccer',
    love: 'I truly believe in this job and business, supplying high quality delicious food for our amazing community. Mullum is a luscious town with very beautiful people where everyone knows each other and is super friendly.',
  },
  {
    name: 'Jai Zikhron', role: 'son / employee / media manager / food wizard', nickname: 'Deejai', photo: img('IMG_5061-338h.png'),
    snack: "Lychees, mango, goat cheese or whipping up a quick guacamole for myself and anyone else that's around...",
    hobbies: "Cooking, DJ'ing, soccer, gym, drawing",
    love: "The community is vibrant, happy and very accepting. People are easy to connect with and it's a joy and pleasure to work for my family and spend as much time as possible with them — they're great!",
  },
  {
    name: 'Liel Zikhron', role: 'daughter / employee / customer queen', nickname: 'Lieli', photo: img('IMG_4983-2cab6529-c83355d3-348h.png'),
    snack: 'Papaya with lime',
    hobbies: 'Dance, fashion and cosmetic creations.',
    love: 'I love being so close to the community, meeting new friends and working with my brothers and family. Honestly, seeing and interacting with so many cool people always fills me up with so much joy.',
  },
  {
    name: 'Daniel Van Der Spoel', role: 'fruit n veg manager', nickname: 'Dan', photo: img('IMG_5262-349w.JPG'),
    snack: 'Anything Jai cooks... its always good.',
    hobbies: 'Rock climbing, hiking, being in nature and spending time with my family.',
    love: 'The loving and supporting community is amazing! Having customers turn into friends and feeling supported by my team and the family makes me feel at home.',
  },
  {
    name: 'Grace Ferrer', role: 'grocery manager', nickname: 'Gee', photo: img('IMG_5040-304h.png'),
    snack: 'Delicious fruits of the season being peaches, watermelon, fennel, or the dip selection we have at the counter.',
    hobbies: 'Enjoying the ocean, gardening, growing fruit, vegetables, flowers and many mediums of farming.',
    love: 'it’s a family owned business that embodies the ethics of providing the best, quality produce and products to the local community of the region. Everyone always has such positive energy that ripples out to all that is around.',
  },
  {
    // NOTE: Jess's snack/hobbies/love text was copied from Grace on the old site — update with her own answers.
    name: 'Jess Kannane', role: "employee / literally everyone's best friend", nickname: 'Jess',
    photo: img('Sonara+gram+0.pdf+%28Instagram+Post+%2845%29%29+%285%29-304h.png'),
    snack: 'Delicious fruits of the season being peaches, watermelon, fennel, or the dip selection we have at the counter.',
    hobbies: 'Enjoying the ocean, gardening, growing fruit, vegetables, flowers and many mediums of farming.',
    love: 'it’s a family owned business that embodies the ethics of providing the best, quality produce and products to the local community of the region. Everyone always has such positive energy that ripples out to all that is around.',
  },
];

export const recipes = [
  {
    title: 'A nourishing curry in under 30 minutes? Yes please.',
    text: 'This easy weeknight recipe is packed with seasonal veggies, wholesome ingredients, and a generous dose of immunity-loving aromatics like ginger and turmeric. 🌿✨',
    image: img('Screenshot+2026-03-31+at+14.32.06-1920w.png'),
  },
  {
    title: 'Loaded sweet potato with all the good stuff? Sure!',
    text: 'This easy, grounding dish is packed with flavour and winter comfort — with the real star of the show being our delectable local sweet potato. 🍠',
    image: img('Screenshot+2026-03-31+at+14.31.33-1920w.png'),
  },
  {
    title: 'Chicken soup — hearty, healing, and straight from the heart of Mullum.',
    text: 'We teamed up with our friends @devinequalitymeats to create the ultimate winter warmer: chicken soup made with love, local ingredients, and all the good stuff your body craves this time of year. 💛',
    image: img('Screenshot+2026-03-31+at+14.32.34-1920w.png'),
  },
];

export const images = {
  heroFamily: img('family2edens-1920w.jpeg'),
  heroWide: img('family2edens-2880w.jpeg'),
  homeIntro: img('family2edens-76fe4c3a-afae523e-1920w.jpeg'),
  homeFamily: img('family2edens-66142cd1-687db8fe-1920w.png'),
  bananas: img('edens+landing+-staff+member+restocking+local+fruit-organic+bananas-mullumbimby-northern+rivers-1920w.png'),
  amirFruit: img('edens-landing--amir-displaying-fruit-local-bananas-box-mullumbimby-northern-rivers-88c9bde2-1920w.png'),
  owners: img('edens-landing--amir-and-ricky-shop-owners-mullumbimby-northern-rivers-3b26c0b6-b9805270-969w.png'),
  lielFlowers: img('edens-landing--liel-displaying-flowers-local-roses-mullumbimby-northern-rivers-620w.png'),
  ethanJai: img('edens-landing---staff-members---ethan-and-jai---family--mullumbimby-northern-rivers-dcce35f5-1920w.png'),
  insideShop: img('edens+landing+-inside+the+shop+disp-local+bananas-mullumbimby-northern+rivers-2880w.JPG'),
  amirDisplay: img('edens+landing+-amir+displaying+fruit-local+bananas-mullumbimby-northern+rivers-2880w.JPG'),
  jessProduce: img('edens-landing--jess-displaying-fruit-local-produce-mullumbimby-northern-rivers-1920w.png'),
  stocking: img('edens+landing+-staff+member+stocking+shelves-inside+shop-mullumbimby-northern+rivers-1920w.JPG'),
  icon1: img('1-1920w.png'),
  icon2: img('2-1920w.png'),
  icon3: img('3-06c65a54-1920w.png'),
  symbols: img('symbols+edenslanding+website-1920w.png'),
};
