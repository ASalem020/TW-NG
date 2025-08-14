import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  // Carousel images (placeholder URLs). Replace with your assets if needed
  images: string[] = [
    'https://picsum.photos/id/1015/1200/500',
    'https://picsum.photos/id/1016/1200/500',
    'https://picsum.photos/id/1018/1200/500'
  ];

  currentIndex = 0;

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  goTo(index: number): void {
    this.currentIndex = index;
  }

  // Cards data
  cards = Array.from({ length: 6 }).map((_, i) => ({
    title: `Card ${i + 1}`,
    text: 'This is a sample description. Replace with your own content.',
    img: `https://picsum.photos/seed/card${i + 1}/400/250`
  }));
}
