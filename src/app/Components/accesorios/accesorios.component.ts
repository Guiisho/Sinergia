import { AfterViewInit, Component } from '@angular/core';

@Component({
  selector: 'app-accesorios',
  standalone: true,
  imports: [],
  templateUrl: './accesorios.component.html',
  styleUrl: './accesorios.component.css'
})
export class AccesoriosComponent implements AfterViewInit {

  ngAfterViewInit() {
    const nextButton = document.getElementById('next');
    const prevButton = document.getElementById('prev');

    nextButton?.addEventListener('click', () => {
      this.showSlider('next');
    });

    prevButton?.addEventListener('click', () => {
      this.showSlider('prev');
    });
  }

  showSlider = (type: string) => {
    const items = document.querySelectorAll('.carousel .list .item');
    const listHTML = document.querySelector('.carousel .list')!;
    const carousel = document.querySelector('.carousel')!;

    if (type === 'next') {
      listHTML.appendChild(items[1]);
    } else {
      listHTML.prepend(items[items.length - 1]);
    }

    carousel.classList.add('do');
  };
}
