import Image from 'next/image'
import styles from './AboutCentre.module.scss'

const AboutCentre = () => {
  return (
    <section className={styles.section}>
      <div className={styles.wrapper}>
        <div className={styles.imageBox}>
          <Image
            src="Home/about-centre/about-girl.svg"
            alt="Mobile app user"
            fill
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <h2 className={styles.heading}>You are at the centre of our world</h2>

          <div className={styles.card}>
            <p>
              <span className={styles.brandRed}>arda</span> brings you the best
              of experts in Home and local services, Home Maintenance,
              Appliances repairs, Utility services, Lifestyle services, Beauty
              and health services, Repairs and maintenance, and other
              professional local service providers, right where you are, at your
              convenient time. We have built our services and technology from a
              customers view, so our services are centred around the customers
              needs.
            </p>
          </div>

          <div className={styles.card}>
            <p>
              <span className={styles.brandRed}>Arda</span> brings you the best
              of experts in Home and local services, Home Maintenance,
              Appliances repairs, Utility services, Lifestyle services, Beauty
              and health services, Repairs and maintenance, and other
              professional local service providers, right where you are, at your
              convenient time. We have built our services and technology from a
              customers view, so our services are centred around the customers
              needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutCentre
