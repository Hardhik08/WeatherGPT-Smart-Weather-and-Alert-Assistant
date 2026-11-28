import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export default function WeatherCharts({ hourly }) {
  if (!hourly?.length) return null

  const data = hourly.map((item) => ({
    hour: item.time
      ? new Date(item.time).toLocaleTimeString([], { hour: '2-digit' })
      : 'Unknown',
    temperature: item.temperature_c,
    precipitation: item.precipitation_mm,
    probability: item.precipitation_probability,
    wind: item.wind_speed_kmh,
  }))

  return (
    <section className="weather-charts">
      <article>
        <h3>Temperature trend</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={data}>
            <CartesianGrid stroke="#1a3045" strokeDasharray="3 3" />
            <XAxis dataKey="hour" tick={{ fill: '#7f93a8', fontSize: 9 }} />
            <YAxis tick={{ fill: '#7f93a8', fontSize: 9 }} unit="°C" />
            <Tooltip />
            <Line type="monotone" dataKey="temperature" name="Temperature (°C)" stroke="#67ccef" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </article>
      <article>
        <h3>Precipitation</h3>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data}>
            <CartesianGrid stroke="#1a3045" strokeDasharray="3 3" />
            <XAxis dataKey="hour" tick={{ fill: '#7f93a8', fontSize: 9 }} />
            <YAxis tick={{ fill: '#7f93a8', fontSize: 9 }} unit=" mm" />
            <Tooltip />
            <Bar dataKey="precipitation" name="Precipitation (mm)" fill="#4ab0d1" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </article>
      <article>
        <h3>Wind trend</h3>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={data}>
            <CartesianGrid stroke="#1a3045" strokeDasharray="3 3" />
            <XAxis dataKey="hour" tick={{ fill: '#7f93a8', fontSize: 9 }} />
            <YAxis tick={{ fill: '#7f93a8', fontSize: 9 }} unit=" km/h" />
            <Tooltip />
            <Line type="monotone" dataKey="wind" name="Wind (km/h)" stroke="#78d4c4" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </article>
    </section>
  )
}
