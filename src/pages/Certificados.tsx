import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { profile } from '../content/profile'

function ShieldIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} width={48} height={48} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  )
}

export default function Certificados() {
  const { certificates, skills } = profile

  return (
    <>
      <Helmet>
        <title>Certificados // Riquelme Ferreira</title>
        <meta name="description" content="Certificados e formação — Alura, ONE, Proz, SOS e mais." />
      </Helmet>
      <main className="apresentacao apresentacao--stack">
        <section className="apresentacao__conteudo page-intro">
          <p className="apresentacao__eyebrow">{certificates.eyebrow}</p>
          <h1 className="apresentacao__conteudo__titulo">
            {certificates.titleLead} <strong className="titulo-destaque">{certificates.titleHighlight}</strong>
          </h1>
          <p className="apresentacao__conteudo__texto">{certificates.intro}</p>

          <div className="cert-grid">
            {certificates.items.map((c, i) => (
              <motion.article
                key={c.id}
                className="cert-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <img src={c.image} alt={c.imageAlt} width={72} height={72} />
                <div className="cert-card__body">
                  <h2>
                    {c.id === 'proz' && (
                      <>
                        Técnico em <strong className="titulo-destaque">Desenvolvimento de Sistemas</strong>
                      </>
                    )}
                    {c.id === 'alura' && (
                      <>
                        Curso de Desenvolvimento de Sistemas{' '}
                        <strong className="titulo-destaque">Alura em parceria com Oracle Next Education</strong>
                      </>
                    )}
                    {c.id === 'sos' && (
                      <>
                        Microsoft Office Specialist: <strong className="titulo-destaque">Expert (Office 2019)</strong>
                      </>
                    )}
                  </h2>
                  <p>{c.meta}</p>
                  {'sub' in c && c.sub ? <p>{c.sub}</p> : null}
                  <ul>
                    {c.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}

            <motion.article
              className="cert-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
            >
              <div className="cert-card__icon" aria-hidden>
                <ShieldIcon />
              </div>
              <div className="cert-card__body">
                <h2>
                  <strong className="titulo-destaque">{certificates.stackCard.title}</strong> {certificates.stackCard.subtitle}
                </h2>
                <p>{certificates.stackCard.body}</p>
                <div className="skill-stack" style={{ marginTop: '0.75rem' }}>
                  {skills.map((s) => (
                    <span key={s} className="skill-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          </div>
        </section>
      </main>
    </>
  )
}
