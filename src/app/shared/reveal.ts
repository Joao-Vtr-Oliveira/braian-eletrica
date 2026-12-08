import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const { nativeElement } = inject<ElementRef<HTMLElement>>(ElementRef);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;

        nativeElement.animate(
          [{ opacity: 0.55, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
          { duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)' },
        );
        observer.disconnect();
      }, { threshold: 0.15 });

      observer.observe(nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
