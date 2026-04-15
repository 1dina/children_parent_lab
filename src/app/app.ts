import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Student } from './components/student/student';
import { FormsModule } from '@angular/forms';
import { Header } from './components/header/header';
import { Products } from './components/products/products';
import { Courses } from './components/courses/courses';
import { Order } from './components/order/order';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Student,FormsModule,Header,Products,Courses,Order,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab1');
  activeTab: string = 'students';
  selectedOrderCategory: number = 0;
  selectedCourseCategory: string = 'All';
}
