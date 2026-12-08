# Site da cafeteria

Site estático (HTML, CSS e JavaScript puro, sem build). Abra `index.html` no navegador para ver.

```
index.html      estrutura e textos
css/style.css   design system e layout responsivo
js/config.js    TODOS os dados do negócio (edite aqui)
js/main.js      interações
```

## Antes de publicar — dados obrigatórios (`js/config.js`)

Campos vazios ficam ocultos no site e aparecem como **"a preencher"** (em amarelo) nas páginas legais.

- [ ] `razaoSocial`, `cnpj` — identificação exigida pelo CDC
- [ ] `emailContato` — atendimento (aparece nos Termos e na Acessibilidade)
- [ ] `encarregadoNome`, `encarregadoEmail` — encarregado de dados (DPO), art. 41 da LGPD
- [ ] `endereco`, `cidade`, `mapsUrl` — sem endereço, o botão "Como chegar" some
- [ ] `whatsapp`, `telefoneExibicao`, `instagram` — sem nenhum canal, o formulário só oferece "Copiar texto"
- [ ] `horarios` — **os dias atuais (quarta a domingo) vieram de outro estabelecimento: confirme**
- [ ] `cardapio` (itens e preços), `pagamentos`, `googleAvaliacoesUrl`, `avaliacoes` (só reais)

## Páginas legais

`privacidade.html`, `termos.html`, `cookies.html`, `acessibilidade.html` — redigidas com base na LGPD
(Lei 13.709/2018), Marco Civil (Lei 12.965/2014), CDC (Lei 8.078/1990), LBI (Lei 13.146/2015) e
WCAG 2.1 AA. **São um modelo: peça a revisão de um advogado antes de publicar**, principalmente
prazos de guarda de dados, regras de reserva/cancelamento e a lista de alérgenos.

O site não carrega nada de terceiros (fontes em `fonts/`, sem analytics, sem mapas embutidos).
O aviso de cookies grava a escolha em `localStorage` (`pp-consent`) e expõe `window.ppConsent()`
para condicionar qualquer ferramenta opcional futura.

## Funcionalidades

- Header fixo, menu mobile (Esc fecha), link ativo conforme a rolagem
- Status "Aberto agora / abrimos às…" calculado pelo horário local
- Cardápio por abas (setas do teclado funcionam), renderizado a partir da config
- Formulário de reserva de mesa, encomenda ou dúvida, com validação (data passada, dia fechado, fora do horário)
  que monta a mensagem e abre o WhatsApp — ou o Direct do Instagram, com botão de copiar
- Animações de entrada; tudo desligado com `prefers-reduced-motion`
- Nenhuma dependência externa: fontes Cormorant Garamond e Manrope hospedadas em `fonts/` (OFL)

## Fotos

A ilustração do hero é SVG (leve e nítida). Para usar fotos reais do café, substitua o
`<figure class="h-pic">` por um `<img>` em WebP/JPEG com `width`, `height` e `alt`.
