import { Component } from '@angular/core';
import { LucideArrowUpRight, LucideClipboardCheck, LucideDynamicIcon, LucidePlug, LucideWrench } from '@lucide/angular';
import { contactDetails } from '../shared/contact-details';
import { Reveal } from '../shared/reveal';

@Component({
  selector: 'app-services',
  imports: [LucideArrowUpRight, LucideDynamicIcon, Reveal],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
  protected readonly whatsapp = contactDetails.whatsapp;
  protected readonly services = [
    {
      icon: LucidePlug.icon,
      title: 'Instalações elétricas',
      description: 'Instalação de tomadas, iluminação e novos pontos de energia, de acordo com as necessidades do seu espaço.',
    },
    {
      icon: LucideWrench.icon,
      title: 'Manutenção elétrica',
      description: 'Identificação de falhas, correção de problemas e troca de componentes para sua instalação voltar a funcionar com segurança.',
    },
    {
      icon: LucideClipboardCheck.icon,
      title: 'Revisões e adequações',
      description: 'Revisão de circuitos e ajustes em instalações existentes para acompanhar mudanças no seu imóvel.',
    },
  ];
}
