import { Component } from '@angular/core';
import { HttpService } from '../services/http.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-message',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-message.component.html',
  styleUrl: './add-message.component.scss'
})
export class AddMessageComponent {

  messageForm: FormGroup;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private service: HttpService,
    private fb: FormBuilder
  ) {
    this.messageForm = this.fb.group({
      heading: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  public addMessage(): void {

    if (this.messageForm.invalid) {
      this.messageForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.service.addMessage(this.messageForm.value).subscribe({
      next: (response) => {
        this.successMessage = 'Message added successfully!';
        this.messageForm.reset();
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error while adding message.';
        this.loading = false;
        console.error(error);
      }
    });
  }
}