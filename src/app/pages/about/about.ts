import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
 // Cards data
 cards = Array.from({ length: 6 }).map((_, i) => ({
  title: `Card ${i + 1}`,
  text: 'This is a sample description. Replace with your own content.',
  img: `https://picsum.photos/seed/card${i + 1}/400/250`
}));
}
