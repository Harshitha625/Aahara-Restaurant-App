import { useEffect, useState } from 'react'
import StaffDashboard from './StaffDashboard'

const API_HOST = `${window.location.protocol}//${window.location.hostname}:8000`

function AccountModal({ open, onClose, user }) {
  const [tab, setTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  async function loadData() {
    const token = localStorage.getItem('aahara-token')
    if (!token) return
    setLoading(true)
    setMessage('')

    try {
      const headers = { Authorization: `Bearer ${token}` }
      const isStaff = Boolean(user?.is_staff)
      const [ordersResponse, reservationsResponse] = await Promise.all([
        fetch(`${API_HOST}/api/${isStaff ? 'admin/orders/' : 'my-orders/'}`, { headers }),
        fetch(`${API_HOST}/api/${isStaff ? 'admin/reservations/' : 'my-reservations/'}`, { headers }),
      ])

      if (!ordersResponse.ok || !reservationsResponse.ok) throw new Error('Could not load your Aahara activity.')

      setOrders(await ordersResponse.json())
      setReservations(await reservationsResponse.json())
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (open) loadData()
  }, [open])

  async function cancelOrder(orderId) {
    const token = localStorage.getItem('aahara-token')
    try {
      const response = await fetch(`${API_HOST}/api/my-orders/${orderId}/cancel/`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not cancel this order.')
      setMessage(data.message)
      await loadData()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function cancelReservation(reservationId) {
    const token = localStorage.getItem('aahara-token')
    try {
      const response = await fetch(`${API_HOST}/api/my-reservations/${reservationId}/cancel/`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not cancel this reservation.')
      setMessage(data.message)
      await loadData()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function updateOrderStatus(orderId, status) {
    const token = localStorage.getItem('aahara-token')
    try {
      const response = await fetch(`${API_HOST}/api/admin/orders/${orderId}/status/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not update this order.')
      setMessage(data.message)
      await loadData()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function updateReservationStatus(reservationId, status) {
    const token = localStorage.getItem('aahara-token')
    try {
      const response = await fetch(`${API_HOST}/api/admin/reservations/${reservationId}/status/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ status }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Could not update this reservation.')
      setMessage(data.message)
      await loadData()
    } catch (error) {
      setMessage(error.message)
    }
  }

  if (!open) return null

  const statusSteps = ['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered']
  const isStaff = Boolean(user?.is_staff)
  const activeOrders = orders.filter((order) => !['delivered', 'cancelled'].includes(order.status)).length
  const pendingReservations = reservations.filter((reservation) => reservation.status === 'pending').length

  if (user?.is_staff) {
    return (
      <StaffDashboard
        orders={orders}
        reservations={reservations}
        message={message}
        onClose={onClose}
        onOrderStatus={updateOrderStatus}
        onReservationStatus={updateReservationStatus}
      />
    )
  }

  return (
    <div className={`fixed inset-0 z-[100] ${isStaff ? 'bg-[#F7F1E6]' : 'flex justify-end'}`}>
      {!isStaff && <button type="button" aria-label="Close account" onClick={onClose} className="absolute inset-0 bg-[#1F1012]/70 backdrop-blur-sm" />}
      <aside className={`relative h-full w-full overflow-y-auto bg-[#FFF9EF] text-[#2B1719] shadow-2xl ${isStaff ? '' : 'max-w-[560px]'}`}>
        <div className={`flex h-[82px] items-center justify-between border-b border-[#2B1715]/10 ${isStaff ? 'px-6 sm:px-10 lg:px-16' : 'px-6 sm:px-8'}`}>
          <div>
            <p className="text-[8px] font-bold uppercase tracking-[0.24em] text-[#A84E38]">{user?.is_staff ? 'Aahara Operations' : 'My Aahara'}</p>
            <h2 className="mt-1 font-serif text-3xl">{user?.name || 'Guest'}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="text-2xl">×</button>
        </div>

        <div className="border-b border-[#2B1719]/10 bg-[#2B1719] px-6 py-7 text-[#FFF8EC]">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E7A84B] font-serif text-xl text-[#2B1719]">
                {(user?.name || 'G').charAt(0).toUpperCase()}
              </span>
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.24em] text-[#DCCFAF]">My Aahara</p>
                <h2 className="mt-1 font-serif text-3xl">{user?.name || 'Guest'}</h2>
              </div>
            </div>
            <button type="button" onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FFF8EC]/20 text-xl">×</button>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-px border border-[#FFF8EC]/10 bg-[#FFF8EC]/10">
            <div className="bg-[#2B1719] py-3 text-center"><p className="font-serif text-2xl">{orders.length}</p><p className="mt-1 text-[7px] font-bold uppercase tracking-[0.14em] text-[#DCCFAF]">Orders</p></div>
            <div className="bg-[#2B1719] py-3 text-center"><p className="font-serif text-2xl">{reservations.length}</p><p className="mt-1 text-[7px] font-bold uppercase tracking-[0.14em] text-[#DCCFAF]">Reservations</p></div>
          </div>
        </div>

        <div className={`border-b border-[#2B1719]/10 ${isStaff ? 'px-6 sm:px-10 lg:px-16' : 'px-6 sm:px-8'}`}>
          <div className="flex">
            <button type="button" onClick={() => setTab('orders')} className={`mr-8 border-b-2 py-4 text-[9px] font-bold uppercase tracking-[0.16em] ${tab === 'orders' ? 'border-[#C94C35] text-[#C94C35]' : 'border-transparent text-[#685E55]'}`}>Orders</button>
            <button type="button" onClick={() => setTab('reservations')} className={`border-b-2 py-4 text-[9px] font-bold uppercase tracking-[0.16em] ${tab === 'reservations' ? 'border-[#C94C35] text-[#C94C35]' : 'border-transparent text-[#685E55]'}`}>Reservations</button>
          </div>
        </div>

        {isStaff && (
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-b border-[#2B1719]/10 px-6 py-4 sm:px-10 lg:px-16">
            <p className="text-xs text-[#685E55]"><span className="mr-2 font-serif text-xl text-[#2B1719]">{orders.length}</span>Orders</p>
            <p className="text-xs text-[#685E55]"><span className="mr-2 font-serif text-xl text-[#C94C35]">{activeOrders}</span>Active</p>
            <p className="text-xs text-[#685E55]"><span className="mr-2 font-serif text-xl text-[#2B1719]">{reservations.length}</span>Reservations</p>
            <p className="text-xs text-[#685E55]"><span className="mr-2 font-serif text-xl text-[#C94C35]">{pendingReservations}</span>Pending tables</p>
          </div>
        )}

        <div className={`${isStaff ? 'mx-auto max-w-[1500px] px-6 py-8 sm:px-10 lg:px-16' : 'px-6 py-6 sm:px-8'}`}>
          {message && <p className="mb-5 border-l-2 border-[#C94C35] pl-3 text-xs text-[#A84E38]">{message}</p>}
          {loading ? (
            <p className="py-12 text-center text-sm text-[#685E55]">Loading…</p>
          ) : tab === 'orders' ? (
            orders.length === 0 ? (
              <div className="border border-[#2B1719]/10 py-14 text-center">
                <p className="font-serif text-3xl">No orders yet</p>
              </div>
            ) : isStaff ? (
              <div className="overflow-x-auto border border-[#2B1719]/10">
                <table className="w-full min-w-[860px] border-collapse text-left">
                  <thead className="bg-[#F7F1E6] text-[8px] font-bold uppercase tracking-[0.16em] text-[#685E55]">
                    <tr>
                      <th className="px-4 py-3">Order</th>
                      <th className="px-4 py-3">Customer</th>
                      <th className="px-4 py-3">Placed</th>
                      <th className="px-4 py-3">Payment</th>
                      <th className="px-4 py-3">Total</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map((order) => (
                      <tr key={order.id} className="border-t border-[#2B1719]/10 bg-[#FFF9EF] text-xs text-[#2B1719]">
                        <td className="px-4 py-4 font-serif text-lg">#{order.id}</td>
                        <td className="px-4 py-4"><p className="font-bold">{order.customer_name}</p><p className="mt-1 text-[10px] text-[#685E55]">{order.phone}</p></td>
                        <td className="px-4 py-4 text-[#685E55]">{new Date(order.created_at).toLocaleString()}</td>
                        <td className="px-4 py-4 uppercase">{order.payment_method}</td>
                        <td className="px-4 py-4 font-bold">₹{order.total}</td>
                        <td className="px-4 py-4">
                          <select value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value)} className="h-9 border border-[#2B1719]/15 bg-white px-3 text-[10px] capitalize">
                            {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'].map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className={isStaff ? 'grid gap-4 md:grid-cols-2 xl:grid-cols-3' : 'space-y-4'}>
                {orders.map((order) => {
                  const currentStep = statusSteps.indexOf(order.status)
                  return (
                    <article key={order.id} className="border border-[#2B1719]/10 bg-white/40 p-5">
                      <div className="flex justify-between gap-4">
                        <div>
                          <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#A84E38]">Order #{order.id}</p>
                          <p className="mt-1 text-xs text-[#685E55]">{new Date(order.created_at).toLocaleString()}</p>
                        </div>
                        <p className="font-serif text-xl">₹{order.total}</p>
                      </div>

                      {order.status !== 'cancelled' && (
                        <div className="mt-5 grid grid-cols-5 gap-1">
                          {statusSteps.map((status, index) => (
                            <div key={status} className="text-center">
                              <span className={`mx-auto block h-2.5 w-2.5 rounded-full ${index <= currentStep ? 'bg-[#C94C35]' : 'bg-[#D8CDBD]'}`} />
                              <p className="mt-2 text-[7px] font-bold uppercase text-[#685E55]">{status.replaceAll('_', ' ')}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {user?.is_staff ? (
                        <label className="mt-5 block">
                          <span className="mb-2 block text-[8px] font-bold uppercase tracking-[0.14em] text-[#685E55]">Update order status</span>
                          <select value={order.status} onChange={(event) => updateOrderStatus(order.id, event.target.value)} className="h-10 w-full border border-[#2B1719]/15 bg-transparent px-3 text-xs text-[#2B1719]">
                            {['pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'].map((status) => <option key={status} value={status}>{status.replaceAll('_', ' ')}</option>)}
                          </select>
                        </label>
                      ) : order.status === 'cancelled' ? (
                        <p className="mt-5 text-xs font-bold uppercase tracking-[0.12em] text-[#A84E38]">Cancelled</p>
                      ) : ['pending', 'confirmed'].includes(order.status) ? (
                        <button type="button" onClick={() => cancelOrder(order.id)} className="mt-5 border-b border-[#C94C35] pb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#C94C35]">Cancel order</button>
                      ) : null}
                    </article>
                  )
                })}
              </div>
            )
          ) : (
            reservations.length === 0 ? (
              <div className="border border-[#2B1719]/10 py-14 text-center">
                <p className="font-serif text-3xl">No reservations yet</p>
              </div>
            ) : isStaff ? (
              <div className="overflow-x-auto border border-[#2B1719]/10">
                <table className="w-full min-w-[760px] border-collapse text-left">
                  <thead className="bg-[#F7F1E6] text-[8px] font-bold uppercase tracking-[0.16em] text-[#685E55]">
                    <tr><th className="px-4 py-3">Guest</th><th className="px-4 py-3">Date</th><th className="px-4 py-3">Time</th><th className="px-4 py-3">Guests</th><th className="px-4 py-3">Phone</th><th className="px-4 py-3">Status</th></tr>
                  </thead>
                  <tbody>
                    {reservations.map((reservation) => (
                      <tr key={reservation.id} className="border-t border-[#2B1719]/10 bg-[#FFF9EF] text-xs">
                        <td className="px-4 py-4 font-bold">{reservation.name}</td>
                        <td className="px-4 py-4 text-[#685E55]">{reservation.date}</td>
                        <td className="px-4 py-4">{reservation.time}</td>
                        <td className="px-4 py-4">{reservation.guests}</td>
                        <td className="px-4 py-4 text-[#685E55]">{reservation.phone}</td>
                        <td className="px-4 py-4">
                          <select value={reservation.status} onChange={(event) => updateReservationStatus(reservation.id, event.target.value)} className="h-9 border border-[#2B1719]/15 bg-white px-3 text-[10px] capitalize">
                            {['pending', 'confirmed', 'cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="space-y-4">
                {reservations.map((reservation) => (
                  <article key={reservation.id} className="border border-[#2B1719]/10 bg-white/40 p-5">
                    <div className="flex justify-between gap-4">
                      <div>
                        <p className="font-serif text-2xl">{reservation.date} · {reservation.time}</p>
                        <p className="mt-2 text-xs text-[#685E55]">{reservation.guests} {reservation.guests === 1 ? 'guest' : 'guests'} · {reservation.phone}</p>
                      </div>
                      <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#A84E38]">{reservation.status}</p>
                    </div>
                    {user?.is_staff ? (
                      <label className="mt-5 block">
                        <span className="mb-2 block text-[8px] font-bold uppercase tracking-[0.14em] text-[#685E55]">Update reservation status</span>
                        <select value={reservation.status} onChange={(event) => updateReservationStatus(reservation.id, event.target.value)} className="h-10 w-full border border-[#2B1719]/15 bg-transparent px-3 text-xs text-[#2B1719]">
                          {['pending', 'confirmed', 'cancelled'].map((status) => <option key={status} value={status}>{status}</option>)}
                        </select>
                      </label>
                    ) : reservation.status !== 'cancelled' && (
                      <button type="button" onClick={() => cancelReservation(reservation.id)} className="mt-5 border-b border-[#C94C35] pb-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#C94C35]">Cancel reservation</button>
                    )}
                  </article>
                ))}
              </div>
            )
          )}
        </div>
      </aside>
    </div>
  )
}

export default AccountModal
