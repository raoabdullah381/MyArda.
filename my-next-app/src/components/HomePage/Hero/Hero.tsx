import styles from './Hero.module.scss';
import HeroStep from './HeroStep';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <section className={styles.hero}>
      <div className="flex justify-between pt-6 px-9">
        <div className="flex flex-col gap-6 w-44">
          <Button
            variant="hero-btn"
            size="sm"
            className="flex items-center justify-between"
          >
            <Image
              src="Home/permanent-job/bag.svg"
              alt="Permanent jobs icon"
              width={16}
              height={16}
            />
            Permanent Jobs
            <ChevronRight className="[stroke-width:3]" aria-hidden />
          </Button>

          <Button
            variant="hero-btn"
            size="sm"
            className="flex items-center justify-between"
          >
            <Image
              src="Home/permanent-job/graph.svg"
              alt="Service offered icon"
              width={16}
              height={16}
            />
            Service Offered
            <ChevronRight className="[stroke-width:3]" aria-hidden />
          </Button>

          <Button
            variant="hero-Secbtn"
            size="sm"
            className="flex items-center justify-between"
          >
            <Image
              src="Home/permanent-job/bank.svg"
              alt="Post a job icon"
              width={16}
              height={16}
            />
            Post a Job
            <ChevronRight className="[stroke-width:3]" aria-hidden />
          </Button>

          <Button
            variant="hero-Secbtn"
            size="sm"
            className="flex items-center justify-between"
          >
            <Image
              src="Home/permanent-job/mic.svg"
              alt="Post services icon"
              width={16}
              height={16}
            />
            Post Services
            <ChevronRight className="[stroke-width:3]" aria-hidden />
          </Button>
        </div>

        <div className="relative">
          <div className="flex flex-col gap-5">
            <HeroStep
              icon="Home/hero-guide-section/1.svg"
              title="Download the App for free"
              description="Download the “arda” Home services App"
            />

            <HeroStep
              icon="Home/hero-guide-section/2.svg"
              title="Choose the Services"
              description="Select Service from “Service Offered”"
            />

            <HeroStep
              icon="Home/hero-guide-section/3.svg"
              title="Select Expert"
              description="Select Expert for your Service"
            />

            <HeroStep
              icon="Home/hero-guide-section/4.svg"
              title="Sit Back & Relax"
              description="Our top rated Professional will come"
              showConnector={false}
            />
          </div>
        </div>
      </div>

      <div className={styles.storeWrapper}>
        <div className={styles.storeCard}>
          <Image
            src="Home/app-img/android.svg"
            alt="Download from Google Play"
            width={20}
            height={20}
          />
          <div className={styles.storeText}>
            <p className={styles.storeSubtitle}>GET IT ON</p>
            <p className={styles.storeTitle}>Google Play</p>
          </div>
        </div>

        <div className={styles.storeCard}>
          <Image
            src="Home/app-img/ios.svg"
            alt="Download from App Store"
            width={20}
            height={20}
          />
          <div className={styles.storeText}>
            <p className={styles.storeSubtitle}>DOWNLOAD ON THE</p>
            <p className={styles.storeTitle}>App Store</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection;
