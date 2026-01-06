// src/components/homepage/JobSeekersSection.tsx
import Image from 'next/image'
import styles from './JobSeekersSection.module.scss'
import { Button } from '@/components/ui/button'

const cards = [
  {
    title: 'Hire a Freelancer',
    skills: [
      { name: 'Web-Developers', count: 650 },
      { name: 'App-Developers', count: 650 },
      { name: 'UI / UX Designers', count: 650 },
      { name: 'Local & international', count: 650 },
    ],
    total: 2000,
    imageSrc: '/jobSeekers/1.png', // Yahan apna image path daalen
  },
  {
    title: 'Finance Director',
    skills: [
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Treasury Director', count: 650 },
      { name: 'Director of Accounting', count: 650 },
      { name: 'Director of Tax', count: 650 },
    ],
    total: 2000,
    imageSrc: '/jobSeekers/2.png',
  },
  {
    title: 'Marketing Manager',
    skills: [
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
    ],
    total: 2000,
    imageSrc: '/jobSeekers/3.png',
  },
  {
    title: 'Development Specialist',
    skills: [
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
    ],
    total: 2000,
    imageSrc: '/jobSeekers/4.png',
  },
  {
    title: 'HR Director',
    skills: [
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
      { name: 'Corporate Finance Director', count: 650 },
    ],
    total: 2000,
    imageSrc: '/jobSeekers/5.png',
  },

  // Agar aur cards add karne hon to yahan add karen
]

export default function JobSeekersSection() {
  return (
    <section className={styles.section}>
      <div className="px-9">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className={styles.headerIcon}>
              <Image
                src="Home/jobSeekers/man.svg"
                alt="Job Seekers"
                width={30}
                height={30}
              />
            </div>
            <h2 className={styles.sectionTitle}>Job Seekers</h2>
          </div>
          <Button variant="seeker-btn">View all</Button>
        </div>

        {/* Horizontal Scrollable Cards */}
        <div className={styles.cardsContainer}>
          <div className={styles.cardsWrapper}>
            {cards.map((card, index) => (
              <div key={index} className={styles.card}>
                {/* Header Image */}
                <div className={styles.imageWrapper}>
                  <Image
                    src={card.imageSrc}
                    alt={card.title}
                    fill
                    className="object-cover px-4 pt-4 pb-1 rounded-3xl"
                  />
                </div>

                {/* Card Content */}
                <div className={styles.content}>
                  <h3 className={styles.cardTitle}>{card.title}</h3>

                  <div className={styles.skillsList}>
                    {card.skills.map((skill, i) => (
                      <div key={i} className={styles.skillItem}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillCount}>
                          <span className="text-sm font-normal text-white">
                            =
                          </span>
                          <div className="flex flex-col items-center justify-center">
                            <span>{skill.count}</span>
                            <span className={styles.stars}>★★★★★</span>
                          </div>
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className={styles.totalCandidates}>
                    Total Candidates are more than = {card.total}
                  </p>

                  <div className="w-[85%] mx-auto">
                    <button className={styles.moreDetailsBtn}>
                      More Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
