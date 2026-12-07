import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpService, Message } from '../services/http.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent implements OnInit {

  data: Message | null = null;
  loading = true;
  errorMessage = '';

  constructor(private service: HttpService) { }

  ngOnInit(): void {
    this.loadData();
  }

  public loadData(): void {
    this.loading = true;
    this.errorMessage = '';
    this.service.getLastMessage().subscribe({
      next: (response) => {
        this.data = response;
        this.loading = false;
      },
      error: () => {
        this.data = null;
        this.errorMessage = 'Poruka trenutno nije dostupna.';
        this.loading = false;
      }
    });
  }
}
