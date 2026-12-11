'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { useMarkViewedOnVisible } from '@/hooks/useMarkViewedOnVisible';
import { FaPlus, FaArrowLeft } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'

const Modulo2Situacao = () => {

  const ref = useMarkViewedOnVisible('modulo-2-roteiro');

  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      ref={ref} 
      id="modulo-2-roteiro"
      layout
      className="scroll-mt-20 relative w-full h-[52vh] min-h-[22rem] rounded-2xl overflow-hidden shadow-2xl"
      transition={{ duration: 1.2 }}
    >
      {/* Imagem e camada escura */}
      <AnimatePresence>
        {!expanded && (
          <>
            <motion.div
              className="absolute inset-0 z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <Image
                src="/proj1.jpg"
                alt="Pessoa lendo ao anoitecer um livro aberto de onde saem luzes acesas"
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-blue-500/20 z-10" />
            </motion.div>

            <motion.div
              className="absolute inset-0 z-20 flex items-center justify-center px-6 text-center text-white"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1 }}
            >
              <div className="max-w-3xl">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Roteiro para elaboração de projetos
                </h2>
                
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Texto alternativo com fundo azul */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            className="absolute inset-0 z-20 flex items-center justify-center overflow-y-auto px-6 py-14 text-center text-white bg-blue-500 dark:bg-blue-900"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
          >
            <div className="max-w-3xl">

              <p className="text-base md:text-lg font-medium text-white leading-relaxed">
                Como vimos no módulo 1, o programa de educação financeira
                Aprendendo a Lidar com Dinheiro propõe que os(as) educadores(as)
                trabalhem os conteúdos do{" "}
                <span className="bg-white text-blue-700 font-semibold px-2 py-0.5 rounded-md">
                  Livro do Estudante
                </span>{" "}
                por meio da{" "}
                <span className="bg-white text-blue-700 font-semibold px-2 py-0.5 rounded-md">
                  Aprendizagem Baseada em Projetos
                </span>
                , realizando atividades de curta duração que constituem projetos
                que objetivam desenvolver o{" "}
                <span className="bg-white text-blue-700 font-semibold px-2 py-0.5 rounded-md">
                  protagonismo dos estudantes
                </span>{" "}
                e potencializar o aprendizado, o desenvolvimento de habilidades
                e a percepção da importância do tema para suas vidas.
              </p>
              
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botão flutuante com efeito bounce */}
      <motion.button
        onClick={() => setExpanded(!expanded)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        className="absolute bottom-4 right-4 z-30 bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-slate-700 rounded-full p-3 shadow-xl transition-all"
        aria-label={expanded ? 'Voltar' : 'Expandir'}
      >
        {expanded ? <FaArrowLeft className="text-lg" /> : <FaPlus className="text-lg" />}
      </motion.button>
    </motion.div>
  )
}

export default Modulo2Situacao


