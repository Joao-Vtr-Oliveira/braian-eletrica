# Braian Melquíades Elétrica

Landing page mobile-first em Angular para apresentar os serviços do Braian e receber pedidos de orçamento pelo WhatsApp.

## Executar localmente

```bash
npm ci
npm start
```

Acesse `http://localhost:4200/`.

## Gerar a versão de produção

```bash
npm run build
```

Publique os arquivos de `dist/braian-eletrica/browser/` em uma hospedagem estática.

O endereço público é `https://braian-eletrica.vercel.app/`. A URL canônica e os metadados de compartilhamento ficam em `src/index.html` e já são incluídos no build.

A imagem de compartilhamento fica em `public/imagens/compartilhamento.jpg`. Os dados de contato ficam em `src/app/shared/contact-details.ts` e são repetidos no HTML inicial (`src/index.html`) para que o WhatsApp funcione mesmo sem o Angular.

Fotografias ilustrativas: [quadro elétrico](https://www.pexels.com/photo/257736/) e [multímetro](https://www.pexels.com/photo/10185562/), do Pexels.
