import { menuItems } from '../data/menuData'

function SignatureDishes({ onAdd }) {
  const dishes = [menuItems[1], menuItems[5], menuItems[7]].filter(Boolean)

  return (
    <section className="bg-[#FFF9EF] px-6 py-16 sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex items-end justify-between border-b border-[#2B1719]/15 pb-6">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#A84E38]">The house favourites</p>
            <h2 className="mt-3 font-serif text-[44px] leading-none text-[#2B1719] sm:text-[58px]">Worth gathering for.</h2>
          </div>
          <a href="#menu" className="hidden border-b border-[#C94C35] pb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#2B1719] sm:block">Explore all dishes</a>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {dishes.map((dish, index) => (
            <article key={dish.id} className="group relative overflow-hidden bg-[#2B1719]">
              <div className="aspect-[4/5] overflow-hidden">
                <img src={dish.image} alt={dish.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2B1719] via-[#2B1719]/90 to-transparent px-5 pb-5 pt-20 text-[#FFF8EC]">
                <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#E7A84B]">{String(index + 1).padStart(2, '0')} · Signature</p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <h3 className="font-serif text-3xl leading-none">{dish.name}</h3>
                  <button type="button" onClick={() => onAdd(dish)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFF8EC]/50 text-xl transition group-hover:bg-[#E7A84B] group-hover:text-[#2B1719]" aria-label={`Add ${dish.name} to order`}>+</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SignatureDishes
