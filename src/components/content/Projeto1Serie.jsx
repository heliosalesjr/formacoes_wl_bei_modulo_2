import ProjetoCapitulo from "@/components/content/ProjetoCapitulo";

const THEME = "orange";

const parte1 = [
  {
    numero: 1,
    titulo: "Lista de compras em família",
    meta: "Capítulo 1 – O que precisamos comprar?  •  atividade em casa + 15 a 20 minutos em sala (tempo sugerido)",
    descricao: [
      "A lista de compras começa antes de sair de casa. Cada estudante combina um momento para conversar com a família sobre o que será necessário comprar na feira da semana. Juntos, observam o que já têm e registram no Livro do Estudante os alimentos que faltam e as quantidades de que precisam.",
      "Na aula seguinte, as listas são compartilhadas com os colegas. A conversa permite descobrir produtos que aparecem em várias famílias e conhecer hábitos de consumo diferentes. O educador conduz essa troca valorizando a diversidade das escolhas, enquanto reforça a importância de planejar as compras para evitar excessos e esquecimentos.",
    ],
    pagina: "Educador, páginas 30 e 31",
  },
  {
    numero: 2,
    titulo: "Um passeio pela feira",
    meta: "Capítulo 2 – Um passeio pela feira  •  visita com a família + 15 a 20 minutos em sala (tempo sugerido)",
    descricao: [
      "A lista preparada no capítulo anterior ganha uma nova informação: os preços. Com a ajuda de um familiar, cada estudante copia a lista no Livro do Estudante e acompanha a pessoa responsável pelas compras à feira, ao mercado ou ao sacolão. Durante o passeio, anota o preço de cada produto e identifica o menor e o maior valor da lista.",
      "De volta à escola, a turma compara os registros e conversa sobre as diferenças encontradas. A atividade aproxima o conteúdo das compras feitas pelas famílias e ajuda as crianças a perceber que conhecer os preços faz parte do planejamento de uma compra.",
    ],
    pagina: "Educador, páginas 44 e 45",
  },
  {
    numero: 3,
    titulo: "Quanto custa a nossa lista?",
    meta: "Capítulo 3 – Comprando as frutas na feira  •  20 minutos",
    descricao: [
      "Depois de descobrir o que comprar e quanto custa cada produto, chega a hora de calcular o valor das quantidades escolhidas. Com a ajuda da família, os estudantes retomam a lista de alimentos, quantidades e preços. Em cada linha, fazem a conta correspondente: se precisam de dois abacaxis e cada um custa cinco reais, por exemplo, registram dez reais.",
      "Ao final, somam os valores para descobrir quanto custaria a compra completa. Na escola, os resultados são compartilhados, permitindo conversar sobre como a quantidade de cada produto interfere no gasto total e sobre a importância de fazer as contas antes de comprar.",
    ],
    pagina: "Educador, páginas 58 e 59",
    foto: "/fruits.webp",
    fotoAlt: "Banca de feira com caixas de bananas, maçãs, laranjas, limões, pepinos e pimentões",
  },
  {
    numero: 4,
    titulo: "Calculando o troco da compra",
    meta: "Capítulo 4 – A hora da comilança  •  20 a 30 minutos",
    descricao: [
      "A lista de compras volta à atividade, agora para ajudar a turma a entender o troco. Com a ajuda da família, cada estudante retoma os produtos e seus preços e imagina pagar cada item, separadamente, com uma cédula de dez reais. Quando o dinheiro é suficiente, calcula quanto deveria receber de volta. Quando não é, marca o produto com um X.",
      "Na aula seguinte, os estudantes compartilham as respostas e explicam como chegaram aos valores. O educador acompanha os cálculos e incentiva a turma a relacionar a subtração às situações de compra, reconhecendo quando uma quantia permite pagar pelo produto e quanto deve ser devolvido.",
    ],
    pagina: "Educador, páginas 69 e 70",
  },
];

const parte2 = [
  {
    numero: 5,
    titulo: "Exposição dos brinquedos que queremos",
    meta: "Capítulo 5 – Procurando brinquedos na feira  •  40 a 50 minutos",
    descricao: [
      "Depois de conhecer alimentos e outros produtos vendidos na feira, os estudantes pensam nos brinquedos que gostariam de comprar. Cada criança faz um rascunho no Livro do Estudante e, em seguida, passa o desenho para outra folha, usando cores e detalhes para representar sua escolha.",
      "Os trabalhos são reunidos em um mural e apresentados à turma. A exposição valoriza a criatividade das crianças e cria uma oportunidade para conhecer os desejos dos colegas, perceber interesses em comum e observar como cada um representa o brinquedo que gostaria de ter.",
    ],
    pagina: "Educador, páginas 82 e 83",
  },
  {
    numero: 6,
    titulo: "Meu animal de estimação",
    meta: "Capítulo 6 – Quem não quer um animal de estimação?  •  preparação em casa + 20 a 30 minutos em sala (tempo sugerido)",
    descricao: [
      "Cada criança prepara uma imagem para compartilhar com a turma. Quem tem um animal de estimação leva uma fotografia e conta o que faz para ajudar a cuidar dele. Quem gostaria de ter um animal pode levar uma foto ou um desenho e explicar como participaria dos cuidados. A criança que não deseja ter um animal também participa, apresentando um de que gosta e contando o motivo.",
      "Na escola, o educador organiza as apresentações e conduz uma conversa sobre as experiências da turma. As imagens podem compor um mural físico ou virtual, reunindo os registros e mostrando que conviver com animais envolve atenção, cuidado e responsabilidade.",
    ],
    pagina: "Educador, páginas 92 e 93",
  },
  {
    numero: 7,
    titulo: "Mural de felicidades",
    meta: "Capítulo 7 – Celebrando o Dia das Crianças  •  30 minutos",
    descricao: [
      "Nesta atividade complementar, a turma cria um mural para compartilhar o que faz cada criança feliz. A proposta começa com uma conversa: pode ser uma pessoa, uma brincadeira, um momento especial ou uma atividade de que gostam. Depois, cada estudante desenha ou escreve sua contribuição em um papel.",
      "Os trabalhos são reunidos em um mural coletivo, que os estudantes ajudam a organizar e decorar. Para encerrar, a turma observa as produções e conversa sobre as diferentes formas de sentir e compartilhar a felicidade, valorizando a expressão de cada criança e a construção conjunta do mural.",
    ],
    pagina: "Educador, página 100",
  },
];

function Divider({ titulo }) {
  return (
    <div className="flex items-center justify-center gap-3 pb-6 pt-4 border-t border-dashed border-slate-200 dark:border-slate-700 first:border-0 first:pt-0">
      <span className="h-px w-8 bg-orange-300 dark:bg-orange-800" />
      <p className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
        {titulo}
      </p>
      <span className="h-px w-8 bg-orange-300 dark:bg-orange-800" />
    </div>
  );
}

export default function Projeto1Serie() {
  return (
    <div className="space-y-2">
      <div>
        <Divider titulo="Parte 1 • Hoje é dia de ir à feira" />
        <div>
          {parte1.map((cap, i) => (
            <ProjetoCapitulo key={cap.numero} theme={THEME} {...cap} isLast={i === parte1.length - 1} />
          ))}
        </div>
      </div>

      <div>
        <Divider titulo="Parte 2 • Diversão na feira" />
        <div>
          {parte2.map((cap, i) => (
            <ProjetoCapitulo key={cap.numero} theme={THEME} {...cap} isLast={i === parte2.length - 1} />
          ))}
        </div>
      </div>
    </div>
  );
}
