function Footer() {
  return (
    <footer className="bg-[#1F1012] px-6 pb-7 pt-16 text-[#FFF8EC] sm:px-8 lg:px-16 lg:pt-20">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-12 border-b border-[#FFF8EC]/10 pb-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <p className="font-serif text-5xl tracking-[0.08em] sm:text-6xl">
              AAHARA<span className="text-[#E7A84B]">.</span>
            </p>
            <p className="mt-5 max-w-md text-sm leading-7 text-[#CDBFB1]">
              Indian cooking with a generous spirit. Come for the spices, stay for the conversations.
            </p>

            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              <div>
                <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.22em] text-[#E7A84B]">Visit</p>
                <address className="text-xs not-italic leading-6 text-[#CDBFB1]">
                  12 Heritage Lane<br />Indiranagar, Bengaluru<br />Karnataka 560038
                </address>
              </div>

              <div>
                <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.22em] text-[#E7A84B]">Contact</p>
                <div className="flex flex-col gap-2 text-xs text-[#CDBFB1]">
                  <a href="tel:+918012345678" className="transition hover:text-[#E7A84B]">+91 80 1234 5678</a>
                  <a href="mailto:hello@aahara.in" className="transition hover:text-[#E7A84B]">hello@aahara.in</a>
                  <a href="mailto:events@aahara.in" className="transition hover:text-[#E7A84B]">events@aahara.in</a>
                </div>
              </div>

              <div>
                <p className="mb-3 text-[8px] font-bold uppercase tracking-[0.22em] text-[#E7A84B]">Opening hours</p>
                <p className="text-xs leading-6 text-[#CDBFB1]">
                  Tue–Thu&nbsp; 12 PM–10 PM<br />Fri–Sun&nbsp; 12 PM–11 PM<br />Monday&nbsp; Closed
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[9px] font-bold uppercase tracking-[0.16em]">
              <a href="#menu" className="text-[#CDBFB1] transition hover:text-[#E7A84B]">Menu</a>
              <a href="#experience" className="text-[#CDBFB1] transition hover:text-[#E7A84B]">Our story</a>
              <a href="#reservations" className="text-[#CDBFB1] transition hover:text-[#E7A84B]">Reservations</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="text-[#CDBFB1] transition hover:text-[#E7A84B]">Instagram ↗</a>
              <a href="https://maps.google.com/?q=Indiranagar+Bengaluru" target="_blank" rel="noreferrer" className="text-[#CDBFB1] transition hover:text-[#E7A84B]">Directions ↗</a>
            </div>
          </div>

          <div>
            <p className="mb-4 text-[8px] font-bold uppercase tracking-[0.22em] text-[#E7A84B]">Find us</p>
            <div className="h-[290px] overflow-hidden border border-[#FFF8EC]/10 bg-[#2B1719]">
              <iframe
                title="Aahara location in Indiranagar, Bengaluru"
                src="https://www.google.com/maps?q=Indiranagar%2C+Bengaluru&z=14&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[20%]"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-[9px] uppercase tracking-[0.14em] text-[#A99A8C] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Aahara. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#home" className="hover:text-[#E7A84B]">Privacy</a>
            <a href="#home" className="hover:text-[#E7A84B]">Terms</a>
          </div>
          <p>Made for sharing</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
