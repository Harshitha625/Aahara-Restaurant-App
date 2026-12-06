function Testimonials() {
  const reviews = [
    ['“The kind of place where lunch quietly becomes dinner.”', 'Nisha R.', 'Local guide'],
    ['“Every plate felt generous, warm and full of character.”', 'Arjun M.', 'Regular guest'],
    ['“The biryani and the welcome are both unforgettable.”', 'Meera S.', 'Weekend table'],
  ]

  return (
    <section className="bg-[#F1E9D8] px-6 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#A84E38]">Around our tables</p>
            <h2 className="mt-4 font-serif text-[48px] leading-[0.95] text-[#2B1719] sm:text-[62px]">Guests have<br /><span className="italic text-[#C94C35]">spoken.</span></h2>
          </div>
          <div className="grid border-t border-[#2B1719]/15 md:grid-cols-3">
            {reviews.map(([quote, name, role]) => (
              <article key={name} className="border-b border-[#2B1719]/15 py-8 md:border-b-0 md:border-r md:px-7 first:md:pl-0 last:md:border-r-0">
                <span className="font-serif text-4xl text-[#C94C35]">★</span>
                <p className="mt-5 font-serif text-[23px] leading-[1.15] text-[#2B1719]">{quote}</p>
                <div className="mt-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#2B1719]">{name}</p>
                  <p className="mt-1 text-[10px] text-[#8C8175]">{role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
