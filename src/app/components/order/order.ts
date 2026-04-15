import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Products } from '../products/products';
import { ICategory } from '../../_models/icategory';

@Component({
  selector: 'app-order',
  imports: [FormsModule, CommonModule, Products],
  templateUrl: './order.html',
  styleUrl: './order.css'
})
export class Order {
  selectedCategory: number = 0;
  totalPrice: number = 0;
  categories: ICategory[] = [
    { id: 1, name: 'Electronics' },
    { id: 2, name: 'Clothes' },
    { id: 3, name: 'Books' }
  ];

  onTotalPriceChange(price: number) {
    this.totalPrice = price;
  }
}
