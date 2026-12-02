import { Component } from '@angular/core';
import { HttpService } from '../services/http.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-old-messages',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './old-messages.component.html',
  styleUrl: './old-messages.component.scss'
})
export class OldMessagesComponent {
  
  service: HttpService;
  data: any[] | [{heading: string, description: string}] = [{heading: 'Old Message 1', description: 'This is the first old message.'}, {heading: 'Old Message 2', description: 'This is the second old message.'}];

  constructor(service: HttpService) {
    this.service = service;
  }

  ngOnInit(): void {
    this.getAllMessages();
    console.log('OldMessagesComponent initialized. Data:', this.data);
  }

  public getAllMessages(): void {
    this.service.getAllMessages().subscribe(
      (response: any[]) => {
        this.data = response;
      },
      (error: any) => {
        console.error('Error while fetching messages:', error);
      }
    );
  }
}
