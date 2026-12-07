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

  data: any;
  service: HttpService;

  constructor(service: HttpService) {
    this.service = service;
  }

  ngOnInit(): void {
    this.loadData();
  }

  public loadData(): void {
    this.service.getLastMessage().subscribe((response: any) => {
      this.data = response;
    });
  }

}
