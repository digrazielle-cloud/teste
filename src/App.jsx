import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const assets = {
  introVideo: '/assets/intro.mp4',
  introPoster: '/assets/intro-poster.jpg',
  monogram: '/assets/monograma-aa.png',
  coupleTypography: '/assets/nomes-noivos.png',
  venueIllustration: '/assets/ilustracao-palmeiras.png',
  heroImage: '/assets/imagem-1.jpg',
  coupleImage: '/assets/imagem-2.jpg',
  endingImage: '/assets/imagem-3.jpg',
  roseCluster: '/assets/rosas-cluster.png',
  roseSingle: '/assets/rosa-single.png',
  oliveLeaf: '/assets/folha-oliva.png'
};

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.2, 0.65, 0.3, 0.9] }
  }
};

const sectionViewport = { once: true, amount: 0.3 };

function App() {
  const videoRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  const handlePlay = async () => {
    if (!videoRef.current) return;
    setHasStarted(true);
    try {
      await videoRef.current.play();
    } catch {
      setHasStarted(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-offwhite text-charcoal">
      <AnimatePresence>
        {!introComplete && (
          <motion.section
            key="intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1.1, ease: 'easeOut' } }}
            className="fixed inset-0 z-50 bg-black"
            aria-label="Introdução em vídeo"
          >
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              src={assets.introVideo}
              poster={assets.introPoster}
              playsInline
              muted={false}
              preload="auto"
              onEnded={() => setIntroComplete(true)}
            />
            {!hasStarted && (
              <button
                type="button"
                onClick={handlePlay}
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/35 text-offwhite"
                aria-label="Toque para abrir o convite"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-offwhite/80 text-2xl">
                  ▶
                </span>
                <span className="font-display text-xl tracking-wide">Toque para Abrir</span>
              </button>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: introComplete ? 1 : 0 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
      >
        <section className="relative">
          <div
            className="relative flex h-screen items-center justify-center bg-cover bg-center"
            style={{ backgroundImage: `url(${assets.heroImage})` }}
          >
            <img
              src={assets.monogram}
              alt="Monograma dos noivos"
              className="w-40 max-w-[45vw] md:w-52"
            />
            <div className="hero-fade" aria-hidden="true" />
          </div>
        </section>

        <section className="relative px-5 pb-20 pt-8 md:px-8">
          <img src={assets.roseCluster} alt="" aria-hidden="true" className="rose rose-top-right" />

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="mx-auto max-w-5xl"
          >
            <div className="mx-auto max-w-xl">
              <svg
                viewBox="0 0 800 260"
                role="img"
                aria-labelledby="verse-title verse-desc"
                className="w-full"
              >
                <title id="verse-title">Versículo bíblico em arco</title>
                <desc id="verse-desc">Eu achei aquele a quem ama a minha alma — Cânticos 3:4.</desc>
                <path id="verseArc" d="M 80 190 A 320 320 0 0 1 720 190" fill="none" />
                <text className="fill-olive text-[34px] italic" textAnchor="middle">
                  <textPath href="#verseArc" startOffset="50%">
                    Eu achei aquele a quem ama a minha alma — Cânticos 3:4
                  </textPath>
                </text>
              </svg>
            </div>

            <p className="mt-6 text-center text-xs font-light uppercase tracking-[0.35em] md:text-sm">
              COM A BÊNÇÃO DE DEUS E DE SEUS PAIS
            </p>

            <div className="mt-12 grid gap-10 text-center md:grid-cols-2">
              <p className="font-display text-xl leading-relaxed md:text-2xl">
                Solange Ap. Bredis dos Santos
                <br />e
                <br />Sinval José dos Santos
              </p>
              <p className="font-display text-xl leading-relaxed md:text-2xl">
                Ilda Regina dos Santos Pereira
                <br />e
                <br />Osmar Fortunato Pereira
              </p>
            </div>
          </motion.div>
        </section>

        <section className="relative px-5 py-20 md:px-8">
          <img src={assets.roseSingle} alt="" aria-hidden="true" className="rose rose-left" />

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="mx-auto max-w-3xl text-center"
          >
            <img
              src={assets.coupleTypography}
              alt="Ana Paula e Allan Diego"
              className="mx-auto w-full max-w-[540px]"
            />
            <p className="mt-6 text-xs font-light uppercase tracking-[0.35em] md:text-sm">
              CONVIDAM PARA O SEU CASAMENTO
            </p>

            <div className="image-fade-frame mx-auto mt-12 max-w-2xl">
              <img src={assets.coupleImage} alt="Foto do casal" className="h-full w-full object-cover" />
            </div>

            <img
              src={assets.venueIllustration}
              alt="Ilustração do local Palmeiras Eventos"
              className="mx-auto mt-14 w-full max-w-md"
            />

            <div className="mt-10 space-y-5 leading-relaxed">
              <p className="font-display text-3xl md:text-4xl">05 de Julho de 2026</p>
              <p className="text-lg">
                Às 15:30 horas
                <span className="mt-2 block text-sm italic text-charcoal/80">
                  Pedimos a gentileza dos convidados chegarem com 45 minutos de antecedência.
                </span>
              </p>
              <p className="font-display text-2xl">Palmeiras Eventos</p>
              <p className="text-sm md:text-base">
                Via Martim Lutero, LIM 253 - Bairro Pires de Cima, Limeira – SP
              </p>
            </div>
          </motion.div>
        </section>

        <section className="relative px-5 pb-0 pt-8 md:px-8">
          <img src={assets.oliveLeaf} alt="" aria-hidden="true" className="rose rose-right-bottom" />

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={sectionViewport}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mx-auto grid max-w-xl gap-4 sm:grid-cols-2">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Palmeiras+Eventos,+Via+Martim+Lutero,+LIM+253,+Limeira+-+SP"
                target="_blank"
                rel="noreferrer"
                className="action-button"
              >
                VER LOCALIZAÇÃO
              </a>
              <a
                href="https://anaeallan.com.br"
                target="_blank"
                rel="noreferrer"
                className="action-button"
              >
                SITE DO CASAMENTO
              </a>
            </div>

            <p className="mx-auto mt-14 max-w-2xl font-display text-2xl leading-relaxed md:text-3xl">
              Sua presença é o nosso maior presente! Mal podemos esperar para celebrar este dia com você!
            </p>
          </motion.div>

          <div className="relative mt-16">
            <img src={assets.endingImage} alt="Foto de encerramento do casal" className="w-full object-cover" />
            <div className="hero-fade" aria-hidden="true" />
          </div>
        </section>
      </motion.div>
    </main>
  );
}

export default App;
