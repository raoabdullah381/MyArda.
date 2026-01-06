import styles from "./HeroSection.module.scss";
import {
  FaBriefcase,
  FaHandsHelping,
  FaBullhorn,
  FaChevronRight,
} from "react-icons/fa";

export default function HeroSectionPage() {
  return (
    <>
      <section className={styles.heroSec}>
        <div className={styles.actionList}>
          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>
              <FaBriefcase className={styles.actionIconImg} />
            </span>
            <span className={styles.actionText}>Permanent Jobs</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button className={styles.actionButton}>
            <span className={styles.actionIcon}>
              <FaHandsHelping className={styles.actionIconImg} />
            </span>
            <span className={styles.actionText}>Services Offered</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button
            className={`${styles.actionButton} ${styles.actionButtonOutlined}`}
          >
            <span className={styles.actionIcon}>
              <FaBriefcase className={styles.actionIconImg} />
            </span>
            <span className={styles.actionText}>Post a Job</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>

          <button
            className={`${styles.actionButton} ${styles.actionButtonOutlined}`}
          >
            <span className={styles.actionIcon}>
              <FaBullhorn className={styles.actionIconImg} />
            </span>
            <span className={styles.actionText}>Post Services</span>
            <FaChevronRight className={styles.actionArrow} />
          </button>
        </div>
      </section>
      <section className="flex items-center justify-center px-12 pt-14">
        <div className={styles.heading}>
          <h1>We Help employs snd candidates fin the right fit</h1>
        </div>
      </section>
    </>
  )
}
