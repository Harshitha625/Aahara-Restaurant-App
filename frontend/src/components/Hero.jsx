import heroImage from '../assets/images/hero-biryani.png'

function Hero() {
  return (
    <main id="home" className="relative min-h-[calc(100svh-82px)] overflow-hidden bg-[#2B1719] text-[#FFF8EC] lg:h-[calc(100svh-82px)]">
      <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'radial-gradient(#FFF8EC 0.7px, transparent 0.7px)', backgroundSize: '8px 8px' }} />
      <div className="absolute -left-32 bottom-[-190px] h-[380px] w-[380px] rounded-full border border-[#E7A84B]/30" />
      <div className="absolute -left-20 bottom-[-130px] h-[260px] w-[260px] rounded-full border border-[#E7A84B]/20" />

      <section className="relative mx-auto grid max-w-[1500px] grid-cols-1 items-center px-6 py-12 sm:px-8 lg:h-full lg:grid-cols-[51%_49%] lg:px-16 lg:py-0">
        <div className="relative z-20 max-w-[650px]">
          <div className="mb-7 flex items-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E7A84B]/70 font-serif italic text-[#E7A84B]">अ</span>
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#DCCFAF]">Indian cooking · shared generously</p>
          </div>

          <h1 className="font-serif text-[clamp(56px,14vw,82px)] leading-[0.82] tracking-[-0.045em] sm:text-[84px] lg:text-[clamp(82px,7.6vw,118px)]">
            <span className="block">Gather.</span>
            <span className="block italic text-[#E7A84B]">Taste.</span>
            <span className="block">Belong.</span>
          </h1>

          <p className="mt-8 max-w-[470px] border-l border-[#E7A84B]/60 pl-5 text-sm leading-7 text-[#E9DDD1] lg:text-[15px]">
            Slow-cooked recipes, fiery first bites and tables that stay busy long after the last plate is empty.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#menu" className="group flex h-14 items-center gap-5 bg-[#E7A84B] px-7 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2B1719] transition hover:bg-[#FFF8EC]">
              View the menu
              <span className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
            <a href="#experience" className="flex h-14 items-center border-b border-[#FFF8EC]/40 px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFF8EC] transition hover:border-[#E7A84B] hover:text-[#E7A84B]">
              Our story
            </a>
          </div>
        </div>

        <div className="relative mt-10 h-[390px] sm:h-[500px] lg:mt-0 lg:h-[86%]">
          <div className="absolute right-[-8%] top-1/2 h-[82%] w-[82%] -translate-y-1/2 rounded-full bg-[#C94C35] opacity-95" />
          <div className="absolute right-[-16%] top-1/2 h-[96%] w-[96%] -translate-y-1/2 rounded-full border border-[#E7A84B]/35" />
          <div className="absolute right-[-4%] top-1/2 h-[72%] w-[72%] -translate-y-1/2 overflow-hidden rounded-full border-[14px] border-[#FFF8EC]/10 shadow-2xl">
            <img src={heroImage} alt="Aahara signature biryani" className="h-full w-full object-cover scale-[1.12]" />
          </div>

          <div className="absolute bottom-[4%] left-[-2%] z-30 border border-[#FFF8EC]/20 bg-[#2B1719]/95 px-5 py-4 shadow-xl backdrop-blur sm:left-4 lg:left-[-5%]">
            <p className="font-serif text-3xl italic text-[#E7A84B]">Since 2018</p>
            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-[#DCCFAF]">Made for the table</p>
          </div>

          <div className="absolute right-0 top-[8%] z-30 flex h-20 w-20 rotate-[-8deg] flex-col items-center justify-center rounded-full border border-[#E7A84B] bg-[#2B1719] text-center lg:h-24 lg:w-24">
            <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#DCCFAF]">Fresh</span>
            <span className="mt-1 font-serif text-lg italic text-[#E7A84B]">every day</span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Hero