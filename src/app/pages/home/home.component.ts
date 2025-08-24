import { Component, HostListener } from '@angular/core';
import { CardsComponent } from "../../Components/cards/cards.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
   @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrollFraction = Math.min(scrollTop / maxScroll, 1);
    const brightness = 1 - scrollFraction * 0.2; // Ajustá intensidad

    document.body.style.background = `linear-gradient(to bottom, rgba(0, 0, 0, ${brightness}), rgba(0, 0, 0, ${brightness}))`;
  }
}
