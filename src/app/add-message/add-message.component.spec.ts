import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { AddMessageComponent } from './add-message.component';
import { HttpService } from '../services/http.service';

describe('AddMessageComponent', () => {
  let component: AddMessageComponent;
  let fixture: ComponentFixture<AddMessageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMessageComponent],
      providers: [{
        provide: HttpService,
        useValue: { addMessage: jasmine.createSpy().and.returnValue(of({})) }
      }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMessageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
