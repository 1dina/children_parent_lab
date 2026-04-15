import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { IProduct } from '../../_models/iproduct';
import { ICategory } from '../../_models/icategory';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  imports: [FormsModule, CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnChanges {
  @Input() selectedCategory: number = 0;
  @Output() totalPriceChange = new EventEmitter<number>();

  products : IProduct[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 1200,
    category: 1,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 2,
    name: 'Headphones',
    price: 200,
    category: 1,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 3,
    name: 'T-Shirt',
    price: 50,
    category: 2,
    image: 'https://via.placeholder.com/200'
  },
  {
    id: 4,
    name: 'Shoes',
    price: 150,
    category: 2,
    image: 'https://via.placeholder.com/200'
  }
];
categories: ICategory[] = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Clothes' },
  { id: 3, name: 'Books' }
];

ngOnChanges(changes: SimpleChanges) {
  if (changes['selectedCategory']) {
    this.calculateTotalPrice();
  }
}

calculateTotalPrice() {
  const total = this.products
    .filter(p => this.selectedCategory === 0 || p.category === this.selectedCategory)
    .reduce((sum, p) => sum + p.price, 0);
  this.totalPriceChange.emit(total);
}

}
