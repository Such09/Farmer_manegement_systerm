import { useLocation, useNavigate } from 'react-router-dom'

const Fertilizer_info = () => {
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
      <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold text-gray-700">
          Fertilizer detail is not found.
        </h2>
        <button onClick={() => navigate(-1)}
          className="rounded-full border border-green-200 bg-white px-5 py-2 text-sm text-green-700 transition hover:bg-green-700 hover:text-white">
          ← Back
        </button>
      </div>
    )
  }

  const {
    name,
    image,
    description,
    application_method,
    application_timing,
    advantages = [],
    disadvantages = [],
    precautions = [],
  } = data

  return (
    <div className="min-h-screen bg-green-50 px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <button onClick={() => navigate(-1)}
          className="mb-4 rounded-full border border-green-200 bg-white px-4 py-2 text-sm text-green-700 transition hover:bg-green-700 hover:text-white">
          ← Back
        </button>

        {/* Hero */}
        <section className="mb-6 flex flex-col items-center gap-6 rounded-2xl bg-linear-to-br from-green-700 to-green-500 p-6 text-white shadow-lg md:flex-row md:p-8">
          <div className="flex h-52 w-full shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white md:w-56">
            <img src={image} alt={name}
              className="h-full w-full object-contain"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>
          <div className="flex-1">
            <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs tracking-wide">
              Fertilizer
            </span>
            <h1 className="mb-2 mt-3 text-3xl font-bold md:text-4xl">{name}</h1>
            <p className="text-sm leading-relaxed text-white/95 md:text-base">
              {description}
            </p>
          </div>
        </section>

        {/* Application info */}
        <section className="mb-5 grid gap-5 md:grid-cols-2">
          <InfoCard icon="🌱" title="Application Method" color="border-green-500">
            <p className="leading-relaxed text-gray-600">{application_method}</p>
          </InfoCard>
          <InfoCard icon="⏰" title="Application Timing" color="border-green-500">
            <p className="leading-relaxed text-gray-600">{application_timing}</p>
          </InfoCard>
        </section>

        {/* Advantages / Disadvantages */}
        <section className="mb-5 grid gap-5 md:grid-cols-2">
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

        {/* Precautions */}
        <InfoCard icon="🛡️" title="Precautions" color="border-yellow-400">
          <div className="flex flex-wrap gap-3">
            {precautions.map((p, i) => (
              <span key={i}
                className="rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-sm text-yellow-800">
                {p}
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

export { Fertilizer_info }