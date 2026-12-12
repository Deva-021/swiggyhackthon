export type MenuItem = {
  id: string
  name: string
  description: string
  price: number
  veg: boolean
  bestseller?: boolean
}

export type Restaurant = {
  id: string
  name: string
  rating: number
  ratingCount: string
  cuisines: string
  image: string
  category: 'Biryani' | 'Burgers' | 'Veg Meals'
  menu: MenuItem[]
}

export const restaurants: Restaurant[] = [
  {
    id: 'thalappakatti',
    name: 'Dindigul Thalappakatti',
    rating: 4.5,
    ratingCount: '10K+ ratings',
    cuisines: 'Biryani, South Indian, Chinese',
    image: '/images/biryani.png',
    category: 'Biryani',
    menu: [
      { id: 'tp-mutton', name: 'Mutton Biryani', description: 'Seeraga samba rice, tender mutton, house masala', price: 349, veg: false, bestseller: true },
      { id: 'tp-chicken', name: 'Chicken Biryani', description: 'Dindigul-style with boiled egg and raita', price: 289, veg: false, bestseller: true },
      { id: 'tp-chicken65', name: 'Chicken 65 Biryani', description: 'Biryani topped with crispy Chicken 65', price: 319, veg: false },
      { id: 'tp-egg', name: 'Egg Biryani', description: 'Two masala eggs with fragrant rice', price: 219, veg: false },
      { id: 'tp-veg', name: 'Veg Biryani', description: 'Seasonal vegetables, mint and fried onions', price: 199, veg: true },
      { id: 'tp-mushroom', name: 'Mushroom Biryani', description: 'Button mushrooms slow-cooked in spices', price: 229, veg: true },
      { id: 'tp-chicken-chukka', name: 'Chicken Chukka', description: 'Dry pepper-roasted chicken side', price: 249, veg: false },
    ],
  },
  {
    id: 'cfc',
    name: 'Chennai Fried Chicken (CFC)',
    rating: 4.2,
    ratingCount: '5K+ ratings',
    cuisines: 'Burgers, Fast Food, Beverages',
    image: '/images/burger.png',
    category: 'Burgers',
    menu: [
      { id: 'cfc-zinger', name: 'Zinger Burger', description: 'Crispy fried chicken fillet, spicy mayo', price: 199, veg: false, bestseller: true },
      { id: 'cfc-double', name: 'Double Chicken Burger', description: 'Two fillets, cheese, lettuce, pickles', price: 279, veg: false },
      { id: 'cfc-peri', name: 'Peri Peri Chicken Burger', description: 'Grilled chicken with peri peri glaze', price: 229, veg: false },
      { id: 'cfc-paneer', name: 'Paneer Tikka Burger', description: 'Tandoori paneer patty, mint mayo', price: 189, veg: true },
      { id: 'cfc-aloo', name: 'Classic Aloo Tikki Burger', description: 'Spiced potato patty, onions, tomato', price: 129, veg: true, bestseller: true },
      { id: 'cfc-fries', name: 'Masala Fries (Large)', description: 'Thick-cut fries with masala sprinkle', price: 119, veg: true },
      { id: 'cfc-shake', name: 'Cold Coffee Shake', description: 'Blended coffee with vanilla ice cream', price: 139, veg: true },
    ],
  },
  {
    id: 'a2b',
    name: 'A2B (Adyar Ananda Bhavan)',
    rating: 4.4,
    ratingCount: '8K+ ratings',
    cuisines: 'South Indian, North Indian, Meals',
    image: '/images/veg-meals.png',
    category: 'Veg Meals',
    menu: [
      { id: 'a2b-thali', name: 'South Indian Thali', description: 'Rice, sambar, rasam, 2 poriyal, curd, payasam', price: 159, veg: true, bestseller: true },
      { id: 'a2b-north', name: 'North Indian Thali', description: '2 rotis, dal, paneer curry, jeera rice', price: 189, veg: true },
      { id: 'a2b-mini', name: 'Mini Meals', description: 'Sambar rice, curd rice, poriyal, papad', price: 129, veg: true },
      { id: 'a2b-curd', name: 'Curd Rice', description: 'Tempered curd rice with pickle', price: 99, veg: true },
      { id: 'a2b-pbm', name: 'Paneer Butter Masala Combo', description: 'Paneer butter masala with 2 naan', price: 219, veg: true, bestseller: true },
      { id: 'a2b-dosa', name: 'Ghee Roast Dosa', description: 'Crisp ghee dosa, chutneys and sambar', price: 119, veg: true },
      { id: 'a2b-coffee', name: 'Filter Coffee', description: 'Traditional degree coffee', price: 49, veg: true },
    ],
  },
]

export const menuItemsById: Record<string, MenuItem & { restaurantId: string }> = Object.fromEntries(
  restaurants.flatMap((r) => r.menu.map((item) => [item.id, { ...item, restaurantId: r.id }])),
)

export type Hub = { id: string; name: string; shortName: string }

export const hubs: Hub[] = [
  { id: 'main-gate', name: 'A.V.V. Chennai Transit Hub', shortName: 'A.V.V. Transit Hub' },
  { id: 'hostel-block', name: 'A.V.V. Hostel Block Hub', shortName: 'Hostel Block Hub' },
]

export function getHub(id: string | undefined): Hub {
  return hubs.find((hub) => hub.id === id) ?? hubs[0]
}

export type DeliveryOption = {
  id: 'pickup' | 'hostel'
  label: string
  surcharge: number
  description: string
}

export const deliveryOptions: DeliveryOption[] = [
  {
    id: 'pickup',
    label: 'Hub Pickup',
    surcharge: 0,
    description: 'Collect from the heated locker, 1:00 PM - 1:30 PM',
  },
  {
    id: 'hostel',
    label: 'Hostel Delivery',
    surcharge: 30,
    description: 'Local runner brings it to your room',
  },
]
