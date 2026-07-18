import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { concepts } from '@shared/concepts.js'
import ComponentsDemo from '@concepts/01-components/react/ComponentsDemo'
import PropsEventsDemo from '@concepts/02-props-events/react/PropsEventsDemo'
import LocalStateDemo from '@concepts/03-local-state/react/LocalStateDemo'

const conceptComponents = {
  '01-components': ComponentsDemo,
  '02-props-events': PropsEventsDemo,
  '03-local-state': LocalStateDemo,
}

function ConceptPage({ conceptId }) {
  const Component = conceptComponents[conceptId]
  if (!Component) return <p>Concept not found.</p>
  return <Component />
}

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const currentId = location.pathname.split('/').pop()

  return (
    <div className="layout">
      <aside className="sidebar">
        <h1>Vue → React</h1>
        <p className="tag">React 18 runner</p>
        <nav>
          <ul>
            {concepts.map((concept) => (
              <li key={concept.id}>
                <button
                  type="button"
                  className={`nav-link ${currentId === concept.id ? 'active' : ''} ${!concept.available ? 'disabled' : ''}`}
                  disabled={!concept.available}
                  onClick={() => navigate(`/concept/${concept.id}`)}
                >
                  <span className="nav-id">{concept.id.split('-')[0]}</span>
                  {concept.title}
                  {!concept.available && <span className="badge">soon</span>}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <p className="sidebar-foot">
          Edit code in <code>concepts/</code>
        </p>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<Navigate to="/concept/01-components" replace />} />
          {concepts
            .filter((c) => c.available)
            .map((concept) => (
              <Route
                key={concept.id}
                path={`/concept/${concept.id}`}
                element={<ConceptPage conceptId={concept.id} />}
              />
            ))}
        </Routes>
      </main>
    </div>
  )
}
