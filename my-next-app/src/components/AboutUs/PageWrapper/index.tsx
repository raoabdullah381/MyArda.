import styles from "./PageWrapper.module.scss";

const AboutUsPageWrapper = ({ children }: { children: React.ReactNode }) => {
  return <div className={styles.wrapper}>{children}</div>;
};

export default AboutUsPageWrapper;
