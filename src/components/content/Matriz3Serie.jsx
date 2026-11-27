import { FaCheckCircle } from "react-icons/fa";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ObjetoLabel from "@/components/content/ObjetoLabel";


const objetivosBNCC_parte1 = [
  {
    label: "Revisão do 2º ano",
    code: "",
    caps: [1, 2],
  },
  {
    label:
      "Leitura, escrita e comparação de números naturais (até a unidade de milhar)",
    habilidade:
      "Ler, escrever e comparar números naturais de até a ordem de unidade de milhar, estabelecendo relações entre os registros numéricos e em língua materna.",
    code: "EF03MA01",
    caps: [1, 2],
  },
  {
    label:
      "Composição e decomposição de números naturais e sistema de numeração decimal",
    habilidade:
      "Identificar características do sistema de numeração decimal, utilizando a composição e a decomposição de número natural de até quatro ordens.",
    code: "EF03MA02",
    caps: [1, 2],
  },
  {
    label: "Construção de fatos básicos da adição e da multiplicação",
    habilidade:
      "Construir e utilizar fatos básicos da adição e da multiplicação para o cálculo mental ou escrito.",
    code: "EF03MA03",
    caps: [1, 2],
  },
  {
    label:
      "Reta numérica e ordenação de números naturais",
    habilidade:
      "Estabelecer a relação entre números naturais e pontos da reta numérica para utilizá-la na ordenação dos números naturais e também na construção de fatos da adição e da subtração, relacionando-os com deslocamentos para a direita ou para a esquerda.",
    code: "EF03MA04",
    caps: [1, 2],
  },
  {
    label:
      "Procedimentos de cálculo mental e escrito de adição e subtração",
    habilidade:
      "Utilizar diferentes procedimentos de cálculo mental e escrito para resolver problemas significativos envolvendo adição e subtração com números naturais.",
    code: "EF03MA05",
    caps: [1, 2],
  },
  {
    label:
      "Problemas de adição e subtração",
    habilidade:
      "Resolver e elaborar problemas de adição e subtração com os significados de juntar, acrescentar, separar, retirar, comparar e completar quantidades, utilizando diferentes estratégias de cálculo, incluindo cálculo mental e estimativa.",
    code: "EF03MA06",
    caps: [1, 2],
  },
  {
    label:
      "Problemas de divisão: repartição equitativa e medida",
    habilidade:
      "Resolver e elaborar problemas de divisão de um número natural por outro (até 10), com resto zero e com resto diferente de zero, com os significados de repartição equitativa e de medida, por meio de estratégias e registros pessoais.",
    code: "EF03MA08",
    caps: [1, 2],
  },
  {
    label:
      "Ideia de igualdade e sentenças de adição e subtração",
    habilidade:
      "Compreender a ideia de igualdade para escrever diferentes sentenças de adições ou de subtrações de dois números naturais que resultem na mesma soma ou diferença.",
    code: "EF03MA11",
    caps: [1, 2],
  },
  {
    label:
      "Sistema monetário brasileiro: comparação e equivalência de valores",
    habilidade:
      "Resolver e elaborar problemas que envolvam a comparação e a equivalência de valores monetários do sistema brasileiro em situações de compra, venda e troca.",
    code: "EF03MA24",
    caps: [1, 2],
  },
  {
    label: "Problemas com dados em tabelas de dupla entrada e gráficos",
    habilidade:
      "Resolver problemas cujos dados estão apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas.",
    code: "EF03MA26",
    caps: [1, 2],
  },
  {
    label:
      "Leitura, interpretação e comparação de dados em tabelas e gráficos",
    habilidade:
      "Ler, interpretar e comparar dados apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas, envolvendo resultados de pesquisas significativas, utilizando termos como maior e menor frequência, apropriando-se desse tipo de linguagem para compreender aspectos da realidade sociocultural significativos.",
    code: "EF03MA27",
    caps: [1, 2],
  },
  {
    label:
      "Coleta, classificação e representação de dados de pesquisa",
    habilidade:
      "Realizar pesquisa envolvendo variáveis categóricas em um universo de até 50 elementos, organizar os dados coletados utilizando listas, tabelas simples ou de dupla entrada e representá-los em gráficos de colunas simples, com e sem uso de tecnologias digitais.",
    code: "EF03MA28",
    caps: [1, 2],
  },
  {
    label:
      "Oralidade: escuta atenta",
    habilidade:
      "Escutar, com atenção, falas de professores e colegas, formulando perguntas pertinentes ao tema e solicitando esclarecimentos sempre que necessário.",
    code: "EF15LP10",
    caps: [1, 2],
  },
  {
    label:
      "Oralidade: características da conversação espontânea",
    habilidade:
      "Reconhecer características da conversação espontânea presencial, respeitando os turnos de fala, selecionando e utilizando, durante a conversação, formas de tratamento adequadas, de acordo com a situação e a posição do interlocutor.",
    code: "EF15LP11",
    caps: [1, 2],
  },
  {
    label:
      "Oralidade: aspectos não linguísticos (paralinguísticos) da fala",
    habilidade:
      "Atribuir significado a aspectos não linguísticos (paralinguísticos) observados na fala, como direção do olhar, riso, gestos, movimentos da cabeça (de concordância ou discordância), expressão corporal, tom de voz.",
    code: "EF15LP12",
    caps: [1, 2],
  },
  {
    label:
      "Oralidade: gêneros do discurso oral",
    habilidade:
      "Identificar gêneros do discurso oral, utilizados em diferentes situações e contextos comunicativos, e suas características linguístico-expressivas e composicionais (conversação espontânea, conversação telefônica, entrevistas pessoais, entrevistas no rádio ou na TV, debate, noticiário de rádio e TV, narração de jogos esportivos no rádio e TV, aula, debate etc.).",
    code: "EF35LP10",
    caps: [1, 2],
  },
  {
    label:
      "Oralidade: exposição de trabalhos e pesquisas",
    habilidade:
      "Expor trabalhos ou pesquisas escolares, em sala de aula, com apoio em recursos multimodais (imagens, tabelas etc.), orientando-se por roteiro escrito, planejando o tempo de fala e adequando a linguagem à situação comunicativa.",
    code: "EF35LP20",
    caps: [1, 2],
  },
  {
    label: "Estratégia de leitura: localização de informações explícitas",
    habilidade:
      "Localizar informações explícitas em textos.",
    code: "EF15LP03",
    caps: [1, 2],
  },
  {
    label: "Estratégia de leitura: inferência de informações implícitas",
    habilidade:
      "Inferir informações implícitas nos textos lidos.",
    code: "EF35LP04",
    caps: [1, 2],
  },
  {
    label:
      "Leitura de textos publicitários: recursos de persuasão",
    habilidade:
      "Identificar e discutir o propósito do uso de recursos de persuasão (cores, imagens, escolha de palavras, jogo de palavras, tamanho de letras) em textos publicitários e de propaganda, como elementos de convencimento.",
    code: "EF03LP19",
    caps: [1, 2],
  },
  {
    label:
      "Produção de texto: resultados de observações e pesquisas",
    habilidade:
      "Planejar e produzir textos para apresentar resultados de observações e de pesquisas em fontes de informações, incluindo, quando pertinente, imagens, diagramas e gráficos ou tabelas simples, considerando a situação comunicativa e o tema/assunto do texto.",
    code: "EF03LP25",
    caps: [1, 2],
  },
  {
    label:
      "Texto dramático: funções e organização",
    habilidade:
      "Identificar funções do texto dramático (escrito para ser encenado) e sua organização por meio de diálogos entre personagens e marcadores das falas das personagens e de cena.",
    code: "EF35LP24",
    caps: [1, 2],
  },
  {
    label:
      "Histórias em quadrinhos e tirinhas: imagens, palavras e recursos gráficos",
    habilidade:
      "Construir o sentido de histórias em quadrinhos e tirinhas, relacionando imagens e palavras e interpretando recursos gráficos (tipos de balões, de letras, onomatopeias).",
    code: "EF15LP14",
    caps: [1, 2],
  },
];

const titulosCapitulos_parte1 = [
  "Capítulo 1: O que é o dinheiro?",
  "Capítulo 2: Ganhando dinheiro com doces",
];

const objetivosBNCC_parte2 = [
  {
    label: "Construção de fatos básicos da adição e da multiplicação",
    habilidade:
      "Construir e utilizar fatos básicos da adição e da multiplicação para o cálculo mental ou escrito.",
    code: "EF03MA03",
    caps: [3, 4, 5],
  },
  {
    label:
      "Reta numérica e ordenação de números naturais",
    habilidade:
      "Estabelecer a relação entre números naturais e pontos da reta numérica para utilizá-la na ordenação dos números naturais e também na construção de fatos da adição e da subtração, relacionando-os com deslocamentos para a direita ou para a esquerda.",
    code: "EF03MA04",
    caps: [3, 4, 5],
  },
  {
    label:
      "Procedimentos de cálculo mental e escrito de adição e subtração",
    habilidade:
      "Utilizar diferentes procedimentos de cálculo mental e escrito para resolver problemas significativos envolvendo adição e subtração com números naturais.",
    code: "EF03MA05",
    caps: [3, 4, 5],
  },
  {
    label:
      "Problemas de multiplicação: parcelas iguais e disposição retangular",
    habilidade:
      "Resolver e elaborar problemas de multiplicação (por 2, 3, 4, 5 e 10) com os significados de adição de parcelas iguais e elementos apresentados em disposição retangular, utilizando diferentes estratégias de cálculo e registros.",
    code: "EF03MA07",
    caps: [3, 4, 5],
  },
  {
    label:
      "Divisão exata: metade, terça, quarta, quinta e décima partes",
    habilidade:
      "Associar o quociente de uma divisão com resto zero de um número natural por 2, 3, 4, 5 e 10 às ideias de metade, terça, quarta, quinta e décima partes.",
    code: "EF03MA09",
    caps: [3, 4, 5],
  },
  {
    label:
      "Regularidades em sequências numéricas recursivas",
    habilidade:
      "Identificar regularidades em sequências ordenadas de números naturais, resultantes da realização de adições ou subtrações sucessivas, por um mesmo número, descrever uma regra de formação da sequência e determinar elementos faltantes ou seguintes.",
    code: "EF03MA10",
    caps: [3, 4, 5],
  },
  {
    label:
      "Sistema monetário brasileiro: comparação e equivalência de valores",
    habilidade:
      "Resolver e elaborar problemas que envolvam a comparação e a equivalência de valores monetários do sistema brasileiro em situações de compra, venda e troca.",
    code: "EF03MA24",
    caps: [3, 4, 5],
  },
  {
    label: "Problemas com dados em tabelas de dupla entrada e gráficos",
    habilidade:
      "Resolver problemas cujos dados estão apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas.",
    code: "EF03MA26",
    caps: [3, 4, 5],
  },
  {
    label:
      "Leitura, interpretação e comparação de dados em tabelas e gráficos",
    habilidade:
      "Ler, interpretar e comparar dados apresentados em tabelas de dupla entrada, gráficos de barras ou de colunas, envolvendo resultados de pesquisas significativas, utilizando termos como maior e menor frequência, apropriando-se desse tipo de linguagem para compreender aspectos da realidade sociocultural significativos.",
    code: "EF03MA27",
    caps: [3, 4, 5],
  },
  {
    label:
      "Coleta, classificação e representação de dados de pesquisa",
    habilidade:
      "Realizar pesquisa envolvendo variáveis categóricas em um universo de até 50 elementos, organizar os dados coletados utilizando listas, tabelas simples ou de dupla entrada e representá-los em gráficos de colunas simples, com e sem uso de tecnologias digitais.",
    code: "EF03MA28",
    caps: [3, 4, 5],
  },
  {
    label:
      "Produção de lixo e consumo consciente",
    habilidade:
      "Relacionar a produção de lixo doméstico ou da escola aos problemas causados pelo consumo excessivo e construir propostas para o consumo consciente, considerando a ampliação de hábitos de redução, reuso e reciclagem/descarte de materiais consumidos em casa, na escola e/ou no entorno.",
    code: "EF03GE08",
    caps: [3, 4, 5],
  },
  {
    label:
      "Usos dos recursos naturais e problemas ambientais",
    habilidade:
      "Investigar os usos dos recursos naturais, com destaque para os usos da água em atividades cotidianas (alimentação, higiene, cultivo de plantas etc.), e discutir os problemas ambientais provocados por esses usos.",
    code: "EF03GE09",
    caps: [3, 4, 5],
  },
  {
    label:
      "Impactos das atividades econômicas urbanas e rurais",
    habilidade:
      "Comparar impactos das atividades econômicas urbanas e rurais sobre o ambiente físico natural, assim como os riscos provenientes do uso de ferramentas e máquinas.",
    code: "EF03GE11",
    caps: [3, 4, 5],
  },
  {
    label:
      "Oralidade: escuta atenta",
    habilidade:
      "Escutar, com atenção, falas de professores e colegas, formulando perguntas pertinentes ao tema e solicitando esclarecimentos sempre que necessário.",
    code: "EF15LP10",
    caps: [3, 4, 5],
  },
  {
    label:
      "Oralidade: características da conversação espontânea",
    habilidade:
      "Reconhecer características da conversação espontânea presencial, respeitando os turnos de fala, selecionando e utilizando, durante a conversação, formas de tratamento adequadas, de acordo com a situação e a posição do interlocutor.",
    code: "EF15LP11",
    caps: [3, 4, 5],
  },
  {
    label:
      "Oralidade: aspectos não linguísticos (paralinguísticos) da fala",
    habilidade:
      "Atribuir significado a aspectos não linguísticos (paralinguísticos) observados na fala, como direção do olhar, riso, gestos, movimentos da cabeça (de concordância ou discordância), expressão corporal, tom de voz.",
    code: "EF15LP12",
    caps: [3, 4, 5],
  },
  {
    label:
      "Oralidade: gêneros do discurso oral",
    habilidade:
      "Identificar gêneros do discurso oral, utilizados em diferentes situações e contextos comunicativos, e suas características linguístico-expressivas e composicionais (conversação espontânea, conversação telefônica, entrevistas pessoais, entrevistas no rádio ou na TV, debate, noticiário de rádio e TV, narração de jogos esportivos no rádio e TV, aula, debate etc.).",
    code: "EF35LP10",
    caps: [3, 4, 5],
  },
  {
    label:
      "Oralidade: exposição de trabalhos e pesquisas",
    habilidade:
      "Expor trabalhos ou pesquisas escolares, em sala de aula, com apoio em recursos multimodais (imagens, tabelas etc.), orientando-se por roteiro escrito, planejando o tempo de fala e adequando a linguagem à situação comunicativa.",
    code: "EF35LP20",
    caps: [3, 4, 5],
  },
  {
    label: "Estratégia de leitura: localização de informações explícitas",
    habilidade:
      "Localizar informações explícitas em textos.",
    code: "EF15LP03",
    caps: [3, 4, 5],
  },
  {
    label: "Estratégia de leitura: inferência de informações implícitas",
    habilidade:
      "Inferir informações implícitas nos textos lidos.",
    code: "EF35LP04",
    caps: [3, 4, 5],
  },
  {
    label:
      "Leitura de textos publicitários: recursos de persuasão",
    habilidade:
      "Identificar e discutir o propósito do uso de recursos de persuasão (cores, imagens, escolha de palavras, jogo de palavras, tamanho de letras) em textos publicitários e de propaganda, como elementos de convencimento.",
    code: "EF03LP19",
    caps: [3, 4, 5],
  },
  {
    label:
      "Produção de texto: resultados de observações e pesquisas",
    habilidade:
      "Planejar e produzir textos para apresentar resultados de observações e de pesquisas em fontes de informações, incluindo, quando pertinente, imagens, diagramas e gráficos ou tabelas simples, considerando a situação comunicativa e o tema/assunto do texto.",
    code: "EF03LP25",
    caps: [3, 4, 5],
  },
  {
    label:
      "Texto dramático: funções e organização",
    habilidade:
      "Identificar funções do texto dramático (escrito para ser encenado) e sua organização por meio de diálogos entre personagens e marcadores das falas das personagens e de cena.",
    code: "EF35LP24",
    caps: [3, 4, 5],
  },
  {
    label:
      "Histórias em quadrinhos e tirinhas: imagens, palavras e recursos gráficos",
    habilidade:
      "Construir o sentido de histórias em quadrinhos e tirinhas, relacionando imagens e palavras e interpretando recursos gráficos (tipos de balões, de letras, onomatopeias).",
    code: "EF15LP14",
    caps: [3, 4, 5],
  },
];

const titulosCapitulos_parte2 = [
  "Capítulo 3: Gasto consciente",
  "Capítulo 4: Lugares seguros para guardar dinheiro",
  "Capítulo 5: Celebrando a conquista dos nossos objetivos",
];


function TabelaParte({ titulo, objetivos, capitulos, titulosCapitulos, offset }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-3 pt-4 border-t border-dashed border-slate-200 dark:border-slate-700 first:border-0 first:pt-0">
        <span className="h-px w-8 bg-blue-300 dark:bg-blue-800" />
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">
          {titulo}
        </p>
        <span className="h-px w-8 bg-blue-300 dark:bg-blue-800" />
      </div>

      <div className="overflow-auto rounded-xl border dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
        <table className="w-full text-left text-sm md:text-base">
          <thead className="bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold">
            <tr>
              <th className="p-3">Objeto de Conhecimento</th>
              {capitulos.map((n) => (
                <th key={n} className="p-3 text-center">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="cursor-help">Cap. {n}</span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>{titulosCapitulos[n - offset]}</p>
                    </TooltipContent>
                  </Tooltip>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {objetivos.map((obj, i) => (
              <tr key={i} className="hover:bg-blue-50/40 dark:hover:bg-blue-950/40 transition">
                <td className="p-3">
                  <ObjetoLabel obj={obj} />
                  {obj.code && (
                    <span className="text-blue-600 dark:text-blue-400 font-semibold ml-2">
                      ({obj.code})
                    </span>
                  )}
                </td>

                {capitulos.map((cap) => (
                  <td key={cap} className="p-3 text-center">
                    {obj.caps.includes(cap) && (
                      <FaCheckCircle className="text-green-500 mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Matriz3Serie() {
  return (
    <TooltipProvider>
      <div className="space-y-10">
        <TabelaParte
          titulo="Parte 1: Primeiros passos com o dinheiro"
          objetivos={objetivosBNCC_parte1}
          capitulos={[1, 2]}
          titulosCapitulos={titulosCapitulos_parte1}
          offset={1}
        />
        <TabelaParte
          titulo="Parte 2: Consumo consciente para alcançar objetivos"
          objetivos={objetivosBNCC_parte2}
          capitulos={[3, 4, 5]}
          titulosCapitulos={titulosCapitulos_parte2}
          offset={3}
        />
      </div>
    </TooltipProvider>
  );
}
