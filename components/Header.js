import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/Header.module.css'

export default function Header() {
  const router = useRouter()

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link href="/" className={styles.logo}>
          MonPortfolio
        </Link>
        <ul className={styles.navList}>
          <li>
            <Link 
              href="/" 
              className={router.pathname === '/' ? styles.active : ''}
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link 
              href="/about" 
              className={router.pathname === '/about' ? styles.active : ''}
            >
              À propos
            </Link>
          </li>
          <li>
            <Link 
              href="/projects" 
              className={router.pathname === '/projects' ? styles.active : ''}
            >
              Projets
            </Link>
          </li>
          <li>
            <Link 
              href="/contact" 
              className={router.pathname === '/contact' ? styles.active : ''}
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}