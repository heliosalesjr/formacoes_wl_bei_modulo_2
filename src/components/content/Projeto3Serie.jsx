import ProjetoCapitulo from "@/components/content/ProjetoCapitulo";

const THEME = "blue";

const parte1 = [
  {
    numero: 1,
    titulo: "Painel de Profissões",
    meta: "Capítulo 1 – O que é o dinheiro?  •  20 a 30 minutos",
    tag: "Atividade complementar",
    descricao: [
      "Os estudantes interagem com um painel físico ou online sobre profissões e, assim, conseguem conversar sobre elas de forma dinâmica e descontraída, para que se sintam engajados e parte do processo.",
      "O painel pode reunir imagens, pequenos textos, vídeos ou cartões com propostas de atividades. A partir desses materiais, as crianças compartilham as profissões que conhecem, descrevem como imaginam o dia de trabalho de diferentes profissionais e contam quais gostariam de conhecer melhor. A conversa aproxima os temas trabalho, emprego e empreendedorismo das experiências da turma.",
    ],
    pagina: "Educador, página 31",
  },
  {
    numero: 2,
    titulo: "Encarte de mercado",
    meta: "Capítulo 1 – O que é o dinheiro?  •  45 a 70 minutos para os dois encartes",
    descricao: [
      "A sala se divide em grupos e cada grupo escolhe um prato para fazer a atividade. A partir desse processo de colaboração, os estudantes elaboram um encarte de mercado através da pesquisa dos ingredientes que compõem o prato escolhido.",
      "Os ingredientes podem ser representados por desenhos ou colagens, acompanhados de preços próximos dos valores reais. Depois, a proposta continua com um segundo encarte: cada estudante escolhe pelo menos quatro coisas de que gosta, mas que o dinheiro não pode comprar, como a amizade e momentos especiais. Nesse encarte não entram preços. Ao compartilhar as produções, a turma conversa sobre diferentes formas de reconhecer o valor das coisas.",
    ],
    pagina: "Educador, páginas 32 a 35 • Estudante, páginas 14 a 17",
  },
  {
    numero: 3,
    titulo: "Experiência Culinária",
    meta: "Capítulo 2 – Ganhando dinheiro com doces  •  20 a 30 minutos de organização, mais o preparo e a degustação (tempo sugerido)",
    descricao: [
      "Os estudantes decidem qual prato querem fazer a partir das condições que os educadores estabelecem. Depois, a turma organiza quem vai trazer cada ingrediente para a aula e convida algum profissional da cozinha para auxiliar na realização do prato de forma coletiva. Quando o prato ficar pronto, é momento de degustar e conversar sobre os custos do prato.",
      "A organização pode incluir o registro dos ingredientes, das quantidades necessárias e dos preços pesquisados. Durante a conversa final, a turma retoma essas informações para compreender como cada ingrediente participa do custo da receita. A experiência relaciona planejamento, colaboração e uso do dinheiro a uma situação concreta, vivida por todos.",
    ],
    pagina: "Educador, página 55 • Estudante, página 36",
    foto: "/receita.webp",
    fotoAlt: "Creme sendo despejado em copinhos forrados com biscoitos, no preparo de uma sobremesa",
  },
];

const parte2 = [
  {
    numero: 4,
    titulo: "Jogo: O poder da propaganda",
    meta: "Capítulo 3 – Gasto consciente  •  30 minutos",
    tag: "Atividade complementar",
    descricao: [
      "Os estudantes se organizam para realizar compras de produtos que estão em propagandas com as fichas que têm disponíveis e registram tudo o que gostariam de comprar. Após a atividade, se reúnem para refletir sobre o que é necessidade e vontade.",
      "Em grupos de três ou quatro integrantes, recebem cartas com produtos e fichas que representam dinheiro. Como os recursos são limitados, precisam decidir o que comprar e justificar as escolhas. Na apresentação dos resultados, o educador conduz uma conversa sobre a influência das propagandas: o que chamou a atenção do grupo, quais produtos eram necessários e quais foram escolhidos por desejo.",
    ],
    pagina: "Educador, página 67",
  },
  {
    numero: 5,
    titulo: "Mercadinho",
    meta: "Capítulo 3 – Gasto consciente  •  preparação dos produtos + 40 a 50 minutos em sala (tempo sugerido)",
    descricao: [
      "Os estudantes se reúnem para fazer um mercadinho dentro da sala de aula. Produzem os produtos, se dividem para que o mercadinho funcione e, com essa dinâmica, os estudantes acabam aprofundando a discussão sobre necessidade e vontade, além de formas de pagamento.",
      "Cada criança escolhe dois itens para representar por desenhos ou recortes: um essencial e outro relacionado a uma vontade. As carteiras se transformam em lojas, e a turma utiliza cédulas e moedas de papel para simular compras, vendas e trocos. Durante a atividade, os papéis se invertem, permitindo que todos experimentem as responsabilidades de quem vende e as decisões de quem compra.",
    ],
    pagina: "Educador, página 77 • Estudante, página 54",
  },
  {
    numero: 6,
    titulo: "Jogo: O caminho para o Objetivo",
    meta: "Capítulo 4 – Economizando dinheiro  •  20 a 30 minutos",
    tag: "Atividade complementar",
    descricao: [
      "Nesse jogo, os estudantes discutem como economizar dinheiro para alcançar os objetivos através de uma amarelinha que constrói aos poucos a relação entre economia e o dia a dia.",
      "A amarelinha pode ser desenhada no chão ou em uma cartolina. Com moedas ou fichas, os estudantes simulam o hábito de guardar dois reais por dia e acompanham o crescimento da quantia economizada a cada rodada. O educador ajuda a turma a fazer os cálculos e a perceber como pequenas economias, mantidas com regularidade, aproximam uma pessoa do objetivo que deseja alcançar.",
    ],
    pagina: "Educador, página 89",
  },
  {
    numero: 7,
    titulo: "História em quadrinhos",
    meta: "Capítulo 4 – Economizando dinheiro  •  75 a 80 minutos, incluindo planejamento, produção, apresentação e reflexão",
    descricao: [
      "Os estudantes criam histórias em quadrinhos para, de forma criativa e bem-humorada, falar sobre economia e os assuntos estudados até o momento.",
      "Cada estudante escolhe a mensagem que pretende transmitir, como guardar dinheiro, aproveitar descontos ou economizar água e eletricidade. Depois, define as personagens e organiza a história com começo, desenvolvimento e conclusão, podendo incluir uma situação engraçada. Ao final, os quadrinhos são apresentados à turma e podem compor um mural, reunindo diferentes maneiras de aplicar os aprendizados no dia a dia.",
    ],
    pagina: "Educador, páginas 101 e 102 • Estudante, páginas 74 e 75",
  },
];

function Divider({ titulo }) {
  return (
    <div className="flex items-center justify-center gap-3 pb-6 pt-4 border-t border-dashed border-slate-200 dark:border-slate-700 first:border-0 first:pt-0">
      <span className="h-px w-8 bg-blue-300 dark:bg-blue-800" />
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
        {titulo}
      </p>
      <span className="h-px w-8 bg-blue-300 dark:bg-blue-800" />
    </div>
  );
}

function Grupo({ titulo, itens }) {
  return (
    <div>
      <Divider titulo={titulo} />
      <div>
        {itens.map((item, i) => (
          <ProjetoCapitulo key={item.numero} theme={THEME} {...item} isLast={i === itens.length - 1} />
        ))}
      </div>
    </div>
  );
}

export default function Projeto3Serie() {
  return (
    <div className="space-y-2">
      <Grupo titulo="Parte 1 • Primeiros passos com o dinheiro" itens={parte1} />
      <Grupo titulo="Parte 2 • Consumo consciente para alcançar objetivos" itens={parte2} />
    </div>
  );
}
