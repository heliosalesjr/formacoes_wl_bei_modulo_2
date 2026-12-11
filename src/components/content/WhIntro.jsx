"use client";
import { useMarkViewedOnVisible } from "@/hooks/useMarkViewedOnVisible";
import Image from "next/image";  // Importa o componente Image
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const WhIntro = () => {
  const ref = useMarkViewedOnVisible("ferramentas-5w2h");

  return (
    <div
      ref={ref}
      id="ferramentas-5w2h"
      className="scroll-mt-20 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-8 shadow-2xl border border-slate-100 dark:border-slate-700"
    >
      <div className="flex items-center justify-center gap-3 mb-8">

        <h2 className="text-2xl sm:text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent dark:bg-none dark:text-white">
          Ferramenta 5W2H: um modelo de plano de ação de atividades
        </h2>

      </div>

      {/* Imagem centralizada */}
      <div className="flex justify-center mb-8">
        <Image
          src="/5w2h_new.png"
          alt="Diagrama circular da ferramenta 5W2H, com sete perguntas em torno do centro: O quê? (What), Por quê? (Why), Onde? (Where), Quando? (When), Quem? (Who), Como? (How) e Quanto custa? (How much)"
          width={1670}
          height={942}
          className="h-auto w-full max-w-2xl rounded-lg shadow-lg"
          priority={true}
        />
      </div>

      <div className="text-slate-700 dark:text-slate-200 space-y-5 text-lg leading-relaxed">
        <p>
          Se as metas <strong>SMART</strong> ajudam o estudante a dizer o que ele quer,
          a ferramenta <strong>5W2H</strong> mostra como ele vai chegar lá.
          Trata-se de um modelo simples que pode ser aplicado a projetos escolares,
          metas pessoais, trabalhos em grupo e até mesmo à gestão de uma pequena
          feira ou campanha financeira entre os colegas.
        </p>
        <p>
          O nome vem de sete perguntas-chave, cinco começando com “W” e duas com “H” (em inglês).
          Essas perguntas orientam o planejamento de qualquer atividade. Vamos ver como funciona cada uma delas:
        </p>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="what">
            <AccordionTrigger className="text-left dark:text-slate-200">
              What? – O que será feito?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              É a definição da ação. O foco deve ser direto.<br /><br />
              <strong>Exemplo:</strong> “Juntar R$ 80 para comprar uma mochila nova.”<br /><br />
              Aqui é importante evitar respostas amplas como “quero economizar”.
              Ajude os estudantes a escreverem o ‘o quê’ de forma objetiva.<br /><br />
              <strong>Num projeto da turma:</strong> “Montar um minimercado com produtos feitos pela turma.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="why">
            <AccordionTrigger className="text-left dark:text-slate-200">
              Why? – Por que será feito?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Essa pergunta ativa o sentido.<br /><br />
              <strong>Exemplo:</strong> “Porque minha mochila está rasgada e preciso de uma nova para o próximo semestre.”<br /><br />
              Essa etapa é fundamental para fortalecer a motivação e o engajamento,
              conectando o plano com necessidades reais.<br /><br />
              <strong>Num projeto da turma:</strong> “Para pagar a entrada do passeio de fim de ano
              para todo mundo.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="where">
            <AccordionTrigger className="text-left dark:text-slate-200">
              Where? – Onde será feito?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Indica o local de execução ou o contexto.<br /><br />
              <strong>Exemplo:</strong> “Vou guardar o dinheiro em casa, dentro de uma caixinha que ninguém mexe.”<br /><br />
              Trabalha a noção de organização e segurança no uso do dinheiro.<br /><br />
              <strong>Num projeto da turma:</strong> “No pátio, no recreio, com autorização da
              coordenação. O dinheiro fica guardado com o educador.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="when">
            <AccordionTrigger className="text-left dark:text-slate-200">
              When? – Quando será feito?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Trata do tempo de execução.<br /><br />
              <strong>Exemplo:</strong> “Vou guardar R$ 10 por semana, começando hoje e terminando em oito semanas.”<br /><br />
              Aqui os estudantes aprendem a dividir metas em pequenas etapas.<br /><br />
              <strong>Num projeto da turma:</strong> “Produção nas três semanas anteriores e venda
              na última sexta-feira do mês.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="who">
            <AccordionTrigger className="text-left dark:text-slate-200">
              Who? – Quem vai fazer?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Define o(s) responsável(is).<br /><br />
              <strong>Exemplo:</strong> “Eu sou o responsável por guardar o dinheiro, mas alguém da minha família vai me ajudar a separar o valor toda semana.”<br /><br />
              Uma boa oportunidade para reforçar autonomia e diálogo familiar.<br /><br />
              <strong>Num projeto da turma:</strong> “Cada grupo cuida de uma parte: produção,
              preços, divulgação e caixa. O educador acompanha.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="how">
            <AccordionTrigger className="text-left dark:text-slate-200">
              How? – Como será feito?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Aponta a estratégia e os meios.<br /><br />
              <strong>Exemplo:</strong> “Vou guardar parte do dinheiro que eu ganhar e deixar de comprar doces durante esse tempo.”<br /><br />
              Trabalha planejamento e renúncia consciente.<br /><br />
              <strong>Num projeto da turma:</strong> “Os grupos fazem os produtos em sala,
              combinam os preços juntos e anotam cada venda numa planilha.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="how-much">
            <AccordionTrigger className="text-left dark:text-slate-200">
              How much? – Quanto vai custar?
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Refere-se ao custo total ou ao esforço necessário.<br /><br />
              <strong>Exemplo:</strong> “A mochila custa R$ 80. Já tenho R$ 20, preciso guardar mais R$ 60.”<br /><br />
              <strong>Num projeto da turma:</strong> “O material custa R$ 60. A meta é vender
              R$ 300, devolver os R$ 60 e usar o resto no passeio.”
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default WhIntro;
