import { Component, Output, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ICourse } from '../../_models/Icourse';
import {FormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ContainsPipe } from '../../shared/contains-pipe';


@Component({
  selector: 'app-courses',
  imports: [FormsModule, CommonModule, ContainsPipe],
  templateUrl: './courses.html',
  styleUrls: ['./courses.css']
})
export class Courses implements OnChanges {

  @Input() selectedCategory: string = 'All';
  totalPrice: number = 0;
  @Output() totalPriceChange = new EventEmitter<number>();

  courses: ICourse[] = [
    { id: 1, title: 'Angular Basics', instructor: 'John Doe', price: 99, seats: 5, image: 'https://via.placeholder.com/300', catId: 1, category: 'Programming' },
    { id: 2, title: 'Advanced Angular', instructor: 'Jane Smith', price: 149, seats: 0, image: 'https://via.placeholder.com/300', catId: 1, category: 'Programming' },
    { id: 3, title: 'UI Design Fundamentals', instructor: 'Bob Johnson', price: 79, seats: 8, image: 'https://via.placeholder.com/300', catId: 2, category: 'Design' },
    { id: 4, title: 'Digital Marketing 101', instructor: 'Alice Williams', price: 89, seats: 3, image: 'https://via.placeholder.com/300', catId: 3, category: 'Marketing' },
  ];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedCategory']) {
      this.calculateTotalPrice();
    }
  }

  calculateTotalPrice() {
    const total = this.courses
      .filter(c => this.selectedCategory === 'All' || c.category === this.selectedCategory)
      .reduce((sum, c) => sum + c.price, 0);
    this.totalPrice = total;
    this.totalPriceChange.emit(total);
  }

  register(course: ICourse) {
    if (course.seats > 0) {
      course.seats--;
    }
  }

}