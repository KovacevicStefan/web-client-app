import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { ImagesComponent } from './images.component';
import { HttpService, ImageRecord } from '../services/http.service';

describe('ImagesComponent', () => {
  let component: ImagesComponent;
  let fixture: ComponentFixture<ImagesComponent>;
  const images: ImageRecord[] = [
    { id: 1, url: 'https://example.com/one.jpg' },
    { id: 2, url: 'https://example.com/two.jpg' }
  ];
  const imageService = {
    getImages: jasmine.createSpy().and.returnValue(of(images)),
    addImage: jasmine.createSpy().and.callFake(({ url }: { url: string }) =>
      of({ id: 3, url }))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImagesComponent],
      providers: [{ provide: HttpService, useValue: imageService }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads images and wraps carousel navigation', () => {
    expect(component.images).toEqual(images);

    component.onTouchStart({ clientX: 200, clientY: 100 });
    component.onTouchEnd({ clientX: 100, clientY: 105 });
    expect(component.currentIndex).toBe(1);

    component.moveSlide(1);
    expect(component.currentIndex).toBe(0);
  });

  it('adds an image through the backend service and selects it', () => {
    component.imageForm.controls.url.setValue('https://example.com/three.jpg');
    component.addImage();

    expect(imageService.addImage).toHaveBeenCalledWith({
      url: 'https://example.com/three.jpg'
    });
    expect(component.images.length).toBe(3);
    expect(component.currentIndex).toBe(2);
  });
});
