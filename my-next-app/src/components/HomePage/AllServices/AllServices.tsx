import Image from 'next/image'
import styles from './AllServices.module.scss'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@/components/ui/select'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area' // ScrollBar import kiya
import { ChevronDown } from 'lucide-react'

const services = [
  'Full Home Painting',
  'Electrician',
  'Carpenter',
  'Driver',
  'Mason',
  'Labor',
  'Plumber',
  'Cook',
  'Driver',
  'Mason',
  'Labor',
  'Plumber',
  'Cook',
  'Driver',
  'Mason',
]

const categories = [
  { title: 'Home Repair', img: 'Home/all-services/home.svg' },
  { title: 'Repair & Technical Support', img: 'Home/all-services/rings.svg' },
  { title: 'Auto Mechanics', img: 'Home/all-services/car.svg' },
  { title: 'Auto Mechanics', img: 'Home/all-services/car.svg' },
  { title: 'Auto Mechanics', img: 'Home/all-services/car.svg' },
  // Baaki categories add kar sakte ho
]

const AllServices = () => {
  return (
    <section className={styles.services}>
      <div className={styles.container}>
        {/* HEADER - Same as before */}
        <div className={styles.header}>
          <div className={styles.titleRow}>
            <Image
              src="Home/all-services/tools.svg"
              alt=""
              width={18}
              height={18}
            />
            <h2>All Services</h2>
          </div>

          <div className={styles.filters}>
            <div>
              <p className={styles.para}>
                Hire with confidence. Whether it’s a one-time task or a
                long-term role, we’ve got the perfect fit for your job.
              </p>
            </div>
            <div className={styles.selectwrapper}>
              <Select>
                <SelectTrigger className={styles.select}>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Location</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className={styles.select}>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Category</SelectItem>
                </SelectContent>
              </Select>

              <Select>
                <SelectTrigger className={styles.select}>
                  <SelectValue placeholder="Full Time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Full Time</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex gap-6">
                <div className={styles.searchBox}>
                  <input placeholder="Search by Job title" />
                  <Image
                    src="Home/all-services/search.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </div>
                <div className={styles.searchBtn}>
                  <Button variant="service-btn" size="service_btn">
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CATEGORY BLOCKS WITH HORIZONTAL SCROLLBAR */}
        {categories.map((section) => (
          <div key={section.title} className={styles.category}>
            <div className={styles.categoryTitle}>
              <Image src={section.img} alt="" width={20} height={20} />
              <h3>{section.title}</h3>
            </div>

            <ScrollArea className="w-full">
              <div className={styles.chips}>
                {services.map((item, index) => (
                  <button key={index} className={styles.chip}>
                    <Image
                      src="Home/all-services/car.svg"
                      alt=""
                      width={14}
                      height={14}
                    />
                    <span>{item}</span>
                    <ChevronDown strokeWidth={2} size={15} />
                  </button>
                ))}
              </div>
              <ScrollBar
                orientation="horizontal"
                className={styles.customScrollbar}
              />
            </ScrollArea>
          </div>
        ))}

        <Button
          className={styles.viewAll}
          variant="service-btn"
          size="service_btn"
        >
          View all
        </Button>
      </div>
    </section>
  )
}

export default AllServices
