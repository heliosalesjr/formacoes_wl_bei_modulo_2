"use client";
import { useState } from "react";
import { useMarkViewedOnVisible } from "@/hooks/useMarkViewedOnVisible";
import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

const MatrizIntro = () => {

  const ref = useMarkViewedOnVisible("matriz-intro");

  const [mostrarImagem, setMostrarImagem] = useState(false);

  return (
    <div
      ref={ref}
      id="matriz-intro"
      className="scroll-mt-20 rounded-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 p-8 shadow-2xl border border-slate-100 dark:border-slate-700"
    >
      <div className="flex items-center justify-center gap-3 mb-8">

        <h2 className="text-2xl md:text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent dark:bg-none dark:text-white">
          Quadro Geral
        </h2>

      </div>

      <div className="text-slate-700 dark:text-slate-200 space-y-5 text-lg leading-relaxed">
        <p>
          No quadro geral a seguir encontram-se os Objetos de Conhecimento
          abordados pelo <strong>Livro do Estudante</strong> de cada ano,
          relacionados às habilidades da <strong>BNCC</strong> que
          desenvolvem — de Matemática e, em alguns anos, também de Língua
          Portuguesa e Geografia. As tabelas se referem a essa correspondência
          com a BNCC.
        </p>
        <p>
          Nas tabelas de cada ano, as colunas seguem a divisão adotada pelo
          próprio livro: <strong>capítulos</strong> do 1º ao 5º ano,{" "}
          <strong>partes</strong> do 6º ao 8º ano e <strong>etapas</strong> no
          9º ano. Passe o cursor sobre o nome da coluna para ver o título
          correspondente e sobre o Objeto de Conhecimento, do 1º ao 3º ano,
          para ler o texto completo da habilidade.
        </p>
        <p>
          A <strong>BNCC</strong> define dez competências a serem trabalhadas e
          desenvolvidas ao longo da Educação Básica. Cada uma delas engloba
          objetivos e habilidades que devem ser estimuladas no estudante. São
          elas:
        </p>
        <ol className="list-decimal list-inside space-y-1 pl-4">
          <li>
            <strong>Conhecimento</strong>
          </li>
          <li>
            <strong>Pensamento científico, crítico e criativo</strong>
          </li>
          <li>
            <strong>Repertório cultural</strong>
          </li>
          <li>
            <strong>Comunicação</strong>
          </li>
          <li>
            <strong>Cultura digital</strong>
          </li>
          <li>
            <strong>Trabalho e projeto de vida</strong>
          </li>
          <li>
            <strong>Argumentação</strong>
          </li>
          <li>
            <strong>Autoconhecimento e autocuidado</strong>
          </li>
          <li>
            <strong>Empatia e cooperação</strong>
          </li>
          <li>
            <strong>Responsabilidade e cidadania</strong>
          </li>
        </ol>

        <div className="flex flex-col items-center space-y-6">
          {/* Imagem principal */}
          <div className="flex justify-center">
            <Image
              src="/matriz_habilidades.png"
              alt="Diagrama circular reunindo as dez Competências Gerais da BNCC, listadas acima"
              width={800}
              height={800}
              className="max-w-full max-h-full object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Box de destaque com chamada */}
          <div
            onClick={() => setMostrarImagem(!mostrarImagem)}
            className="cursor-pointer w-full max-w-3xl p-6 text-center rounded-xl shadow-md border border-blue-200 dark:border-blue-800 bg-gradient-to-r from-blue-100 to-blue-50 dark:from-blue-950 dark:to-blue-900 hover:from-blue-200 hover:to-blue-100 dark:hover:from-blue-900 dark:hover:to-blue-800 transition duration-300"
          >
            <p className="text-lg font-semibold text-blue-800 dark:text-blue-200">
              Ver infográfico das Competências Gerais
            </p>
          </div>

          {/* Imagem com zoom que aparece ao clicar */}
          {mostrarImagem && (
            <div className="flex justify-center max-w-3xl w-full">
              <Zoom>
                <Image
                  src="/competencias_gerais.jpeg"
                  alt="Infográfico As Competências Gerais da BNCC: as dez competências numeradas em torno de um círculo — 1. Conhecimento; 2. Pensamento científico, crítico e criativo; 3. Senso estético e repertório cultural; 4. Comunicação; 5. Cultura digital; 6. Autogestão; 7. Argumentação; 8. Autoconhecimento e autocuidado; 9. Empatia e cooperação; 10. Autonomia. Cada uma acompanha uma descrição e um complemento iniciado por 'para'."
                  width={1413}
                  height={875}
                  sizes="(max-width: 800px) 100vw, 800px"
                  style={{
                    maxWidth: "800px",
                    width: "100%",
                    height: "auto",
                    borderRadius: "0.5rem",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    cursor: "zoom-in",
                  }}
                />
              </Zoom>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MatrizIntro;
