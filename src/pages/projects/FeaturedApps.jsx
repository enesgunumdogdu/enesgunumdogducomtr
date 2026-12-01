import { AppCard, SectionHeader } from '../../components/ui'
import { apps } from '../../data/site'

// Side projects on the Work page: the shared app card in its long form.
// Live apps link their App Store page.

function FeaturedApps() {
  return (
    <section id="side-projects" className="section section--flush-top" aria-labelledby="apps-title">
      <SectionHeader
        title="Side projects."
        id="apps-title"
        lede="Small apps I make in my own time."
      />
      <div className="app-grid">
        {apps.map((app) => (
          <AppCard key={app.id} app={app} long />
        ))}
      </div>
    </section>
  )
}

export default FeaturedApps
