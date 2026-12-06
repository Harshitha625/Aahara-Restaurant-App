function StaffDashboard({ orders, reservations, message, onClose, onOrderStatus, onReservationStatus }) {
  const activeOrders = orders.filter((order) => !['delivered', 'cancelled'].includes(order.status)).length
  const pendingReservations = reservations.filter((reservation) => reservation.status === 'pending').length

  return (
    <div className="fixed inset-0 z-[110] flex bg-[#F5F1E8] text-[#2B1719]">
      <aside className="hidden w-[230px] shrink-0 flex-col bg-[#241315] px-5 py-6 text-[#FFF8EC] lg:flex">
        <div>
          <p className="font-serif text-2xl tracking-[0.08em]">AAHARA<span className="text-[#E7A84B]">.</span></p>
          <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.24em] text-[#CDBFB1]">Operations</p>
        </div>

        <nav className="mt-12 space-y-2">
          <button type="button" className="flex h-11 w-full items-center gap-3 rounded-sm bg-[#FFF8EC]/10 px-3 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-[#E7A84B]">
            <span className="text-base">▦</span> Overview
          </button>
          <button type="button" onClick={() => document.getElementById('operations-orders')?.scrollIntoView()} className="flex h-11 w-full items-center gap-3 px-3 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-[#DCCFAF] hover:text-white">
            <span className="text-base">◇</span> Orders
          </button>
          <button type="button" onClick={() => document.getElementById('operations-reservations')?.scrollIntoView()} className="flex h-11 w-full items-center gap-3 px-3 text-left text-[10px] font-bold uppercase tracking-[0.12em] text-[#DCCFAF] hover:text-white">
            <span className="text-base">▱</span> Reservations
          </button>
        </nav>

        <button type="button" onClick={onClose} className="mt-auto flex h-11 items-center justify-center border border-[#FFF8EC]/20 text-[9px] font-bold uppercase tracking-[0.16em] text-[#E7A84B] hover:bg-[#FFF8EC] hover:text-[#241315]">
          Close dashboard
        </button>
      </aside>

      <main className="min-w-0 flex-1 overflow-y-auto">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#2B1719]/10 bg-[#FFF9EF]/95 px-5 backdrop-blur md:px-8 lg:px-10">
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[0.22em] text-[#A84E38]">Aahara operations</p>
            <h1 className="mt-1 font-serif text-3xl">Today at the restaurant</h1>
          </div>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2B1719]/15 text-xl lg:hidden" aria-label="Close dashboard">×</button>
        </header>

        <div className="px-5 py-7 md:px-8 lg:px-10">
          {message && <p className="mb-5 rounded-sm border-l-2 border-[#C94C35] bg-white px-4 py-3 text-xs text-[#A84E38]">{message}</p>}

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ['Orders', orders.length, 'All received'],
              ['Active', activeOrders, 'Kitchen & delivery'],
              ['Reservations', reservations.length, 'Tables requested'],
              ['Pending', pendingReservations, 'Awaiting approval'],
            ].map(([label, value, detail], index) => (
              <div key={label} className="border border-[#2B1719]/10 bg-[#FFF9EF] p-5">
                <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-[#685E55]">{label}</p>
                <p className={`mt-3 font-serif text-4xl ${index === 1 || index === 3 ? 'text-[#C94C35]' : ''}`}>{value}</p>
                <p className="mt-2 text-[10px] text-[#8C8175]">{detail}</p>
              </div>
            ))}
          </div>

          <section id="operations-orders" className="mt-8">
            <div className="mb-3 flex items-end justify-between">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#A84E38]">Live fulfilment</p>
                <h2 className="mt-1 font-serif text-3xl">Orders</h2>
              </div>
              <p className="text-[10px] text-[#685E55]">{orders.length} records</p>
            </div>

            <div className="overflow-x-auto rounded-sm border border-[#2B1719]/10 bg-[#FFF9EF]">
              <table className="w-full min-w-[780px] text-left">
                <thead className="border-b border-[#2B1719]/10 text-[8px] font-bold uppercase tracking-[0.14em] text-[#685E55]">
                  <tr><th className="px-5 py-3">Order</th><th className="px-5 py-3">Customer</th><th className="px-5 py-3">Placed</th><th className="px-5 py-3">Payment</th><th className="px-5 py-3">Total</th><th className="px-5 py-3">Status</th></tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-[#2B1719]/8 text-xs last:border-0">
                      <td className="px-5 py-4 font-serif text-xl">#{order.id}</td>
                      <td className="px-5 py-4"><p className="font-bold">{order.customer_name}</p><p className="mt-1 text-[10px] text-[#685E55]">{order.phone}</p></td>
                      <td className="px-5 py-4 text-[#685E55]">{new Date(order.created_at).toLocaleString()}</td>
                      <td className="px-5 py-4 uppercase">{order.payment_method}</td>
                      <td className="px-5 py-4 font-bold">₹{order.total}</td>
                      <td className="px-5 py-4">
                        <select value={order.status} onChange={(event) => onOrderStatus(order.id, event.target.value)} className="h-9 rounded-sm border border-[#2B1719]/15 bg-white px-3 text-[10px] capitalize outline-none focus:border-[#C94C35]">
                          {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'].map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#685E55]">No orders received yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>

          <section id="operations-reservations" className="mt-10 pb-8">
            <div className="mb-3">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#A84E38]">Dining room</p>
              <h2 className="mt-1 font-serif text-3xl">Reservations</h2>
            </div>

            <div className="overflow-x-auto rounded-sm border border-[#2B1719]/10 bg-[#FFF9EF]">
              <table className="w-full min-w-[760px] text-left">
                <thead className="border-b border-[#2B1719]/10 text-[8px] font-bold uppercase tracking-[0.14em] text-[#685E55]">
                  <tr><th className="px-5 py-3">Guest</th><th className="px-5 py-3">Date</th><th className="px-5 py-3">Time</th><th className="px-5 py-3">Guests</th><th className="px-5 py-3">Phone</th><th className="px-5 py-3">Status</th></tr>
                </thead>
                <tbody>
                  {reservations.map((reservation) => (
                    <tr key={reservation.id} className="border-b border-[#2B1719]/8 text-xs last:border-0">
                      <td className="px-5 py-4 font-bold">{reservation.name}</td>
                      <td className="px-5 py-4 text-[#685E55]">{reservation.date}</td>
                      <td className="px-5 py-4">{reservation.time}</td>
                      <td className="px-5 py-4">{reservation.guests}</td>
                      <td className="px-5 py-4 text-[#685E55]">{reservation.phone}</td>
                      <td className="px-5 py-4">
                        <select value={reservation.status} onChange={(event) => onReservationStatus(reservation.id, event.target.value)} className="h-9 rounded-sm border border-[#2B1719]/15 bg-white px-3 text-[10px] capitalize outline-none focus:border-[#C94C35]">
                          {['pending', 'confirmed', 'cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {reservations.length === 0 && <tr><td colSpan="6" className="px-5 py-12 text-center text-sm text-[#685E55]">No reservations yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default StaffDashboard
