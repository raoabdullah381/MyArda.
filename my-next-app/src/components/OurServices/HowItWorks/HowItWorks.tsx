import React from 'react'
import Image from 'next/image'
import styles from './HowItWorks.module.scss'

interface StepCard {
  id: number
  title: string
  description: string
  image: string
}

const HowItWorks = () => {
  const steps: StepCard[] = [
    {
      id: 1,
      title: 'Leaking pipes? No problem!',
      description: 'Select the service name from the application catalog',
      image: '/OurServices/work/1.png',
    },
    {
      id: 2,
      title: 'Answer simple questions – your order is ready',
      description: 'Specify what, where and when you need to do it.',
      image: '/OurServices/work/2.png',
    },
    {
      id: 3,
      title: 'Choose the right specialist',
      description:
        'The specialists will write to you themselves. You can choose by reviews or by price',
      image: '/OurServices/work/3.png',
    },
    {
      id: 4,
      title: 'Problem solved - thanks for your trust!',
      description:
        'Communicate with the specialist you have chosen for his order and pay for his work',
      image: '/OurServices/work/4.png',
    },
    {
      id: 5,
      title: 'Protect yourself with a secure transaction',
      description:
        'Receive compensation from the service in case of poor quality work\nMore details',
      image: '/OurServices/work/5.png',
    },
    {
      id: 6,
      title: 'Transparent prices for services before you begin',
      description:
        'You can always see a detailed price list before an application',
      image: '/OurServices/work/6.png',
    },
  ]

  return (
    <section className={styles.section}>
      {/* Header Bar */}
      <div className={styles.headerBar}>
        <p className={styles.headerText}>
          Our Services Your Gateway to Hassle-Free Home Solutions
        </p>
      </div>

      {/* Stats Section */}
      <div className={styles.statsWrapper}>
        <div className={styles.statsContainer}>
          <h2 className={styles.numberText}>
            {' '}
            <span className={styles.overText}>Over</span> +500,000
          </h2>
          <p className={styles.jobsText}>home improvement jobs completed</p>

          <p className={styles.descriptionMain}>
            Backed by a trusted network of experienced, licensed contractors.
            Rigorous background checks and quality assurance ensure only the
            last professionals work on your property.
          </p>

          <p className={styles.promiseLabel}>arda.pk PROMISE</p>
          <p className={styles.promiseDescription}>
            arda.pk is your trusted service partner. Whatever the need, Home has
            it covered.
          </p>
        </div>
      </div>

      {/* How Does This Work Title */}
      <h2 className={styles.workTitle}>How does this work?</h2>

      {/* Steps Grid */}
      <div className={styles.stepsContainer}>
        {steps.map((step) => (
          <div key={step.id} className={styles.stepCard}>
            <div className={styles.stepNumberCircle}>
              <span className={styles.stepNumberText}>{step.id}</span>
            </div>

            <div className={styles.imageCircle}>
              <Image
                src={step.image}
                alt={step.title}
                width={160}
                height={160}
                className={styles.circleImage}
              />
            </div>

            <div className={styles.stepContentWrapper}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.appSection}>
        <div className={styles.appContent}>
          <div className={styles.appText}>
            <h3 className={styles.appTitle}>Get the App</h3>
            <p className={styles.appDescription}>
              Get the power of 'arda.pk' on the-go, featuring one-touch apply.
            </p>
          </div>
          <div className={styles.storeWrapper}>
            <div className={styles.storeCard}>
              <Image
                src="/Home/app-img/android.svg"
                alt="Download from Google Play"
                width={30}
                height={30}
              />
              <div className={styles.storeText}>
                <p className={styles.storeSubtitle}>GET IT ON</p>
                <p className={styles.storeTitle}>Google Play</p>
              </div>
            </div>

            <div className={styles.storeCard}>
              <Image
                src="/Home/app-img/ios.svg"
                alt="Download from App Store"
                width={30}
                height={30}
              />
              <div className={styles.storeText}>
                <p className={styles.storeSubtitle}>DOWNLOAD ON THE</p>
                <p className={styles.storeTitle}>App Store</p>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.appImageWrapper}>
          <Image
            src="/OurServices/work/mob.png"
            alt=""
            width={600}
            height={300}
          />
          <Image
            src="/OurServices/work/log.png"
            alt=""
            width={200}
            height={120}
            className={styles.appLogo}
          />
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
