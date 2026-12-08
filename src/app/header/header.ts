import { Component, signal } from '@angular/core';
import { LucideArrowUpRight, LucideMenu, LucideX } from '@lucide/angular';
import { Brand } from '../shared/brand';
import { contactDetails } from '../shared/contact-details';

@Component({
  selector: 'app-header',
  imports: [Brand, LucideArrowUpRight, LucideMenu, LucideX],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly whatsapp = contactDetails.whatsapp;
  protected readonly menuOpen = signal(false);

  protected readonly links = [
    { id: 'inicio', label: 'Início' },
    { id: 'servicos', label: 'Serviços' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'contato', label: 'Contato' },
  ];

  protected closeMenu(toggle: HTMLButtonElement): void {
    if (!this.menuOpen()) return;

    this.menuOpen.set(false);
    toggle.focus();
  }
}
