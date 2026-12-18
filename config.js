/*
  PERSONALIZAÇÃO RÁPIDA — altere este arquivo para atualizar o conteúdo.
  Os eventos criados pelo calendário são guardados no navegador (localStorage).
*/
window.SYDNEY_CONFIG = {
  // Quando você enviar a arte oficial SWYD, basta colocar o caminho aqui, ex.: "assets/logo.png".
  logoImage: "",
  weather: { temperature: 17, condition: "rain" }, // rain | snow | heat | storm
  news: [
    { tag: "Evento", title: "Natal da Sydney!", description: "Participe do nosso especial de fim de ano!", image: "assets/news-1.jpg", link: "#calendario" },
    { tag: "Recrutamento", title: "Faça parte da Sydney!", description: "Venha crescer com a gente!", image: "assets/news-2.jpg", link: "#plataformas" },
    { tag: "Blog", title: "Dicas para o seu pet", description: "Cuidados e muito amor!", image: "assets/news-3.jpg", link: "#" }
  ],
  platforms: [
    { icon: "✦", name: "Tema", description: "Conheça a identidade da comunidade.", link: "#" },
    { icon: "▤", name: "Blog", description: "Novidades, textos e conteúdos.", link: "#" },
    { icon: "⌂", name: "Boas-vindas", description: "Tudo para começar por aqui.", link: "#" },
    { icon: "★", name: "Destaques", description: "Confira o que merece atenção.", link: "#" },
    { icon: "◇", name: "Tags", description: "Explore e encontre pessoas.", link: "#" },
    { icon: "▣", name: "Fichas", description: "Organize seus personagens.", link: "#" },
    { icon: "♛", name: "Oficiais", description: "Conheça os membros oficiais.", link: "#" },
    { icon: "☷", name: "Regras", description: "Consulte as diretrizes.", link: "#" },
    { icon: "♡", name: "Mimos", description: "Carinho e surpresas da comunidade.", link: "#" },
    { icon: "⌂", name: "Empreendimentos", description: "Conheça negócios dos membros.", link: "#" },
    { icon: "♧", name: "Divulgação", description: "Divulgue seus projetos.", link: "#" },
    { icon: "⇄", name: "Parcerias", description: "Construa conexões com a gente.", link: "#" },
    { icon: "⚑", name: "Denúncias", description: "Canal de acolhimento e suporte.", link: "#" }
  ],
  // Datas no formato AAAA-MM-DD. Também é possível criar e excluir eventos pelo calendário.
  events: [
    { id: "seed-1", date: "2026-12-05", title: "Evento", type: "event", link: "#" },
    { id: "seed-2", date: "2026-12-12", title: "Recrutamento", type: "recruit", link: "#" },
    { id: "seed-3", date: "2026-12-25", title: "Natal da Sydney", type: "holiday", link: "#" }
  ]
};
