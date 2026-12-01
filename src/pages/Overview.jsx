import { kpis } from '../data/dashboard.js'
import MetricGrid from '../components/MetricGrid.jsx'
import Panel from '../components/Panel.jsx'

const pick = (...labels) => kpis.filter((kpi) => labels.includes(kpi.label))

const shortcuts = [
  { href: '#tren', title: 'What does the Steam market look like?', text: 'Releases and estimated revenue by year.' },
  { href: '#genre', title: 'Which genres earn more?', text: 'Revenue, success rates, and competition by genre.' },
  { href: '#benchmark', title: 'Which price should I pick?', text: 'Success rate by price range, filtered to your genre.' },
  { href: '#metodologi', title: 'How reliable are these numbers?', text: 'Definitions, assumptions, and limitations.' },
]

const findings = [
  { head: 'Revenue is highly concentrated.', body: 'The top 1% of games account for 77.2% of estimated revenue; the median game has about 10,000 owners.', so: 'Plan for the typical outcome: the 200,000-owner success bar is 20× the median game.' },
  { head: 'Low prices do not guarantee high revenue.', body: 'The US$0.01–5 tier contains 53.2% of games but only 14.5% of revenue.', so: 'The cheapest tier is also the most crowded one.' },
  { head: 'Revenue is spread across several tiers.', body: 'The US$5–15 and over-US$30 tiers each account for about 29–30% of revenue.', so: 'No single price owns the market, so genre and positioning matter.' },
  { head: 'The highest success rate is in the US$15–30 tier (about 9%).', body: 'Sample size and genre still change this picture.', so: 'Check the benchmark for your own genre before settling on a price.' },
]

function Overview() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Most Steam games stay small. <em>Your price</em> is one lever you can set with data.</h1>
          <p>
            Before you release on Steam, see how crowded the market is, which genres and price ranges
            produce successful games, and where your planned price sits. These are descriptive estimates,
            not a guarantee of results.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#benchmark">Benchmark my price →</a>
            <a className="btn btn-ghost" href="#tren">See the market first</a>
          </div>
        </div>
      </section>

      <h2 className="section-title">1. How big and how crowded</h2>
      <MetricGrid className="three" items={pick('Total games', 'Estimated total revenue', 'Free games')} />
      <h2 className="section-title">2. How uneven the outcomes are</h2>
      <MetricGrid className="three" items={pick('Median owners per game', 'Success rate', 'Revenue from top 1% of games')} />
      <h2 className="section-title">3. Price and quality</h2>
      <MetricGrid className="three" items={pick('Median paid-game price', 'Median positive review ratio')} />

      <Panel title="What this means for a developer" description="Based on the cleaned Steam dataset.">
        <ul className="finding-list">
          {findings.map((item) => (
            <li key={item.head}>
              <strong>{item.head}</strong> {item.body}
              <span className="implication"> {item.so}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel title="Where to go next" description="Follow the numbered path, or jump to the question you have.">
        <div className="shortcut-grid">
          {shortcuts.map((shortcut) => (
            <a className="shortcut-card" href={shortcut.href} key={shortcut.href}>
              <strong>{shortcut.title}</strong>
              <span>{shortcut.text}</span>
              <span className="shortcut-arrow" aria-hidden="true"></span>
            </a>
          ))}
        </div>
      </Panel>
    </>
  )
}

export default Overview
