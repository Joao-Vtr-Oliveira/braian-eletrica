import { Component } from '@angular/core';

@Component({
  selector: 'app-brand',
  template: `
    <a class="brand" href="#inicio" aria-label="Braian Melquíades Elétrica — início">
      <img src="marca.svg" width="40" height="40" alt="" />
      <span>Braian Melquíades <small>Elétrica</small></span>
    </a>
  `,
  styles: `
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 11px;
      min-height: 44px;
      line-height: 1.1;
      font-size: .9375rem;
      font-weight: 800;
      white-space: nowrap;
    }

    small {
      display: block;
      margin-top: 5px;
      color: var(--yellow);
      font-size: .625rem;
      letter-spacing: .28em;
      text-transform: uppercase;
    }
  `,
})
export class Brand {}
