import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IStudent } from '../../_models/istudent';
import { StudentService } from '../../_services/student-service';
import { StudentAdd } from '../student-add/student-add';

@Component({
  selector: 'app-student',
  imports: [FormsModule, CommonModule, StudentAdd],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student implements OnInit {
  stdService = inject(StudentService);
  students : IStudent[] = [];

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.stdService.getAll();
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.stdService.delete(id);
      this.loadStudents();
    }
  }

  onStudentAdded(): void {
    this.loadStudents();
  }
}

