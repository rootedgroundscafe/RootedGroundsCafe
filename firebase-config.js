import { initializeApp } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js";

export const firebaseConfig = {
  apiKey: "AIzaSyBkWpEAMd3EKCgC6I-Ka7kChvJfiGE7fjQ",
  authDomain: "rooted-grounds-cafe.firebaseapp.com",
  projectId: "rooted-grounds-cafe",
  storageBucket: "rooted-grounds-cafe.firebasestorage.app",
  messagingSenderId: "485686639638",
  appId: "1:485686639638:web:0b700316862a2eadd74937"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

export const CAFE_WHATSAPP_NUMBER = "917004506648";
export const CACHE_KEY = "rooted_grounds_customer_cache_v1";
export const LOYALTY_MIN_SPEND = 100;
export const LOYALTY_GIFT_VISITS = 8;
export const DELIVERY_FEE_BELOW_120 = 30;
export const DELIVERY_FREE_THRESHOLD = 120;

export const DEFAULT_STORE_SETTINGS = {
  menuStatus: "open", // "open" | "closed"
  deliveryEnabled: true,
  takeawayEnabled: true,
  deliveryFee: 30,
  freeDeliveryMinOrder: 120
};

export const SEED_MENU_ITEMS = [
  { id: 'm1', name: 'Blue Curacao Mojito', category: 'drinks', description: 'Refreshing sweet & citrusy blue curacao mojito with mint and lime.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'm2', name: 'Grenadine Mojito', category: 'drinks', description: 'Sweet pomegranate syrup blended with fresh mint and sparkling soda.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'm3', name: 'Green Apple Mojito', category: 'drinks', description: 'Crisp green apple flavour infused with mint leaves and lime.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'm4', name: 'Blue Berry Mojito', category: 'drinks', description: 'Juicy blueberry puree muddled with fresh mint and sparkling soda.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'm5', name: 'Mojito Mint (Classic)', category: 'drinks', description: 'Classic refreshing cuban style mojito with fresh mint and lime.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'm6', name: 'Green Mint Mojito', category: 'drinks', description: 'Cooling vibrant green mint refreshment with a zesty finish.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'sh1', name: 'Chocolate Oreo Shake', category: 'drinks', description: 'Rich chocolate milkshake blended with crushed oreo cookies.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 'sh2', name: 'Black Current Shake', category: 'drinks', description: 'Creamy milkshake infused with sweet and tangy black currant flavor.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 'sh3', name: 'Strawberry Shake', category: 'drinks', description: 'Classic creamy shake with sweet strawberry goodness.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 'sh4', name: 'Choco Loaded Shake', category: 'drinks', description: 'Extremely rich thick shake loaded with extra chocolate syrup and toppings.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 'd3', name: 'Ginger Tea', category: 'drinks', description: 'Freshly brewed aromatic ginger spiced tea.', price: 19, variants: [{"label": "Standard", "price": 19}], available: true },
  { id: 'd4', name: 'Elaichi Tea', category: 'drinks', description: 'Classic cardamom infused warm tea.', price: 19, variants: [{"label": "Standard", "price": 19}], available: true },
  { id: 'd5', name: 'Hot Coffee', category: 'drinks', description: 'Warm and comforting classic hot coffee.', price: 19, variants: [{"label": "Standard", "price": 19}], available: true },
  { id: 'd6', name: 'Lemon Iced Tea', category: 'drinks', description: 'Refreshing chilled iced tea with fresh lemon.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'd7', name: 'Iced Americano', category: 'drinks', description: 'Chilled bold espresso over ice.', price: 59, variants: [{"label": "Standard", "price": 59}], available: true },
  { id: 'd8', name: 'Cold Coffee', category: 'drinks', description: 'Blended creamy chilled coffee delight.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 'd9', name: 'Hot Chocolate', category: 'drinks', description: 'Rich and velvety warm hot chocolate.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's1_single', name: 'Veg Burger (Single)', category: 'snacks', description: 'Crispy veggie patty with fresh lettuce and signature sauce.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's1_double', name: 'Veg Burger (Double)', category: 'snacks', description: 'Crispy veggie patty with fresh lettuce and signature sauce.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's2_single', name: 'Chicken Smashed Burger (Single)', category: 'snacks', description: 'Juicy smashed chicken patty packed with savory flavor.', price: 89, variants: [{"label": "Standard", "price": 89}], available: true },
  { id: 's2_double', name: 'Chicken Smashed Burger (Double)', category: 'snacks', description: 'Juicy smashed chicken patty packed with savory flavor.', price: 119, variants: [{"label": "Standard", "price": 119}], available: true },
  { id: 's3_single', name: 'Chicken Crispy Burger (Single)', category: 'snacks', description: 'Extra crispy fried chicken fillet with special dressing.', price: 119, variants: [{"label": "Standard", "price": 119}], available: true },
  { id: 's3_double', name: 'Chicken Crispy Burger (Double)', category: 'snacks', description: 'Extra crispy fried chicken fillet with special dressing.', price: 149, variants: [{"label": "Standard", "price": 149}], available: true },
  { id: 's4', name: 'White Sauce Pasta', category: 'snacks', description: 'Creamy herb-infused Italian white sauce pasta (Full Plate).', price: 149, variants: [{"label": "Full Plate", "price": 149}], available: true },
  { id: 's5', name: 'Saucy Fried Panner', category: 'snacks', description: 'Crispy fried paneer cubes tossed in tangy signature sauce (Full Plate).', price: 119, variants: [{"label": "Full Plate", "price": 119}], available: true },
  { id: 's6_half', name: 'Pan Grilled Spicy Chicken (Half)', category: 'snacks', description: 'Tender chicken grilled with spicy herbs and seasonings.', price: 89, variants: [{"label": "Standard", "price": 89}], available: true },
  { id: 's6_full', name: 'Pan Grilled Spicy Chicken (Full)', category: 'snacks', description: 'Tender chicken grilled with spicy herbs and seasonings.', price: 109, variants: [{"label": "Standard", "price": 109}], available: true },
  { id: 's7_single', name: 'Chicken Nuggets (Single)', category: 'snacks', description: 'Golden fried crispy chicken nuggets.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's7_double', name: 'Chicken Nuggets (Double)', category: 'snacks', description: 'Golden fried crispy chicken nuggets.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's8_single', name: 'Chicken Seekh Kababs (Single)', category: 'snacks', description: 'Flavorful spiced seekh kababs.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's8_double', name: 'Chicken Seekh Kababs (Double)', category: 'snacks', description: 'Flavorful spiced seekh kababs.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's9_single', name: 'Veg Cheese Nuggets (Single)', category: 'snacks', description: 'Crispy exterior with gooey cheese and veggie filling.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's9_double', name: 'Veg Cheese Nuggets (Double)', category: 'snacks', description: 'Crispy exterior with gooey cheese and veggie filling.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's10_single', name: 'Potato Cheese Pop (Single)', category: 'snacks', description: 'Bite-sized crispy potato and cheese poppers.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's10_double', name: 'Potato Cheese Pop (Double)', category: 'snacks', description: 'Bite-sized crispy potato and cheese poppers.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's11_single', name: 'Potato Wedges (Single)', category: 'snacks', description: 'Seasoned potato wedges fried to golden perfection.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's11_double', name: 'Potato Wedges (Double)', category: 'snacks', description: 'Seasoned potato wedges fried to golden perfection.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's12_single', name: 'Salted Fried (Single)', category: 'snacks', description: 'Classic crispy salted French fries.', price: 79, variants: [{"label": "Standard", "price": 79}], available: true },
  { id: 's12_double', name: 'Salted Fried (Double)', category: 'snacks', description: 'Classic crispy salted French fries.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's13_single', name: 'Peri-Peri Fries (Single)', category: 'snacks', description: 'Crispy fries tossed in spicy peri-peri seasoning.', price: 89, variants: [{"label": "Standard", "price": 89}], available: true },
  { id: 's13_double', name: 'Peri-Peri Fries (Double)', category: 'snacks', description: 'Crispy fries tossed in spicy peri-peri seasoning.', price: 109, variants: [{"label": "Standard", "price": 109}], available: true },
  { id: 's14_single', name: 'Salted Crinkled Fried (Single)', category: 'snacks', description: 'Crispy crinkle-cut salted fries.', price: 89, variants: [{"label": "Standard", "price": 89}], available: true },
  { id: 's14_double', name: 'Salted Crinkled Fried (Double)', category: 'snacks', description: 'Crispy crinkle-cut salted fries.', price: 109, variants: [{"label": "Standard", "price": 109}], available: true },
  { id: 's15_single', name: 'Peanut Butter Sandwitch (Single)', category: 'snacks', description: 'Nutty and delicious peanut butter sandwich.', price: 49, variants: [{"label": "Standard", "price": 49}], available: true },
  { id: 's15_double', name: 'Peanut Butter Sandwitch (Double)', category: 'snacks', description: 'Nutty and delicious peanut butter sandwich.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's16_single', name: 'Grilled Cheese Sandwitch (Single)', category: 'snacks', description: 'Buttery toasted sandwich loaded with melted cheese.', price: 49, variants: [{"label": "Standard", "price": 49}], available: true },
  { id: 's16_double', name: 'Grilled Cheese Sandwitch (Double)', category: 'snacks', description: 'Buttery toasted sandwich loaded with melted cheese.', price: 99, variants: [{"label": "Standard", "price": 99}], available: true },
  { id: 's17', name: 'Veg Loaded Fries', category: 'snacks', description: 'Fries with cheesy potato patties and sauces.', price: 99, variants: [{"label": "Full Plate", "price": 99}], available: true },
  { id: 's18', name: 'Chicken Loaded Fries', category: 'snacks', description: 'Fries loaded with savory chicken keema and signature dressings.', price: 119, variants: [{"label": "Full Plate", "price": 119}], available: true },
];

export function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function normalizePhone(raw) {
  return String(raw || '').replace(/\D/g, '').slice(-10);
}

export function loadCachedCustomer() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (_) {
    return {};
  }
}

export function saveCachedCustomer(patch) {
  try {
    const current = loadCachedCustomer();
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ...current, ...patch }));
  } catch (_) {}
}

export function loadCachedCart() {
  try {
    const raw = localStorage.getItem('rooted_grounds_cart_v1');
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return [];
  }
}

export function saveCachedCart(cart) {
  try {
    localStorage.setItem('rooted_grounds_cart_v1', JSON.stringify(cart));
  } catch (_) {}
}