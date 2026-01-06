// src/components/homepage/HiringCompaniesSection.tsx
'use client'
import styles from './HiringCompaniesSection.module.scss'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'

const companies = [
  { name: 'ZipTie', logo: 'Home/brands/1.svg' },
  { name: 'Northwestern University', logo: 'Home/brands/2.svg' },
  { name: 'IBM', logo: 'Home/brands/3.svg' },
  { name: 'Buddha Brands', logo: 'Home/brands/7.svg' },
  { name: 'Xerox', logo: 'Home/brands/1.svg' },
  { name: 'Puma Energy', logo: 'Home/brands/6.svg' },
  { name: 'Mitsui Plastics', logo: 'Home/brands/7.svg' },
  { name: 'Absolute Dogs', logo: 'Home/brands/8.svg' },
  { name: 'Best Buy', logo: 'Home/brands/9.svg' },
  // Agar aur add karne hon to yahan add kar den
]

export default function HiringCompaniesSection() {
  return (
    <section className={styles.section}>
      <div className="container mx-auto">
        <h2 className={styles.heading}>
          Who&apos;s Hiring on &apos;arda.pk&apos;
        </h2>

        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={4}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: true,
          }}
          speed={8000} // <-- Yeh add karo: slow smooth speed (8000ms = 8 seconds per full cycle)
          loop={true} // Already hai – infinite ke liye zaruri
          centeredSlides={false}
          navigation={false}
          className={styles.swiper}
        >
          {companies.map((company, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <div className={styles.card}>
                <div className={styles.logoWrapper}>
                  <Image
                    src={company.logo || '/placeholder-logo.svg'} // <-- Yahan apna logo path daalen
                    alt={company.name}
                    width={200}
                    height={100}
                    className="object-contain"
                  />
                </div>
                <p className={styles.companyName}>{company.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
          <br />
        <Swiper
          modules={[Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={4}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
            reverseDirection: false,
          }}
          speed={8000} // <-- Yeh add karo: slow smooth speed (8000ms = 8 seconds per full cycle)
          loop={true} // Already hai – infinite ke liye zaruri
          centeredSlides={false}
          navigation={false}
          className={styles.swiper}
        >
          {companies.map((company, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <div className={styles.card}>
                <div className={styles.logoWrapper}>
                  <Image
                    src={company.logo || '/placeholder-logo.svg'} // <-- Yahan apna logo path daalen
                    alt={company.name}
                    width={200}
                    height={100}
                    className="object-contain"
                  />
                </div>
                <p className={styles.companyName}>{company.name}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
