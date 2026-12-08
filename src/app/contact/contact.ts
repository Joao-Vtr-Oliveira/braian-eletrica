import { Component } from '@angular/core';
import { LucideArrowUpRight, LucideMail, LucideMapPin } from '@lucide/angular';
import { contactDetails } from '../shared/contact-details';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-contact',
  imports: [LucideArrowUpRight, LucideMail, LucideMapPin, Reveal],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  protected readonly details = contactDetails;
}
