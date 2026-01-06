import styles from "./WhoWeAreBanner.module.scss";
import Image from "next/image";
export default function WhoWeAreBannerPage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.SectionContent}>
          <div className={styles.BannerCards}>
            <div className={styles.BannerCardText}>
              <h1>Who we are</h1>
              <p>
                Arda.pk is a global leader in connecting people and jobs.every
                day, Monster aims to make every workplace happierand more
                productive by transforming the way employsand candidates find
                the right fit. For 30 years, Monster hasworked to transform the
                recruiting industry. Today , the company leverages advanced
                technology using intelligentdigital, social and mobile
                solutions, including the flagship website Monster.com”,
                Monster’s innovative app, and a vast array of products and
                services.
              </p>
            </div>
            <div className={styles.BannerCardImg}>
              <Image
                src="/AboutUs/FindJobsimg.png"
                height={580}
                width={490}
                alt="AboutUsBannerCard"
              />
            </div>
          </div>
          <div className={styles.BannerCardInfo}>
            <h1>We are Andayans</h1>
            <p>
              We’re passionate about solving problems. We take on challenges
              impossible.
            </p>
          </div>
          <div className={styles.BannerFooter}>
            <div className={styles.FooterVal}>
              <span>50+ million</span>
              <p>Job Seekers</p>
            </div>
            <div className={styles.FooterVal}>
              <span>60,000+</span>
              <p>hiring employes</p>
            </div>
            <div className={styles.FooterVal}>
              <span>12</span>
              <p>Countries</p>
            </div>
            <div className={styles.FooterVal}>
              <span>900,000+</span>
              <p>Jo Posts</p>
            </div>
            <div className={styles.FooterVal}>
              <span>400 million+</span>
              <p>Application submitted</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
