/* ==========================================================================
   DADOS DA CAFETERIA — Delícias da Roça
   Confirmado (Instagram @delicias_da_roca_official e Google Maps):
     nome, "Cafeteria artesanal", cafés, bolos e salgados, Lago dos Patos em
     Monte Alegre do Sul, funcionamento de quarta a domingo.
   A CONFIRMAR: horário de abertura/fechamento, WhatsApp, preços e o cardápio
   completo. Enquanto o WhatsApp estiver vazio, os botões de contato levam
   para o Direct do Instagram.
   ========================================================================== */
window.CAFE = {
  nome: "Delícias da Roça",
  descricao: "Cafeteria artesanal",

  // WhatsApp só com números: 55 + DDD + número. Ex.: "5519999999999". Vazio = usa o Instagram.
  whatsapp: "",
  telefoneExibicao: "",
  instagram: "delicias_da_roca_official",
  email: "",

  endereco: "Lago dos Patos",
  cidade: "Monte Alegre do Sul — SP",
  referencia: "Na área de lazer do lago, perto do início da trilha da Fonte da Índia",
  mapsUrl: "https://www.google.com/maps/place/Del%C3%ADcias+da+Ro%C3%A7a/@-22.689114,-46.6797605,17z/data=!3m1!4b1!4m6!3m5!1s0x94c9250027ceb7ff:0xa37668785e3a9de5!8m2!3d-22.689119!4d-46.6771856!16s%2Fg%2F11w1zjrwvp",

  // 0 = domingo ... 6 = sábado.
  // null = fechado · true = abre, horário a confirmar · ["09:00","18:00"] = horário exato
  horarios: { 0: true, 1: null, 2: null, 3: true, 4: true, 5: true, 6: true },

  pagamentos: "", // ex.: "Pix, cartões e dinheiro" (vazio = não exibe)

  // Página de avaliações (Google Maps do café)
  googleAvaliacoesUrl: "https://www.google.com/maps/place/Del%C3%ADcias+da+Ro%C3%A7a/@-22.689114,-46.6797605,17z/data=!3m1!4b1!4m6!3m5!1s0x94c9250027ceb7ff:0xa37668785e3a9de5!8m2!3d-22.689119!4d-46.6771856!16s%2Fg%2F11w1zjrwvp",

  // Avaliações REAIS de clientes, copiadas com autorização.
  // Formato: { nome: "Ana S.", texto: "…", nota: 5, origem: "Google" }
  avaliacoes: [],

  // Cardápio. categoria: cafes | doces | salgados. preco: número ou null (não exibe)
  cardapio: [
    { cat: "cafes", nome: "Café coado", desc: "Passado na hora, para tomar sem pressa.", preco: null },
    { cat: "cafes", nome: "Cappuccino", desc: "Cremoso, para acompanhar um doce.", preco: null },
    { cat: "cafes", nome: "Café com chantilly", desc: "Para quem gosta do café mais docinho.", preco: null },

    { cat: "doces", nome: "Bolo de cenoura", desc: "Fofinho, do jeito que bolo caseiro tem que ser.", preco: null },
    { cat: "doces", nome: "Bolos do dia", desc: "Pergunte no balcão quais saíram hoje.", preco: null },
    { cat: "doces", nome: "Tortas", desc: "Em fatias, para acompanhar o café.", preco: null },
    { cat: "doces", nome: "Scones", desc: "Para comer quentinho com o café.", preco: null },

    { cat: "salgados", nome: "Salgados fresquinhos", desc: "Feitos para a parada do passeio.", preco: null },
    { cat: "salgados", nome: "Torradas", desc: "Para um lanche rápido com o café.", preco: null }
  ]
};
