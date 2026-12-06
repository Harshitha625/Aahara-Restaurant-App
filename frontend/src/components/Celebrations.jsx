import restaurantImage from '../assets/images/restaurant-interior.jpg'

function Celebrations() {
  return (
    <section id="celebrations" className="overflow-hidden bg-[#C94C35] px-6 py-16 text-[#FFF8EC] sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-stretch">
        <div className="relative z-10 flex flex-col justify-center py-4 lg:pr-10">
          <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#F4D9A0]">Private dining & celebrations</p>
          <h2 className="mt-5 font-serif text-[48px] leading-[0.92] sm:text-[64px] lg:text-[78px]">
            Make room<br />for <span className="italic text-[#2B1719]">memories.</span>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-7 text-[#FFF1DE]">
            Birthdays, intimate weddings, family dinners and long-table celebrations—our team creates a thoughtful menu and warm setting around your occasion.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="mailto:events@aahara.in" className="flex h-[52px] items-center bg-[#2B1719] px-7 text-[9px] font-bold uppercase tracking-[0.18em] text-[#FFF8EC] transition hover:bg-[#FFF8EC] hover:text-[#2B1719]">
              Plan an event ↗
            </a>
            <a href="tel:+918012345678" className="flex h-[52px] items-center border border-[#FFF8EC]/50 px-7 text-[9px] font-bold uppercase tracking-[0.18em] text-[#FFF8EC] transition hover:border-[#FFF8EC]">
              Call us
            </a>
          </div>
        </div>

        <div className="relative min-h-[430px] lg:min-h-[560px]">
          <div className="absolute -right-16 -top-10 h-32 w-32 rounded-full border border-[#FFF8EC]/30" />
          <div className="absolute -right-8 -top-2 h-20 w-20 rounded-full border border-[#FFF8EC]/20" />
          <div className="absolute bottom-[-40px] left-[-32px] h-52 w-52 rounded-full border border-[#2B1719]/20" />

          <div className="absolute inset-0 left-6 overflow-hidden border-[10px] border-[#FFF8EC]/10 sm:left-12">
            <img src={restaurantImage} alt="Private dining at Aahara" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-[#2B1719]/25" />
          </div>

          <div className="absolute bottom-7 left-0 z-10 bg-[#FFF8EC] px-6 py-5 text-[#2B1719] shadow-2xl sm:px-8">
            <p className="font-serif text-3xl italic">Up to 40 guests</p>
            <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.2em] text-[#A84E38]">Menus made for your occasion</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Celebrations
