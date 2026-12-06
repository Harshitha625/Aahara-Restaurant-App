import { useEffect, useRef, useState } from 'react'
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const API_HOST = `${window.location.protocol}//${window.location.hostname}:8000`
const API_URL = `${API_HOST}/api/orders/`

const markerIcon = L.divIcon({
  className: '',
  html: '<div style="width:34px;height:34px;border:4px solid #fff;border-radius:50% 50% 50% 0;background:#C94C35;transform:rotate(-45deg);box-shadow:0 6px 18px rgba(43,23,25,.35)"><div style="width:8px;height:8px;border-radius:50%;background:#fff;position:absolute;left:9px;top:9px"></div></div>',
  iconSize: [34, 34],
  iconAnchor: [17, 34],
})

function MapFocus({ location }) {
  const map = useMap()

  useEffect(() => {
    window.requestAnimationFrame(() => map.invalidateSize())
    if (location) map.setView([location.lat, location.lon], 16, { animate: true })
  }, [location, map])

  return null
}

function MapClickHandler({ onSelect }) {
  useMapEvents({
    click(event) {
      onSelect({ lat: event.latlng.lat, lon: event.latlng.lng })
    },
  })
  return null
}

function CheckoutModal({ open, items, onClose, onBack, onComplete, user }) {
  const [step, setStep] = useState('details')
  const [method, setMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: user?.name || '', phone: '', address: '' })
  const [location, setLocation] = useState(null)
  const [locationStatus, setLocationStatus] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)
  const searchTimer = useRef(null)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const restaurantLocation = { lat: 12.9784, lon: 77.6408 }

  function calculateDistance(origin, destination) {
    const toRadians = (degrees) => degrees * (Math.PI / 180)
    const earthRadius = 6371
    const latitudeDifference = toRadians(destination.lat - origin.lat)
    const longitudeDifference = toRadians(destination.lon - origin.lon)
    const first = Math.sin(latitudeDifference / 2) ** 2
      + Math.cos(toRadians(origin.lat)) * Math.cos(toRadians(destination.lat))
      * Math.sin(longitudeDifference / 2) ** 2
    return earthRadius * 2 * Math.atan2(Math.sqrt(first), Math.sqrt(1 - first))
  }

  const distance = location ? calculateDistance(restaurantLocation, location) : null
  const deliveryFee = distance === null ? 0 : distance > 10 ? null : (subtotal >= 499 ? 0 : distance <= 3 ? 29 : distance <= 6 ? 49 : 79)
  const serviceFee = subtotal ? Math.round(subtotal * 0.03) : 0
  const taxes = subtotal ? Math.round(subtotal * 0.05) : 0
  const total = subtotal + (deliveryFee || 0) + serviceFee + taxes
  const eta = distance === null ? 'Add delivery location' : distance > 10 ? 'Outside delivery area' : `${25 + Math.ceil(distance * 5)}–${35 + Math.ceil(distance * 6)} min`

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function submitOrder(event) {
    event.preventDefault()

    if (!location) {
      setError('Please select or use a delivery location on the map.')
      return
    }
    if (distance !== null && distance > 10) {
      setError('Sorry, this address is outside our 10 km delivery area.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('aahara-token')
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          customer_name: form.name,
          phone: form.phone,
          address: form.address,
          latitude: Number(location.lat.toFixed(6)),
          longitude: Number(location.lon.toFixed(6)),
          distance_km: Number(distance?.toFixed(2) || 0),
          delivery_fee: deliveryFee || 0,
          service_fee: serviceFee,
          tax: taxes,
          total,
          items: items.map((item) => ({ id: item.id, name: item.name, price: item.price, quantity: item.quantity })),
          payment_method: method,
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        const firstFieldError = data && typeof data === 'object'
          ? Object.values(data).flat().find((value) => typeof value === 'string')
          : null
        throw new Error(firstFieldError || data.detail || 'Could not place the order.')
      }

      setStep('success')
      onComplete()
    } catch (requestError) {
      setError(requestError.message === 'Failed to fetch'
        ? 'Could not reach the Aahara server. Check that both website and API are running on the same network.'
        : requestError.message)
    } finally {
      setLoading(false)
    }
  }

  async function searchAddress(event) {
    const value = event.target.value
    setForm((current) => ({ ...current, address: value }))
    setSearchResults([])

    if (searchTimer.current) window.clearTimeout(searchTimer.current)

    if (value.trim().length < 5) {
      setSearching(false)
      return
    }

    setSearching(true)
    setLocationStatus('Searching addresses…')

    searchTimer.current = window.setTimeout(async () => {
      try {
        const response = await fetch(`${API_HOST}/api/address/search/?q=${encodeURIComponent(value)}`)
        const data = await response.json()
        if (!response.ok) throw new Error(data.error || 'Address search is unavailable.')

        if (Array.isArray(data)) {
          setSearchResults(data)
          setLocationStatus(data.length ? `${data.length} addresses found. Select one.` : 'No address found. Try a street, landmark, or PIN code.')
        } else {
          setSearchResults([])
          setLocationStatus('No address found. Try a more specific address.')
        }
      } catch (searchError) {
        setLocationStatus(searchError.message || 'Address search is unavailable.')
      } finally {
        setSearching(false)
      }
    }, 600)
  }

  function selectAddress(result) {
    const selectedLocation = {
      lat: Number(Number(result.lat).toFixed(6)),
      lon: Number(Number(result.lon).toFixed(6)),
    }
    setLocation(selectedLocation)
    setForm((current) => ({ ...current, address: result.display_name }))
    setSearchResults([])

    const selectedDistance = calculateDistance(restaurantLocation, selectedLocation)
    setLocationStatus(selectedDistance > 10
      ? `Too far to deliver: ${selectedDistance.toFixed(1)} km away. Choose an address within 10 km.`
      : `Delivery available: ${selectedDistance.toFixed(1)} km away.`)
  }

  async function selectMapPosition(position) {
    position = { lat: Number(position.lat.toFixed(6)), lon: Number(position.lon.toFixed(6)) }
    setLocation(position)
    const pinDistance = calculateDistance(restaurantLocation, position)
    setLocationStatus(pinDistance > 10
      ? `Too far to deliver: ${pinDistance.toFixed(1)} km away. Choose a pin within 10 km.`
      : `Finding address for this pin… ${pinDistance.toFixed(1)} km away.`)

    try {
      const response = await fetch(`${API_HOST}/api/address/reverse/?lat=${position.lat}&lon=${position.lon}`)
      const data = await response.json()
      setForm((current) => ({ ...current, address: data.display_name || 'Selected delivery location' }))
      const resolvedDistance = calculateDistance(restaurantLocation, position)
      setLocationStatus(resolvedDistance > 10
        ? `Too far to deliver: ${resolvedDistance.toFixed(1)} km away. Choose a pin within 10 km.`
        : `Delivery pin selected: ${resolvedDistance.toFixed(1)} km away.`)
    } catch {
      setLocationStatus('Pin selected. Please confirm or edit the address.')
    }
  }

  function useCurrentLocation() {
    const isLocalhost = ['localhost', '127.0.0.1'].includes(window.location.hostname)
    if (window.location.protocol !== 'https:' && !isLocalhost) {
      setLocationStatus('Current-location access needs HTTPS. Search and select your address on the map instead.')
      return
    }

    if (!navigator.geolocation) {
      setLocationStatus('Location is not supported by this browser.')
      return
    }

    setLocationStatus('Finding your location…')
    navigator.geolocation.getCurrentPosition(async (position) => {
      const selectedLocation = {
        lat: Number(position.coords.latitude.toFixed(6)),
        lon: Number(position.coords.longitude.toFixed(6)),
      }
      setLocation(selectedLocation)
      try {
        const response = await fetch(`${API_HOST}/api/address/reverse/?lat=${selectedLocation.lat}&lon=${selectedLocation.lon}`)
        const data = await response.json()
        setForm((current) => ({ ...current, address: data.display_name || 'Selected on map' }))
        setLocationStatus('Current location selected')
      } catch {
        setLocationStatus('Location selected. Please confirm the address.')
      }
    }, (geoError) => {
      if (geoError.code === 1) setLocationStatus('Location permission was denied. Enable it in browser settings or search the address below.')
      else if (geoError.code === 2) setLocationStatus('Your location could not be determined. Search the address below.')
      else setLocationStatus('Location request timed out. Search the address below.')
    }, { enableHighAccuracy: true, timeout: 10000 })
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <button type="button" aria-label="Close checkout" onClick={onClose} className="absolute inset-0 bg-[#1F1012]/70 backdrop-blur-sm" />
      <aside className="relative h-full w-full max-w-[520px] overflow-y-auto bg-[#FFF9EF] text-[#2B1719] shadow-2xl">
        {step === 'success' ? (
          <div className="flex h-full flex-col items-center justify-center px-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#C94C35] font-serif text-4xl text-white">✓</span>
            <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.24em] text-[#A84E38]">Order received</p>
            <h2 className="mt-3 font-serif text-5xl">We’re on it.</h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#685E55]">Your order has been sent to the Aahara kitchen.</p>
            <button type="button" onClick={onClose} className="mt-8 h-14 bg-[#2B1719] px-8 text-[9px] font-bold uppercase tracking-[0.18em] text-white">Back to Aahara</button>
          </div>
        ) : (
          <form onSubmit={submitOrder} className="min-h-full">
            <div className="flex h-[82px] items-center justify-between border-b border-[#2B1719]/10 px-6 sm:px-8">
              <div>
                <p className="text-[8px] font-bold uppercase tracking-[0.24em] text-[#A84E38]">Secure checkout</p>
                <h2 className="mt-1 font-serif text-3xl">Complete order</h2>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={onBack || onClose} className="text-xs font-bold uppercase tracking-[0.14em] text-[#685E55]" aria-label="Back to cart">← Back</button>
                <button type="button" onClick={onClose} className="text-2xl" aria-label="Close">×</button>
              </div>
            </div>

            <div className="px-6 py-7 sm:px-8">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#685E55]">Delivery details</p>
              <div className="mt-4 grid gap-4">
                <label>
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#685E55]">Name</span>
                  <input name="name" value={form.name} onChange={updateField} required placeholder="Your name" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
                </label>
                <label>
                  <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#685E55]">Phone</span>
                  <input name="phone" value={form.phone} onChange={updateField} required type="tel" pattern="[0-9+ -]{10,15}" placeholder="Mobile number" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
                </label>
                <label>
                  <div>
                    <div>
                      <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#685E55]">Delivery address</span>
                      <input name="address" value={form.address} onChange={searchAddress} required placeholder="Search house, street or landmark" className="mt-2 h-12 w-full border-b border-[#2B1719]/20 bg-transparent text-sm outline-none focus:border-[#C94C35]" />
                    </div>
                    <div className="mt-2 flex gap-2">
                      <button type="button" onClick={useCurrentLocation} className="h-12 shrink-0 border border-[#C94C35] px-3 text-[9px] font-bold uppercase tracking-[0.12em] text-[#C94C35]">Use location</button>
                    </div>

                    {searchResults.length > 0 && (
                      <div className="mt-2 max-h-36 overflow-y-auto border border-[#2B1719]/10 bg-white">
                        {searchResults.map((result) => (
                          <button key={result.place_id} type="button" onClick={() => selectAddress(result)} className="block w-full border-b border-[#2B1719]/10 px-3 py-3 text-left text-xs leading-5 text-[#685E55] hover:bg-[#F7F1E6]">{result.display_name}</button>
                        ))}
                      </div>
                    )}

                    {locationStatus && <p className="mt-2 text-[10px] text-[#A84E38]">{locationStatus}</p>}

                    <div className="relative z-0 mt-3 h-[240px] overflow-hidden border border-[#2B1719]/10">
                      <MapContainer
                        center={[location?.lat || restaurantLocation.lat, location?.lon || restaurantLocation.lon]}
                        zoom={location ? 16 : 13}
                        scrollWheelZoom
                        className="h-full w-full"
                      >
                        <TileLayer
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        />
                        <MapClickHandler onSelect={selectMapPosition} />
                        <MapFocus location={location} />
                        {location && (
                          <Marker
                            position={[location.lat, location.lon]}
                            icon={markerIcon}
                            draggable
                            eventHandlers={{
                              dragend: (event) => {
                                const point = event.target.getLatLng()
                                selectMapPosition({ lat: point.lat, lon: point.lng })
                              },
                            }}
                          />
                        )}
                      </MapContainer>
                    </div>
                    <p className="mt-2 text-[9px] text-[#685E55]">Tap anywhere on the map or drag the red pin to set the exact delivery point.</p>

                    {distance !== null && (
                      <div className="mt-3 flex justify-between border-l-2 border-[#E7A84B] bg-[#F7F1E6] px-3 py-2 text-[11px] text-[#685E55]">
                        <span>{distance.toFixed(1)} km · {eta}</span>
                        <span className="font-bold text-[#2B1719]">{deliveryFee === null ? 'Outside area' : deliveryFee === 0 ? 'Free delivery' : `₹${deliveryFee}`}</span>
                      </div>
                    )}
                  </div>
                </label>
              </div>

              <div className="mt-8 border-t border-[#2B1719]/10 pt-5">
                <div className="space-y-2 text-xs text-[#685E55]">
                  <div className="flex justify-between"><span>Item subtotal</span><span>₹{subtotal}</span></div>
                  <div className="flex justify-between"><span>Delivery fee</span><span>{deliveryFee === null ? '—' : deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
                  <div className="flex justify-between"><span>Platform & handling</span><span>₹{serviceFee}</span></div>
                  <div className="flex justify-between"><span>Taxes</span><span>₹{taxes}</span></div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#2B1719]/10 pt-4">
                  <span className="text-sm font-bold text-[#2B1719]">Total payable</span>
                  <span className="font-serif text-3xl text-[#2B1719]">₹{deliveryFee === null ? '—' : total}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#685E55]">Payment method</p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {[
                      ['cod', 'Cash on delivery'],
                      ['upi', 'UPI / QR'],
                    ].map(([value, label]) => (
                      <button key={value} type="button" onClick={() => setMethod(value)} aria-pressed={method === value} className={`h-16 border px-4 text-left text-xs font-bold ${method === value ? 'border-[#C94C35] bg-[#C94C35]/8 text-[#C94C35]' : 'border-[#2B1719]/15 text-[#685E55]'}`}>
                        {label}
                      </button>
                    ))}
                  </div>
                  {method === 'upi' && (
                    <p className="mt-3 border-l-2 border-[#E7A84B] pl-3 text-xs leading-5 text-[#685E55]">UPI payment confirmation is available at the next production payment-gateway setup.</p>
                  )}
                </div>
              </div>

              {error && <p className="mt-4 border-l-2 border-[#C94C35] pl-3 text-xs text-[#A84E38]" role="alert">{error}</p>}

              <button type="submit" disabled={loading || deliveryFee === null} className="mt-6 h-14 w-full bg-[#C94C35] text-[10px] font-bold uppercase tracking-[0.18em] text-white disabled:opacity-60">
                {loading ? 'Placing order…' : 'Place order'}
              </button>
            </div>
          </form>
        )}
      </aside>
    </div>
  )
}

export default CheckoutModal
