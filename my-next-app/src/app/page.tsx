import React from 'react'
import styles from './page.module.css'
import Header from '@/components/layout/Header'
import HeroSection from '@/components/HomePage/Hero'
import ListingsSection from '@/components/HomePage/Listings/Listings'
import AllServices from '@/components/HomePage/AllServices/AllServices'
import AboutCentre from '@/components/HomePage/AboutCentre/AboutCentre'
import TrustBadgesSection from '@/components/HomePage/TrustBadgesSection/TrustBadgesSection'
import StatsSection from '@/components/HomePage/StatsSection/StatsSection'
import JobSeekersSection from '@/components/HomePage/JobSeekersSection/JobSeekersSection'
import BookServiceSection from '@/components/HomePage/BookServiceSection/BookServiceSection'
import HiringCompaniesSection from '@/components/HomePage/HiringCompaniesSection/HiringCompaniesSection'
import JobsByCountrySection from '@/components/HomePage/JobsByCountrySection/JobsByCountrySection'
import EarnWithArdaSection from '@/components/HomePage/EarnWithArdaSection/EarnWithArdaSection'
import DownloadAppSection from '@/components/HomePage/DownloadAppSection/DownloadAppSection'
import AdditionalServicesSection from '@/components/HomePage/AdditionalServicesSection/AdditionalServicesSection'


const HomePage = () => {
  return (
    <>
      <header className='bg-black'>
        <Header />
      </header>
      <main>
        <HeroSection />
        <ListingsSection />
        <AllServices />
        <AboutCentre />
        <TrustBadgesSection />
        <StatsSection />
        <JobSeekersSection />
        <BookServiceSection />
        <HiringCompaniesSection />
        <JobsByCountrySection />
        <EarnWithArdaSection />
        <DownloadAppSection />
        <AdditionalServicesSection />
      </main>
    </>
  )
}

export default HomePage
