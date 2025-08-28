import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Student, Course, Department } from '../../models/student';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-edit-form',
  templateUrl: './student-edit-form.html',
  styleUrls: ['./student-edit-form.css'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule]   // ✅ Needed so Angular recognizes form directives
})
export class StudentEditForm implements OnInit, OnChanges {
  @Input() student!: Student;
  @Input() isAdminMode = false;   // disables rollNumber for admin editing
  @Input() isEditMode = false;    // Add vs Edit flag
  @Output() save = new EventEmitter<Student>();
  @Output() cancel = new EventEmitter<void>();

  editForm: FormGroup;
  courses = Object.values(Course);
  departments = Object.values(Department);

  constructor(private fb: FormBuilder) {
    this.editForm = this.fb.group({
      rollNumber: ['', [Validators.required, Validators.min(1)]],
      name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      course: ['', Validators.required],
      department: ['', Validators.required],
      password: [''],              // required only on Add
      role: ['STUDENT']
    });
  }

  ngOnInit(): void {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['student'] && this.student) {
      this.editForm.patchValue({
        rollNumber: this.student.rollNumber,
        name: this.student.name,
        email: this.student.email,
        phone: this.student.phone,
        course: this.student.course,
        department: this.student.department,
        role: this.student.role || 'STUDENT'
      });
    }

    // Adjust password validators depending on mode
    if (this.isEditMode) {
      this.editForm.get('password')?.clearValidators();
    } else {
      this.editForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    }
    this.editForm.get('password')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const formValue = this.editForm.value;

      const updatedStudent: Student = {
        ...this.student,
        ...formValue,
        id: this.isEditMode ? this.student?.id : undefined,
        role: 'STUDENT'
      };

      // don’t send password in update mode
      if (this.isEditMode) {
        delete (updatedStudent as any).password;
      }

      this.save.emit(updatedStudent);
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.editForm.get(fieldName);
    return !!field && field.invalid && (field.dirty || field.touched);
  }

  getFieldError(fieldName: string): string {
    const field = this.editForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return 'This field is required';
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['pattern']) return 'Please enter a valid 10-digit phone number';
      if (field.errors['minlength']) return `Minimum ${field.errors['minlength'].requiredLength} characters required`;
      if (field.errors['maxlength']) return `Maximum ${field.errors['maxlength'].requiredLength} characters allowed`;
      if (field.errors['min']) return 'Value must be greater than 0';
    }
    return '';
  }
}
