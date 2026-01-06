import React from 'react'
import styles from '@/app/our-services/page.module.scss'
import Header from '@/components/layout/Header'
import HeroPage from '@/components/OurServices/HeroPage/HeroPage'
import FilterSection from '@/components/OurServices/FilterSection/FilterSection'
import HowItWorks from '@/components/OurServices/HowItWorks/HowItWorks'

const OurServicesPage = () => {
  return (
    <>
      <header className="bg-cover bg-center bg-no-repeat bg-[url('/OurServices/our-services-bg.svg')]">
        <Header />
      </header>
      <main className={styles.main}>
        <HeroPage />
        <FilterSection />
        <HowItWorks />
      </main>
    </>
  )
}

export default OurServicesPage