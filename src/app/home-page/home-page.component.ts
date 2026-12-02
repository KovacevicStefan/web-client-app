import { Component } from '@angular/core';
import { HttpService } from '../services/http.service';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

  service: HttpService;
  data: any;

  constructor(service: HttpService) {
    this.service = service;
  }

  onInit(): void {
    this.data = this.service.getMessage().subscribe((response: any) => {
      this.data = response;
    });
  }

}
