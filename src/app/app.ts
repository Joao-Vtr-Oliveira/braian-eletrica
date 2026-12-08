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

      const reserveLink = document.getElementById('whatsapp-reserva');
      const dismiss = () => {
        const restoreContactFocus = reserveLink !== null && document.activeElement === reserveLink;
        preloader.remove();
        root.inert = false;
        if (restoreContactFocus) {
          root.querySelector<HTMLAnchorElement>('.hero-actions a')?.focus({ preventScroll: true });
        }
        try {
          sessionStorage.setItem('braian-abertura-vista', '1');
        } catch {
          // A blocked storage API must not prevent the page from opening.
        }
      };

      const startedAt = performance.getEntriesByName('inicio-abertura', 'mark')[0]?.startTime;
      const elapsed = startedAt === undefined ? 0 : performance.now() - startedAt;
      if (
        document.documentElement.classList.contains('abertura-vista') ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        (reserveLink && getComputedStyle(reserveLink).visibility === 'visible')
      ) {
        dismiss();
        return;
      }

      window.setTimeout(() => {
        const reveal = preloader.animate(
          [
            { clipPath: 'polygon(-24% 0, 100% 0, 100% 100%, 0% 100%)' },
            { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 124% 100%)' },
          ],
          { duration: 380, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'forwards' },
        );
        void reveal.finished.then(dismiss, dismiss);
      }, Math.max(0, 1_200 - elapsed));
    });
  }
}
