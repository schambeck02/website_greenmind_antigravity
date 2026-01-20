import PlantEvolutionCanvas from "@/components/PlantEvolutionCanvas";

export default function Home() {
  return (
    <main>
      {/* Fixed Header / Action Bar */}
      <header className="fixed top-6 right-6 z-50 flex flex-col md:flex-row gap-4 items-end">
        <a
          href="https://gitlab.lrz.de/nachhaltigkeit-und-ki-gruppe-3/nachhaltigkeit-und-ki-gruppe-3"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-panel text-white px-6 py-3 rounded-full font-bold tracking-widest hover:bg-emerald-500/20 transition-all neon-border flex items-center gap-2 group"
        >
          <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors">GITHUB / GITLAB</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36.5-8 3C6.77.5 3.5 1.5 2 4c-.35 1.15-.35 2.35 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
        </a>

        <a
          href="https://royalbrinkman.de/wissensdatenbank/pflanzenschutz-desinfektion/pflanzenkrankheiten"
          target="_blank"
          rel="noopener noreferrer"
          className="glass-panel text-white px-6 py-3 rounded-full font-bold tracking-widest hover:bg-emerald-500/20 transition-all neon-border flex items-center gap-2 group"
        >
          <span className="text-emerald-400 group-hover:text-emerald-300 transition-colors">PFLANZEN-LEXIKON</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>
        </a>
      </header>

      <PlantEvolutionCanvas>
        {/* Beat A: The Silent Crisis */}
        <section className="absolute top-[10%] left-0 w-full px-6 md:px-20 z-10">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl mb-4 text-glow text-white">
              STILLE <span className="text-emerald-500">GEFAHR</span>.
            </h2>
            <p className="text-xl md:text-3xl text-white font-light tracking-wide text-contrast-shadow">
              Wenn Krankheiten unbemerkt die Biodiversität schwächen.
            </p>
          </div>
        </section>

        {/* Beat B: Neural Sight */}
        <section className="absolute top-[35%] right-0 w-full px-6 md:px-20 text-right z-10 flex justify-end">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl mb-4 text-emerald-400 text-glow">
              MOBILE NET V3.
            </h2>
            <p className="text-xl md:text-3xl text-white font-light tracking-wide text-contrast-shadow">
              Präzisions-KI erkennt Symptome in Millisekunden – komplett offline.
            </p>
          </div>
        </section>

        {/* Beat C: Green Revival */}
        <section className="absolute top-[60%] left-0 w-full px-6 md:px-20 z-10">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl mb-4 text-glow text-white">
              NACHHALTIGE <span className="text-emerald-500">HEILUNG</span>.
            </h2>
            <p className="text-xl md:text-3xl text-white font-light tracking-wide text-contrast-shadow">
              Ökologische Empfehlungen statt chemischer Keule.
            </p>
          </div>
        </section>

        {/* Beat D: Pure Life */}
        <section className="absolute top-[85%] w-full flex flex-col items-center text-center z-10 px-6">
          <h2 className="text-6xl md:text-9xl mb-6 bg-gradient-to-b from-white via-emerald-200 to-emerald-500 bg-clip-text text-transparent text-glow">
            PURE LIFE.
          </h2>
          <p className="text-3xl md:text-4xl text-emerald-400 font-light tracking-widest uppercase text-contrast-shadow">
            Erhalten, was wichtig ist. GreenMind.
          </p>
        </section>

      </PlantEvolutionCanvas>
    </main>
  );
}
