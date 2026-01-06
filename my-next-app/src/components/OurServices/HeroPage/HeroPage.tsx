import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ChevronRight } from 'lucide-react'
import styles from './HeroPage.module.scss'

interface NavigationButton {
  id: number
  icon: string
  label: string
  variant: 'hero-btn' | 'hero-Secbtn'
  alt: string
}

const HeroPage = () => {
  const navButtons: NavigationButton[] = [
    {
      id: 1,
      icon: 'Home/hero-guide-section/1.svg',
      label: 'Permanent Jobs',
      variant: 'hero-btn',
      alt: 'Permanent jobs icon',
    },
    {
      id: 2,
      icon: 'Home/hero-guide-section/2.svg',
      label: 'Service Offered',
      variant: 'hero-btn',
      alt: 'Service offered icon',
    },
    {
      id: 3,
      icon: 'Home/hero-guide-section/3.svg',
      label: 'Post a Job',
      variant: 'hero-Secbtn',
      alt: 'Post a job icon',
    },
    {
      id: 4,
      icon: 'Home/hero-guide-section/4.svg',
      label: 'Post Services',
      variant: 'hero-Secbtn',
      alt: 'Post services icon',
    },
  ]

  const galleryImages = [
    {
      id: 1,
      src: '/OurServices/heropage/sofa.png',
      layout: 'main',
    },
    {
      id: 2,
      src: '/OurServices/heropage/blackman.png',
      layout: 'topRight',
    },
    {
      id: 3,
      src: '/OurServices/heropage/tools.png',
      layout: 'bottomLeft',
    },
    {
      id: 4,
      src: '/OurServices/heropage/man.png',
      layout: 'bottomRight',
    },
  ]

  const services = [
    'Home Maintenance',
    'Renovation',
    'Appliance Repairs',
    'Cleaning',
    'Lifestyle Services',
  ]

  return (
    <section className={styles.heroSection}>
      {/* Navigation Buttons */}
      <div className={styles.navButtonsContainer}>
        {navButtons.map((btn) => (
          <Button
            key={btn.id}
            variant={btn.variant}
            size="sm"
            className={styles.navButton}
          >
            <Image src={btn.icon} alt={btn.alt} width={16} height={16} />
            {btn.label}
            <ChevronRight className={styles.chevronIcon} aria-hidden />
          </Button>
        ))}
      </div>

      {/* Gallery Section */}
      <div className={styles.galleryWrapper}>
        <div className={styles.galleryGrid}>
          {/* Main Large Image */}
          <div className={styles.galleryMainImage}>
            <img
              src={galleryImages[0].src}
              className={styles.galleryImage}
              alt="Main gallery"
            />
          </div>

          {/* Top Right Image */}
          <div className={styles.galleryTopRight}>
            <img
              src={galleryImages[1].src}
              className={styles.galleryImage}
              alt="Gallery top right"
            />
          </div>

          {/* Bottom Right Two Images */}
          <div className={styles.galleryBottomRight}>
            <img
              src={galleryImages[2].src}
              className={styles.galleryImage}
              alt="Gallery bottom left"
            />
            <img
              src={galleryImages[3].src}
              className={styles.galleryImage}
              alt="Gallery bottom right"
            />
          </div>
        </div>
      </div>

      {/* Bottom Text Section */}
      <div className={styles.bottomText}>
        <div className={styles.dots}>
          <span className={styles.dotActive}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
          <span className={styles.dot}></span>
        </div>

        <p className={styles.servicesText}>{services.join(', ')},</p>

        <h2 className={styles.mainTagline}>arda For Everything!</h2>
      </div>
    </section>
  )
}

export default HeroPage
