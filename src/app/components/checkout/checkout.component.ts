import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { CartItem, OrderInfo } from '../../models/product.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  cartItems: CartItem[] = [];

  order: OrderInfo = {
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  };

  submitted = false;
  formErrors: { [key: string]: string } = {};

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    if (this.cartItems.length === 0) {
      this.router.navigate(['/']);
    }
  }

  getTotal(): number {
    return this.cartService.getTotal();
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  }

  validate(): boolean {
    this.formErrors = {};
    const o = this.order;
    if (!o.firstName || o.firstName.trim().length < 2) this.formErrors['firstName'] = 'First name must be at least 2 characters';
    if (!o.lastName || o.lastName.trim().length < 2) this.formErrors['lastName'] = 'Last name required';
    if (!o.address || o.address.trim().length < 5) this.formErrors['address'] = 'Valid address required';
    if (!o.city || o.city.trim().length < 2) this.formErrors['city'] = 'City required';
    if (!o.state || o.state.trim().length < 2) this.formErrors['state'] = 'State required';
    if (!o.zip || !/^\d{5}/.test(o.zip)) this.formErrors['zip'] = 'Valid ZIP code required';
    if (!o.cardName || o.cardName.trim().length < 2) this.formErrors['cardName'] = 'Name on card required';
    if (!o.cardNumber || o.cardNumber.replace(/\s/g,'').length < 16) this.formErrors['cardNumber'] = 'Valid 16-digit card number required';
    if (!o.expDate || !/^\d{2}\/\d{2}/.test(o.expDate)) this.formErrors['expDate'] = 'Format: MM/YY';
    if (!o.cvv || o.cvv.length < 3) this.formErrors['cvv'] = 'Valid CVV required';
    return Object.keys(this.formErrors).length === 0;
  }

  onSubmit(): void {
    this.submitted = true;
    if (this.validate()) {
      this.cartService.placeOrder(this.order);
      this.router.navigate(['/confirmation']);
    }
  }
}
