export type Locker = {
  id: number
  order?: { id: string; student: string; temp: number }
}

export const lockers: Locker[] = [
  { id: 1, order: { id: '#101', student: 'Ananya', temp: 65 } },
  { id: 2, order: { id: '#104', student: 'Karthik', temp: 64 } },
  { id: 3 },
  { id: 4, order: { id: '#107', student: 'Priya', temp: 66 } },
  { id: 5 },
  { id: 6, order: { id: '#109', student: 'Vikram', temp: 65 } },
  { id: 7, order: { id: '#110', student: 'Meera', temp: 63 } },
  { id: 8 },
  { id: 9 },
  { id: 10, order: { id: '#112', student: 'Arjun', temp: 65 } },
  { id: 11 },
  { id: 12, order: { id: '#115', student: 'Divya', temp: 64 } },
]

export type DoorstepOrder = {
  id: string
  student: string
  hostel: string
  room: string
  items: string
}

export const doorstepOrders: DoorstepOrder[] = [
  { id: '#102', student: 'Rohit', hostel: 'Hostel Block B', room: '404', items: '1x Chicken Biryani' },
  { id: '#103', student: 'Sneha', hostel: 'Hostel Block A', room: '212', items: '2x Masala Dosa, 1x Filter Coffee' },
  { id: '#106', student: 'Aditya', hostel: 'Hostel Block C', room: '118', items: '1x Paneer Butter Masala, 2x Naan' },
]

export type Runner = { name: string; phone: string }

export const runners: Runner[] = [
  { name: 'Raju', phone: '+91 98400 11223' },
  { name: 'Suresh', phone: '+91 98400 44556' },
]
