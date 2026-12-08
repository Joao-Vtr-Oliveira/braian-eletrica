import { Component } from '@angular/core';
import { LucideArrowUp } from '@lucide/angular';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Header } from './header/header';
import { Hero } from './hero/hero';
import { Services } from './services/services';
import { Brand } from './shared/brand';

@Component({
  selector: 'app-root',
  imports: [About, Brand, Contact, Header, Hero, Services, LucideArrowUp],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly year = new Date().getFullYear();
}
