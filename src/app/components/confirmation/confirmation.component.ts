import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderInfo } from '../../models/product.model';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './confirmation.component.html',
  styleUrls: ['./confirmation.component.css']
})
export class ConfirmationComponent implements OnInit {
  lastOrder: OrderInfo | null = null;
  orderNumber: string = '';

  constructor(private cartService: CartService, private router: Router) {}

  ngOnInit(): void {
    this.cartService.lastOrder$.subscribe(order => {
      if (!order) {
        this.router.navigate(['/']);
      }
      this.lastOrder = order;
    });
    this.orderNumber = 'VLX-' + Math.random().toString(36).toUpperCase().slice(2, 8);
  }
}
