// src/components/homepage/EarnWithArdaSection.tsx
import Image from 'next/image'
import styles from './EarnWithArdaSection.module.scss'

export default function EarnWithArdaSection() {
  return (
    <section className={styles.section}>
      <div className="container px-4 mx-auto">
        {/* Top Heading */}
        <h2 className={styles.mainHeading}>
          Earn money with ‘arda.pk’
          <span className={styles.subHeading}>Drive and earn money</span>
        </h2>

        <div className={styles.cards}>
          <div className={styles.cardWrapper}>
            {/* Circular Image */}
            <div className={styles.imageCircle}>
              <Image
                src="/earnarda/1.png"
                alt="1"
                fill
                className="object-cover rounded-full"
              />
            </div>

            {/* Text Card */}
            <div className={styles.textCard}>
              <h3 className={styles.cardTitle}>Drive and earn money</h3>
              <p className={styles.description}>
                'Join over 4.5 million partners worldwide that earn with Bolt.
                For drivers, couriers, merchants, and fleet owners looking for
                new ways to boost revenue.
                <br />
                <span className="text-[#a3e635] text-lg font-bold">
                  Earn money as a 'arda Specialist'
                </span>
                <br />
                Register and earn money <br /> Our 200+ million partners will
                send you plenty of tasks requests. When demand is high, you can
                earn even more...'
              </p>
              <button className={styles.registerBtn}>Register Now</button>
            </div>
          </div>

          <span className={styles.subHeading2}>
            Grow your transport Business
          </span>
          <div className={styles.cardWrapper}>
            {/* Text Card */}
            <div className={styles.textCard}>
              <h3 className={styles.cardTitle}>Drive and earn money</h3>
              <p className={styles.description}>
                'Join over 4.5 million partners worldwide that earn with Bolt.
                For drivers, couriers, merchants, and fleet owners looking for
                new ways to boost revenue.
                <br />
                <span className="text-[#a3e635] text-lg font-bold">
                  Earn money as a 'arda Specialist'
                </span>
                <br />
                Register and earn money <br /> Our 200+ million partners will
                send you plenty of tasks requests. When demand is high, you can
                earn even more...'
              </p>
              <button className={styles.registerBtn}>Register Now</button>
            </div>

            {/* Circular Image */}
            <div className={styles.imageCircle}>
              <Image
                src="/earnarda/2.png"
                alt="1"
                fill
                className="object-cover rounded-full"
              />
            </div>
          </div>

          <span className={styles.subHeading2}>
            Increase your income & reach new customer
          </span>
          <div className={styles.cardWrapper}>
            {/* Circular Image */}
            <div className={styles.imageCircle}>
              <Image
                src="/earnarda/3.png"
                alt="1"
                fill
                className="object-cover rounded-full"
              />
            </div>

            {/* Text Card */}
            <div className={styles.textCard}>
              <h3 className={styles.cardTitle}>Drive and earn money</h3>
              <p className={styles.description}>
                'Join over 4.5 million partners worldwide that earn with Bolt.
                For drivers, couriers, merchants, and fleet owners looking for
                new ways to boost revenue.
                <br />
                <span className="text-[#a3e635] text-lg font-bold">
                  Earn money as a 'arda Specialist'
                </span>
                <br />
                Register and earn money <br /> Our 200+ million partners will
                send you plenty of tasks requests. When demand is high, you can
                earn even more...'
              </p>
              <button className={styles.registerBtn}>Register Now</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
