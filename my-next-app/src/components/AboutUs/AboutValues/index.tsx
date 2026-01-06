import styles from "./AboutValues.module.scss";
import Image from "next/image";
const VisionMission = () => {
  return (
    <section className={styles.section}>
      <div className="container mx-auto space-y-16">
        <div className={styles.card}>
          <div className={`${styles.row} ${styles.row1}`}>
            <div className={styles.text}>
              <h2>Our Vision</h2>
              <p>
                To be ‘arda’ greatest business success; as a globally
                recognized, admired, and respected institution that is an
                indispensable extension of people’s lives.
              </p>
            </div>

            <div className={styles.media}>
              <Image
                src="/AboutUs/AboutValues1.png"
                alt="Our Vision"
                width={400}
                height={400}
                className={styles.image}
              />
            </div>
          </div>
        </div>

        {/* OUR MISSION */}
        <div className={styles.card}>
          <div className={`${styles.row}`}>
            <div className={styles.media}>
              <Image
                src="/AboutUs/AboutValues2.png"
                alt="Our Mission"
                width={400}
                height={400}
                className={styles.image}
              />
            </div>
            <div className={styles.text}>
              <h2>Our Mission</h2>
              <p>
                To empower individuals globally with tools and information to
                build their lifestyle of choice.
              </p>
            </div>
          </div>
        </div>
        <div className={styles.card}>
          <div className={`${styles.row} ${styles.row1}`}>
            <div className={`${styles.text} ${styles.textShort}`}>
              <h2>Our Commitment</h2>
              <p>
                We’re committed to being more than just a job search platform,
                we’re your career partner,your talent acquisition ally. and your
                regional expert.
              </p>
              <p>
                Whether you’re searching for a job or hiring top talent. we’re
                here to support with you with personalized tools, excerpt
                advice. and a platform that’s designed to meet your unique
                needsYour success is our success
              </p>
            </div>

            <div className={styles.media}>
              <Image
                src="/AboutUs/AboutValues3.png"
                alt="Our Vision"
                width={400}
                height={400}
                className={styles.image}
              />
            </div>
          </div>
        </div>

        {/* OUR MISSION */}
        <div className={styles.card}>
          <div className={`${styles.row}`}>
            <div className={styles.media}>
              <Image
                src="/AboutUs/AboutValues4.png"
                alt="Our Mission"
                width={400}
                height={400}
                className={styles.image}
              />
            </div>
            <div className={`${styles.text} ${styles.textShort}`}>
              <h2>Our roots</h2>
              <p>
                “Arda.pk” is deeply rooted in the MENA region. Bayt-the Arabic
                work for home@- is more than just a name.It symbolizes a
                welcoming home for career opportunities and a trusted space for
                every employer.Our deep understanding of the region’s culture,
                challenges,and aspirations allows us to create solutions that
                truly make a difference
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
