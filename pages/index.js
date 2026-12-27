import dynamic from 'next/dynamic'
import { gameContent } from '../components/game/content/gameContent'
import DonutLoader from '../components/donut-loader'
import s from '../styles/home.module.css'

const Donut = dynamic(() => import('../components/donut'), {
  ssr: false,
  loading: () => <DonutLoader />
})

// The page and the game share this content, so edit it only there.
const { experience, projects, skills, about } = gameContent
const [now, ...earlier] = experience.sections
const [headline, ...duties] = now.bullets
const email = about.links.find(l => l.platform === 'Email')

const A = ({ href, children, ...rest }) => (
  <a href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
    {children}
  </a>
)

const Page = () => (
  <div className={s.page}>
    <header className={s.hero}>
      <div className={s.intro}>
        <h1>I build AI products for legal teams, from prototype to production.</h1>
        <p>
          I&apos;m Vladislav Šikirjavõi, CTO at <A href={now.url}>{now.company}</A> in Estonia. I lead the
          engineering team and still write and ship the code.
        </p>
        <p className={s.actions}>
          <A className={s.button} href={email.url}>Email me</A>
          <A href="https://www.linkedin.com/in/vladislav-sikirjavoi/">LinkedIn</A>
        </p>
      </div>
      <div className={s.donut}><Donut /></div>
    </header>

    <section className={s.now}>
      <h2>{now.role} at {now.company}</h2>
      <p className={s.when}>{now.period}</p>
      <p className={s.headline}>{headline}</p>
      <ul>{duties.map(d => <li key={d}>{d}</li>)}</ul>
    </section>

    <section>
      <h2>Projects</h2>
      {projects.sections.map(p => (
        <article key={p.name} className={s.row}>
          <h3>
            {p.links
              ? p.links.map(l => <A key={l.url} href={l.url}>{l.name}</A>)
              : p.url ? <A href={p.url}>{p.name}</A> : p.name}
          </h3>
          <p>{p.description}</p>
        </article>
      ))}
    </section>

    <section>
      <h2>Skills</h2>
      <dl className={s.skills}>
        {skills.sections.map(k => (
          <div key={k.label}>
            <dt>{k.label}</dt>
            <dd>{k.items}</dd>
          </div>
        ))}
      </dl>
    </section>

    <section>
      <h2>Before Avokaado</h2>
      {earlier.map(j => (
        <article key={j.role} className={s.row}>
          <div>
            <h3>{j.role}</h3>
            <p><A href={j.url}>{j.company}</A><br />{j.period}</p>
          </div>
          <ul>{j.bullets.map(b => <li key={b}>{b}</li>)}</ul>
        </article>
      ))}
      <article className={s.row}>
        <h3>Education</h3>
        <ul>
          {about.education.map(e => (
            <li key={e.year}>{e.year}, {e.url ? <A href={e.url}>{e.text}</A> : e.text}</li>
          ))}
        </ul>
      </article>
    </section>

    <section className={s.contact}>
      <img src="/images/logo.jpg" alt="Vladislav Šikirjavõi" width="860" height="1068" loading="lazy" />
      <div>
        <h2>Say hello</h2>
        <p className={s.mail}><A href={email.url}>{email.label}</A></p>
        <p>
          {about.links.filter(l => l !== email).map(l => <A key={l.url} href={l.url}>{l.platform}</A>)}
        </p>
        <p>Born in Haapsalu, Estonia. Away from work: {about.interests}.</p>
      </div>
    </section>
  </div>
)

export default Page
