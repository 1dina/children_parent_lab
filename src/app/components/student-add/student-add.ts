import { Component, Output, EventEmitter, inject } from '@angular/core';
import { IStudent } from '../../_models/istudent';
import { StudentService } from '../../_services/student-service';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-student-add',
  imports: [ FormsModule],
  templateUrl: './student-add.html',
  styleUrl: './student-add.css',
})
export class StudentAdd {
  @Output() studentAdded = new EventEmitter<void>();

  student : IStudent = {id:0,name:"",age:0,grade:""};
  stdService = inject(StudentService);

  addStudent() {
    if (this.student.name && this.student.age && this.student.grade) {
      this.stdService.add(this.student);
      this.studentAdded.emit();
      this.resetForm();
    }
  }

  resetForm() {
    this.student = {id:0,name:"",age:0,grade:""};
  }
}

