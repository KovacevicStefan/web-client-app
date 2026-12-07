import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpService, Message } from '../services/http.service';

@Component({
  selector: 'app-old-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './old-messages.component.html',
  styleUrl: './old-messages.component.scss'
})
export class OldMessagesComponent implements OnInit {
  data: Message[] = [];
  loading = true;
  errorMessage = '';

  constructor(private service: HttpService) { }

  ngOnInit(): void {
    this.getAllMessages();
  }

  public getAllMessages(): void {
    this.loading = true;
    this.errorMessage = '';
    this.service.getAllMessages().subscribe({
      next: (response) => {
        this.data = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Poruke trenutno ne mogu da se učitaju. Pokušaj ponovo.';
        this.loading = false;
      }
    });
  }
}
