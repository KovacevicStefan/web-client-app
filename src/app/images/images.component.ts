import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { HttpService, ImageRecord } from '../services/http.service';

type TouchPosition = Pick<Touch, 'clientX' | 'clientY'>;

@Component({
  selector: 'app-images',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './images.component.html',
  styleUrl: './images.component.scss'
})
export class ImagesComponent implements OnInit {
  images: ImageRecord[] = [];
  currentIndex = 0;
  loading = true;
  saving = false;
  imageLoadError = false;
  loadError = '';
  formError = '';
  successMessage = '';
  selectedFile: File | null = null;
  private fileInput: HTMLInputElement | null = null;
  private touchStartX = 0;
  private touchStartY = 0;

  constructor(private readonly service: HttpService) { }

  ngOnInit(): void {
    this.loadImages();
  }

  get currentImage(): ImageRecord | undefined {
    return this.images[this.currentIndex];
  }

  loadImages(): void {
    this.loading = true;
    this.loadError = '';
    this.service.getImages().subscribe({
      next: (images) => {
        this.images = images;
        this.currentIndex = 0;
        this.imageLoadError = false;
        this.loading = false;
      },
      error: () => {
        this.loadError = 'Slike trenutno ne mogu da se učitaju. Pokušaj ponovo.';
        this.loading = false;
      }
    });
  }

  moveSlide(offset: number): void {
    if (this.images.length < 2) {
      return;
    }

    this.currentIndex = (this.currentIndex + offset + this.images.length) % this.images.length;
    this.imageLoadError = false;
  }

  selectSlide(index: number): void {
    if (index < 0 || index >= this.images.length) {
      return;
    }

    this.currentIndex = index;
    this.imageLoadError = false;
  }

  onTouchStart(touch: TouchPosition | null): void {
    if (!touch) {
      return;
    }

    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  }

  onTouchEnd(touch: TouchPosition | null): void {
    if (!touch) {
      return;
    }

    const horizontalDistance = touch.clientX - this.touchStartX;
    const verticalDistance = touch.clientY - this.touchStartY;
    if (Math.abs(horizontalDistance) < 45 || Math.abs(horizontalDistance) < Math.abs(verticalDistance)) {
      return;
    }

    this.moveSlide(horizontalDistance > 0 ? -1 : 1);
  }

  onFileSelected(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }

    this.fileInput = input;
    this.selectedFile = input.files?.item(0) ?? null;
    this.formError = '';
    this.successMessage = '';
  }

  addImage(): void {
    if (!this.selectedFile) {
      this.formError = 'Izaberi sliku pre slanja.';
      return;
    }

    if (this.selectedFile.size > 10 * 1024 * 1024) {
      this.formError = 'Slika mora biti manja od 10 MB.';
      return;
    }

    if (!['image/jpeg', 'image/png', 'image/gif'].includes(this.selectedFile.type)) {
      this.formError = 'Podržani formati su JPEG, PNG i GIF.';
      return;
    }

    this.saving = true;
    this.formError = '';
    this.successMessage = '';
    this.service.addImage(this.selectedFile).subscribe({
      next: (image) => {
        this.images = [...this.images, image];
        this.currentIndex = this.images.length - 1;
        this.imageLoadError = false;
        this.selectedFile = null;
        if (this.fileInput) {
          this.fileInput.value = '';
        }
        this.successMessage = 'Slika je uspešno dodata.';
        this.saving = false;
      },
      error: () => {
        this.formError = 'Slika nije sačuvana. Proveri adresu i pokušaj ponovo.';
        this.saving = false;
      }
    });
  }
}
