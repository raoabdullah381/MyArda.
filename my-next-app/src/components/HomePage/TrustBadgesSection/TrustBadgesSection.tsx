// src/components/homepage/TrustBadgesSection.tsx
import Image from 'next/image'
import styles from './TrustBadgesSection.module.scss'

const badges = [
  {
    title: 'Globally Trusted BRAND',
    img: '/Home/trustedbadges/1.svg',
    colorLeft: '#FDE047',
    colorRight: '#EAB308',
  },
  {
    title: 'Verified Service Partners',
    img: '/Home/trustedbadges/2.svg',
    colorLeft: '#86EFAC',
    colorRight: '#22C55E',
  },
  {
    title: 'Service Warranty',
    img: '/Home/trustedbadges/3.svg',
    colorLeft: '#93C5FD',
    colorRight: '#3B82F6',
  },
  {
    title: '24/7 Customer Support',
    img: '/Home/trustedbadges/4.svg',
    colorLeft: '#D8B4FE',
    colorRight: '#A855F7',
  },
  {
    title: 'Secure Payment Options',
    img: '/Home/trustedbadges/5.svg',
    colorLeft: '#FCA5A5',
    colorRight: '#EF4444',
  },
  {
    title: 'Awesome App Features',
    img: '/Home/trustedbadges/6.svg',
    colorLeft: '#A5B4FC',
    colorRight: '#6366F1',
  },
]

export default function TrustBadgesSection() {
  return (
    <section className={styles.section}>
      <div className="container mx-auto px-9">
        <div className="flex justify-between">
          {badges.map((badge, index) => (
            <div key={index} className={styles.badgeCard}>
              <div
                className={styles.iconWrapper}
                style={{
                  background: `linear-gradient(90deg, ${badge.colorLeft} 0%, ${badge.colorRight} 100%)`,
                }}
              >
                {badge.img && (
                  <Image
                    src={badge.img}
                    alt="badge icon"
                    width={20}
                    height={20}
                    className="object-contain"
                  />
                )}
              </div>
              <p className={styles.title}>{badge.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
