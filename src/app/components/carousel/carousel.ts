import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
  changeDetection : ChangeDetectionStrategy.OnPush
})
export class Carousel {
  currentIndex: number = 0;

  images: string[] = [
    'marvels-spider-man-miles-morales-2020-games-playstation-5-3840x2160-3763.jpg',
    'miles-morales-spider-man-into-the-spider-verse-5k-8k-black-8000x5200-672.jpg',
    'miles-morales-spider-man-into-the-spider-verse-digital-art-3840x2319-6848.jpg',
  ];

  next() {
    this.currentIndex = (this.currentIndex + 1) % 3;
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + 3) % 3;
  }

  goTo(i: number) {
    this.currentIndex = i;
  }
}
