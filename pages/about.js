import Head from 'next/head'
import Image from 'next/image'
import Layout from '../components/Layout'
import styles from '../styles/About.module.css'

export default function About() {
  return (
    <Layout>
      <Head>
        <title>À propos - Mon Portfolio</title>
        <meta name="description" content="En savoir plus sur mon parcours et mes compétences" />
      </Head>

      <div className="container">
        <section className={styles.about}>
          <h1>À propos de moi</h1>
          
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <p>
                Développeur full stack passionné avec 3 ans d'expérience dans la création 
                d'applications web modernes et performantes. Je suis spécialisé dans 
                l'écosystème JavaScript et j'adore relever de nouveaux défis techniques.
              </p>
              
              <h2>Mon Parcours</h2>
              <p>
                Après une formation en développement web, j'ai travaillé sur divers projets 
                allant des sites vitrines aux applications web complexes. J'accorde une 
                importance particulière à la qualité du code et à l'expérience utilisateur.
              </p>

              <h2>Ce que je fais</h2>
              <ul>
                <li>Développement d'applications web responsive</li>
                <li>Création d'APIs RESTful</li>
                <li>Optimisation des performances</li>
                <li>Intégration de designs modernes</li>
                <li>Collaboration en équipe avec Git</li>
              </ul>
            </div>
            
            <div className={styles.aboutImage}>
              <Image
                src="/images/about.jpg"
                alt="À propos de moi"
                width={400}
                height={500}
                className={styles.image}
              />
            </div>
          </div>
        </section>
      </div>
    </Layout>
  )
}