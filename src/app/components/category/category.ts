import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-category',
  imports: [FormsModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category {
  categories: string[] = ['All', 'Programming', 'Design', 'Marketing'];
  selectedCategory: string = 'All';
  @Output() categoryChange = new EventEmitter<string>();

  onCategoryChange() {
    this.categoryChange.emit(this.selectedCategory);
  }
}
