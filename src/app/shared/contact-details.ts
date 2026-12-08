const phone = '5531992927471';
const message = 'Olá, Braian! Vi seu site e gostaria de solicitar um orçamento.';

export const contactDetails = {
  whatsapp: `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
  phoneLabel: '(31) 99292-7471',
  email: 'braianmelquiades9@gmail.com',
  instagram: 'braianmelquiades_eletrica',
} as const;
