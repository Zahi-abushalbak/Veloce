import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product, OrderInfo } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  private lastOrderSubject = new BehaviorSubject<OrderInfo | null>(null);

  cart$ = this.cartSubject.asObservable();
  lastOrder$ = this.lastOrderSubject.asObservable();

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  addToCart(product: Product, quantity: number = 1): void {
    const qty = Number(quantity);
    const existingIndex = this.cartItems.findIndex(item => item.product.id === product.id);
    if (existingIndex !== -1) {
      this.cartItems[existingIndex].quantity += qty;
    } else {
      this.cartItems.push({ product, quantity: qty });
    }
    this.cartSubject.next([...this.cartItems]);
  }

  removeFromCart(productId: number): void {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    this.cartSubject.next([...this.cartItems]);
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        this.cartSubject.next([...this.cartItems]);
      }
    }
  }

  getTotal(): number {
    return this.cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  getItemCount(): number {
    return this.cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }

  clearCart(): void {
    this.cartItems = [];
    this.cartSubject.next([]);
  }

  placeOrder(orderInfo: OrderInfo): void {
    this.lastOrderSubject.next(orderInfo);
    this.clearCart();
  }
}
