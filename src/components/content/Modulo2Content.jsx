'use client'
import { useMarkViewedOnVisible } from '@/hooks/useMarkViewedOnVisible';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

// Subtitulo de secao dentro de um passo: "A. Habilidades:"
const SUBTITULO = /^([A-Z])\.\s+(.+?):\s*$/

// Realce de palavra-chave marcada com **asteriscos** no texto do passo.
function comDestaques(texto) {
  return texto.split(/(\*\*[^*]+\*\*)/g).map((parte, i) =>
    parte.startsWith("**") && parte.endsWith("**") ? (
      <strong key={i} className="font-semibold text-slate-900 dark:text-white">
        {parte.slice(2, -2)}
      </strong>
    ) : (
      parte
    )
  )
}

function ConteudoPasso({ texto }) {
  if (typeof texto !== "string") return texto

  return (
    <div className="space-y-4">
      {texto
        .trim()
        .split(/\n{2,}/)
        .map((bloco, i) => {
          const sub = bloco.trim().match(SUBTITULO)
          if (sub) {
            return (
              <h4
                key={i}
                className="flex items-center gap-2 pt-1 font-bold text-blue-700 dark:text-blue-300"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-100 text-sm dark:bg-blue-900/60">
                  {sub[1]}
                </span>
                {sub[2]}
              </h4>
            )
          }
          return (
            <p key={i} className="whitespace-pre-line">
              {comDestaques(bloco)}
            </p>
          )
        })}
    </div>
  )
}

const passos = [
  {
    title: "Passo 1: Turma",
    content: `Especificar a que **turma** será aplicado este roteiro.`,
  },
  {
    title: "Passo 2: Duração do projeto",
    content: `**Quantas aulas** vai durar o projeto?`,
  },
  {
    title: "Passo 3: Tema",
    content: `O tema deve ser, de preferência, **escolhido junto com a turma**.`,
  },
  {
    title: "Passo 4: Perfil da turma",
    content: (
      <>
        Sugerimos a aplicação das ferramentas apresentadas no Site 1 em{" "}
        <a
          href="https://www.educacaofinanceiram1.beieducacaopedagogico.com/material/#mat-3"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-200 transition-colors duration-200"
        >
          "Como iniciar a aplicação do programa"
        </a>
        .
      </>
    ),
  },
  {
    title: "Passo 5: Fator de mobilização",
    content: `Um **desafio proposto aos estudantes** a partir do que foi levantado no diagnóstico do educador, com base no que motiva e desperta o interesse da turma. Esse desafio pode ser, por exemplo, algo a ser construído (uma maquete, um livro ou uma horta), uma habilidade a ser desenvolvida (aprender a aplicar os primeiros socorros, jogar xadrez ou ler em público), uma apresentação a ser organizada (uma peça de teatro, uma dança, um experimento científico ou um truque de mágica) ou um evento a ser planejado e organizado pelos estudantes (uma exposição artística, um seminário, uma festa, um passeio ou um torneio esportivo). Enfim, é aquilo que a turma pode **colocar em prática** a partir do conhecimento teórico adquirido.`,
  },
  {
    title: "Passo 6: Habilidades específicas da BNCC",
    content: `
Que habilidades trabalhar? Para cada uma delas, o educador deve definir os **conteúdos conceituais, procedimentais e atitudinais**.

A. Conteúdos conceituais:

São conteúdos que dizem respeito ao **“saber conhecer”**. Estão relacionados aos conceitos que se quer trabalhar.

➡ Quais conceitos os estudantes precisam saber? Exemplo: compreender o conceito de Economia.

B. Conteúdos procedimentais:

São aqueles que envolvem o **“saber fazer”**, ou seja, a realização de ações e de exercícios de reflexão sobre a própria atividade e sua aplicação em diferentes contextos. Tornam claro o caráter significativo do que é ensinado e sua aplicação no dia a dia.

➡ Que procedimentos os estudantes precisam saber? Exemplos: aplicar a Matemática nos trabalhos que foram propostos pelo professor; aplicar a Matemática em situações-problema; calcular uma grandeza proporcional a outra por meio de regra de três; resolver uma equação; construir um gráfico.

C. Conteúdos atitudinais:

Estão ligados ao **“saber ser”**. A formação e a mudança de atitudes podem acontecer em três dimensões:
i. cognitiva – conhecimentos e crenças;
ii. afetiva – sentimentos e preferências;
iii. de conduta – ações manifestas e declaração de intenções.

➡ Que atitudes os estudantes precisam observar ao longo do projeto? Em quais delas esperam-se mudanças? Exemplos: compreender e respeitar as opiniões dos colegas em um projeto colaborativo; tomar decisões dentro do projeto que está sendo desenvolvido; ter responsabilidade com a atribuição que assumiu dentro do grupo de trabalho.
`,
  },
  {
    title: "Passo 7: Atividades",
    content: `
Escolher as atividades a serem desenvolvidas em cada aula para trabalhar os conteúdos previstos e alcançar os objetivos desejados, descrevendo as estratégias para as aulas.

A. Habilidades:

Que habilidades o educador vai trabalhar, definidas como importantes por meio do perfil da turma.

B. Conteúdos:

Qual conteúdo utilizará e como se dará o desenvolvimento das habilidades listadas. O arranjo deve concatenar as habilidades com os conteúdos e atividades que o educador propôs aos estudantes desenvolver.

C. Plano de atividades:

Montar um plano de atividades, detalhando a primeira parte:
➡ como apresentar o seu projeto para a turma;
➡ como eles podem desenvolver o fator de mobilização que o educador solicitou;
➡ como podem se organizar.

As partes posteriores serão detalhadas à medida que forem definidas, a depender das decisões tomadas junto com os estudantes.

**Dica:** certifique-se de considerar as habilidades e competências, bem como os interesses, conhecimentos e práticas dos estudantes quanto aos assuntos abordados, para saber como ampliar o conhecimento dos conteúdos desenvolvidos. Isso ajuda a propor atividades estimulantes e motivadoras. Em geral, uma atividade é estimulante e motivadora quando propõe desafios passíveis de serem superados. As atividades devem ser planejadas de maneira que uma ocorra após a outra, dando sentido à sequência estabelecida a fim de atingir cada objetivo estabelecido.
`,
  },
  {
    title: "Passo 8: Avaliação de percurso e de resultados",
    content: `É importante que, para cada atividade ou bloco de atividades, o educador programe e dedique um tempo específico para conferir se está atingindo os objetivos do projeto. Um bom plano de avaliação contém **indicadores ou evidências de aprendizagem** de acordo com cada objetivo elencado (o que se pretende que os estudantes demonstrem ou façam para comprovar seu progresso no alcance das metas estabelecidas?), **formas de verificação** (podem ser usadas vários instrumentos, como apresentações, seminários, peças de teatro, pesquisas, debate, prova escrita, autoavaliação etc.) e um **momento de verificação**, ou seja, de observação durante a atividade ou ao fim de um conjunto de atividades.`,
  },
  {
    title: "Passo 9: Apresentação aos estudantes e finalização",
    content: `Com o projeto estruturado, o educador deve **apresentá-lo à turma**. Nesse momento, ele pode ser ajustado e finalizado com a ajuda dos **estudantes**, para que o educador, em seguida, dê início às atividades, conforme planejado.`,
  },
  {
    title: "Passo 10: Culminância para celebração e apresentação dos resultados",
    content: `O educador deve marcar, junto com os estudantes e com a gestão da escola, uma **data para apresentar os resultados** do projeto para o público a ser escolhido: outros professores, outras turmas, a comunidade do bairro, entre outros.`,
  },
]

export default function Modulo2Content() {

  const ref = useMarkViewedOnVisible('modulo-2-ppda');

  return (
    <section ref={ref} id="modulo-2-ppda" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <Card className="w-full bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-blue-100 dark:border-slate-700">
          <CardHeader>
            <CardTitle className="text-2xl sm:text-3xl font-bold text-slate-700 dark:text-white text-center">
              Como elaborar um roteiro de projeto
            </CardTitle>
            <p className="text-slate-700 dark:text-slate-200 text-base md:text-lg leading-relaxed max-w-3xl mx-auto text-center pt-4">
              Segue um passo a passo que pode ajudar na elaboração de projetos.
              Esses passos são adaptáveis e, à medida que você realizar os
              projetos, vai se acostumar e entender quais passos precisam de
              mais ou menos atenção.
            </p>
          </CardHeader>
          <CardContent className="py-6">
            <div className="space-y-4 text-base">
            <Accordion type="multiple">
                {passos.map((passo, i) => (
                <AccordionItem
                    value={`item-${i}`}
                    key={i}
                    className="border border-blue-100 dark:border-slate-700 rounded-lg"
                >
                    <AccordionTrigger className="text-left font-semibold text-slate-800 dark:text-slate-200 text-lg px-4 py-3 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-md">
                    {passo.title}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 py-4 text-slate-700 dark:text-slate-300 leading-relaxed text-[1rem]">
                    <ConteudoPasso texto={passo.content} />
                    </AccordionContent>
                </AccordionItem>
                ))}
            </Accordion>
            </div>
          </CardContent>
        </Card>

       
      </motion.div>
    </section>
  )
}
