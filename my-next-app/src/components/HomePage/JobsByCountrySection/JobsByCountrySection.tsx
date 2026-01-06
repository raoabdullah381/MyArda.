// src/components/homepage/JobsByCountrySection.tsx
import Image from 'next/image'
import styles from './JobsByCountrySection.module.scss'
import clsx from 'clsx'

const countries = [
  {
    name: 'PAKISTAN',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/1.png', // <-- Yahan country image daalen
  },
  {
    name: 'RUSSIA',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/2.png',
  },
  {
    name: 'TURKEY',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/3.png',
  },
  {
    name: 'UAE',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/4.png',
  },
  {
    name: 'SAUDI ARABIA',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/5.png',
  },
  {
    name: 'KAZAKHSTAN',
    jobs: 6524,
    description:
      'Exciting opportunity for Trade Finance Professionals to promote services to international traders in Pakistan. Freelance basis with commission-based pay and flexible working from home is offered. A supportive...',
    image: '/jobcountry/6.png',
  },
]

export default function JobsByCountrySection() {
  return (
    <section className={styles.section}>
      <div className="container px-4 mx-auto">
        <h2 className={styles.heading}>
          Find Jobs by{' '}
          <span className="text-transparent bg-gradient-to-r from-[#fc6363] via-red-500 to-[#fe1010] bg-clip-text">
            Country
          </span>{' '}
        </h2>

        <div className={styles.main}>
          {countries.map((country, index) => (
            <div key={index} className={styles.card}>
              {/* Red Ribbon */}
              <div className={styles.ribbon}>
                <div className={styles.ribbonup}>
                  <span>Jobs</span>
                </div>
                <div className={styles.ribbondown}>
                  <span>{country.jobs}</span>
                </div>
              </div>

              {/* Main Card Content */}
              <div className={styles.content}>
                {/* Left Image */}
                <div className={styles.imageWrapper}>
                  <Image
                    src={country.image}
                    alt={country.name}
                    fill
                    className="object-fit"
                  />
                </div>

                {/* Right Text */}
                <div className={styles.textArea}>
                  <h3 className={styles.countryName}>{country.name}</h3>

                  <div className={styles.descriptionWrapper}>
                    {/* Green Arrow Icon Placeholder */}
                    <div className={styles.arrowIcon}>
                      <Image
                        src="/jobcountry/engro.png" // <-- Yahan green arrow icon daalen
                        alt="arrow"
                        width={30}
                        height={30}
                        className="absolute top-0 left-1"
                      />
                    </div>

                    <div className={styles.serviceTitle}>
                      Finance & Financial Services
                    </div>

                    <p className={styles.description}>{country.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
