import React from 'react'
import styles from './FilterSection.module.scss'
import Image from 'next/image'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Check } from 'lucide-react'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const FilterSection = () => {
  return (
    <section>
      <div>
        <div className={styles.headerContainer}>
          <div className={styles.filterHeader}>
            <Image
              src="/OurServices/FilterSection/filter-icon.svg"
              alt=""
              width={20}
              height={20}
            />
            <h4 className={styles.filterTitle}>Filter</h4>
          </div>

          <div className={styles.headerContent}>
            <div className={styles.headerText}>
              <p>Are you a service expert?</p>
              <p className={styles.headerHighlight}>
                Join World Largest Service Network!
              </p>
            </div>

            <div className={styles.headerActions}>
              <div>
                <Select>
                  <SelectTrigger className={styles.select}>
                    <SelectValue placeholder="Select Country & City" />
                  </SelectTrigger>
                </Select>
              </div>
              <div>
                <Button className={styles.serviceButton}>
                  <Image
                    src="/OurServices/FilterSection/hands.svg"
                    alt="Service offered icon"
                    width={16}
                    height={16}
                  />
                  Service Offered
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.mainContainer}>
          <div className={styles.sidebar}>
            <div className={styles.tabs}>
              <Button className={styles.activeTab}>Services</Button>
              <Button className={styles.inactiveTab}>Per-Jobs</Button>
            </div>
            <div className={styles.sidebarFilters}>
              <Select>
                <SelectTrigger className={styles.selectleft}>
                  <SelectValue placeholder="Select City" />
                </SelectTrigger>
              </Select>
              <Select>
                <SelectTrigger className={styles.selectleft}>
                  <SelectValue placeholder="Select Area" />
                </SelectTrigger>
              </Select>
              <div className={styles.filterItem}>
                <div className={styles.filterItemLabel}>
                  <ChevronRight className={styles.chevronIcon} aria-hidden />
                  <span>DHA</span>
                </div>
                <Check className={styles.checkIcon} />
              </div>
              <Select>
                <SelectTrigger className={styles.selectleft}>
                  <SelectValue placeholder="Select Contry" />
                </SelectTrigger>
              </Select>
              <div className={styles.filterItem}>
                <div className={styles.filterItemLabel}>
                  <ChevronRight className={styles.chevronIcon} aria-hidden />
                  <span>Carpanter</span>
                </div>
                <Check className={styles.checkIcon} />
              </div>
              <Select>
                <SelectTrigger className={styles.selectleft}>
                  <SelectValue placeholder="Select Gender" />
                </SelectTrigger>
              </Select>
            </div>
          </div>

          <div className={styles.contentContainer}>
            <p className={styles.descriptionText}>
              Whatever your requirement may be, whether it is home repairs &
              maintenance or cleaning, need a personal trainer or want to set up
              a business, need a cake delivered or want to move to a different
              city, want to redo your interiors or need a new website, 'Arda'
              has an expert for everything. Well, almost everything! We
              completely take away the pain of finding the right service expert
              and the continuous follow up with them, and get your chores done
              on time, while leaving you to take care of the more important
              things in life. All this at affordable prices and with service
              warranties. Isn't that wonderful?,
            </p>

            {/* Service Card 1 */}
            <div>
              <div className={styles.cardHeaderContainer}>
                <h4 className={styles.cardHeader}>HOME MAINTENANCE</h4>
              </div>

              <div className={styles.serviceCard}>
                <div>
                  <p className={styles.cardDescription}>
                    Electrician, Plumber, Carpenter, AC Service, or any other
                    home services, our service partners are selected after
                    verification of their experience and background. They are
                    well-trained and with the ability to work beyond your
                    expectations, 'arda' is the obvious choice for any home
                    maintenance requirements.
                  </p>
                </div>
                <div>
                  <div className={styles.servicesGrid}>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Plumbering Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Painting Services
                        </span>
                      </div>
                    </div>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Image
                      className={styles.cardImageLeft}
                      src="/OurServices/FilterSection/carpentar.png"
                      alt=""
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Card 2 */}
            <div className={styles.cardWrapperReverse}>
              <div className={styles.cardHeaderContainer}>
                <h4 className={styles.cardHeader}>HOME MAINTENANCE</h4>
              </div>

              <div className={styles.serviceCardReverse}>
                <div className={styles.contentReverse}>
                  <p className={styles.cardDescription}>
                    Electrician, Plumber, Carpenter, AC Service, or any other
                    home services, our service partners are selected after
                    verification of their experience and background. They are
                    well-trained and with the ability to work beyond your
                    expectations, 'arda' is the obvious choice for any home
                    maintenance requirements.
                  </p>
                </div>
                <div className={styles.contentReverse}>
                  <div className={styles.servicesGrid}>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Plumbering Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Painting Services
                        </span>
                      </div>
                    </div>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Image
                      className={styles.cardImageRight}
                      src="/OurServices/FilterSection/cleaner.png"
                      alt=""
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Card 3 */}
            <div>
              <div className={styles.cardHeaderContainer}>
                <h4 className={styles.cardHeader}>HOME MAINTENANCE</h4>
              </div>

              <div className={styles.serviceCard}>
                <div>
                  <p className={styles.cardDescription}>
                    Electrician, Plumber, Carpenter, AC Service, or any other
                    home services, our service partners are selected after
                    verification of their experience and background. They are
                    well-trained and with the ability to work beyond your
                    expectations, 'arda' is the obvious choice for any home
                    maintenance requirements.
                  </p>
                </div>
                <div>
                  <div className={styles.servicesGrid}>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Plumbering Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Painting Services
                        </span>
                      </div>
                    </div>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Image
                      className={styles.cardImageLeft}
                      src="/OurServices/FilterSection/worker.png"
                      alt=""
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Card 4 */}
            <div className={styles.cardWrapperReverse}>
              <div className={styles.cardHeaderContainer}>
                <h4 className={styles.cardHeader}>HOME MAINTENANCE</h4>
              </div>

              <div className={styles.serviceCardReverse}>
                <div className={styles.contentReverse}>
                  <p className={styles.cardDescription}>
                    Electrician, Plumber, Carpenter, AC Service, or any other
                    home services, our service partners are selected after
                    verification of their experience and background. They are
                    well-trained and with the ability to work beyond your
                    expectations, 'arda' is the obvious choice for any home
                    maintenance requirements.
                  </p>
                </div>
                <div className={styles.contentReverse}>
                  <div className={styles.servicesGrid}>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Plumbering Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Painting Services
                        </span>
                      </div>
                    </div>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Image
                      className={styles.cardImageRight}
                      src="/OurServices/FilterSection/beauty.png"
                      alt=""
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Service Card 5 */}
            <div>
              <div className={styles.cardHeaderContainer}>
                <h4 className={styles.cardHeader}>HOME MAINTENANCE</h4>
              </div>

              <div className={styles.serviceCard}>
                <div>
                  <p className={styles.cardDescription}>
                    Electrician, Plumber, Carpenter, AC Service, or any other
                    home services, our service partners are selected after
                    verification of their experience and background. They are
                    well-trained and with the ability to work beyond your
                    expectations, 'arda' is the obvious choice for any home
                    maintenance requirements.
                  </p>
                </div>
                <div>
                  <div className={styles.servicesGrid}>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Plumbering Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Painting Services
                        </span>
                      </div>
                    </div>
                    <div className={styles.servicesColumn}>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                      <div className={styles.serviceItemBox}>
                        <Check className={styles.serviceCheckIcon} />
                        <span className={styles.serviceItemText}>
                          Electrical Services
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Image
                      className={styles.cardImageLeft}
                      src="/OurServices/FilterSection/code.png"
                      alt=""
                      width={300}
                      height={300}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FilterSection
