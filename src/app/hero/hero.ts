import { Component } from '@angular/core';
import { LucideArrowDown, LucideArrowUpRight, LucideHouse, LucideShieldCheck, LucideZap } from '@lucide/angular';
import { contactDetails } from '../shared/contact-details';

@Component({
  selector: 'app-hero',
  imports: [LucideArrowDown, LucideArrowUpRight, LucideHouse, LucideShieldCheck, LucideZap],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css', './hero-energy.css'],
})
export class Hero {
  protected readonly whatsapp = contactDetails.whatsapp;
}
