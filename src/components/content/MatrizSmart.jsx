"use client";
import { useMarkViewedOnVisible } from "@/hooks/useMarkViewedOnVisible";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const MatrizSmart = () => {
  const ref = useMarkViewedOnVisible("modulo-2-smart");

  return (
    <div
      ref={ref}
      id="modulo-2-smart"
      className="scroll-mt-20 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-8 shadow-2xl border border-slate-100 dark:border-slate-700"
    >
      <div className="flex justify-center mb-6">
        <Image
          src="/smart_logo.png"
          alt="As letras S, M, A, R e T, cada uma em um bloco de cor diferente"
          width={1549}
          height={224}
          className="h-auto w-full max-w-xl"
        />
      </div>

      <div className="flex items-center justify-center gap-3 mb-8">

        <h2 className="text-2xl sm:text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent dark:bg-none dark:text-white">
          Metas SMART: um modelo para aperfeiçoar suas metas
        </h2>

      </div>

      <div className="text-slate-700 dark:text-slate-200 space-y-5 text-lg leading-relaxed">
        <p>
          Trabalhar metas com os estudantes vai muito além de propor que eles
          “pensem no futuro” ou “economizem dinheiro”. Metas vagas geram
          frustração. Já as metas bem definidas ajudam a desenvolver senso de
          direção, responsabilidade e autonomia. Por isso, dentro do programa{" "}
          <strong>Aprendendo a Lidar com Dinheiro</strong>, apresentamos as metas SMART como uma metodologia prática para ensinar os
          estudantes a formularem metas mais conscientes e realizáveis.
        </p>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-left dark:text-slate-200">
              S – Specific (Específica)
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              A meta precisa dizer exatamente o que o estudante quer. Evitamos
              generalizações como “guardar dinheiro” ou “ficar rico”.<br /><br />
              <strong>Exemplo em sala:</strong> Peça aos estudantes que transformem a
              frase “quero comprar um celular” em algo mais específico, como
              “quero comprar um celular usado, com boa câmera, que custa até R$
              800”.<br /><br />
              <strong>Num projeto da turma:</strong> “Fazer um minimercado”
              vira “montar um minimercado na sala, com produtos feitos pela
              turma, para pagar a entrada do passeio de fim de ano”.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-left dark:text-slate-200">
              M – Measurable (Mensurável)
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              A meta precisa poder ser medida. É importante saber se o estudante
              está se aproximando ou se afastando do objetivo.<br /><br />
              <strong>Exemplo:</strong> Se a meta for juntar R$ 100 em dois meses,
              os estudantes podem anotar semanalmente quanto conseguiram guardar e
              quanto ainda falta.<br /><br />
              <strong>Num projeto da turma:</strong> “Vender 60 itens e
              arrecadar R$ 300. Toda sexta a turma confere no cartaz quanto já
              vendeu e quanto falta.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-left dark:text-slate-200">
              A – Achievable (Atingível)
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              A meta deve ser possível dentro da realidade de cada estudante. A ideia
              é desafiar, mas não desmotivar.<br /><br />
              <strong>Dica pedagógica:</strong> Aqui é importante ouvir os
              estudantes e conhecer a realidade de cada um: de onde pode vir o
              dinheiro e quanto tempo dá para esperar. Faça essa conversa sem
              pedir valores, para ninguém se sentir exposto. Uma boa pergunta
              seria: “Com o que você já tem hoje, essa meta é possível?”<br /><br />
              <strong>Num projeto da turma:</strong> “Com o material que temos
              e o tempo das aulas, dá para produzir 60 itens em três semanas?”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-left dark:text-slate-200">
              R – Relevant (Relevante)
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              A meta precisa ter sentido. Se não for importante para o estudante, ele
              dificilmente manterá o esforço.<br /><br />
              <strong>Exemplo:</strong> “Quero juntar R$ 50 para comprar tinta e
              pincéis, porque gosto de desenhar e quero melhorar meus
              trabalhos.”<br /><br />
              Trabalhar esse aspecto é também trabalhar autoestima e identidade.<br /><br />
              <strong>Num projeto da turma:</strong> “O dinheiro paga o passeio
              da turma toda, e cada grupo escolheu o produto que vai fazer.”
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger className="text-left dark:text-slate-200">
              T – Time-based (Temporal)
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-slate-700 dark:text-slate-300">
              Toda meta precisa de prazo. Um prazo razoável ajuda o estudante a
              organizar os passos.<br /><br />
              <strong>Exemplo:</strong> “Quero juntar R$ 150 até o final do
              trimestre para comprar um tênis novo.”<br /><br />
              <strong>Num projeto da turma:</strong> “A venda é na última
              sexta-feira do mês, e a produção começa três semanas antes.”
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
};

export default MatrizSmart;
