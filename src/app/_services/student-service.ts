import { Injectable } from '@angular/core';
import { IStudent } from '../_models/istudent';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students : IStudent[]= [
    { id : 1,name: 'Alice', age: 20, grade: 'A' },
    { id: 2,name: 'Bob', age: 22, grade: 'B' },
    { id: 3,name: 'Charlie', age: 21, grade: 'C' },
  ];

  getAll(): IStudent[] {
    return this.students;
  }

  getById(id: number): IStudent | undefined {
    return this.students.find(s => s.id === id);
  }

  add(student: IStudent): void {
    const maxId = Math.max(...this.students.map(s => s.id), 0);
    student.id = maxId + 1;
    this.students.push(student);
  }

  update(student: IStudent): void {
    const index = this.students.findIndex(s => s.id === student.id);
    if (index !== -1) {
      this.students[index] = student;
    }
  }

  delete(id: number): void {
    const index = this.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.students.splice(index, 1);
    }
  }
}

