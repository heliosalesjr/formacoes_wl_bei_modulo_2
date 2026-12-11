import ProjetoCapitulo from "@/components/content/ProjetoCapitulo";

const THEME = "cyan";

const parte1 = [
  {
    numero: 1,
    titulo: "Pesquisa de preços",
    meta: "Capítulo 2 – Planejando o cardápio da festa!  •  pesquisa em dois mercados + 20 a 30 minutos em sala (tempo sugerido)",
    descricao: [
      "O projeto convida os estudantes a iniciarem a organização de uma festa de aniversário da turma. Eles precisam realizar uma pesquisa de preços em dois mercados diferentes, registrando os estabelecimentos visitados, as marcas e os valores dos produtos indicados no Livro do Estudante.",
      "Depois, a turma compartilha as descobertas e compara os preços encontrados. A atividade mostra como esse hábito ajuda a tomar decisões de compra mais conscientes e econômicas. Os registros passam a integrar o portfólio do projeto e poderão ser consultados nas próximas etapas do planejamento da festa.",
    ],
    pagina: "Educador, páginas 47 a 49 • Estudante, páginas 26 e 27",
  },
  {
    numero: 2,
    titulo: "Embalagem grande ou pequena?",
    meta: "Capítulo 3 – Os custos da festa  •  pesquisa no mercado + 15 a 20 minutos em sala",
    descricao: [
      "Os estudantes devem visitar um mercado para comparar preços e tamanhos de embalagens do mesmo produto, observando se compensa mais comprar a versão grande ou a pequena. Eles anotam marca, peso ou volume e preço de achocolatado e refrigerantes, comparando produtos da mesma marca sempre que possível.",
      "Em sala, utilizam os dados coletados para calcular quanto custaria comprar várias embalagens pequenas e comparar esse valor com o de uma embalagem maior. A conversa ajuda a perceber que o menor preço na etiqueta nem sempre representa a opção mais econômica: também é necessário considerar a quantidade de produto.",
    ],
    pagina: "Educador, páginas 64 e 65 • Estudante, páginas 42 e 43",
    foto: "/piggyb.webp",
    fotoAlt: "Três cofres de porquinho cor-de-rosa de tamanhos diferentes, lado a lado, com moedas sobre a mesa",
  },
  {
    numero: 3,
    titulo: "Dividindo com os amigos",
    meta: "Capítulo 4 – Recebendo os meus presentes de aniversário  •  55 a 60 minutos",
    descricao: [
      "Nesta etapa do projeto da festa, os estudantes aprendem a planejar a quantidade de comida e bebida necessária para todos os participantes. Eles escolhem um salgado, um doce e uma bebida e registram no quadro. Depois, definem a quantidade por estudante e multiplicam pelo número de participantes, calculando o total necessário de cada item.",
      "Com essas informações, a turma organiza a lista de ingredientes e suas quantidades. O educador acompanha os cálculos e incentiva os estudantes a explicar suas escolhas, relacionando o planejamento à preocupação de atender todos os convidados e evitar compras em excesso.",
    ],
    pagina: "Educador, páginas 70 e 71 • Estudante, páginas 48 e 49",
  },
  {
    numero: 4,
    titulo: "O orçamento da festa",
    meta: "Capítulo 4 – Recebendo os meus presentes de aniversário  •  25 minutos de organização, mais a pesquisa de preços e a discussão dos orçamentos",
    descricao: [
      "A turma define, junto com o educador, um valor total de orçamento para a festa. Em grupos, escolhem comidas, bebidas, ingredientes e quantidades, pesquisam preços e montam suas tabelas de orçamento, cuidando para não ultrapassar o limite. Depois, apresentam e decidem se combinam ideias ou votam em um único orçamento coletivo.",
      "Durante a comparação das propostas, os estudantes discutem quais escolhas atendem melhor à turma e quais ajustes seriam necessários para respeitar o valor combinado. As tabelas podem ser preenchidas em papel ou em uma planilha digital, permitindo acompanhar os gastos e revisar o planejamento antes de fazer as compras.",
    ],
    pagina: "Educador, páginas 80 a 82 • Estudante, páginas 56 e 57",
  },
];

const parte2 = [
  {
    numero: 5,
    titulo: "Criando minha própria loja",
    meta: "Capítulo 5 – Como é ser dona de uma loja de brinquedos  •  produção do cartaz + 15 minutos de troca de ideias",
    descricao: [
      "Os estudantes imaginam que possuem sua própria loja, escolhem o que gostariam de vender e criam um cartaz ilustrando sua loja e produtos. Depois, conversam com colegas sobre outras ideias de negócio, anotam cinco sugestões e circulam a que mais chamou sua atenção.",
      "Ao compartilhar as propostas, a turma conhece diferentes interesses e possibilidades de negócio. O educador incentiva os estudantes a explicar suas escolhas e a escutar as ideias dos colegas, ampliando o repertório da classe e estimulando a criatividade e a visão empreendedora.",
    ],
    pagina: "Educador, página 102 • Estudante, página 75",
  },
  {
    numero: 6,
    titulo: "Exposição das propagandas",
    meta: "Capítulo 6 – Aprendendo a fazer uma propaganda  •  tempo variável, conforme o planejamento, a montagem e a visitação",
    descricao: [
      "Após produzirem diversas propagandas ao longo do ano, os estudantes organizam uma exposição com as peças criadas. Definem data, local e forma de organização, que pode seguir temas, ordem cronológica ou outro critério escolhido pela turma. Depois, criam um cartaz de divulgação e o espalham pela escola, convidando a comunidade.",
      "No dia da exposição, os estudantes ajudam a montar o espaço e podem se dividir para receber os visitantes e apresentar os trabalhos. Fotografias e outros registros documentam o evento. Ao final, a turma conversa sobre o que funcionou bem, o que poderia melhorar e como suas mensagens foram recebidas pelo público.",
    ],
    pagina: "Educador, páginas 119 a 121 • Estudante, páginas 90 e 91",
  },
];

function Divider({ titulo }) {
  return (
    <div className="flex items-center justify-center gap-3 pb-6 pt-4 border-t border-dashed border-slate-200 dark:border-slate-700 first:border-0 first:pt-0">
      <span className="h-px w-8 bg-cyan-300 dark:bg-cyan-800" />
      <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">{titulo}</p>
      <span className="h-px w-8 bg-cyan-300 dark:bg-cyan-800" />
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

export default function Projeto5Ano() {
  return (
    <div className="space-y-2">
      <Grupo titulo="Parte 1 • Uma festa de aniversário" itens={parte1} />
      <Grupo titulo="Parte 2 • Na loja de brinquedos" itens={parte2} />
    </div>
  );
}
