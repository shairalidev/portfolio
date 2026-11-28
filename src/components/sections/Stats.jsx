import { profile } from '../../lib/content';

const Stats = () => (
  <section className="section section--tight" aria-label="At a glance">
    <div className="container">
      <dl className="stats">
        {profile.stats.map((s) => (
          <div key={s.label} className="stats__item">
            <dt className="stats__label">{s.label}</dt>
            <dd className="stats__value">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Stats;
