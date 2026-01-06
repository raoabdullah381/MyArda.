import React from 'react'
import styles from './Listings.module.scss'
import ListingCard from './ListingCard'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

const permanentJobs = [
  {
    id: 1,
    image: '/Home/permanent-job/1.png',
    title: 'Business Development',
    titleimg: '/Home/permanent-job/graph.svg',
    vacancies: 7874,
  },
  {
    id: 2,
    image: '/Home/permanent-job/2.png',
    title: 'Marketing Manager',
    titleimg: '/Home/permanent-job/mic.svg',
    vacancies: 7874,
  },
  {
    id: 3,
    image: '/Home/permanent-job/3.png',
    title: 'Travel Consultants',
    titleimg: '/Home/permanent-job/aeroplane.svg',
    vacancies: 7874,
  },
  {
    id: 4,
    image: '/Home/permanent-job/4.png',
    title: 'Finance Director',
    titleimg: '/Home/permanent-job/bank.svg',
    vacancies: 7874,
  },
  {
    id: 5,
    image: '/Home/permanent-job/5.png',
    title: 'Development Specialist',
    titleimg: '/Home/permanent-job/develop.svg',
    vacancies: 7874,
  },
  {
    id: 6,
    image: '/Home/permanent-job/6.png',
    title: 'Project Manager',
    titleimg: '/Home/permanent-job/list.svg',
    vacancies: 7874,
  },
]

const servicesOffered = [
  {
    id: 1,
    image: '/Home/service-offered/1.png',
    title: 'AC Cleaning',
    titleimg: '/Home/service-offered/fan.svg',
    vacancies: 7874,
  },
  {
    id: 2,
    image: '/Home/service-offered/2.png',
    title: 'Marketing Manager',
    titleimg: '/Home/service-offered/graph.svg',
    vacancies: 7874,
  },
  {
    id: 3,
    image: '/Home/service-offered/3.png',
    title: 'Full Home Cleaning',
    titleimg: '/Home/service-offered/brush.svg',
    vacancies: 7874,
  },
  {
    id: 4,
    image: '/Home/service-offered/1.png',
    title: 'AC Cleaning',
    titleimg: '/Home/service-offered/fan.svg',
    vacancies: 7874,
  },
  {
    id: 5,
    image: '/Home/service-offered/2.png',
    title: 'Marketing Manager',
    titleimg: '/Home/service-offered/graph.svg',
    vacancies: 7874,
  },
  {
    id: 6,
    image: '/Home/service-offered/3.png',
    title: 'Full Home Cleaning',
    titleimg: '/Home/service-offered/brush.svg',
    vacancies: 7874,
  },
]

const ListingsSection = () => {
  return (
    <section className={styles.listings}>
      <div className={styles.listings_btns}>
        <Button variant="hero-btn" size="sm">
          <Image
            src="/Home/permanent-job/bag.svg"
            alt="Permanent jobs icon"
            width={16}
            height={16}
          />
          Permanent Jobs available
        </Button>

        <Button variant="listing-btn" size="small">
          View all
        </Button>
      </div>

      <div className={styles.cardsRow}>
        {permanentJobs.map((item) => (
          <ListingCard
            key={item.id}
            image={item.image}
            title={item.title}
            titleimg={item.titleimg}
            vacancies={item.vacancies}
          />
        ))}
      </div>

      <br />

      <div className={styles.listings_btns}>
        <Button variant="hero-btn" size="sm">
          <Image
            src="/Home/service-offered/hands.svg"
            alt="Permanent jobs icon"
            width={16}
            height={16}
          />
          Services Offered available
        </Button>

        <Button variant="listing-btn" size="small">
          View all
        </Button>
      </div>

      <div className={styles.cardsRow}>
        {servicesOffered.map((item) => (
          <ListingCard
            key={item.id}
            image={item.image}
            title={item.title}
            titleimg={item.titleimg}
            vacancies={item.vacancies}
          />
        ))}
      </div>
    </section>
  )
}

export default ListingsSection
