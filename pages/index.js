import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import Layout from '../components/Layout'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>Accueil - Mon Portfolio</title>
        <meta name="description" content="Page d'accueil de mon portfolio" />
      </Head>

      {/* Section Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h1>Bonjour, je suis John Doe</h1>
              <p className={styles.subtitle}>Développeur Full Stack passionné</p>
              <p className={styles.description}>
                Je crée des applications web modernes avec React, Next.js et Node.js. 
                Passionné par le code propre et les expériences utilisateur exceptionnelles.
              </p>
              <div className={styles.ctaButtons}>
                <Link href="/projects" className="btn btn-primary">
                  Voir mes projets
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Me contacter
                </Link>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image
                src="/images/profile.jpg"
                alt="Photo de profil"
                width={400}
                height={400}
                className={styles.profileImage}
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section Compétences */}
      <section className={styles.skills}>
        <div className="container">
          <h2 className="text-center">Compétences Techniques</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skillCategory}>
              <h3>Frontend</h3>
              <ul>
                <li>React.js</li>
                <li>Next.js</li>
                <li>TypeScript</li>
                <li>CSS/SASS</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Backend</h3>
              <ul>
                <li>Node.js</li>
                <li>Express</li>
                <li>MongoDB</li>
                <li>PostgreSQL</li>
              </ul>
            </div>
            <div className={styles.skillCategory}>
              <h3>Outils</h3>
              <ul>
                <li>Git & GitHub</li>
                <li>Docker</li>
                <li>VS Code</li>
                <li>Figma</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}