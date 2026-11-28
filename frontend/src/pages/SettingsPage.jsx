import { useApp } from '../context/AppContext'
import { Database, Globe2, ShieldCheck } from 'lucide-react'
import { environment } from '../config/environment'

export default function SettingsPage() {
  const { backendStatus } = useApp()

  return (
    <div className="settings-layout">
      <section>
        <div className="section-heading">
          <Globe2 size={18} />
          <div><span>Connection</span><strong>Backend configuration</strong></div>
        </div>
        <dl>
          <div><dt>API base URL</dt><dd>{environment.apiBaseUrl}</dd></div>
          <div><dt>Backend state</dt><dd>{backendStatus.state}</dd></div>
          <div><dt>Map tiles</dt><dd>OpenStreetMap / CARTO / OpenTopoMap</dd></div>
        </dl>
      </section>
      <section>
        <div className="section-heading">
          <Database size={18} />
          <div><span>Data ownership</span><strong>Provider and persistence</strong></div>
        </div>
        <p>Weather, routes, traffic, alerts, and saved locations are loaded only through the Flask API contract.</p>
      </section>
      <section>
        <div className="section-heading">
          <ShieldCheck size={18} />
          <div><span>Security</span><strong>Credential handling</strong></div>
        </div>
        <p>No Gemini, TomTom, database, or Flask secrets are read by this frontend. Configure backend credentials only in the Flask environment.</p>
      </section>
    </div>
  )
}
