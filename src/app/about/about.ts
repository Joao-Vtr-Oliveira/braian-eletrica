import { Component } from '@angular/core';
import { LucideDynamicIcon, LucideMessagesSquare, LucideShieldCheck, LucideWrench, LucideZap } from '@lucide/angular';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-about',
  imports: [LucideDynamicIcon, LucideZap, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  protected readonly benefits = [
    { icon: LucideShieldCheck.icon, title: 'Segurança em primeiro lugar', text: 'Cuidado na avaliação e na execução do serviço.' },
    { icon: LucideMessagesSquare.icon, title: 'Atendimento personalizado', text: 'Conversa direta para entender o que você precisa.' },
    { icon: LucideWrench.icon, title: 'Capricho na execução', text: 'Atenção à organização e ao acabamento.' },
  ];
}
