import { useState } from 'react'
import { menuCategories, menuItems } from '../data/menuData'

function Menu({ onAdd }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const visibleItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory)

  return (
    <section
      id="menu"
      className="border-t border-[#DDD5C6] bg-[#FAF7F0] py-20 text-[#1F3A32] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1500px] px-6 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#B4A27D]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#7A846D]">A taste of Aahara</p>
            <span className="h-px w-12 bg-[#B4A27D]" />
          </div>

          <h2 className="font-serif text-[clamp(42px,5vw,68px)] leading-[1.08]">
            Discover
            <span className="block italic text-[#C26A45]">our menu</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#6F756E]">
            Familiar favourites and thoughtful flavours, prepared to be shared around the table.
          </p>
        </div>

        <div className="mt-12 flex justify-start gap-7 overflow-x-auto border-y border-[#DDD5C6] py-4 sm:justify-center" aria-label="Menu categories">
          {menuCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`shrink-0 border-b pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 ${
                activeCategory === category
                  ? 'border-[#1F3A32] text-[#1F3A32]'
                  : 'border-transparent text-[#899084] hover:text-[#C26A45]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => (
            <article key={item.name} className="group min-w-0">
              <div className="aspect-[4/3] overflow-hidden bg-[#E5E0D3]">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
              </div>

              <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#DDD5C6] pb-5">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A907B]">{item.category}</p>
                  <h3 className="mt-2 font-serif text-2xl leading-tight text-[#1F3A32] sm:text-[28px]">{item.name}</h3>
                  <p className="mt-2 font-serif text-lg text-[#C94C35]">₹{item.price}</p>
                </div>
                <button type="button" onClick={() => onAdd(item)} className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B4A27D]/70 text-xl text-[#1F3A32] transition duration-300 hover:border-[#C94C35] hover:bg-[#C94C35] hover:text-white" aria-label={`Add ${item.name} to order`}>+
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-[#DDD5C6] pt-4">
                <p className="text-lg font-semibold text-[#1F3A32]">{item.price}</p>
                <button
                  onClick={() => onAdd(item)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#C26A45] px-4 py-2 text-sm font-semibold uppercase text-white transition-all duration-300 hover:bg-[#B45A3D]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18M3 9h18M3 15h18M3 21h18" />
                  </svg>
                  Add to order
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
