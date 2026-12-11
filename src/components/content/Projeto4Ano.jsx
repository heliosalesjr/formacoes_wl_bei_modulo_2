import ProjetoCapitulo from "@/components/content/ProjetoCapitulo";

const THEME = "red";

const parte1 = [
  {
    numero: 1,
    titulo: "Pesquisa sobre profissões",
    meta: "Capítulo 1 – De onde vem o dinheiro?  •  10 minutos de orientação, mais a pesquisa em casa",
    descricao: [
      "Cada estudante pesquisa duas profissões diferentes e registra o que seus profissionais fazem e como contribuem para a sociedade. A pesquisa pode partir de conversas com familiares, da observação do bairro ou de outras fontes indicadas pelo educador.",
      "Ao compartilhar as descobertas, a turma conhece trabalhos que fazem parte do cotidiano e outros sobre os quais sabe pouco. A conversa ajuda a reconhecer a importância de diferentes profissões e a compreender como suas funções se relacionam com as necessidades da comunidade.",
    ],
    pagina: "Educador, páginas 24 e 25 • Estudante, página 8",
  },
  {
    numero: 2,
    titulo: "Entrevistando um adulto",
    meta: "Capítulo 1 – De onde vem o dinheiro?  •  35 minutos",
    descricao: [
      "Os estudantes entrevistam um adulto próximo sobre sua profissão, utilizando um roteiro para conhecer sua rotina, a importância do trabalho que realiza e aquilo de que mais gosta na atividade. Além das perguntas propostas, cada criança pode acrescentar uma questão de seu interesse.",
      "Depois, os registros são compartilhados com os colegas. A troca permite conhecer diferentes experiências profissionais e descobrir aspectos do trabalho que nem sempre são visíveis, exercitando a oralidade, a escuta e a organização das informações por escrito.",
    ],
    pagina: "Educador, páginas 25 a 27 • Estudante, página 9",
  },
  {
    numero: 3,
    titulo: "Exposição das profissões",
    meta: "Capítulo 1 – De onde vem o dinheiro?  •  55 minutos para finalizar, apresentar e avaliar os cartazes, após o rascunho",
    descricao: [
      "Cada estudante escolhe uma profissão de seu interesse e transforma o que aprendeu em um cartaz informativo. A produção deve mostrar o que esse profissional faz e sua importância para a sociedade, combinando textos, desenhos, fotografias ou colagens.",
      "Os cartazes são reunidos em uma exposição na sala ou em outro espaço da escola. Durante as apresentações, os estudantes explicam suas escolhas e conhecem os trabalhos dos colegas. Ao final, a turma conversa sobre as descobertas e sobre as contribuições das profissões representadas.",
    ],
    pagina: "Educador, páginas 29 a 31 • Estudante, página 11",
  },
  {
    numero: 4,
    titulo: "Pesquisa de preços na padaria",
    meta: "Capítulo 2 – Bateu uma fome! Onde vamos comer?  •  30 minutos em sala, mais a visita à padaria",
    descricao: [
      "Os preços apresentados na aula são comparados com os de uma padaria do bairro. Acompanhados por um adulto, os estudantes pesquisam quanto custam o pãozinho, o café e o pão doce e registram os valores encontrados.",
      "De volta à sala, a turma compara esses preços com os da padaria mencionada no livro, identificando quais produtos estão mais baratos ou mais caros. A conversa aproxima os cálculos das compras do dia a dia e mostra como pesquisar preços pode ajudar a fazer escolhas.",
    ],
    pagina: "Educador, páginas 44 e 45 • Estudante, página 25",
  },
  {
    numero: 5,
    titulo: "Encarte de preços",
    meta: "Capítulo 3 – Aprendendo a economizar dinheiro  •  5 minutos de orientação, mais a busca de encartes em casa",
    descricao: [
      "Cada estudante procura um encarte de mercado, de preferência de um estabelecimento próximo de sua casa, e o leva para a aula. Reunidos, os folhetos oferecem à turma diferentes exemplos de produtos, preços e ofertas encontrados no cotidiano.",
      "Com o apoio do educador, os estudantes observam como essas informações são apresentadas e comparam valores entre os estabelecimentos. A atividade ajuda a compreender a utilidade dos encartes na pesquisa de preços e no planejamento das compras.",
    ],
    pagina: "Educador, páginas 63 e 64 • Estudante, página 43",
  },
  {
    numero: 6,
    titulo: "O que eu quero comprar?",
    meta: "Capítulo 4 – Sonhando com um presente de aniversário  •  20 a 30 minutos (tempo sugerido)",
    descricao: [
      "Os estudantes escolhem um produto que gostariam de comprar e pesquisam seu preço. Depois, registram quanto conseguiriam economizar e com que frequência poderiam guardar esse valor. Com essas informações, calculam o tempo necessário para alcançar o objetivo.",
      "Ao comparar diferentes possibilidades de economia, a turma percebe como o valor guardado e a regularidade interferem nesse prazo. A proposta transforma um desejo em um pequeno planejamento e incentiva a reflexão sobre prioridades e escolhas de consumo.",
    ],
    pagina: "Educador, página 86 • Estudante, página 65",
  },
];

const parte2 = [
  {
    numero: 7,
    titulo: "Anúncio de promoção",
    meta: "Capítulo 5 – De olho nas promoções  •  pesquisa em casa + 15 a 20 minutos em sala (tempo sugerido)",
    descricao: [
      "Os estudantes procuram uma promoção que chamou sua atenção e levam o anúncio para compartilhar com a turma. Podem apresentar materiais impressos, imagens ou outros registros que mostrem o produto, o preço e as condições da oferta.",
      "Durante a conversa, a classe observa as estratégias usadas para atrair consumidores e discute se a promoção representa uma boa oportunidade de compra. O educador incentiva perguntas sobre a necessidade do produto e a vantagem do desconto, ajudando os estudantes a analisar as ofertas com mais atenção.",
    ],
    pagina: "Educador, página 97 • Estudante, página 75",
  },
  {
    numero: 8,
    titulo: "Anúncio de parcelamento",
    meta: "Capítulo 5 – De olho nas promoções  •  pesquisa em casa + 15 a 20 minutos em sala (tempo sugerido)",
    descricao: [
      "Cada estudante pesquisa um anúncio de parcelamento e o apresenta aos colegas. A turma identifica o número de parcelas, o valor de cada uma e o total que seria pago pelo produto, colocando em prática os cálculos estudados.",
      "Com esses dados, os estudantes discutem se o parcelamento anunciado parece vantajoso e se haveria possibilidade de desconto no pagamento à vista. A atividade ajuda a perceber a importância de analisar o custo total da compra antes de decidir como pagar.",
    ],
    pagina: "Educador, página 104 • Estudante, página 82",
  },
  {
    numero: 9,
    titulo: "Reciclar garrafas de plástico",
    meta: "Capítulo 6 – Minha responsabilidade como consumidor e cidadão  •  coleta em casa até a aula seguinte + 20 a 30 minutos em sala (tempo sugerido)",
    descricao: [
      "Com a ajuda da família, os estudantes separam garrafas plásticas usadas em casa, lavam, secam e levam os materiais à escola. A participação das famílias aproxima a proposta da rotina doméstica e incentiva o hábito de separar resíduos para reciclagem.",
      "Em sala, cada criança conta quantas garrafas trouxe, e a turma calcula o total reunido. Depois, estima quantas poderia juntar até o fim do ano se mantivesse o mesmo ritmo de coleta. Assim, contagem e cálculo se conectam à reflexão sobre consumo, descarte e responsabilidade ambiental.",
    ],
    pagina: "Educador, página 115 • Estudante, página 93",
    foto: "/pets.webp",
    fotoAlt: "Garrafas plásticas transparentes vazias, amontoadas para reciclagem",
  },
  {
    numero: 10,
    titulo: "Cartaz de economia",
    meta: "Capítulo 6 – Minha responsabilidade como consumidor e cidadão  •  50 minutos",
    descricao: [
      "Em duplas ou trios, os estudantes pesquisam uma maneira sustentável de economizar água ou eletricidade. A ideia escolhida se transforma em um cartaz, com uma mensagem clara e recursos visuais que ajudem outras pessoas a compreender e adotar a prática apresentada.",
      "Depois de preparar o rascunho e finalizar a produção, os grupos expõem os cartazes na escola. A turma compartilha as propostas e conversa sobre como aplicá-las no cotidiano, utilizando a comunicação para incentivar hábitos conscientes e o cuidado coletivo com os recursos naturais.",
    ],
    pagina: "Educador, páginas 116 a 118 • Estudante, página 94",
  },
];

function Divider({ titulo }) {
  return (
    <div className="flex items-center justify-center gap-3 pb-6 pt-4 border-t border-dashed border-slate-200 dark:border-slate-700 first:border-0 first:pt-0">
      <span className="h-px w-8 bg-red-300 dark:bg-red-800" />
      <p className="text-sm font-semibold uppercase tracking-widest text-red-600 dark:text-red-400">{titulo}</p>
      <span className="h-px w-8 bg-red-300 dark:bg-red-800" />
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

export default function Projeto4Ano() {
  return (
    <div className="space-y-2">
      <Grupo titulo="Parte 1 • Dinheiro não nasce em árvore" itens={parte1} />
      <Grupo titulo="Parte 2 • Consumo sustentável e cidadania" itens={parte2} />
    </div>
  );
}
