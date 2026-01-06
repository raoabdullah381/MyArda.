// src/components/homepage/StatsSection.tsx
import Image from 'next/image'
import styles from './StatsSection.module.scss'

const stats = [
  { img: '/Home/stats/1.svg', number: '200.000+', label: 'CLIENTS' },
  { img: '/Home/stats/2.svg', number: '80.000+', label: 'SPECIALISTS' },
  { img: '/Home/stats/3.svg', number: 'in 12+', label: 'COUNTRIES' },
  { img: '/Home/stats/4.svg', number: '5000+', label: 'COMPANIES' },
  { img: '/Home/stats/5.svg', number: 'TOP 5', label: 'RANKING' },
  { img: '/Home/stats/6.svg', number: '3+', label: 'ABC' },
]

export default function StatsSection() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="flex justify-between">
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <div className={styles.topIcon}>
                {stat.img && (
                  <Image
                    src={stat.img}
                    alt="stat icon"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                )}
              </div>

              <div className={styles.content}>
                <p className={styles.number}>{stat.number}</p>
                <p className={styles.label}>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
