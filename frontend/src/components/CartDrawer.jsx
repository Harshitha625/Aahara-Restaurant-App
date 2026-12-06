function CartDrawer({ open, items, onClose, onChangeQuantity, onCheckout }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <>
      <button
        type="button"
        aria-label="Close cart"
        onClick={onClose}
        className={`fixed inset-0 z-[60] bg-[#2B1719]/45 transition-opacity ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your order"
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-[440px] flex-col bg-[#FFF9EF] shadow-2xl transition-transform duration-500 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex h-[82px] items-center justify-between border-b border-[#2B1719]/10 px-6">
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[0.24em] text-[#A84E38]">Aahara kitchen</p>
            <h2 className="mt-1 font-serif text-3xl text-[#2B1719]">Your order</h2>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center border border-[#2B1719]/20 text-xl text-[#2B1719]" aria-label="Close">×</button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <span className="font-serif text-6xl italic text-[#C94C35]">0</span>
              <p className="mt-4 font-serif text-3xl text-[#2B1719]">Your table is empty</p>
              <button type="button" onClick={onClose} className="mt-6 border-b border-[#C94C35] pb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#2B1719]">Explore the menu</button>
            </div>
          ) : items.map((item) => (
            <article key={item.id} className="flex gap-4 border-b border-[#2B1719]/10 py-5">
              <img src={item.image} alt="" className="h-20 w-20 object-cover" />
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div className="flex justify-between gap-3">
                  <h3 className="font-serif text-xl text-[#2B1719]">{item.name}</h3>
                  <p className="shrink-0 font-serif text-lg text-[#A84E38]">₹{item.price * item.quantity}</p>
                </div>
                <div className="flex w-fit items-center border border-[#2B1719]/15">
                  <button type="button" onClick={() => onChangeQuantity(item.id, -1)} className="h-8 w-8 text-lg text-[#2B1719]" aria-label={`Remove one ${item.name}`}>−</button>
                  <span className="w-8 text-center text-xs font-bold text-[#2B1719]">{item.quantity}</span>
                  <button type="button" onClick={() => onChangeQuantity(item.id, 1)} className="h-8 w-8 text-lg text-[#2B1719]" aria-label={`Add one ${item.name}`}>+</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#2B1719]/10 px-6 py-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs text-[#685E55]">Subtotal</span>
              <span className="font-serif text-2xl text-[#2B1719]">₹{subtotal}</span>
            </div>
            <button
              type="button"
              onClick={onCheckout}
              className="h-14 w-full bg-[#C94C35] text-[10px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2B1719]"
            >
              Continue to checkout
            </button>
          </div>
        )}
      </aside>
    </>
  )
}

export default CartDrawer
