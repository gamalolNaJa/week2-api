export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';

export interface MenuItem {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}

export const INITIAL_MENUS: MenuItem[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ครัวป้าแดง', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ข้าวหมูกรอบคั่วพริกเกลือ', shop: 'ครัวป้าแดง', category: 'rice', price: 65, spicyLevel: 2 },
  { id: 3, name: 'ก๋วยเตี๋ยวต้มยำหมูน้ำข้น', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 4, name: 'เส้นเล็กแห้งลูกชิ้นปลา', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 45, spicyLevel: 1 },
  { id: 5, name: 'ข้าวขาหมูพะโล้', shop: 'ร้านเจ๊หน่อย', category: 'rice', price: 60, spicyLevel: 0 },
  { id: 6, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ร้านเจ๊หน่อย', category: 'noodle', price: 55, spicyLevel: 1 },
  { id: 7, name: 'ชาไทยเย็น', shop: 'คาเฟ่โรงอาหาร', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'อเมริกาโน่เย็น', shop: 'คาเฟ่โรงอาหาร', category: 'drink', price: 40, spicyLevel: 0 },
  { id: 9, name: 'บัวลอยไข่หวาน', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 10, name: 'เฉาก๊วยนมสด', shop: 'หวานใจโรงอาหาร', category: 'dessert', price: 25, spicyLevel: 0 },
];