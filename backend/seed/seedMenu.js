require('dotenv').config();
const connectDB = require('../config/db');
const MenuItem = require('../models/MenuItem');
const Table = require('../models/Table');
const User = require('../models/User');
const Coupon = require('../models/Coupon');

const IMG = (seed) => `https://images.unsplash.com/${seed}?auto=format&fit=crop&w=900&q=80`;

const menuItems = [
  // ---------------- VEG ----------------
  {
    name: 'Paneer Tikka',
    category: 'Veg',
    subCategory: 'Starters',
    image: IMG('photo-1599487488170-d11ec9c172f0'),
    specialty: 'A timeless North Indian classic, marinated cottage cheese cubes are charred to smoky perfection in a tandoor, delivering a melt-in-mouth texture wrapped in a fiery, aromatic crust.',
    ingredients: ['Paneer', 'Yogurt', 'Capsicum', 'Onion', 'Mint', 'Garlic', 'Indian Spices'],
    preparationTime: 20,
    origin: 'Punjab, India',
    spiceLevel: 'Medium',
    calories: 420,
    isChefRecommended: true,
    dietaryInfo: ['Vegetarian', 'Gluten Free'],
    price: 320,
    pageOrder: 1,
  },
  {
    name: 'Hara Bhara Kebab',
    category: 'Veg',
    subCategory: 'Starters',
    image: IMG('photo-1606491956689-2ea866880c84'),
    specialty: 'Vibrant green patties crafted from spinach, peas and potatoes, lightly spiced and pan-seared to a golden crust — a beloved vegetarian favourite cherished for its earthy freshness.',
    ingredients: ['Spinach', 'Green Peas', 'Potato', 'Coriander', 'Ginger', 'Chaat Masala'],
    preparationTime: 18,
    origin: 'Delhi, India',
    spiceLevel: 'Mild',
    calories: 280,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Vegan'],
    price: 280,
    pageOrder: 2,
  },
  {
    name: 'Veg Spring Rolls',
    category: 'Veg',
    subCategory: 'Starters',
    image: IMG('photo-1548811256-1627d99e3a35'),
    specialty: 'Crisp golden rolls packed with julienned vegetables tossed in a savoury soy glaze, finished with a delicate crunch — an East-meets-West favourite loved by every generation.',
    ingredients: ['Cabbage', 'Carrot', 'Bell Pepper', 'Spring Onion', 'Soy Sauce', 'Pastry Sheet'],
    preparationTime: 15,
    origin: 'Sichuan, China',
    spiceLevel: 'Mild',
    calories: 310,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian'],
    price: 260,
    pageOrder: 3,
  },
  {
    name: 'Mushroom Pepper Fry',
    category: 'Veg',
    subCategory: 'Starters',
    image: IMG('photo-1611599537845-1c7aca0091c0'),
    specialty: 'Button mushrooms sautéed with cracked black pepper, garlic and curry leaves in a quick high-flame toss, capturing an irresistible smoky, peppery aroma in every bite.',
    ingredients: ['Mushroom', 'Black Pepper', 'Garlic', 'Curry Leaves', 'Onion', 'Soy Sauce'],
    preparationTime: 16,
    origin: 'Chettinad, India',
    spiceLevel: 'Hot',
    calories: 240,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Vegan', 'Gluten Free'],
    price: 290,
    pageOrder: 4,
  },
  {
    name: 'Crispy Corn',
    category: 'Veg',
    subCategory: 'Starters',
    image: IMG('photo-1604908554007-7d046fd5b6c1'),
    specialty: 'Sweet corn kernels coated in a light cornflour batter, fried until golden and tossed with tangy spices — a wildly popular bar-style snack with addictive crunch.',
    ingredients: ['Sweet Corn', 'Cornflour', 'Bell Pepper', 'Spring Onion', 'Chili Flakes', 'Lemon'],
    preparationTime: 14,
    origin: 'Mumbai, India',
    spiceLevel: 'Medium',
    calories: 350,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Vegan', 'Contains Nuts'],
    price: 270,
    pageOrder: 5,
  },

  // ---------------- NON-VEG ----------------
  {
    name: 'Chicken 65',
    category: 'Non-Veg',
    subCategory: 'Starters',
    image: IMG('photo-1626082927389-6cd097cdc6ec'),
    specialty: 'Fiery, deep-fried chicken bites marinated in a vibrant red chili and curry leaf masala — a South Indian icon famed for its bold heat and crispy bite.',
    ingredients: ['Chicken', 'Yogurt', 'Curry Leaves', 'Red Chili', 'Ginger Garlic Paste', 'Curd'],
    preparationTime: 25,
    origin: 'Chennai, India',
    spiceLevel: 'Hot',
    calories: 480,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian'],
    price: 380,
    pageOrder: 1,
  },
  {
    name: 'Tandoori Chicken',
    category: 'Non-Veg',
    subCategory: 'Starters',
    image: IMG('photo-1599161253324-cd3b5dab69e9'),
    specialty: 'Whole chicken legs marinated overnight in yogurt and warming spices, roasted in a blazing tandoor until charred and juicy — the dish that defines Indian grill culture.',
    ingredients: ['Chicken', 'Yogurt', 'Kashmiri Chili', 'Garam Masala', 'Lemon', 'Ginger Garlic'],
    preparationTime: 35,
    origin: 'Punjab, India',
    spiceLevel: 'Medium',
    calories: 520,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian', 'Gluten Free'],
    price: 450,
    pageOrder: 2,
  },
  {
    name: 'Fish Amritsari',
    category: 'Non-Veg',
    subCategory: 'Starters',
    image: IMG('photo-1580959375944-abd7e991f971'),
    specialty: 'Flaky fish fillets coated in a tangy gram-flour batter and fried to a crackling finish — a street-food legend from the bylanes of Amritsar.',
    ingredients: ['Basa Fish', 'Gram Flour', 'Carom Seeds', 'Lemon Juice', 'Red Chili Powder'],
    preparationTime: 22,
    origin: 'Amritsar, India',
    spiceLevel: 'Medium',
    calories: 410,
    isChefRecommended: false,
    dietaryInfo: ['Non-Vegetarian'],
    price: 420,
    pageOrder: 3,
  },
  {
    name: 'Mutton Seekh Kebab',
    category: 'Non-Veg',
    subCategory: 'Starters',
    image: IMG('photo-1633237308525-cd587cf71926'),
    specialty: 'Hand-minced mutton skewered with onions and fresh herbs, grilled over open flame to render a smoky, succulent kebab steeped in Mughlai tradition.',
    ingredients: ['Mutton Mince', 'Onion', 'Mint', 'Garam Masala', 'Green Chili', 'Egg'],
    preparationTime: 30,
    origin: 'Lucknow, India',
    spiceLevel: 'Hot',
    calories: 540,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian'],
    price: 480,
    pageOrder: 4,
  },

  // ---------------- MAIN COURSE ----------------
  {
    name: 'Butter Chicken',
    category: 'Main Course',
    subCategory: 'Curries',
    image: IMG('photo-1603894584373-5ac82b2ae398'),
    specialty: "India's most celebrated curry — tender tandoori chicken simmered in a velvety tomato and butter gravy, balanced with cream and a whisper of fenugreek.",
    ingredients: ['Chicken', 'Tomato', 'Butter', 'Cream', 'Cashew', 'Garam Masala', 'Fenugreek'],
    preparationTime: 30,
    origin: 'Delhi, India',
    spiceLevel: 'Mild',
    calories: 620,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian', 'Contains Nuts', 'Gluten Free'],
    price: 480,
    pageOrder: 1,
  },
  {
    name: 'Paneer Butter Masala',
    category: 'Main Course',
    subCategory: 'Curries',
    image: IMG('photo-1631452180519-c014fe946bc7'),
    specialty: 'Soft paneer cubes bathed in a rich, silky tomato-cashew gravy, lightly sweetened with butter and cream — the vegetarian soulmate of Butter Chicken.',
    ingredients: ['Paneer', 'Tomato', 'Butter', 'Cream', 'Cashew Paste', 'Kasuri Methi'],
    preparationTime: 25,
    origin: 'Punjab, India',
    spiceLevel: 'Mild',
    calories: 560,
    isChefRecommended: true,
    dietaryInfo: ['Vegetarian', 'Contains Nuts', 'Gluten Free'],
    price: 380,
    pageOrder: 2,
  },
  {
    name: 'Hyderabadi Biryani',
    category: 'Main Course',
    subCategory: 'Biryani',
    image: IMG('photo-1563379091339-03b21ab4a4f8'),
    specialty: 'Fragrant basmati rice layered with marinated meat and slow-cooked in a sealed pot (dum), releasing an explosion of saffron, spice and caramelized onion aroma upon opening.',
    ingredients: ['Basmati Rice', 'Chicken', 'Saffron', 'Yogurt', 'Fried Onion', 'Mint', 'Whole Spices'],
    preparationTime: 45,
    origin: 'Hyderabad, India',
    spiceLevel: 'Medium',
    calories: 750,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian', 'Gluten Free'],
    price: 420,
    pageOrder: 3,
  },
  {
    name: 'Dal Makhani',
    category: 'Main Course',
    subCategory: 'Curries',
    image: IMG('photo-1626777552726-4a6b54c97e46'),
    specialty: 'Whole black lentils simmered overnight on slow embers with butter and cream, achieving a luxuriously smoky and creamy texture cherished across North India.',
    ingredients: ['Black Lentils', 'Kidney Beans', 'Butter', 'Cream', 'Tomato', 'Ginger'],
    preparationTime: 40,
    origin: 'Punjab, India',
    spiceLevel: 'Mild',
    calories: 480,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Gluten Free'],
    price: 340,
    pageOrder: 4,
  },
  {
    name: 'Rogan Josh',
    category: 'Main Course',
    subCategory: 'Curries',
    image: IMG('photo-1545247181-516773cae754'),
    specialty: 'A Kashmiri masterpiece — tender mutton braised in a deep red gravy of Kashmiri chilies and aromatic spices, yielding a robust yet delicately balanced flavour.',
    ingredients: ['Mutton', 'Kashmiri Chili', 'Yogurt', 'Fennel Powder', 'Ginger', 'Whole Spices'],
    preparationTime: 50,
    origin: 'Kashmir, India',
    spiceLevel: 'Hot',
    calories: 680,
    isChefRecommended: false,
    dietaryInfo: ['Non-Vegetarian', 'Gluten Free'],
    price: 520,
    pageOrder: 5,
  },

  // ---------------- DESSERTS ----------------
  {
    name: 'Gulab Jamun',
    category: 'Desserts',
    subCategory: 'Sweets',
    image: IMG('photo-1601303516361-5e5a7e6e6e6c'),
    specialty: 'Soft milk-solid dumplings deep-fried to a golden brown and soaked in rose-scented sugar syrup — the quintessential Indian dessert that ends every celebration on a sweet note.',
    ingredients: ['Khoya', 'Flour', 'Sugar', 'Rose Water', 'Cardamom', 'Ghee'],
    preparationTime: 30,
    origin: 'North India',
    spiceLevel: 'Mild',
    calories: 380,
    isChefRecommended: true,
    dietaryInfo: ['Vegetarian', 'Contains Nuts'],
    price: 180,
    pageOrder: 1,
  },
  {
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    subCategory: 'Sweets',
    image: IMG('photo-1624353365286-3f8d62daad51'),
    specialty: 'A decadent baked chocolate cake with a molten centre that flows out at first cut, paired with vanilla ice cream for an indulgent contrast of warm and cold.',
    ingredients: ['Dark Chocolate', 'Butter', 'Eggs', 'Flour', 'Sugar', 'Vanilla Ice Cream'],
    preparationTime: 22,
    origin: 'France',
    spiceLevel: 'Mild',
    calories: 540,
    isChefRecommended: true,
    dietaryInfo: ['Vegetarian', 'Contains Nuts'],
    price: 260,
    pageOrder: 2,
  },
  {
    name: 'Rasmalai',
    category: 'Desserts',
    subCategory: 'Sweets',
    image: IMG('photo-1606471191009-63794c1c9f30'),
    specialty: 'Delicate cottage cheese discs simmered in saffron-infused, cardamom-scented milk — a cooling, royal dessert with a melt-in-the-mouth softness.',
    ingredients: ['Paneer', 'Milk', 'Saffron', 'Cardamom', 'Pistachio', 'Sugar'],
    preparationTime: 35,
    origin: 'West Bengal, India',
    spiceLevel: 'Mild',
    calories: 320,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Contains Nuts', 'Gluten Free'],
    price: 220,
    pageOrder: 3,
  },

  // ---------------- BEVERAGES ----------------
  {
    name: 'Masala Chai',
    category: 'Beverages',
    subCategory: 'Hot Beverages',
    image: IMG('photo-1571934811356-5cc061b6821f'),
    specialty: 'A robust brew of black tea simmered with milk and whole spices like cardamom, cinnamon and ginger — the comforting heartbeat of Indian hospitality.',
    ingredients: ['Black Tea', 'Milk', 'Cardamom', 'Cinnamon', 'Ginger', 'Sugar'],
    preparationTime: 8,
    origin: 'India',
    spiceLevel: 'Mild',
    calories: 120,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian'],
    price: 80,
    pageOrder: 1,
  },
  {
    name: 'Mango Lassi',
    category: 'Beverages',
    subCategory: 'Cold Beverages',
    image: IMG('photo-1623065422902-30a2d299bbe4'),
    specialty: 'A thick, chilled blend of ripe mango pulp and creamy yogurt — a beloved Punjabi cooler that balances sweetness with a gentle tang.',
    ingredients: ['Mango Pulp', 'Yogurt', 'Sugar', 'Cardamom', 'Milk'],
    preparationTime: 5,
    origin: 'Punjab, India',
    spiceLevel: 'Mild',
    calories: 250,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Gluten Free'],
    price: 140,
    pageOrder: 2,
  },
  {
    name: 'Virgin Mojito',
    category: 'Beverages',
    subCategory: 'Cold Beverages',
    image: IMG('photo-1551538827-9c037cb4f32a'),
    specialty: 'A refreshing non-alcoholic cooler of fresh mint, lime and soda over crushed ice — crisp, zesty and endlessly revitalising.',
    ingredients: ['Mint Leaves', 'Lime', 'Soda Water', 'Sugar Syrup', 'Ice'],
    preparationTime: 6,
    origin: 'Cuba',
    spiceLevel: 'Mild',
    calories: 90,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Vegan', 'Gluten Free'],
    price: 160,
    pageOrder: 3,
  },

  // ---------------- COMBOS ----------------
  {
    name: 'Royal Feast Combo',
    category: 'Combos',
    subCategory: 'Family Combos',
    image: IMG('photo-1604329760661-e71dc83f8f26'),
    specialty: 'A grand spread featuring Butter Chicken, Hyderabadi Biryani, Paneer Tikka, Naan and Gulab Jamun — designed for the ultimate fine-dining indulgence.',
    ingredients: ['Butter Chicken', 'Biryani', 'Paneer Tikka', 'Naan', 'Gulab Jamun'],
    preparationTime: 45,
    origin: 'Pan India',
    spiceLevel: 'Medium',
    calories: 1450,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian', 'Contains Nuts'],
    price: 999,
    pageOrder: 1,
  },
  {
    name: 'Vegetarian Delight Combo',
    category: 'Combos',
    subCategory: 'Family Combos',
    image: IMG('photo-1546069901-ba9599a7e63c'),
    specialty: 'A wholesome vegetarian assortment of Paneer Butter Masala, Dal Makhani, Crispy Corn, Jeera Rice and Rasmalai — comfort dining at its finest.',
    ingredients: ['Paneer Butter Masala', 'Dal Makhani', 'Crispy Corn', 'Jeera Rice', 'Rasmalai'],
    preparationTime: 40,
    origin: 'Pan India',
    spiceLevel: 'Mild',
    calories: 1280,
    isChefRecommended: false,
    dietaryInfo: ['Vegetarian', 'Contains Nuts'],
    price: 799,
    pageOrder: 2,
  },

  // ---------------- CHEF'S SPECIAL ----------------
  {
    name: "Chef's Signature Lobster Curry",
    category: "Chef's Special",
    subCategory: 'Signature',
    image: IMG('photo-1559847844-5315695dadae'),
    specialty: "An exquisite coastal creation — succulent lobster meat in a coconut and curry leaf infused gravy, plated tableside as the chef's personal masterpiece.",
    ingredients: ['Lobster', 'Coconut Milk', 'Curry Leaves', 'Mustard Seeds', 'Tamarind'],
    preparationTime: 50,
    origin: 'Kerala, India',
    spiceLevel: 'Medium',
    calories: 590,
    isChefRecommended: true,
    dietaryInfo: ['Non-Vegetarian', 'Gluten Free'],
    price: 1450,
    pageOrder: 1,
  },

  // ---------------- SEASONAL SPECIALS ----------------
  {
    name: 'Winter Truffle Risotto',
    category: 'Seasonal Specials',
    subCategory: 'Limited Edition',
    image: IMG('photo-1476124369491-e7addf5db371'),
    specialty: 'Creamy arborio rice slow-cooked with parmesan and finished with shaved black truffle — a limited winter indulgence available only through the cold season.',
    ingredients: ['Arborio Rice', 'Parmesan', 'Black Truffle', 'White Wine', 'Butter', 'Vegetable Stock'],
    preparationTime: 35,
    origin: 'Italy',
    spiceLevel: 'Mild',
    calories: 610,
    isChefRecommended: true,
    dietaryInfo: ['Vegetarian', 'Gluten Free'],
    price: 890,
    pageOrder: 1,
  },
{
  "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 1,
  "name": "Aloo Tikki Chaat",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy potato patties topped with tangy tamarind and mint chutneys, yogurt and crunchy sev \u2014 a beloved street-food classic bursting with textures.",
  "ingredients": [
    "Potato",
    "Chickpeas",
    "Tamarind Chutney",
    "Mint Chutney",
    "Yogurt",
    "Sev"
  ],
  "origin": "Delhi, India",
  "calories": 320,
  "price": 220
},
{
  "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 2,
  "name": "Paneer 65",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy fried paneer cubes tossed in a fiery South Indian-style sauce with curry leaves and chilies, delivering a bold crunchy bite.",
  "ingredients": [
    "Paneer",
    "Curry Leaves",
    "Red Chili",
    "Corn Flour",
    "Ginger Garlic Paste"
  ],
  "origin": "Chennai, India",
  "calories": 380,
  "price": 230
},
{
  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 3,
  "name": "Achari Paneer Tikka",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Smoky grilled paneer marinated in tangy pickling spices, offering a zesty twist on the classic tikka.",
  "ingredients": [
    "Paneer",
    "Pickle Masala",
    "Yogurt",
    "Mustard Oil",
    "Capsicum"
  ],
  "origin": "Rajasthan, India",
  "calories": 400,
  "price": 240
},
{
  "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 4,
  "name": "Vegetable Manchurian",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Deep-fried vegetable balls tossed in a glossy, garlicky soy-based sauce \u2014 an Indo-Chinese favourite with bold umami flavour.",
  "ingredients": [
    "Cabbage",
    "Carrot",
    "Cornflour",
    "Soy Sauce",
    "Garlic",
    "Spring Onion"
  ],
  "origin": "Kolkata, India",
  "calories": 360,
  "price": 250
},
{
  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 5,
  "name": "Stuffed Mushroom Caps",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Button mushrooms filled with a savory blend of herbs, cheese and breadcrumbs, baked until golden and bubbling.",
  "ingredients": [
    "Mushroom",
    "Cream Cheese",
    "Breadcrumbs",
    "Herbs",
    "Garlic"
  ],
  "origin": "Italy",
  "calories": 290,
  "price": 260
},
{
  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 6,
  "name": "Cheese Corn Balls",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Molten mozzarella and sweet corn encased in a crispy golden shell \u2014 an instant crowd favourite appetizer.",
  "ingredients": [
    "Sweet Corn",
    "Mozzarella",
    "Potato",
    "Breadcrumbs"
  ],
  "origin": "Mumbai, India",
  "calories": 410,
  "price": 270
},
{
  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 105,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 7,
  "name": "Tandoori Soya Chaap",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Soya chaap marinated in yogurt and tandoori spices, grilled to a smoky char \u2014 a hearty vegetarian alternative to meat skewers.",
  "ingredients": [
    "Soya Chaap",
    "Yogurt",
    "Tandoori Masala",
    "Ginger Garlic"
  ],
  "origin": "Punjab, India",
  "calories": 340,
  "price": 280
},
{
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 8,
  "name": "Vegetable Seekh Kebab",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Skewered minced vegetables and lentils, spiced and grilled to a crisp exterior with a soft, flavourful centre.",
  "ingredients": [
    "Mixed Vegetables",
    "Chana Dal",
    "Ginger",
    "Green Chili",
    "Garam Masala"
  ],
  "origin": "Lucknow, India",
  "calories": 300,
  "price": 290
},
{
  "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 9,
  "name": "Chilli Paneer Dry",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Batter-fried paneer tossed with bell peppers and onions in a spicy soy-chili glaze, finished with sesame seeds.",
  "ingredients": [
    "Paneer",
    "Bell Pepper",
    "Onion",
    "Soy Sauce",
    "Green Chili"
  ],
  "origin": "Indo-Chinese",
  "calories": 390,
  "price": 300
},
{
  "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 110,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 10,
  "name": "Falafel Platter",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy chickpea fritters served with hummus, pita and a fresh herb salad \u2014 a Middle Eastern staple full of flavour.",
  "ingredients": [
    "Chickpeas",
    "Garlic",
    "Cumin",
    "Coriander",
    "Tahini",
    "Pita Bread"
  ],
  "origin": "Lebanon",
  "calories": 420,
  "price": 310
},
{
  "image": "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 75,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 11,
  "name": "Bruschetta Trio",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Toasted artisan bread topped with three classic Italian toppings \u2014 tomato basil, mushroom truffle, and olive tapenade.",
  "ingredients": [
    "Baguette",
    "Tomato",
    "Basil",
    "Mushroom",
    "Olives",
    "Olive Oil"
  ],
  "origin": "Italy",
  "calories": 280,
  "price": 320
},
{
  "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 12,
  "name": "Stuffed Bell Peppers",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Bell peppers filled with a savoury rice and vegetable medley, baked until tender with a herby tomato glaze.",
  "ingredients": [
    "Bell Pepper",
    "Rice",
    "Tomato",
    "Herbs",
    "Cheese"
  ],
  "origin": "Mediterranean",
  "calories": 310,
  "price": 330
},
{
  "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 13,
  "name": "Vegetable Tempura",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Lightly battered seasonal vegetables fried to a delicate crisp, served with a soy-ginger dipping sauce.",
  "ingredients": [
    "Zucchini",
    "Sweet Potato",
    "Broccoli",
    "Tempura Batter",
    "Soy Sauce"
  ],
  "origin": "Japan",
  "calories": 350,
  "price": 340
},
{
  "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 14,
  "name": "Paneer Lollipop",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Paneer coated in a spiced batter, fried golden and shaped like lollipops \u2014 a fun, flavour-packed party starter.",
  "ingredients": [
    "Paneer",
    "Cornflour",
    "Red Chili Paste",
    "Ginger Garlic"
  ],
  "origin": "Mumbai, India",
  "calories": 370,
  "price": 350
},
{
  "image": "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 15,
  "name": "Til Aloo Tikki",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Sesame-crusted potato cutlets, pan-fried to a nutty crisp and served with a cooling mint dip.",
  "ingredients": [
    "Potato",
    "Sesame Seeds",
    "Green Chili",
    "Coriander"
  ],
  "origin": "North India",
  "calories": 290,
  "price": 360
},
{
  "image": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 70,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 16,
  "name": "Avocado Bruschetta",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Smashed avocado on toasted sourdough with cherry tomatoes, microgreens and a balsamic drizzle.",
  "ingredients": [
    "Avocado",
    "Sourdough",
    "Cherry Tomato",
    "Balsamic Glaze"
  ],
  "origin": "California, USA",
  "calories": 320,
  "price": 370
},
{
  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 17,
  "name": "Crispy Okra Fries",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Thinly sliced okra coated in seasoned gram flour and fried until crackling \u2014 a Southern-inspired vegetarian treat.",
  "ingredients": [
    "Okra",
    "Gram Flour",
    "Chili Powder",
    "Carom Seeds"
  ],
  "origin": "Southern USA",
  "calories": 260,
  "price": 380
},
{
  "image": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 18,
  "name": "Vegetable Dumplings",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Steamed dumplings filled with finely chopped vegetables and ginger, served with a tangy dipping sauce.",
  "ingredients": [
    "Cabbage",
    "Carrot",
    "Ginger",
    "Wonton Wrapper",
    "Soy Sauce"
  ],
  "origin": "China",
  "calories": 300,
  "price": 390
},
{
  "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 19,
  "name": "Cauliflower Manchurian",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy battered cauliflower florets tossed in a spicy, tangy Indo-Chinese sauce.",
  "ingredients": [
    "Cauliflower",
    "Cornflour",
    "Soy Sauce",
    "Garlic",
    "Green Chili"
  ],
  "origin": "Kolkata, India",
  "calories": 340,
  "price": 400
},
{
  "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 60,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 20,
  "name": "Quinoa Salad Bowl",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "A protein-rich quinoa salad with roasted vegetables, feta and a lemon-herb vinaigrette \u2014 light yet satisfying.",
  "ingredients": [
    "Quinoa",
    "Cucumber",
    "Cherry Tomato",
    "Feta Cheese",
    "Lemon"
  ],
  "origin": "Mediterranean",
  "calories": 380,
  "price": 410
},
{
  "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 21,
  "name": "Vegetable Cutlet",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Classic Indian-style mixed vegetable cutlets, crisp on the outside and soft within, served with chutney.",
  "ingredients": [
    "Potato",
    "Carrot",
    "Peas",
    "Breadcrumbs",
    "Spices"
  ],
  "origin": "India",
  "calories": 270,
  "price": 420
},
{
  "image": "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 22,
  "name": "Paneer Pinwheel",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Spiced paneer rolled in soft flatbread, sliced into pinwheels and lightly toasted \u2014 a visually striking starter.",
  "ingredients": [
    "Paneer",
    "Tortilla",
    "Mint Chutney",
    "Capsicum"
  ],
  "origin": "India",
  "calories": 310,
  "price": 430
},
{
  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 23,
  "name": "Garlic Mushroom Toast",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Saut\u00e9ed garlic mushrooms piled onto crusty toasted bread, finished with fresh parsley and parmesan.",
  "ingredients": [
    "Mushroom",
    "Garlic",
    "Butter",
    "Sourdough",
    "Parmesan"
  ],
  "origin": "Europe",
  "calories": 330,
  "price": 440
},
{
  "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 24,
  "name": "Stuffed Potato Skins",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy potato skins loaded with cheese, herbs and a tangy sour cream dip \u2014 comfort food at its finest.",
  "ingredients": [
    "Potato",
    "Cheddar Cheese",
    "Sour Cream",
    "Chives"
  ],
  "origin": "USA",
  "calories": 360,
  "price": 450
},
{
  "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 25,
  "name": "Vegetable Kofta Curry Bites",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Bite-sized vegetable koftas in a light spiced tomato glaze \u2014 a starter version of a beloved curry.",
  "ingredients": [
    "Mixed Vegetables",
    "Paneer",
    "Tomato Gravy",
    "Spices"
  ],
  "origin": "North India",
  "calories": 350,
  "price": 460
},
{
  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 26,
  "name": "Zucchini Fritters",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Grated zucchini bound with herbs and cheese, pan-fried until golden and crisp.",
  "ingredients": [
    "Zucchini",
    "Egg Substitute",
    "Flour",
    "Parmesan",
    "Herbs"
  ],
  "origin": "Mediterranean",
  "calories": 290,
  "price": 470
},
{
  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 27,
  "name": "Spinach Corn Tikki",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Soft patties of spinach and sweet corn, lightly spiced and pan-seared for a wholesome bite.",
  "ingredients": [
    "Spinach",
    "Sweet Corn",
    "Potato",
    "Spices"
  ],
  "origin": "India",
  "calories": 280,
  "price": 480
},
{
  "image": "https://images.unsplash.com/photo-1576866209830-589e1bfbaa8d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 28,
  "name": "Loaded Nachos",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Crispy tortilla chips piled high with melted cheese, jalape\u00f1os, salsa and guacamole.",
  "ingredients": [
    "Tortilla Chips",
    "Cheddar Cheese",
    "Jalape\u00f1o",
    "Salsa",
    "Guacamole"
  ],
  "origin": "Mexico",
  "calories": 480,
  "price": 490
},
{
  "image": "https://images.unsplash.com/photo-1576402187878-1f6e5e91e2dd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 60,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 29,
  "name": "Caprese Skewers",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Cherry tomatoes, fresh mozzarella and basil leaves on a skewer, drizzled with balsamic reduction.",
  "ingredients": [
    "Cherry Tomato",
    "Mozzarella",
    "Basil",
    "Balsamic Glaze"
  ],
  "origin": "Italy",
  "calories": 250,
  "price": 500
},
{
  "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 30,
  "name": "Vegetable Samosa",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "The iconic deep-fried pastry filled with spiced potatoes and peas \u2014 crisp, golden and irresistible.",
  "ingredients": [
    "Potato",
    "Peas",
    "Flour",
    "Cumin",
    "Garam Masala"
  ],
  "origin": "India",
  "calories": 240,
  "price": 510
},
{
  "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 31,
  "name": "Onion Bhaji",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Thinly sliced onions bound in spiced gram flour batter and deep-fried into crispy fritters.",
  "ingredients": [
    "Onion",
    "Gram Flour",
    "Chili Powder",
    "Coriander"
  ],
  "origin": "India",
  "calories": 260,
  "price": 520
},
{
  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 70,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 32,
  "name": "Roasted Beet Salad",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Roasted beetroot with goat cheese, walnuts and a citrus vinaigrette \u2014 earthy, sweet and tangy.",
  "ingredients": [
    "Beetroot",
    "Goat Cheese",
    "Walnuts",
    "Orange"
  ],
  "origin": "Europe",
  "calories": 290,
  "price": 530
},
{
  "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 110,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 33,
  "name": "Stuffed Karela",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Bitter gourd stuffed with a spiced onion-masala filling, slow-cooked until tender \u2014 a traditional favourite.",
  "ingredients": [
    "Bitter Gourd",
    "Onion",
    "Spices",
    "Mustard Oil"
  ],
  "origin": "Rajasthan, India",
  "calories": 240,
  "price": 540
},
{
  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 34,
  "name": "Vegetable Pakora Platter",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "An assortment of vegetables dipped in spiced gram flour batter and deep-fried \u2014 a tea-time classic.",
  "ingredients": [
    "Onion",
    "Potato",
    "Spinach",
    "Gram Flour",
    "Spices"
  ],
  "origin": "India",
  "calories": 350,
  "price": 550
},
{
  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 50,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 35,
  "name": "Edamame with Sea Salt",
  "category": "Veg",
  "subCategory": "Starters",
  "specialty": "Steamed edamame pods lightly sprinkled with sea salt \u2014 a simple, healthy starter.",
  "ingredients": [
    "Edamame",
    "Sea Salt"
  ],
  "origin": "Japan",
  "calories": 180,
  "price": 560
},
{
  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 1,
  "name": "Chicken Lollipop",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Frenched chicken wings shaped like lollipops, deep-fried and tossed in a spicy garlic glaze.",
  "ingredients": [
    "Chicken Wings",
    "Garlic",
    "Soy Sauce",
    "Red Chili",
    "Cornflour"
  ],
  "origin": "Mumbai, India",
  "calories": 460,
  "price": 320
},
{
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 2,
  "name": "Chicken Manchurian",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Crispy chicken pieces in a tangy, garlicky Indo-Chinese sauce with spring onions.",
  "ingredients": [
    "Chicken",
    "Soy Sauce",
    "Garlic",
    "Spring Onion",
    "Cornflour"
  ],
  "origin": "Kolkata, India",
  "calories": 480,
  "price": 330
},
{
  "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 110,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 3,
  "name": "Mutton Galouti Kebab",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Velvety minced mutton kebabs infused with over a dozen spices, melting in the mouth \u2014 a Lucknowi Nawabi delicacy.",
  "ingredients": [
    "Mutton Mince",
    "Raw Papaya",
    "Garam Masala",
    "Saffron"
  ],
  "origin": "Lucknow, India",
  "calories": 520,
  "price": 340
},
{
  "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 85,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 4,
  "name": "Prawn Tempura",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Lightly battered prawns fried to a delicate crunch, served with a citrus-soy dip.",
  "ingredients": [
    "Prawns",
    "Tempura Batter",
    "Soy Sauce",
    "Lemon"
  ],
  "origin": "Japan",
  "calories": 410,
  "price": 350
},
{
  "image": "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 105,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 5,
  "name": "Chicken Malai Tikka",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Boneless chicken marinated in cream, cheese and mild spices, grilled to a juicy, creamy finish.",
  "ingredients": [
    "Chicken",
    "Cream",
    "Cheese",
    "Cashew Paste",
    "Green Chili"
  ],
  "origin": "Punjab, India",
  "calories": 470,
  "price": 360
},
{
  "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 6,
  "name": "Crispy Fried Calamari",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Tender squid rings coated in a seasoned batter and fried until golden, served with marinara.",
  "ingredients": [
    "Squid",
    "Flour",
    "Paprika",
    "Marinara Sauce"
  ],
  "origin": "Mediterranean",
  "calories": 430,
  "price": 370
},
{
  "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 7,
  "name": "Chicken Shami Kebab",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Pan-fried lentil and minced chicken patties, infused with aromatic spices and herbs.",
  "ingredients": [
    "Chicken Mince",
    "Chana Dal",
    "Onion",
    "Garam Masala"
  ],
  "origin": "Hyderabad, India",
  "calories": 440,
  "price": 380
},
{
  "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 8,
  "name": "Honey Chili Chicken",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Crispy fried chicken glazed in a sweet-spicy honey chili sauce with sesame seeds.",
  "ingredients": [
    "Chicken",
    "Honey",
    "Red Chili",
    "Garlic",
    "Sesame Seeds"
  ],
  "origin": "Indo-Chinese",
  "calories": 500,
  "price": 390
},
{
  "image": "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 115,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 9,
  "name": "Mutton Boti Kebab",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Marinated mutton chunks skewered and grilled over charcoal for a smoky, robust flavour.",
  "ingredients": [
    "Mutton",
    "Yogurt",
    "Ginger Garlic",
    "Garam Masala"
  ],
  "origin": "Lahore, Pakistan",
  "calories": 530,
  "price": 400
},
{
  "image": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 10,
  "name": "Chicken Pakora",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Boneless chicken pieces coated in spiced gram flour batter and deep-fried to a crispy finish.",
  "ingredients": [
    "Chicken",
    "Gram Flour",
    "Carom Seeds",
    "Red Chili"
  ],
  "origin": "India",
  "calories": 460,
  "price": 410
},
{
  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 11,
  "name": "Fish Tikka",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Chunks of fish marinated in yogurt and spices, grilled in the tandoor for a smoky, tender bite.",
  "ingredients": [
    "Fish",
    "Yogurt",
    "Mustard Oil",
    "Carom Seeds"
  ],
  "origin": "Bengal, India",
  "calories": 400,
  "price": 420
},
{
  "image": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 12,
  "name": "Egg Devil",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Hard-boiled eggs halved, fried and tossed in a spicy onion-tomato masala \u2014 a Sri Lankan favourite.",
  "ingredients": [
    "Eggs",
    "Onion",
    "Tomato",
    "Chili Sauce"
  ],
  "origin": "Sri Lanka",
  "calories": 350,
  "price": 430
},
{
  "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 13,
  "name": "Chicken Satay",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Skewered chicken marinated in turmeric and lemongrass, grilled and served with peanut sauce.",
  "ingredients": [
    "Chicken",
    "Lemongrass",
    "Turmeric",
    "Peanut Sauce"
  ],
  "origin": "Indonesia",
  "calories": 440,
  "price": 440
},
{
  "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 120,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 14,
  "name": "Mutton Sukka",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Slow-cooked mutton in a dry, intensely spiced coconut masala \u2014 a Mangalorean classic bursting with flavour.",
  "ingredients": [
    "Mutton",
    "Coconut",
    "Curry Leaves",
    "Red Chili"
  ],
  "origin": "Mangalore, India",
  "calories": 560,
  "price": 450
},
{
  "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 15,
  "name": "Tandoori Prawns",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Jumbo prawns marinated in tandoori spices and grilled to a smoky char with a juicy interior.",
  "ingredients": [
    "Prawns",
    "Yogurt",
    "Tandoori Masala",
    "Lemon"
  ],
  "origin": "Goa, India",
  "calories": 480,
  "price": 460
},
{
  "image": "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 16,
  "name": "Chicken Reshmi Kebab",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Silky boneless chicken kebabs marinated in cream and mild spices, grilled for a tender bite.",
  "ingredients": [
    "Chicken",
    "Cream",
    "Yogurt",
    "Mild Spices"
  ],
  "origin": "Punjab, India",
  "calories": 470,
  "price": 470
},
{
  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 110,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 17,
  "name": "Beef Sliders Trio",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Mini beef patties on toasted brioche buns with cheese, caramelized onions and special sauce.",
  "ingredients": [
    "Beef",
    "Brioche Bun",
    "Cheddar Cheese",
    "Caramelized Onion"
  ],
  "origin": "USA",
  "calories": 600,
  "price": 480
},
{
  "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 18,
  "name": "Crab Cakes",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Pan-seared crab cakes with a crisp golden crust and a tender, flavourful interior, served with remoulade.",
  "ingredients": [
    "Crab Meat",
    "Breadcrumbs",
    "Remoulade Sauce",
    "Herbs"
  ],
  "origin": "Maryland, USA",
  "calories": 420,
  "price": 490
},
{
  "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 19,
  "name": "Chicken Wings Buffalo Style",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Crispy fried chicken wings tossed in a tangy buffalo sauce, served with blue cheese dip.",
  "ingredients": [
    "Chicken Wings",
    "Buffalo Sauce",
    "Blue Cheese Dip"
  ],
  "origin": "USA",
  "calories": 520,
  "price": 500
},
{
  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 130,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 20,
  "name": "Mutton Kosha",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Bengali-style mutton slow-cooked in a thick, dark spiced gravy until deeply flavourful.",
  "ingredients": [
    "Mutton",
    "Onion",
    "Yogurt",
    "Bengali Spices"
  ],
  "origin": "West Bengal, India",
  "calories": 580,
  "price": 510
},
{
  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 70,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 21,
  "name": "Smoked Salmon Crostini",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Delicate smoked salmon atop crisp crostini with cream cheese and dill \u2014 an elegant starter.",
  "ingredients": [
    "Smoked Salmon",
    "Crostini",
    "Cream Cheese",
    "Dill"
  ],
  "origin": "Scandinavia",
  "calories": 380,
  "price": 520
},
{
  "image": "https://images.unsplash.com/photo-1576866209830-589e1bfbaa8d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 22,
  "name": "Chicken Tikka Roll",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Spiced chicken tikka wrapped in a soft paratha with mint chutney and onions \u2014 a street-food favourite.",
  "ingredients": [
    "Chicken",
    "Paratha",
    "Mint Chutney",
    "Onion"
  ],
  "origin": "Kolkata, India",
  "calories": 450,
  "price": 530
},
{
  "image": "https://images.unsplash.com/photo-1576402187878-1f6e5e91e2dd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 130,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 23,
  "name": "Duck Confit Bites",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Slow-cooked duck leg, crisped and served in bite-sized portions with a tangy plum glaze.",
  "ingredients": [
    "Duck",
    "Plum Sauce",
    "Thyme",
    "Garlic"
  ],
  "origin": "France",
  "calories": 540,
  "price": 540
},
{
  "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 24,
  "name": "Chicken Cheese Balls",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Shredded chicken and melted cheese rolled into crispy fried balls \u2014 a gooey, savoury delight.",
  "ingredients": [
    "Chicken",
    "Mozzarella",
    "Breadcrumbs",
    "Herbs"
  ],
  "origin": "Fusion",
  "calories": 480,
  "price": 550
},
{
  "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 105,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 25,
  "name": "Mutton Seekh Roll",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Smoky minced mutton kebabs wrapped in a soft flatbread with chutney and salad.",
  "ingredients": [
    "Mutton Mince",
    "Flatbread",
    "Mint Chutney",
    "Onion"
  ],
  "origin": "Lucknow, India",
  "calories": 500,
  "price": 560
},
{
  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 26,
  "name": "Fish Fingers",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Breaded fish strips fried to a crisp golden exterior with a flaky, tender centre \u2014 kid-friendly classic.",
  "ingredients": [
    "Fish",
    "Breadcrumbs",
    "Egg",
    "Lemon"
  ],
  "origin": "UK",
  "calories": 410,
  "price": 570
},
{
  "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 27,
  "name": "Chicken Hariyali Tikka",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Chicken marinated in a vibrant green herb and spinach paste, grilled for a fresh, smoky flavour.",
  "ingredients": [
    "Chicken",
    "Spinach",
    "Mint",
    "Yogurt",
    "Green Chili"
  ],
  "origin": "North India",
  "calories": 450,
  "price": 580
},
{
  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 120,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 28,
  "name": "Pork Belly Bao Buns",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Steamed bao buns filled with tender braised pork belly, pickled vegetables and hoisin sauce.",
  "ingredients": [
    "Pork Belly",
    "Bao Bun",
    "Hoisin Sauce",
    "Pickled Vegetables"
  ],
  "origin": "Taiwan",
  "calories": 560,
  "price": 590
},
{
  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 29,
  "name": "Chicken Cafreal",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Goan-style chicken marinated in a vibrant green spice paste and pan-fried until crisp.",
  "ingredients": [
    "Chicken",
    "Coriander",
    "Green Chili",
    "Vinegar"
  ],
  "origin": "Goa, India",
  "calories": 470,
  "price": 600
},
{
  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 120,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 30,
  "name": "Mutton Chops",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Tender mutton rib chops marinated overnight and grilled to a smoky, succulent finish.",
  "ingredients": [
    "Mutton Chops",
    "Yogurt",
    "Garam Masala",
    "Ginger Garlic"
  ],
  "origin": "Punjab, India",
  "calories": 590,
  "price": 610
},
{
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 100,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 31,
  "name": "Tandoori Fish Tikka",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Firm white fish marinated in tandoori spices and roasted in the clay oven for a smoky finish.",
  "ingredients": [
    "Fish",
    "Tandoori Masala",
    "Lemon",
    "Yogurt"
  ],
  "origin": "Coastal India",
  "calories": 420,
  "price": 620
},
{
  "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 90,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 32,
  "name": "Chicken Lemon Pepper Wings",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Crispy chicken wings tossed in zesty lemon pepper seasoning \u2014 tangy and addictive.",
  "ingredients": [
    "Chicken Wings",
    "Lemon",
    "Black Pepper",
    "Butter"
  ],
  "origin": "USA",
  "calories": 500,
  "price": 630
},
{
  "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 80,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 33,
  "name": "Egg Kathi Roll",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Spiced scrambled eggs and onions wrapped in a flaky paratha \u2014 a Kolkata street-food icon.",
  "ingredients": [
    "Eggs",
    "Paratha",
    "Onion",
    "Green Chili"
  ],
  "origin": "Kolkata, India",
  "calories": 400,
  "price": 640
},
{
  "image": "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 95,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 34,
  "name": "Chicken 555",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "A fiery upgrade on Chicken 65 with extra chilies and curry leaves for those who love the heat.",
  "ingredients": [
    "Chicken",
    "Red Chili",
    "Curry Leaves",
    "Garlic"
  ],
  "origin": "South India",
  "calories": 490,
  "price": 650
},
{
  "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 110,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian"
  ],
  "pageOrder": 35,
  "name": "Mutton Korma Kebab",
  "category": "Non-Veg",
  "subCategory": "Starters",
  "specialty": "Spiced minced mutton kebabs cooked in a rich, nutty korma-style marinade.",
  "ingredients": [
    "Mutton Mince",
    "Cashew Paste",
    "Yogurt",
    "Spices"
  ],
  "origin": "Awadh, India",
  "calories": 540,
  "price": 660
},
{
  "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Contains Nuts",
    "Gluten Free"
  ],
  "pageOrder": 1,
  "name": "Chicken Korma",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "A royal Mughlai curry of chicken simmered in a rich, nutty yogurt-based gravy with delicate spices.",
  "ingredients": [
    "Chicken",
    "Yogurt",
    "Cashew Paste",
    "Cardamom"
  ],
  "origin": "Awadh, India",
  "calories": 600,
  "price": 280
},
{
  "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 2,
  "name": "Palak Paneer",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Soft paneer cubes simmered in a smooth, creamy spinach gravy lightly spiced with garlic and cumin.",
  "ingredients": [
    "Spinach",
    "Paneer",
    "Garlic",
    "Cream",
    "Cumin"
  ],
  "origin": "Punjab, India",
  "calories": 480,
  "price": 292
},
{
  "image": "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 3,
  "name": "Chana Masala",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Chickpeas simmered in a tangy, spiced tomato-onion gravy \u2014 a wholesome vegetarian staple.",
  "ingredients": [
    "Chickpeas",
    "Tomato",
    "Onion",
    "Garam Masala"
  ],
  "origin": "Punjab, India",
  "calories": 420,
  "price": 304
},
{
  "image": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 4,
  "name": "Egg Curry",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Boiled eggs simmered in a spiced onion-tomato gravy \u2014 a comforting, protein-rich classic.",
  "ingredients": [
    "Eggs",
    "Onion",
    "Tomato",
    "Spices"
  ],
  "origin": "India",
  "calories": 440,
  "price": 316
},
{
  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 50,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 5,
  "name": "Lucknowi Mutton Biryani",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Fragrant dum-cooked biryani layered with tender mutton, fried onions and saffron-infused rice.",
  "ingredients": [
    "Basmati Rice",
    "Mutton",
    "Saffron",
    "Fried Onion",
    "Whole Spices"
  ],
  "origin": "Lucknow, India",
  "calories": 780,
  "price": 328
},
{
  "image": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 6,
  "name": "Vegetable Biryani",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Aromatic basmati rice layered with mixed vegetables and whole spices, dum-cooked to perfection.",
  "ingredients": [
    "Basmati Rice",
    "Mixed Vegetables",
    "Saffron",
    "Whole Spices"
  ],
  "origin": "Hyderabad, India",
  "calories": 620,
  "price": 340
},
{
  "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 7,
  "name": "Egg Biryani",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Boiled eggs nestled in fragrant spiced basmati rice, slow-cooked with caramelized onions.",
  "ingredients": [
    "Basmati Rice",
    "Eggs",
    "Fried Onion",
    "Whole Spices"
  ],
  "origin": "Hyderabad, India",
  "calories": 650,
  "price": 352
},
{
  "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 8,
  "name": "Prawn Biryani",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Succulent prawns layered with fragrant basmati rice and a medley of whole spices, dum-cooked.",
  "ingredients": [
    "Basmati Rice",
    "Prawns",
    "Saffron",
    "Coconut Milk"
  ],
  "origin": "Kerala, India",
  "calories": 700,
  "price": 364
},
{
  "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 9,
  "name": "Saag Aloo",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Mustard greens and spinach cooked with cubed potatoes in a lightly spiced base \u2014 rustic and earthy.",
  "ingredients": [
    "Mustard Greens",
    "Spinach",
    "Potato",
    "Spices"
  ],
  "origin": "Punjab, India",
  "calories": 360,
  "price": 376
},
{
  "image": "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 10,
  "name": "Kadai Chicken",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Chicken cooked with bell peppers in a thick, spiced tomato-onion gravy with crushed coriander seeds.",
  "ingredients": [
    "Chicken",
    "Bell Pepper",
    "Tomato",
    "Coriander Seeds"
  ],
  "origin": "North India",
  "calories": 590,
  "price": 388
},
{
  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts",
    "Gluten Free"
  ],
  "pageOrder": 11,
  "name": "Malai Kofta",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Soft paneer and potato dumplings in a velvety cashew-tomato gravy \u2014 rich and indulgent.",
  "ingredients": [
    "Paneer",
    "Potato",
    "Cashew",
    "Cream",
    "Tomato"
  ],
  "origin": "North India",
  "calories": 560,
  "price": 400
},
{
  "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 12,
  "name": "Goan Fish Curry",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Tangy and spicy fish curry simmered in coconut milk with kokum and curry leaves \u2014 coastal comfort food.",
  "ingredients": [
    "Fish",
    "Coconut Milk",
    "Kokum",
    "Curry Leaves"
  ],
  "origin": "Goa, India",
  "calories": 540,
  "price": 412
},
{
  "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 13,
  "name": "Chettinad Chicken",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Fiery Tamil Nadu-style chicken curry with roasted spices, curry leaves and coconut.",
  "ingredients": [
    "Chicken",
    "Coconut",
    "Black Pepper",
    "Curry Leaves"
  ],
  "origin": "Chettinad, India",
  "calories": 610,
  "price": 424
},
{
  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 14,
  "name": "Bhindi Masala",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Okra stir-fried with onions, tomatoes and aromatic spices until tender \u2014 a simple, beloved side.",
  "ingredients": [
    "Okra",
    "Onion",
    "Tomato",
    "Spices"
  ],
  "origin": "North India",
  "calories": 320,
  "price": 436
},
{
  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 50,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 15,
  "name": "Mutton Biryani Lucknowi Style",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Tender mutton dum-cooked with fragrant basmati rice and a delicate blend of whole spices.",
  "ingredients": [
    "Basmati Rice",
    "Mutton",
    "Yogurt",
    "Whole Spices"
  ],
  "origin": "Lucknow, India",
  "calories": 760,
  "price": 448
},
{
  "image": "https://images.unsplash.com/photo-1576866209830-589e1bfbaa8d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 16,
  "name": "Paneer Lababdar",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Paneer cubes in a luxuriously rich tomato-butter gravy, finished with cream and fresh coriander.",
  "ingredients": [
    "Paneer",
    "Tomato",
    "Butter",
    "Cream"
  ],
  "origin": "Delhi, India",
  "calories": 540,
  "price": 460
},
{
  "image": "https://images.unsplash.com/photo-1576402187878-1f6e5e91e2dd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 17,
  "name": "Methi Chicken",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Chicken cooked with fresh fenugreek leaves in a spiced gravy \u2014 slightly bitter, deeply aromatic.",
  "ingredients": [
    "Chicken",
    "Fenugreek Leaves",
    "Onion",
    "Spices"
  ],
  "origin": "Punjab, India",
  "calories": 580,
  "price": 472
},
{
  "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts",
    "Gluten Free"
  ],
  "pageOrder": 18,
  "name": "Vegetable Korma",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Mixed vegetables simmered in a mildly spiced, creamy coconut-cashew gravy.",
  "ingredients": [
    "Mixed Vegetables",
    "Coconut Milk",
    "Cashew Paste",
    "Spices"
  ],
  "origin": "South India",
  "calories": 450,
  "price": 484
},
{
  "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 19,
  "name": "Chicken Bharta",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Smoky roasted and shredded chicken simmered in a spiced tomato-onion masala \u2014 robust and hearty.",
  "ingredients": [
    "Chicken",
    "Tomato",
    "Onion",
    "Smoked Spices"
  ],
  "origin": "North India",
  "calories": 600,
  "price": 496
},
{
  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 20,
  "name": "Sambar Rice",
  "category": "Main Course",
  "subCategory": "South Indian",
  "specialty": "South Indian lentil stew with vegetables and tamarind, served over steamed rice \u2014 comforting and tangy.",
  "ingredients": [
    "Toor Dal",
    "Tamarind",
    "Mixed Vegetables",
    "Rice"
  ],
  "origin": "Tamil Nadu, India",
  "calories": 420,
  "price": 508
},
{
  "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 15,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 21,
  "name": "Curd Rice",
  "category": "Main Course",
  "subCategory": "South Indian",
  "specialty": "Soft steamed rice mixed with creamy yogurt, tempered with mustard seeds and curry leaves \u2014 cooling and simple.",
  "ingredients": [
    "Rice",
    "Yogurt",
    "Mustard Seeds",
    "Curry Leaves"
  ],
  "origin": "South India",
  "calories": 320,
  "price": 520
},
{
  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 22,
  "name": "Masala Dosa",
  "category": "Main Course",
  "subCategory": "South Indian",
  "specialty": "A crispy fermented rice-lentil crepe filled with spiced potato masala, served with chutney and sambar.",
  "ingredients": [
    "Rice",
    "Urad Dal",
    "Potato",
    "Mustard Seeds"
  ],
  "origin": "Karnataka, India",
  "calories": 380,
  "price": 532
},
{
  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 23,
  "name": "Chicken Chettinad Biryani",
  "category": "Main Course",
  "subCategory": "Biryani",
  "specialty": "Spicy Chettinad-style chicken biryani with a fiery masala and fragrant short-grain rice.",
  "ingredients": [
    "Rice",
    "Chicken",
    "Chettinad Masala",
    "Curry Leaves"
  ],
  "origin": "Tamil Nadu, India",
  "calories": 720,
  "price": 544
},
{
  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 24,
  "name": "Veg Pulao",
  "category": "Main Course",
  "subCategory": "Rice",
  "specialty": "Fragrant basmati rice cooked with mixed vegetables, whole spices and a hint of ghee.",
  "ingredients": [
    "Basmati Rice",
    "Mixed Vegetables",
    "Ghee",
    "Whole Spices"
  ],
  "origin": "North India",
  "calories": 480,
  "price": 556
},
{
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 12,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 25,
  "name": "Butter Naan",
  "category": "Main Course",
  "subCategory": "Breads",
  "specialty": "Soft, pillowy leavened bread brushed generously with butter, baked in the tandoor.",
  "ingredients": [
    "Refined Flour",
    "Yogurt",
    "Butter"
  ],
  "origin": "Punjab, India",
  "calories": 280,
  "price": 568
},
{
  "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 12,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 26,
  "name": "Garlic Naan",
  "category": "Main Course",
  "subCategory": "Breads",
  "specialty": "Tandoor-baked naan topped with fresh garlic and coriander \u2014 aromatic and irresistibly soft.",
  "ingredients": [
    "Refined Flour",
    "Garlic",
    "Coriander",
    "Butter"
  ],
  "origin": "Punjab, India",
  "calories": 300,
  "price": 580
},
{
  "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 15,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan"
  ],
  "pageOrder": 27,
  "name": "Lachha Paratha",
  "category": "Main Course",
  "subCategory": "Breads",
  "specialty": "Multi-layered, flaky whole wheat bread, crisp on the outside and soft within.",
  "ingredients": [
    "Whole Wheat Flour",
    "Ghee"
  ],
  "origin": "Punjab, India",
  "calories": 320,
  "price": 592
},
{
  "image": "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 28,
  "name": "Jeera Rice",
  "category": "Main Course",
  "subCategory": "Rice",
  "specialty": "Steamed basmati rice tempered with roasted cumin seeds \u2014 a fragrant, simple accompaniment.",
  "ingredients": [
    "Basmati Rice",
    "Cumin Seeds",
    "Ghee"
  ],
  "origin": "North India",
  "calories": 280,
  "price": 604
},
{
  "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Hot",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 29,
  "name": "Chicken Vindaloo",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "A fiery Goan curry with Portuguese roots, featuring chicken in a tangy vinegar-chili gravy.",
  "ingredients": [
    "Chicken",
    "Vinegar",
    "Red Chili",
    "Garlic"
  ],
  "origin": "Goa, India",
  "calories": 620,
  "price": 616
},
{
  "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 30,
  "name": "Paneer Kadai",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Paneer and bell peppers cooked in a thick, spiced kadai masala with whole spices.",
  "ingredients": [
    "Paneer",
    "Bell Pepper",
    "Tomato",
    "Kadai Masala"
  ],
  "origin": "North India",
  "calories": 520,
  "price": 628
},
{
  "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 55,
  "spiceLevel": "Hot",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 31,
  "name": "Mutton Curry",
  "category": "Main Course",
  "subCategory": "Curries",
  "specialty": "Slow-cooked mutton in a deeply spiced onion-tomato gravy \u2014 hearty, rich and traditional.",
  "ingredients": [
    "Mutton",
    "Onion",
    "Tomato",
    "Whole Spices"
  ],
  "origin": "North India",
  "calories": 680,
  "price": 640
},
{
  "image": "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 1,
  "name": "Jalebi",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Crispy spiral-shaped fried batter soaked in saffron sugar syrup \u2014 vibrant, sweet and iconic.",
  "ingredients": [
    "Refined Flour",
    "Sugar Syrup",
    "Saffron",
    "Yogurt"
  ],
  "origin": "North India",
  "calories": 320,
  "price": 160
},
{
  "image": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 2,
  "name": "Kheer",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Creamy rice pudding slow-cooked with milk, sugar and cardamom, garnished with nuts.",
  "ingredients": [
    "Rice",
    "Milk",
    "Sugar",
    "Cardamom",
    "Almonds"
  ],
  "origin": "India",
  "calories": 280,
  "price": 168
},
{
  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 3,
  "name": "Tiramisu",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa \u2014 an Italian classic.",
  "ingredients": [
    "Ladyfingers",
    "Mascarpone",
    "Coffee",
    "Cocoa Powder"
  ],
  "origin": "Italy",
  "calories": 420,
  "price": 176
},
{
  "image": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 4,
  "name": "Cheesecake Slice",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Rich and creamy baked cheesecake on a buttery biscuit base, topped with berry compote.",
  "ingredients": [
    "Cream Cheese",
    "Biscuit Base",
    "Berry Compote",
    "Sugar"
  ],
  "origin": "New York, USA",
  "calories": 460,
  "price": 184
},
{
  "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 5,
  "name": "Gajar Halwa",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Grated carrots slow-cooked in milk and ghee with cardamom and nuts \u2014 a warm winter favourite.",
  "ingredients": [
    "Carrot",
    "Milk",
    "Ghee",
    "Cardamom",
    "Nuts"
  ],
  "origin": "North India",
  "calories": 380,
  "price": 192
},
{
  "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 6,
  "name": "Baklava",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Layers of flaky phyllo pastry filled with chopped nuts and soaked in honey syrup.",
  "ingredients": [
    "Phyllo Pastry",
    "Walnuts",
    "Honey",
    "Butter"
  ],
  "origin": "Turkey",
  "calories": 410,
  "price": 200
},
{
  "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 15,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 7,
  "name": "Kulfi",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Dense, creamy frozen dessert flavoured with cardamom and pistachio \u2014 India's answer to ice cream.",
  "ingredients": [
    "Milk",
    "Cardamom",
    "Pistachio",
    "Sugar"
  ],
  "origin": "India",
  "calories": 300,
  "price": 208
},
{
  "image": "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 8,
  "name": "Brownie with Ice Cream",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Warm fudgy chocolate brownie served with a scoop of vanilla ice cream and chocolate sauce.",
  "ingredients": [
    "Chocolate",
    "Flour",
    "Butter",
    "Vanilla Ice Cream"
  ],
  "origin": "USA",
  "calories": 540,
  "price": 216
},
{
  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 9,
  "name": "Panna Cotta",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Silky set cream dessert topped with a fresh berry coulis \u2014 light and elegant.",
  "ingredients": [
    "Cream",
    "Gelatin",
    "Vanilla",
    "Berry Coulis"
  ],
  "origin": "Italy",
  "calories": 350,
  "price": 224
},
{
  "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 50,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 10,
  "name": "Moong Dal Halwa",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "A rich, ghee-laden lentil halwa slow-cooked to a fudge-like consistency \u2014 a labour of love.",
  "ingredients": [
    "Moong Dal",
    "Ghee",
    "Sugar",
    "Cardamom"
  ],
  "origin": "Rajasthan, India",
  "calories": 460,
  "price": 232
},
{
  "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 11,
  "name": "Apple Pie",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Classic spiced apple filling encased in a buttery, flaky pastry crust, served warm.",
  "ingredients": [
    "Apple",
    "Cinnamon",
    "Flour",
    "Butter"
  ],
  "origin": "USA",
  "calories": 420,
  "price": 240
},
{
  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 12,
  "name": "Malpua",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Sweet, syrup-soaked pancakes flavoured with cardamom and fennel \u2014 a festive Indian treat.",
  "ingredients": [
    "Flour",
    "Milk",
    "Sugar Syrup",
    "Cardamom"
  ],
  "origin": "North India",
  "calories": 400,
  "price": 248
},
{
  "image": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 13,
  "name": "Chocolate Mousse",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Light and airy chocolate mousse with a deep cocoa flavour, topped with whipped cream.",
  "ingredients": [
    "Dark Chocolate",
    "Cream",
    "Eggs",
    "Sugar"
  ],
  "origin": "France",
  "calories": 380,
  "price": 256
},
{
  "image": "https://images.unsplash.com/photo-1576866209830-589e1bfbaa8d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 14,
  "name": "Sandesh",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Delicate Bengali sweet made from fresh paneer and sugar, lightly flavoured with cardamom.",
  "ingredients": [
    "Paneer",
    "Sugar",
    "Cardamom"
  ],
  "origin": "West Bengal, India",
  "calories": 260,
  "price": 264
},
{
  "image": "https://images.unsplash.com/photo-1576402187878-1f6e5e91e2dd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 30,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian"
  ],
  "pageOrder": 15,
  "name": "Fruit Tart",
  "category": "Desserts",
  "subCategory": "Sweets",
  "specialty": "Crisp pastry shell filled with vanilla custard and topped with fresh seasonal fruits.",
  "ingredients": [
    "Pastry Shell",
    "Custard",
    "Mixed Fruits"
  ],
  "origin": "France",
  "calories": 360,
  "price": 272
},
{
  "image": "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 1,
  "name": "Cold Coffee",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Chilled, frothy coffee blended with milk and ice cream \u2014 rich, sweet and energizing.",
  "ingredients": [
    "Coffee",
    "Milk",
    "Ice Cream",
    "Sugar"
  ],
  "origin": "India",
  "calories": 280,
  "price": 90
},
{
  "image": "https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 8,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 2,
  "name": "Filter Coffee",
  "category": "Beverages",
  "subCategory": "Hot Beverages",
  "specialty": "Strong South Indian coffee brewed through a traditional filter, served with frothy milk.",
  "ingredients": [
    "Coffee Powder",
    "Milk",
    "Sugar"
  ],
  "origin": "Tamil Nadu, India",
  "calories": 110,
  "price": 98
},
{
  "image": "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 3,
  "name": "Lemon Iced Tea",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Refreshing chilled tea infused with lemon and a hint of mint \u2014 light and zesty.",
  "ingredients": [
    "Black Tea",
    "Lemon",
    "Mint",
    "Sugar"
  ],
  "origin": "International",
  "calories": 90,
  "price": 106
},
{
  "image": "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 4,
  "name": "Watermelon Cooler",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Fresh watermelon juice blended with mint and lime \u2014 hydrating and naturally sweet.",
  "ingredients": [
    "Watermelon",
    "Mint",
    "Lime"
  ],
  "origin": "India",
  "calories": 100,
  "price": 114
},
{
  "image": "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 8,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 5,
  "name": "Hot Chocolate",
  "category": "Beverages",
  "subCategory": "Hot Beverages",
  "specialty": "Rich, velvety melted chocolate with steamed milk, topped with whipped cream.",
  "ingredients": [
    "Dark Chocolate",
    "Milk",
    "Whipped Cream"
  ],
  "origin": "Switzerland",
  "calories": 320,
  "price": 122
},
{
  "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 6,
  "name": "Buttermilk (Chaas)",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Spiced, churned yogurt drink tempered with cumin and curry leaves \u2014 cooling and digestive.",
  "ingredients": [
    "Yogurt",
    "Cumin",
    "Curry Leaves",
    "Ginger"
  ],
  "origin": "India",
  "calories": 90,
  "price": 130
},
{
  "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 7,
  "name": "Fresh Orange Juice",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Freshly squeezed orange juice, naturally sweet and packed with vitamin C.",
  "ingredients": [
    "Orange"
  ],
  "origin": "International",
  "calories": 120,
  "price": 138
},
{
  "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 8,
  "name": "Green Tea",
  "category": "Beverages",
  "subCategory": "Hot Beverages",
  "specialty": "Light, antioxidant-rich tea served hot \u2014 clean and refreshing.",
  "ingredients": [
    "Green Tea Leaves"
  ],
  "origin": "China",
  "calories": 5,
  "price": 146
},
{
  "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 9,
  "name": "Strawberry Smoothie",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "Thick and creamy smoothie blended with fresh strawberries and yogurt.",
  "ingredients": [
    "Strawberry",
    "Yogurt",
    "Honey"
  ],
  "origin": "International",
  "calories": 260,
  "price": 154
},
{
  "image": "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 10,
  "name": "Espresso Shot",
  "category": "Beverages",
  "subCategory": "Hot Beverages",
  "specialty": "A concentrated shot of rich, aromatic coffee \u2014 bold and intense.",
  "ingredients": [
    "Coffee Beans"
  ],
  "origin": "Italy",
  "calories": 5,
  "price": 162
},
{
  "image": "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 5,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 11,
  "name": "Cucumber Mint Cooler",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "A refreshing blend of cucumber, mint and lime over ice \u2014 light and revitalising.",
  "ingredients": [
    "Cucumber",
    "Mint",
    "Lime",
    "Soda"
  ],
  "origin": "India",
  "calories": 80,
  "price": 170
},
{
  "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 10,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 12,
  "name": "Thandai",
  "category": "Beverages",
  "subCategory": "Cold Beverages",
  "specialty": "A traditional spiced milk drink infused with nuts, saffron and fennel \u2014 festive and aromatic.",
  "ingredients": [
    "Milk",
    "Almonds",
    "Saffron",
    "Fennel"
  ],
  "origin": "North India",
  "calories": 280,
  "price": 178
},
{
  "image": "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 1,
  "name": "South Indian Thali",
  "category": "Combos",
  "subCategory": "Family Combos",
  "specialty": "A wholesome platter with sambar, rasam, two curries, curd, papad and rice \u2014 a complete South Indian experience.",
  "ingredients": [
    "Rice",
    "Sambar",
    "Rasam",
    "Curries",
    "Papad",
    "Curd"
  ],
  "origin": "South India",
  "calories": 1100,
  "price": 650
},
{
  "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 2,
  "name": "Punjabi Thali",
  "category": "Combos",
  "subCategory": "Family Combos",
  "specialty": "A hearty North Indian platter with dal makhani, paneer curry, naan, rice and a sweet.",
  "ingredients": [
    "Dal Makhani",
    "Paneer Curry",
    "Naan",
    "Rice",
    "Sweet"
  ],
  "origin": "Punjab, India",
  "calories": 1250,
  "price": 700
},
{
  "image": "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 3,
  "name": "Kids Combo",
  "category": "Combos",
  "subCategory": "Kids Combos",
  "specialty": "A fun, kid-friendly combo with mini sliders, fries, a cold drink and a small dessert.",
  "ingredients": [
    "Mini Sliders",
    "French Fries",
    "Soft Drink",
    "Ice Cream"
  ],
  "origin": "International",
  "calories": 750,
  "price": 750
},
{
  "image": "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 4,
  "name": "Date Night Combo",
  "category": "Combos",
  "subCategory": "Couple Combos",
  "specialty": "A romantic two-course meal with a starter, main course, dessert and mocktails for two.",
  "ingredients": [
    "Starter",
    "Main Course",
    "Dessert",
    "Mocktails"
  ],
  "origin": "International",
  "calories": 1600,
  "price": 800
},
{
  "image": "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 5,
  "name": "Tandoori Platter",
  "category": "Combos",
  "subCategory": "Sharing Combos",
  "specialty": "An assortment of tandoori starters \u2014 paneer tikka, chicken tikka, seekh kebab and naan.",
  "ingredients": [
    "Paneer Tikka",
    "Chicken Tikka",
    "Seekh Kebab",
    "Naan"
  ],
  "origin": "North India",
  "calories": 1350,
  "price": 850
},
{
  "image": "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Medium",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 6,
  "name": "Biryani Feast Combo",
  "category": "Combos",
  "subCategory": "Family Combos",
  "specialty": "A generous portion of biryani served with raita, salan, boiled egg and a dessert.",
  "ingredients": [
    "Biryani",
    "Raita",
    "Mirchi Ka Salan",
    "Boiled Egg",
    "Sweet"
  ],
  "origin": "Hyderabad, India",
  "calories": 1150,
  "price": 900
},
{
  "image": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 35,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 1,
  "name": "Saffron Butter Garlic Prawns",
  "category": "Chef's Special",
  "subCategory": "Signature",
  "specialty": "Jumbo prawns saut\u00e9ed in saffron-infused garlic butter, plated tableside with a flourish of fresh herbs.",
  "ingredients": [
    "Prawns",
    "Saffron",
    "Garlic",
    "Butter"
  ],
  "origin": "Coastal India",
  "calories": 480,
  "price": 1200
},
{
  "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 40,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 2,
  "name": "Truffle Mushroom Risotto",
  "category": "Chef's Special",
  "subCategory": "Signature",
  "specialty": "Creamy arborio rice infused with wild mushrooms and finished with shaved truffle \u2014 an elegant signature dish.",
  "ingredients": [
    "Arborio Rice",
    "Wild Mushrooms",
    "Truffle",
    "Parmesan"
  ],
  "origin": "Italy",
  "calories": 600,
  "price": 1350
},
{
  "image": "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 60,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 3,
  "name": "Sous Vide Lamb Rack",
  "category": "Chef's Special",
  "subCategory": "Signature",
  "specialty": "Slow-cooked lamb rack finished with a herb crust and red wine reduction \u2014 the chef's pride.",
  "ingredients": [
    "Lamb Rack",
    "Rosemary",
    "Red Wine",
    "Garlic"
  ],
  "origin": "France",
  "calories": 650,
  "price": 1500
},
{
  "image": "https://images.unsplash.com/photo-1535140728325-a4d3707eee61?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 55,
  "spiceLevel": "Medium",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Non-Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 4,
  "name": "Charcoal Tandoori Lobster",
  "category": "Chef's Special",
  "subCategory": "Signature",
  "specialty": "Whole lobster marinated in smoky tandoori spices and grilled over charcoal \u2014 a showstopping signature.",
  "ingredients": [
    "Lobster",
    "Tandoori Masala",
    "Butter",
    "Lemon"
  ],
  "origin": "Coastal India",
  "calories": 620,
  "price": 1650
},
{
  "image": "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 25,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Gluten Free"
  ],
  "pageOrder": 1,
  "name": "Monsoon Corn Soup",
  "category": "Seasonal Specials",
  "subCategory": "Limited Edition",
  "specialty": "A warming sweet corn soup with cracked pepper, perfect for cozy monsoon evenings \u2014 available seasonally.",
  "ingredients": [
    "Sweet Corn",
    "Vegetable Stock",
    "Black Pepper",
    "Cream"
  ],
  "origin": "India",
  "calories": 260,
  "price": 350
},
{
  "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 20,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 2,
  "name": "Summer Mango Cheesecake",
  "category": "Seasonal Specials",
  "subCategory": "Limited Edition",
  "specialty": "A no-bake cheesecake infused with fresh seasonal mango pulp \u2014 a refreshing summer indulgence.",
  "ingredients": [
    "Mango",
    "Cream Cheese",
    "Biscuit Base"
  ],
  "origin": "India",
  "calories": 480,
  "price": 450
},
{
  "image": "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 45,
  "spiceLevel": "Mild",
  "isChefRecommended": true,
  "dietaryInfo": [
    "Vegetarian",
    "Contains Nuts"
  ],
  "pageOrder": 3,
  "name": "Festive Saffron Kheer",
  "category": "Seasonal Specials",
  "subCategory": "Limited Edition",
  "specialty": "A festive-season rice pudding enriched with extra saffron, nuts and rose petals.",
  "ingredients": [
    "Rice",
    "Milk",
    "Saffron",
    "Nuts",
    "Rose Petals"
  ],
  "origin": "India",
  "calories": 340,
  "price": 550
},
{
  "image": "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80",
  "preparationTime": 10,
  "spiceLevel": "Mild",
  "isChefRecommended": false,
  "dietaryInfo": [
    "Vegetarian",
    "Vegan",
    "Gluten Free"
  ],
  "pageOrder": 4,
  "name": "Winter Spiced Mulled Drink",
  "category": "Seasonal Specials",
  "subCategory": "Limited Edition",
  "specialty": "A warming non-alcoholic spiced beverage with cinnamon, cloves and citrus \u2014 a cold-season favourite.",
  "ingredients": [
    "Apple Juice",
    "Cinnamon",
    "Cloves",
    "Orange"
  ],
  "origin": "Europe",
  "calories": 150,
  "price": 650
}
];

const TABLE_IMG = IMG('photo-1517248135467-4c7edcad34c4');

const tables = [
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V1",
  "capacity": 4,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3000,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V2",
  "capacity": 4,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3000,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V3",
  "capacity": 6,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3500,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V4",
  "capacity": 6,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3500,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V5",
  "capacity": 4,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3000,
  "positionX": 3,
  "positionY": 1
},
{
  "zone": "VIP Lounge",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Private Bar",
    "Premium Service",
    "Ambient Lighting",
    "Plush Seating"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 25,
  "tableNumber": "V6",
  "capacity": 6,
  "view": "Lounge View",
  "tableType": "Round Table",
  "minimumSpend": 3500,
  "positionX": 3,
  "positionY": 2
},
{
  "zone": "Couple Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Candlelight",
    "Privacy Screen",
    "Romantic Ambiance"
  ],
  "distanceFromEntrance": 20,
  "distanceFromKitchen": 30,
  "tableNumber": "C1",
  "capacity": 2,
  "view": "Candlelight View",
  "tableType": "Round Table",
  "minimumSpend": 1500,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Couple Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Candlelight",
    "Privacy Screen",
    "Romantic Ambiance"
  ],
  "distanceFromEntrance": 20,
  "distanceFromKitchen": 30,
  "tableNumber": "C2",
  "capacity": 2,
  "view": "Candlelight View",
  "tableType": "Round Table",
  "minimumSpend": 1500,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Couple Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Candlelight",
    "Privacy Screen",
    "Romantic Ambiance"
  ],
  "distanceFromEntrance": 20,
  "distanceFromKitchen": 30,
  "tableNumber": "C3",
  "capacity": 2,
  "view": "Candlelight View",
  "tableType": "Round Table",
  "minimumSpend": 1500,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Couple Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Candlelight",
    "Privacy Screen",
    "Romantic Ambiance"
  ],
  "distanceFromEntrance": 20,
  "distanceFromKitchen": 30,
  "tableNumber": "C4",
  "capacity": 2,
  "view": "Candlelight View",
  "tableType": "Round Table",
  "minimumSpend": 1500,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "101",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "102",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "103",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 3,
  "positionY": 1
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "104",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 4,
  "positionY": 1
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "105",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 5,
  "positionY": 1
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "106",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "107",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "108",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 3,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "109",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 4,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "110",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 5,
  "positionY": 2
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "111",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 1,
  "positionY": 3
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "112",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 2,
  "positionY": 3
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "113",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 3,
  "positionY": 3
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "114",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 4,
  "positionY": 3
},
{
  "zone": "Main Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Central AC",
    "Live Music Access",
    "Standard Service"
  ],
  "distanceFromEntrance": 10,
  "distanceFromKitchen": 15,
  "tableNumber": "115",
  "capacity": 4,
  "view": "Garden View",
  "tableType": "Square Table",
  "minimumSpend": 1500,
  "positionX": 5,
  "positionY": 3
},
{
  "zone": "Family Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Kids Play Corner",
    "High Chairs Available",
    "Spacious Seating"
  ],
  "distanceFromEntrance": 15,
  "distanceFromKitchen": 10,
  "tableNumber": "F1",
  "capacity": 6,
  "view": "Indoor View",
  "tableType": "Rectangular Table",
  "minimumSpend": 2000,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Family Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Kids Play Corner",
    "High Chairs Available",
    "Spacious Seating"
  ],
  "distanceFromEntrance": 15,
  "distanceFromKitchen": 10,
  "tableNumber": "F2",
  "capacity": 6,
  "view": "Indoor View",
  "tableType": "Rectangular Table",
  "minimumSpend": 2000,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Family Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Kids Play Corner",
    "High Chairs Available",
    "Spacious Seating"
  ],
  "distanceFromEntrance": 15,
  "distanceFromKitchen": 10,
  "tableNumber": "F3",
  "capacity": 8,
  "view": "Indoor View",
  "tableType": "Rectangular Table",
  "minimumSpend": 2500,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Family Area",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Kids Play Corner",
    "High Chairs Available",
    "Spacious Seating"
  ],
  "distanceFromEntrance": 15,
  "distanceFromKitchen": 10,
  "tableNumber": "F4",
  "capacity": 8,
  "view": "Indoor View",
  "tableType": "Rectangular Table",
  "minimumSpend": 2500,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "Outdoor Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Open Sky",
    "Garden View",
    "Heaters Available"
  ],
  "distanceFromEntrance": 25,
  "distanceFromKitchen": 35,
  "tableNumber": "O1",
  "capacity": 4,
  "view": "Open Sky View",
  "tableType": "Round Table",
  "minimumSpend": 1800,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Outdoor Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Open Sky",
    "Garden View",
    "Heaters Available"
  ],
  "distanceFromEntrance": 25,
  "distanceFromKitchen": 35,
  "tableNumber": "O2",
  "capacity": 4,
  "view": "Open Sky View",
  "tableType": "Round Table",
  "minimumSpend": 1800,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Outdoor Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Open Sky",
    "Garden View",
    "Heaters Available"
  ],
  "distanceFromEntrance": 25,
  "distanceFromKitchen": 35,
  "tableNumber": "O3",
  "capacity": 4,
  "view": "Open Sky View",
  "tableType": "Round Table",
  "minimumSpend": 1800,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Outdoor Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Open Sky",
    "Garden View",
    "Heaters Available"
  ],
  "distanceFromEntrance": 25,
  "distanceFromKitchen": 35,
  "tableNumber": "O4",
  "capacity": 4,
  "view": "Open Sky View",
  "tableType": "Round Table",
  "minimumSpend": 1800,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "Outdoor Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Open Sky",
    "Garden View",
    "Heaters Available"
  ],
  "distanceFromEntrance": 25,
  "distanceFromKitchen": 35,
  "tableNumber": "O5",
  "capacity": 6,
  "view": "Open Sky View",
  "tableType": "Round Table",
  "minimumSpend": 2000,
  "positionX": 3,
  "positionY": 1
},
{
  "zone": "Rooftop",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Skyline View",
    "Open Bar Access",
    "Evening Ambiance"
  ],
  "distanceFromEntrance": 40,
  "distanceFromKitchen": 45,
  "tableNumber": "R1",
  "capacity": 4,
  "view": "Skyline View",
  "tableType": "Round Table",
  "minimumSpend": 2200,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Rooftop",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Skyline View",
    "Open Bar Access",
    "Evening Ambiance"
  ],
  "distanceFromEntrance": 40,
  "distanceFromKitchen": 45,
  "tableNumber": "R2",
  "capacity": 4,
  "view": "Skyline View",
  "tableType": "Round Table",
  "minimumSpend": 2200,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Rooftop",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Skyline View",
    "Open Bar Access",
    "Evening Ambiance"
  ],
  "distanceFromEntrance": 40,
  "distanceFromKitchen": 45,
  "tableNumber": "R3",
  "capacity": 4,
  "view": "Skyline View",
  "tableType": "Round Table",
  "minimumSpend": 2200,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Rooftop",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Skyline View",
    "Open Bar Access",
    "Evening Ambiance"
  ],
  "distanceFromEntrance": 40,
  "distanceFromKitchen": 45,
  "tableNumber": "R4",
  "capacity": 4,
  "view": "Skyline View",
  "tableType": "Round Table",
  "minimumSpend": 2200,
  "positionX": 2,
  "positionY": 2
},
{
  "zone": "Private Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Dedicated Butler",
    "Soundproof Room",
    "Private Entrance",
    "AV Setup"
  ],
  "distanceFromEntrance": 35,
  "distanceFromKitchen": 20,
  "tableNumber": "P1",
  "capacity": 10,
  "view": "Exclusive View",
  "tableType": "Banquet Table",
  "minimumSpend": 5000,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Private Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Dedicated Butler",
    "Soundproof Room",
    "Private Entrance",
    "AV Setup"
  ],
  "distanceFromEntrance": 35,
  "distanceFromKitchen": 20,
  "tableNumber": "P2",
  "capacity": 10,
  "view": "Exclusive View",
  "tableType": "Banquet Table",
  "minimumSpend": 5000,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Private Dining",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Dedicated Butler",
    "Soundproof Room",
    "Private Entrance",
    "AV Setup"
  ],
  "distanceFromEntrance": 35,
  "distanceFromKitchen": 20,
  "tableNumber": "P3",
  "capacity": 12,
  "view": "Exclusive View",
  "tableType": "Banquet Table",
  "minimumSpend": 6000,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Party Hall",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Stage Access",
    "Buffet Counter",
    "Dance Floor",
    "AV & Sound System"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 15,
  "tableNumber": "PH1",
  "capacity": 12,
  "view": "Stage View",
  "tableType": "Banquet Round Table",
  "minimumSpend": 8000,
  "positionX": 1,
  "positionY": 1
},
{
  "zone": "Party Hall",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Stage Access",
    "Buffet Counter",
    "Dance Floor",
    "AV & Sound System"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 15,
  "tableNumber": "PH2",
  "capacity": 12,
  "view": "Stage View",
  "tableType": "Banquet Round Table",
  "minimumSpend": 8000,
  "positionX": 2,
  "positionY": 1
},
{
  "zone": "Party Hall",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Stage Access",
    "Buffet Counter",
    "Dance Floor",
    "AV & Sound System"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 15,
  "tableNumber": "PH3",
  "capacity": 16,
  "view": "Stage View",
  "tableType": "Banquet Round Table",
  "minimumSpend": 10000,
  "positionX": 1,
  "positionY": 2
},
{
  "zone": "Party Hall",
  "image": "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  "galleryImages": [
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=900&q=80"
  ],
  "amenities": [
    "Stage Access",
    "Buffet Counter",
    "Dance Floor",
    "AV & Sound System"
  ],
  "distanceFromEntrance": 30,
  "distanceFromKitchen": 15,
  "tableNumber": "PH4",
  "capacity": 16,
  "view": "Stage View",
  "tableType": "Banquet Round Table",
  "minimumSpend": 10000,
  "positionX": 2,
  "positionY": 2
}
];

const coupons = [
  { code: 'WELCOME20', type: 'Percentage', value: 20, minOrderAmount: 500, expiryDate: new Date('2026-12-31'), isActive: true },
  { code: 'FLAT100', type: 'Flat', value: 100, minOrderAmount: 1000, expiryDate: new Date('2026-12-31'), isActive: true },
];

const seedData = async () => {
  try {
    await connectDB();

    await MenuItem.deleteMany();
    await Table.deleteMany();
    await Coupon.deleteMany();

    await MenuItem.insertMany(menuItems);
    console.log(`Seeded ${menuItems.length} menu items`);

    await Table.insertMany(tables);
    console.log(`Seeded ${tables.length} tables`);

    // Demo status variety for the floor plan (Occupied / Reserved samples)
    await Table.updateMany({ tableNumber: { $in: ['V3', 'C4', '103', '111', '115', 'O3', 'PH2'] } }, { status: 'Occupied' });
    await Table.updateMany({ tableNumber: { $in: ['V4', '108', 'F3', 'R3', 'PH3', 'V6'] } }, { status: 'Reserved' });

    await Coupon.insertMany(coupons);
    console.log(`Seeded ${coupons.length} coupons`);

    const adminExists = await User.findOne({ email: 'admin@dineease.com' });
    if (!adminExists) {
      await User.create({ fullName: 'Restaurant Admin', email: 'admin@dineease.com', phone: '9999999999', password: 'admin123', role: 'admin', isVerified: true });
      console.log('Created admin: admin@dineease.com / admin123');
    }

    const kitchenExists = await User.findOne({ email: 'kitchen@dineease.com' });
    if (!kitchenExists) {
      await User.create({ fullName: 'Kitchen Staff', email: 'kitchen@dineease.com', phone: '9999999998', password: 'kitchen123', role: 'kitchen', isVerified: true });
      console.log('Created kitchen: kitchen@dineease.com / kitchen123');
    }

    const waiterExists = await User.findOne({ email: 'waiter@dineease.com' });
    if (!waiterExists) {
      await User.create({ fullName: 'Waiter Staff', email: 'waiter@dineease.com', phone: '9999999997', password: 'waiter123', role: 'waiter', isVerified: true });
      console.log('Created waiter: waiter@dineease.com / waiter123');
    }

    console.log('Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
