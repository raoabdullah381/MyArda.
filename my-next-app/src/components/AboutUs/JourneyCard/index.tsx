import styles from "./JourneyCard.module.scss";
export default function JourneyCardPage() {
  return (
    <section className={styles.section}>
      <div className={styles.card}>
        {/* LEFT */}
        <div className={styles.left}>
          <div className={styles.leftHead}>
            <h2>
              We saw
              <span>people struggling to find</span>
            </h2>
          </div>

          <p>service experts around them with the right skill</p>

          <h3>That is where our journey started</h3>
        </div>

        {/* <div className={styles.divider} /> */}

        {/* RIGHT */}
        <div className={styles.right}>
          <p>
            We have been in your shoes, we have struggled too, and we built
            ‘arda’ with a strong base of integrity and ethics, from our
            experience and your continuous feedback. Using technology to iron
            out the small difficulties in a broken process, has helped us make
            huge leaps of change. And by listening to you, we improve, we
            change, and we grow, all the while helping you focus on all those
            more important things in your life.
          </p>

          <div className={styles.buttonWrap}>
            <button>VIEW SERVICES</button>
          </div>
        </div>
      </div>
    </section>
  );
}
