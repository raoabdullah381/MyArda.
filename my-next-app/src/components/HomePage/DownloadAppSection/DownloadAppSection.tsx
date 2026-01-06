// src/components/homepage/DownloadAppSection.tsx
import Image from 'next/image'
import styles from './DownloadAppSection.module.scss'

export default function DownloadAppSection() {
  return (
    <section className={styles.section}>
      <div className="container mx-auto px-9">
        {/* Top Main Heading */}
        <div className={styles.main}>
          <h2 className={styles.mainHeading}>Download our App</h2>
          <p className={styles.subText}>
            Available for iOS and Android devices.
          </p>
        </div>

        <div className={styles.contentGrid}>
          {/* Left Image */}
          <div className={styles.imageSide}>
            <div className={styles.phoneImage}>
              <Image
                src="/downloadsec/download.png" // <-- Yahan hand with phone wali image daalen
                alt="Arda App on Phone"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className={styles.textSide}>
            {/* Tabs */}
            <div className={styles.tabs}>
              <span className={styles.activeTab}>Permanent Jobs</span>
              <span className={styles.inactiveTab}>Services</span>
            </div>

            {/* Right Section Text */}
            <h3 className={styles.rightHeading}>
              Access to job listing near you
            </h3>
            <p className={styles.rightSubText}>
              Available for iOS and Android devices.
            </p>
            <p className={styles.appName}>Get ‘arda’ App</p>

            <button className={styles.getStartedBtn}>Get Started</button>
          </div>
        </div>
      </div>
    </section>
  )
}
