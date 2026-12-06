import { useState } from 'react'

function Reservation() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', guests: '2' })

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('aahara-token')
      const apiHost = `${window.location.protocol}//${window.location.hostname}:8000`
      const response = await fetch(`${apiHost}/api/reservations/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify({ ...form, guests: Number(form.guests) }),
      })
      if (!response.ok) {
        const data = await response.json()
        const firstError = data.detail || Object.values(data).flat()[0]
        throw new Error(firstError || 'We could not send this reservation. Please check the details.')
      }
      setSubmitted(true)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="reservations" className="bg-[#2B1719] px-6 py-16 text-[#FFF8EC] sm:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.32em] text-[#E7A84B]">Reserve a table</p>
          <h2 className="mt-5 max-w-lg font-serif text-[48px] leading-[0.95] sm:text-[64px] lg:text-[76px]">
            Save your place<br /><span className="italic text-[#E7A84B]">at the table.</span>
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-[#DCCFAF]">
            Dinner for two, a family celebration or a long lunch with friends. Tell us when you’re coming.
          </p>
        </div>

        {submitted ? (
          <div className="border border-[#E7A84B]/40 px-8 py-12 text-center lg:px-12">
            <span className="font-serif text-6xl italic text-[#E7A84B]">✓</span>
            <h3 className="mt-5 font-serif text-4xl">Your table request is in.</h3>
            <p className="mt-3 text-sm text-[#DCCFAF]">We’ll confirm availability shortly.</p>
            <button type="button" onClick={() => setSubmitted(false)} className="mt-7 border-b border-[#E7A84B] pb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#E7A84B]">Make another booking</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-px bg-[#FFF8EC]/15 sm:grid-cols-2">
            <label className="bg-[#352021] px-5 py-4">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#DCCFAF]">Name</span>
              <input required type="text" name="name" value={form.name} onChange={updateField} placeholder="Guest name" className="mt-2 block w-full bg-transparent text-sm text-[#FFF8EC] outline-none placeholder:text-[#BFAEA1]" />
            </label>
            <label className="bg-[#352021] px-5 py-4">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#DCCFAF]">Date</span>
              <input required type="date" name="date" min={new Date().toISOString().split('T')[0]} value={form.date} onChange={updateField} className="mt-2 block w-full bg-transparent text-sm text-[#FFF8EC] outline-none [color-scheme:dark]" />
            </label>
            <label className="bg-[#352021] px-5 py-4">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#DCCFAF]">Time</span>
              <select required name="time" value={form.time} onChange={updateField} className="mt-2 block w-full bg-transparent text-sm text-[#FFF8EC] outline-none">
                <option value="" disabled className="text-[#2B1719]">Select time</option>
                <option className="text-[#2B1719]">12:00 PM</option>
                <option className="text-[#2B1719]">1:30 PM</option>
                <option className="text-[#2B1719]">7:00 PM</option>
                <option className="text-[#2B1719]">8:30 PM</option>
                <option className="text-[#2B1719]">10:00 PM</option>
              </select>
            </label>
            <label className="bg-[#352021] px-5 py-4">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#DCCFAF]">Guests</span>
              <select required name="guests" value={form.guests} onChange={updateField} className="mt-2 block w-full bg-transparent text-sm text-[#FFF8EC] outline-none">
                {[1,2,3,4,5,6,7,8].map((count) => <option key={count} className="text-[#2B1719]">{count} {count === 1 ? 'guest' : 'guests'}</option>)}
              </select>
            </label>
            <label className="bg-[#352021] px-5 py-4">
              <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#DCCFAF]">Phone</span>
              <input required type="tel" name="phone" value={form.phone} onChange={updateField} pattern="[0-9+ -]{10,15}" placeholder="Your mobile number" className="mt-2 block w-full bg-transparent text-sm text-[#FFF8EC] outline-none placeholder:text-[#BFAEA1]" />
            </label>
            <button type="submit" disabled={loading} className="col-span-full h-14 bg-[#E7A84B] text-[10px] font-bold uppercase tracking-[0.18em] text-[#2B1719] transition hover:bg-[#FFF8EC]">
              {loading ? 'Checking...' : 'Check availability'}
            </button>
            {error && <p className="col-span-full mt-4 text-center text-sm text-red-500">{error}</p>}
          </form>
        )}
      </div>
    </section>
  )
}

export default Reservation
