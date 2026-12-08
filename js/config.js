/* ==========================================================================
   DADOS DO NEGÓCIO — Projeto Padaria
   Tudo o que aparece no site e nas páginas legais sai daqui.
   Campos vazios ("") ficam ocultos no site e aparecem marcados como
   "a preencher" nas páginas legais. Preencha antes de publicar.
   ========================================================================== */
window.CAFE = {
  nome: "Projeto Padaria",
  descricao: "Cafeteria artesanal",

  // Identificação legal (exigida pelo Código de Defesa do Consumidor e pela LGPD)
  razaoSocial: "",          // ex.: "Projeto Padaria Comércio de Alimentos Ltda."
  cnpj: "",                 // ex.: "00.000.000/0001-00"
  emailContato: "",         // e-mail de atendimento
  encarregadoNome: "",      // Encarregado pelo tratamento de dados (DPO), art. 41 da LGPD
  encarregadoEmail: "",     // e-mail do encarregado / canal de privacidade

  // Contato. WhatsApp só com números: 55 + DDD + número. Ex.: "5511999999999"
  whatsapp: "",
  telefoneExibicao: "",
  instagram: "",            // sem @
  email: "",

  endereco: "",             // rua e número
  cidade: "São Paulo — SP",
  referencia: "",
  mapsUrl: "",              // link do Google Maps da loja (vazio = usa o endereço)

  // 0 = domingo ... 6 = sábado.
  // null = fechado · true = abre, horário a confirmar · ["09:00","18:00"] = horário exato
  horarios: { 0: true, 1: null, 2: null, 3: true, 4: true, 5: true, 6: true },

  pagamentos: "", // ex.: "Pix, cartões e dinheiro" (vazio = não exibe)

  // Página de avaliações no Google (vazio = não exibe o botão)
  googleAvaliacoesUrl: "",

  // Avaliações REAIS de clientes, copiadas com autorização.
  // Formato: { nome: "Ana S.", texto: "…", nota: 5, origem: "Google" }
  avaliacoes: [],

  // Cardápio. categoria: cafes | doces | salgados. preco: número ou null (não exibe)
  cardapio: [
    { cat: "cafes", nome: "Café coado", desc: "Passado na hora, para tomar sem pressa.", preco: null },
    { cat: "cafes", nome: "Cappuccino", desc: "Cremoso, para acompanhar um doce.", preco: null },
    { cat: "cafes", nome: "Café com chantilly", desc: "Para quem gosta do café mais docinho.", preco: null },

    { cat: "doces", nome: "Bolo de cenoura", desc: "Massa macia e cobertura de chocolate.", preco: null },
    { cat: "doces", nome: "Bolos do dia", desc: "Pergunte no balcão quais saíram hoje.", preco: null },
    { cat: "doces", nome: "Tortas", desc: "Em fatias, para acompanhar o café.", preco: null },
    { cat: "doces", nome: "Scones", desc: "Para comer quentinho com o café.", preco: null },

    { cat: "salgados", nome: "Salgados fresquinhos", desc: "Assados ao longo do dia.", preco: null },
    { cat: "salgados", nome: "Torradas", desc: "Para um lanche rápido com o café.", preco: null }
  ]
};
