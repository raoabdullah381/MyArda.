import styles from './Hero.module.scss';
import Image from 'next/image';

interface HeroStepProps {
  icon: string
  title: string
  description: string
  showConnector?: boolean
}

const HeroStep: React.FC<HeroStepProps> = ({
  icon,
  title,
  description,
  showConnector = true,
}) => {
  return (
    <div className={styles.step}>
      <div className={styles.stepCircle}>
        <Image src={icon} alt={title} width={20} height={20} />
      </div>

      <div>
        <h3 className={styles.stepTitle}>{title}</h3>
        <p className={styles.stepDesc}>{description}</p>
      </div>

      {showConnector && <div className={styles.stepConnector} />}
    </div>
  )
}

export default HeroStep;
