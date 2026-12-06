function Navbar({ cartCount = 0, onOpenCart, user, onOpenAuth, onOpenAccount, onLogout }) {
  return (
    <header className="relative z-40 h-[82px] bg-[#2B1719] text-[#FFF8EC]">
      <nav className="mx-auto flex h-full max-w-[1500px] items-center justify-between border-b border-[#FFF8EC]/10 px-6 lg:px-16">
        <a href="#home" className="group">
          <span className="block font-serif text-4xl font-semibold tracking-[0.12em]">
            AAHARA<span className="text-[#E7A84B]">.</span>
          </span>
          <span className="mt-0.5 block text-[7px] uppercase tracking-[0.42em] text-[#DCCFAF]">
            Indian kitchen · Shared tables
          </span>
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          {[
            ['Home', 'home'],
            ['Menu', 'menu'],
            ['The experience', 'experience'],
            ['Reservations', 'reservations'],
          ].map(([label, target]) => (
            <a
              key={target}
              href={`#${target}`}
              className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E9DDD1] transition hover:text-[#E7A84B]"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <button
            type="button"
            onClick={onOpenCart}
            className="flex h-11 items-center gap-2 border border-[#FFF8EC]/25 px-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#FFF8EC]"
          >
            Order <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E7A84B] text-[9px] text-[#2B1719]">{cartCount}</span>
          </button>
          <a
            href="#reservations"
            className="flex h-11 items-center border border-[#E7A84B] px-5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#E7A84B] transition hover:bg-[#E7A84B] hover:text-[#2B1719]"
          >
            Reserve ↗
          </a>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          {user ? (
            <>
              <button type="button" onClick={onOpenAccount} className="flex h-11 items-center border border-[#FFF8EC]/25 px-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#FFF8EC]">
                {user.is_staff ? 'Admin · Operations' : `${user.name.split(' ')[0]} · My Aahara`}
              </button>
              <button type="button" onClick={onLogout} title="Sign out" aria-label="Sign out" className="flex h-11 w-11 items-center justify-center border border-[#FFF8EC]/25 text-lg text-[#FFF8EC]">↪</button>
            </>
          ) : (
            <button type="button" onClick={onOpenAuth} className="flex h-11 items-center border border-[#FFF8EC]/25 px-4 text-[9px] font-bold uppercase tracking-[0.16em] text-[#FFF8EC]">Sign in</button>
          )}
        </div>

        <div className="flex items-center gap-3 sm:hidden">
          <button type="button" onClick={user ? onOpenAccount : onOpenAuth} className="text-[9px] font-bold uppercase tracking-widest text-[#FFF8EC]">
            {user ? 'My Aahara' : 'Sign in'}
          </button>
          <button type="button" onClick={onOpenCart} className="text-xs font-bold uppercase tracking-widest text-[#E7A84B]">
            Order ({cartCount})
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar