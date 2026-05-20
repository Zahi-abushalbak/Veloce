export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  url: string;
  type: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderInfo {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  cardName: string;
  cardNumber: string;
  expDate: string;
  cvv: string;
}
