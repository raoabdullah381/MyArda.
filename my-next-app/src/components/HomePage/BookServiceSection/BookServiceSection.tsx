// src/components/homepage/EarnWithUsSection.tsx
import Image from 'next/image'
import styles from './BookServiceSection.module.scss'
import { Button } from '@/components/ui/button'


const BookServiceSection = () => {
  return (
    <section className={styles.section}>
      <div>
        {/* Top Heading */}
        <h2 className={styles.heading}>
          Got a Problem? Get a Pro—Fast, Easy, Reliable
        </h2>

        <div className={styles.main}>
          {/* Left Image */}
          <div className={styles.cardimg}>
            <Image
              src="/Home/BookService/1.png" // <-- Yahan apna main image path daalen
              alt="Pro with phone"
              fill
              className="absolute object-fit"
            />
          </div>

          {/* Right Content Card */}
          <div className={styles.contentCard}>
            <p className={styles.paragraphup}>
              Join over 4.5 million partners worldwide that earn with Bolt. For
              drivers, couriers, merchants, and fleet owners looking for new
              ways to boost revenue.
            </p>

            <h3 className={styles.subHeading}>
              Earn money as a ‘arda Specialist’
            </h3>

            <p className={styles.paragraghdown}>
              Register and earn money
              <br />
              Our 200+ million partners will send you plenty of tasks requests.
              When demand is high, you can earn even more.
            </p>

            <div className={styles.booknow_btn}>
              <Button variant="bookservice-btn" size="bookservice_btn">
                BOOK NOW
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BookServiceSection