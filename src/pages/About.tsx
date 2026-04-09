import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { profile } from '../content/profile'

export default function About() {
  const { about, skills } = profile

  return (
    <>
      <Helmet>
        <title>Sobre // Riquelme Ferreira</title>
        <meta
          name="description"
          content="Sobre Riquelme Ferreira — trajetória em TI, Cyber Security e desenvolvimento."
        />
      </Helmet>
      <main className="apresentacao apresentacao--about">
        <motion.section
          className="apresentacao__conteudo"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <p className="apresentacao__eyebrow">{about.eyebrow}</p>
          <h1 className="apresentacao__conteudo__titulo">
            Sobre <strong className="titulo-destaque">mim</strong>
          </h1>
          <p className="apresentacao__conteudo__texto">
            Sou <strong>Riquelme Ferreira da Silva</strong>, estudante de{' '}
            <strong>Técnico em Desenvolvimento de Sistemas</strong> na PROZ Educação e aluno da{' '}
            <strong>Alura</strong> em parceria com a <strong>Oracle Next Education</strong>. Tenho vivência em
            ambientes corporativos de TI — suporte, redes e resolução de incidentes — e estou direcionando minha
            carreira para <strong>Cyber Security</strong>, unindo fundamentos de infraestrutura com desenvolvimento
            seguro e boas práticas (menor superfície de ataque, saneamento de ambientes e cultura de segurança).
          </p>
          <p className="apresentacao__conteudo__texto">
            Trabalho com <strong>Python</strong> e <strong>Java</strong>, interfaces com <strong>HTML</strong> e{' '}
            <strong>CSS</strong>, dados com <strong>SQL</strong>, e estudo implantação em nuvem com{' '}
            <strong>AWS</strong>, automação e isolamento com <strong>Docker</strong> e administração em{' '}
            <strong>Linux</strong> — habilidades que quero aprofundar no contexto de segurança ofensiva e defensiva,
            DevSecOps e hardening.
          </p>
          <div className="skill-stack" aria-label="Stack em foco">
            {skills.map((s) => (
              <motion.span key={s} className="skill-tag" whileHover={{ y: -2 }}>
                {s}
              </motion.span>
            ))}
          </div>
        </motion.section>
        <motion.div
          className="apresentacao__imagem-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="hud-frame">
            <img className="apresentacao__imagem" src={profile.home.image} alt={profile.home.imageAlt} />
            <span className="hud-frame__label">Visual // ID-01</span>
          </div>
        </motion.div>
      </main>
    </>
  )
}
