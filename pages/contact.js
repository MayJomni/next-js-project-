import Head from 'next/head'
import { useState } from 'react'
import Layout from '../components/Layout'
import styles from '../styles/Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Ici vous ajouterez la logique d'envoi du formulaire
    console.log('Formulaire envoyé:', formData)
    alert('Message envoyé avec succès!')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <Layout>
      <Head>
        <title>Contact - Mon Portfolio</title>
        <meta name="description" content="Contactez-moi pour discuter de votre projet" />
      </Head>

      <div className="container">
        <section className={styles.contact}>
          <h1>Contactez-moi</h1>
          <p className={styles.subtitle}>
            Vous avez un projet en tête ? Discutons-en !
          </p>

          <div className={styles.contactContent}>
            <div className={styles.contactInfo}>
              <h2>Mes Coordonnées</h2>
              <div className={styles.contactItem}>
                <h3>Email</h3>
                <p>contact@monportfolio.com</p>
              </div>
              <div className={styles.contactItem}>
                <h3>Téléphone</h3>
                <p>+33 1 23 45 67 89</p>
              </div>
              <div className={styles.contactItem}>
                <h3>Localisation</h3>
                <p>Paris, France</p>
              </div>
            </div>

            <form className={styles.contactForm} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Nom</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn">
                Envoyer le message
              </button>
            </form>
          </div>
        </section>
      </div>
    </Layout>
  )
}