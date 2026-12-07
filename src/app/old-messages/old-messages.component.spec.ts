import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { OldMessagesComponent } from './old-messages.component';
import { HttpService } from '../services/http.service';

describe('OldMessagesComponent', () => {
  let component: OldMessagesComponent;
  let fixture: ComponentFixture<OldMessagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OldMessagesComponent],
      providers: [{
        provide: HttpService,
        useValue: { getAllMessages: () => of([]) }
      }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OldMessagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
