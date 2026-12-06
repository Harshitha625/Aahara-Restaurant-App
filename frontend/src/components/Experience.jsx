import restaurantImage from '../assets/images/restaurant-interior.jpg'

function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-[#F1E9D8] text-[#2B1719]">
      <div className="absolute right-0 top-0 h-full w-[18%] bg-[#C94C35] hidden lg:block" />

      <div className="relative mx-auto max-w-[1500px] px-6 py-16 sm:px-8 lg:px-16 lg:py-24">
        <div className="mb-10 flex items-end justify-between border-b border-[#2B1719]/20 pb-6">
          <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#A84E38]">
            Inside Aahara · The experience
          </p>
          <p className="hidden font-serif text-2xl italic text-[#A84E38] sm:block">
            Good food remembers you.
          </p>
        </div>

        <div className="grid gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative">
            <div className="absolute -left-4 -top-4 h-full w-[82%] border border-[#C94C35]/40 sm:-left-7 sm:-top-7" />
            <div className="relative h-[430px] overflow-hidden sm:h-[560px] lg:h-[650px]">
              <img
                src={restaurantImage}
                alt="A warm evening at Aahara"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1719]/70 via-transparent to-transparent" />
              <p className="absolute bottom-7 left-7 max-w-xs font-serif text-4xl leading-none text-[#FFF8EC] sm:bottom-10 sm:left-10 sm:text-6xl">
                Stay for{' '}
                <span className="italic text-[#E7A84B]">one more.</span>
              </p>
            </div>
          </div>

          <div className="relative lg:-ml-12 lg:py-16">
            <div className="bg-[#FFF8EC] px-7 py-9 shadow-[0_25px_70px_rgba(43,23,25,0.12)] sm:px-10 sm:py-12 lg:px-12">
              <span className="mb-7 block font-serif text-5xl leading-none text-[#C94C35]">
                “
              </span>
              <h2 className="max-w-[560px] font-serif text-[44px] leading-[0.98] tracking-[-0.03em] sm:text-[58px] lg:text-[70px]">
                Not just a meal.
                <br />
                <span className="italic text-[#C94C35]">A ritual.</span>
              </h2>

              <p className="mt-7 max-w-[480px] text-sm leading-7 text-[#685E55]">
                Aahara begins with the sound of spices meeting hot pan, the warmth
                of a table, and the belief that the best moments deserve time.
              </p>

              <div className="mt-8 grid grid-cols-2 border-y border-[#2B1719]/10 py-5">
                <div>
                  <p className="font-serif text-3xl text-[#2B1719]">18</p>
                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#8C8175]">
                    House recipes
                  </p>
                </div>
                <div className="border-l border-[#2B1719]/10 pl-6">
                  <p className="font-serif text-3xl text-[#2B1719]">∞</p>
                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em] text-[#8C8175]">
                    Reasons to return
                  </p>
                </div>
              </div>

              <a
                href="#menu"
                className="group mt-8 inline-flex items-center gap-7 text-[10px] font-bold uppercase tracking-[0.18em] text-[#2B1719]"
              >
                Taste the story
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C94C35] text-base text-white transition-transform group-hover:translate-x-2">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience