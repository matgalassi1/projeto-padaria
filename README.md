# Site da cafeteria

Site estático (HTML, CSS e JavaScript puro, sem build). Abra `index.html` no navegador para ver.

```
index.html      estrutura e textos
css/style.css   design system e layout responsivo
js/config.js    TODOS os dados do negócio (edite aqui)
js/main.js      interações
```

## Dados — o que é real e o que falta

Confirmado (Instagram @delicias_da_roca_official, Google Maps e blog Viagens por Aí):
nome **Delícias da Roça**, cafeteria artesanal, cafés/bolos/salgados fresquinhos,
**Lago dos Patos — Monte Alegre do Sul/SP**, aberto **de quarta a domingo**,
trilha da Fonte da Índia começa perto do lago.

Falta preencher em `js/config.js`:

- [ ] `horarios`: trocar `true` por `["HH:MM","HH:MM"]` de cada dia (ativa o "Aberto agora · até…")
- [ ] `whatsapp` e `telefoneExibicao` (sem isso, os contatos vão para o Direct do Instagram)
- [ ] `cardapio`: itens reais e preços (`preco: null` esconde o preço)
- [ ] `pagamentos`
- [ ] `avaliacoes`: só depoimentos reais, com autorização (sem eles aparece o link para as avaliações do Google)
- [ ] Fotos reais do café e do lago (ver "Fotos" abaixo)

## Funcionalidades

- Header fixo, menu mobile (Esc fecha), link ativo conforme a rolagem
- Status "Aberto agora / abrimos às…" calculado pelo horário local
- Cardápio por abas (setas do teclado funcionam), renderizado a partir da config
- Formulário de encomenda/dúvida com validação (data passada, dia fechado, fora do horário)
  que monta a mensagem e abre o WhatsApp — ou o Direct do Instagram, com botão de copiar
- Animações de entrada; tudo desligado com `prefers-reduced-motion`
- Única dependência externa: Google Fonts (Fraunces + Manrope)

## Fotos

A ilustração do hero é SVG (leve e nítida). Para usar fotos reais do café, substitua o
`<figure class="h-pic">` por um `<img>` em WebP/JPEG com `width`, `height` e `alt`.
