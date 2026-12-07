"use client";
import { useMarkViewedOnVisible } from '@/hooks/useMarkViewedOnVisible';
import React from 'react'
import Image from 'next/image'
import { titleFont } from '@/lib/fonts'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import { CalendarCheck, Compass, Layers, Users } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/autoplay'

const images = [
  { src: 'em.png', alt: 'Capas da coleção Educação Financeira para o Ensino Médio' },
  { src: 'ef1.png', alt: 'Capas dos volumes 1 a 5 de Educação Financeira para o Ensino Fundamental Anos Iniciais' },
  { src: 'ef2.png', alt: 'Capas da coleção Educação Financeira para o Ensino Fundamental Anos Finais' },
]

// Fatias consecutivas do gradiente azul -> verde da BEI: lidas em sequencia,
// os quatro cards formam uma unica rampa continua.
const cards = [
  {
    titulo: 'Amplia e Aprofunda Conteúdos',
    texto:
      'Desenvolvimento profissional com novas estratégias para o ensino da educação financeira de maneira significativa e envolvente',
    Icone: Layers,
    de: '#1d4ed8',
    para: '#0b6ea8',
    matiz: '#1d4ed8',
    matizEscura: '#60a5fa',
  },
  {
    titulo: 'Transformação da Sala de Aula',
    texto:
      'Contribuição para o fortalecimento das salas de aula e de toda a comunidade escolar',
    Icone: Users,
    de: '#0b6ea8',
    para: '#0d8a7a',
    matiz: '#0b6ea8',
    matizEscura: '#38bdf8',
  },
  {
    titulo: 'Formação Cidadã',
    texto:
      'Promove reflexões, hábitos e atitudes que conscientizam sobre a responsabilidade de lidar com os desafios do mundo financeiro de forma crítica e autônoma',
    Icone: Compass,
    de: '#0d8a7a',
    para: '#14a04c',
    matiz: '#0d8a7a',
    matizEscura: '#2dd4bf',
  },
  {
    titulo: 'Integração ao Cotidiano Escolar',
    texto:
      'Espera-se que o educador se sinta ainda mais preparado para integrar a educação financeira no cotidiano escolar',
    Icone: CalendarCheck,
    de: '#14a04c',
    para: '#22c55e',
    matiz: '#14a04c',
    matizEscura: '#4ade80',
  },
]

const Modulo2Intro = () => {
  const ref = useMarkViewedOnVisible("modulo-2-intro");

  return (
    <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl mx-auto max-w-5xl">

      {/* === TÍTULO + PARÁGRAFO + IMAGEM === */}
      <div ref={ref} id="modulo-2-intro" className="scroll-mt-20 space-y-6 w-full">
        <h2 className={`${titleFont.className} text-4xl font-bold text-center bg-gradient-to-r from-blue-700 to-green-700 bg-clip-text text-transparent dark:bg-none dark:text-white`}>
          Apresentação do Curso
        </h2>

        <p className="text-slate-700 dark:text-slate-200 text-lg leading-relaxed">
          Dando sequência à formação sobre a coleção{" "}
          <strong>Aprendendo a Lidar com Dinheiro</strong>, o{" "}
          <strong>Módulo 2</strong> aprofunda o planejamento de aulas e
          projetos. Esta formação integra as ações de acompanhamento pedagógico
          da <strong>BEĨ Educação</strong>, voltada aos educadores que trabalham
          a educação financeira a partir do material em suas turmas, no formato{" "}
          <strong>autoinstrucional</strong>.
        </p>

        {/* Carrossel de imagens */}
        <div className="relative w-full h-[50vh] overflow-hidden rounded-xl shadow-lg">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            slidesPerView={1}
            className="w-full h-full"
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx} className="relative h-full">
                <Image
                  src={`/${img.src}`}
                  alt={img.alt}
                  fill
                  sizes="100vw"
                  quality={90}
                  className="object-cover object-center"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>


      {/* === CARDS DE CONTEÚDO === */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 py-10">
        {cards.map(({ titulo, texto, Icone, de, para, matiz, matizEscura }) => (
          <article
            key={titulo}
            style={{ '--matiz': matiz, '--matiz-escura': matizEscura }}
            className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md dark:border-slate-700 dark:bg-slate-800/60"
          >
            <div
              aria-hidden="true"
              className="h-1.5 w-full shrink-0"
              style={{ backgroundImage: `linear-gradient(90deg, ${de}, ${para})` }}
            />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <Icone
                aria-hidden="true"
                strokeWidth={1.75}
                className="h-7 w-7 text-[var(--matiz)] dark:text-[var(--matiz-escura)]"
              />
              <h3
                className={`${titleFont.className} text-lg font-bold leading-snug text-slate-900 dark:text-white`}
              >
                {titulo}
              </h3>
              <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {texto}
              </p>
            </div>
          </article>
        ))}
      </section>


      {/* === VÍDEO === */}
      <section>
        <h3 className="text-4xl font-bold text-slate-600 dark:text-white text-center pb-8">
          Vídeo de Apresentação
        </h3>

        <div className="relative w-full pb-[56.25%] h-0 rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="https://www.youtube.com/embed/5jpg68knJ0o"
            title="Apresentação Módulo 2"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </div>
  )
}

export default Modulo2Intro
