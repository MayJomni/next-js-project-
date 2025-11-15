import Head from 'next/head'
import Image from 'next/image'
import Layout from '../components/Layout'
import styles from '../styles/Projects.module.css'

const projects = [
  {
    id: 1,
    title: "Application E-commerce",
    description: "Plateforme e-commerce complète avec panier, paiement et administration.",
    image: "/images/project1.jpg",
    technologies: ["React", "Node.js", "MongoDB", "Stripe"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: 2,
    title: "Application Météo",
    description: "Application météo en temps réel avec prévisions sur 7 jours.",
    image: "/images/project2.jpg",
    technologies: ["Next.js", "API REST", "CSS Modules"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: 3,
    title: "Réseau Social",
    description: "Plateforme sociale avec messagerie en temps réel et partage de contenu.",
    image: "/images/project3.jpg",
    technologies: ["React", "Socket.io", "PostgreSQL"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: 4,
    title: "Application de Gestion",
    description: "Outil de gestion de projet avec tableaux Kanban et collaboration d'équipe.",
    image: "/images/project4.jpg",
    technologies: ["Vue.js", "Express", "MySQL"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  }
]

export default function Projects() {
  return (
    <Layout>
      <Head>
        <title>Projets - Mon Portfolio</title>
        <meta name="description" content="Découvrez mes projets de développement web" />
      </Head>

      <div className="container">
        <section className={styles.projects}>
          <h1>Mes Projets</h1>
          <p className={styles.subtitle}>
            Découvrez une sélection de mes réalisations en développement web
          </p>
          
          <div className={styles.projectsGrid}>
            {projects.map(project => (
              <div key={project.id} className={styles.projectCard}>
                <div className={styles.projectImage}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={400}
                    height={250}
                    className={styles.image}
                  />
                </div>
                <div className={styles.projectContent}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className={styles.technologies}>
                    {project.technologies.map(tech => (
                      <span key={tech} className={styles.techTag}>{tech}</span>
                    ))}
                  </div>
                  <div className={styles.projectLinks}>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      Code Source
                    </a>
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={styles.link}
                    >
                      Voir le projet
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  )
}