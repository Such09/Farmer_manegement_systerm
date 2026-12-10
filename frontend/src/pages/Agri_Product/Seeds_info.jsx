import { useLocation, useNavigate } from 'react-router-dom'

const Seeds_info = () => {
  const location = useLocation()
  const navigate = useNavigate()

  let data = location.state.info

  if (!data) {
    try {
      const raw = new URLSearchParams(location.search).get('data')
      if (raw) data = JSON.parse(raw)
    } catch (e) {
      data = null
    }
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-amber-50 flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold text-gray-700">
          Seed information is not found
        </h2>
        <button onClick={() => navigate(-1)}
          className="rounded-full border border-amber-200 bg-white px-5 py-2 text-sm text-amber-700 transition hover:bg-amber-600 hover:text-white">
          ← back
        </button>
      </div>
    )
  }

  const {
    name,
    image,
    description,
    type,
    brand,
    variety,
    hybrid_code,
    crop_duration,
    characteristics,
    suitable_states = [],
    advantages = [],
    disadvantages = [],
  } = data

  const details = [
    { icon: '🏷️', label: 'Brand', value: brand },
    { icon: '🌿', label: 'Variety', value: variety },
    { icon: '🔖', label: 'Hybrid Code', value: hybrid_code },
    { icon: '📅', label: 'Crop Duration', value: crop_duration },
  ].filter((d) => d.value)

  return (
    <div className="min-h-screen bg-amber-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <button onClick={() => navigate(-1)}
          className="mb-4 rounded-full border border-amber-200 bg-white px-4 py-2 text-sm text-amber-700 transition hover:bg-amber-600 hover:text-white">
          ← Back
        </button>

        {/* Hero */}
        <section className="mb-6 flex flex-col items-center gap-6 rounded-2xl bg-linear-to-br from-amber-600 to-yellow-500 p-6 text-white shadow-lg md:flex-row md:p-8">
          <div className="flex h-52 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white md:w-56">
            <img
              src={image}
              alt={name}
              className="h-full w-full object-contain"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
          <div className="flex-1">
            <span className="inline-block rounded-full bg-white/25 px-3 py-1 text-xs tracking-wide">
              🌱 {type || 'Seed'}
            </span>
            <h1 className="mb-2 mt-3 text-3xl font-bold md:text-4xl">{name}</h1>
            <p className="text-sm leading-relaxed text-white/95 md:text-base">
              {description}
            </p>
          </div>
        </section>

        {/* Quick details */}
        <section className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {details.map((d) => (
            <div key={d.label}
              className="rounded-2xl bg-white p-4 text-center shadow-md">
              <div className="text-2xl">{d.icon}</div>
              <p className="mt-1 text-xs uppercase tracking-wide text-gray-400">
                {d.label}
              </p>
              <p className="mt-0.5 font-semibold text-gray-800">{d.value}</p>
            </div>
          ))}
        </section>

        {/* Boll characteristics */}
        {characteristics && (
          <InfoCard icon="☁️" title="Boll Characteristics" color="border-amber-500">
            <p className="leading-relaxed text-gray-600">{characteristics}</p>
          </InfoCard>
        )}

        {/* Advantages / Disadvantages */}
        <section className="my-5 grid gap-5 md:grid-cols-2">
          <InfoCard icon="✅" title="Advantages" color="border-emerald-500">
            <ul className="divide-y divide-dashed divide-gray-200">
              {advantages.map((a, i) => (
                <li key={i} className="flex gap-2 py-2 text-sm text-gray-600">
                  <span className="font-bold text-emerald-500">✔</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard icon="⚠️" title="Disadvantages" color="border-orange-400">
            <ul className="divide-y divide-dashed divide-gray-200">
              {disadvantages.map((d, i) => (
                <li key={i} className="flex gap-2 py-2 text-sm text-gray-600">
                  <span className="font-bold text-orange-400">✖</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </InfoCard>
        </section>

        {/* Suitable states */}
        <InfoCard icon="📍" title="Suitable States" color="border-green-500">
          <div className="flex flex-wrap gap-3">
            {suitable_states.map((s, i) => (
              <span key={i}
                className="rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm text-green-800">
                {s}
              </span>
            ))}
          </div>
        </InfoCard>
      </div>
    </div>
  )
}

const InfoCard = ({ icon, title, color, children }) => (
  <div className={`rounded-2xl border-t-4 bg-white p-5 shadow-md ${color}`}>
    <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-gray-800">
      <span className="text-xl">{icon}</span>
      {title}
    </h3>
    {children}
  </div>
)

export { Seeds_info }