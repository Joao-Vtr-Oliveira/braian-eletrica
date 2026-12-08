import { DOCUMENT } from '@angular/common';
import { afterNextRender, Component, ElementRef, inject, signal } from '@angular/core';
import { LucideArrowUp, LucidePause, LucidePlay } from '@lucide/angular';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Brand } from './shared/brand';

@Component({
  selector: 'app-root',
  imports: [About, Brand, Contact, Header, Hero, Services, LucideArrowUp, LucidePause, LucidePlay],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly year = new Date().getFullYear();
  protected readonly effectsPaused = signal(false);

  constructor() {
    const document = inject(DOCUMENT);
    const { nativeElement: root } = inject<ElementRef<HTMLElement>>(ElementRef);

    afterNextRender(() => {
      const preloader = document.getElementById('abertura');
      if (!preloader) {
        root.inert = false;
        return;
      }

      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const dismiss = () => {
        preloader.remove();
        root.inert = false;
      };

      // Keep the bolt visible even if Angular renders immediately from cache.
      window.setTimeout(() => {
        if (reducedMotion) {
          dismiss();
          return;
        }

        const reveal = preloader.animate(
          [
            { clipPath: 'polygon(-24% 0, 100% 0, 100% 100%, 0% 100%)' },
            { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 124% 100%)' },
          ],
          { duration: 380, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'forwards' },
        );
        void reveal.finished.then(dismiss, dismiss);
      }, reducedMotion ? 400 : 1200);
    });
  }
}
