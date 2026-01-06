'use client'

import { useState } from 'react'
import styles from './contactUs.module.scss'
import HeroSectionPage from '@/components/AboutUs/HeroSection'
import Header from '@/components/layout/Header'
import Image from 'next/image'

export default function ContactUsPage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  const offices = [
    {
      country: 'Pakistan – Lahore',
      flag: '/ContactUs/ContactUs1.png',
    },
    {
      country: 'UAE – Dubai',
      flag: '/ContactUs/ContactUs2.png',
    },
    {
      country: 'Turkey – Istanbul',
      flag: '/ContactUs/ContactUs3.png',
    },
    {
      country: 'France – Paris',
      flag: '/ContactUs/ContactUs4.png',
    },
  ]

  const handleOpenPopup = () => setIsPopupOpen(true)
  const handleClosePopup = () => setIsPopupOpen(false)

  return (
    <>
      <section className={styles.main}>
        <header className="mx-5 bg-black">
          <Header />
        </header>
        <section className="pb-12">
          <HeroSectionPage />
        </section>

        {/* Contact Us Button */}
        <div className="flex justify-center pb-8">
          <button
            onClick={handleOpenPopup}
            className="px-8 py-3 text-white bg-[linear-gradient(90deg,#8b2cff_0%,#ff006a_100%)] font-semibold transition rounded-lg"
          >
            Contact Us
          </button>
        </div>

        {/* Overlay + Popup */}
        {isPopupOpen && (
          <div className={styles.overlay} onClick={handleClosePopup}>
            <section
              className={styles.section}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.popup}>
                {/* HEADER */}
                <div className={styles.content}>
                  {/* LEFT */}
                  <div className={styles.left}>
                    <Image
                      src="/AboutUs/FindJobsimg.png"
                      alt=""
                      width={500}
                      height={100}
                      className="absolute top-[40%] left-[8%] rounded-[50%] opacity-30"
                    />
                    <div className={styles.header}>
                      <Image
                        src="/ContactUS/Logo.png"
                        height={100}
                        width={100}
                        alt="logo"
                      />
                      <h1>Contact Us</h1>
                    </div>
                    <div className={styles.sections}>
                      <div>
                        <h3>Job Seekers</h3>
                        <p>
                          For feedback and information
                          <br />
                          regarding the website
                        </p>
                      </div>

                      <div>
                        <h3>Employers</h3>
                        <p>
                          For information regarding the employer packages, CV
                          searches, job postings, etc.
                        </p>
                      </div>
                    </div>

                    <p className={styles.officeTitle}>Office phone numbers</p>
                    <div className={styles.offices}>
                      {offices.map((office, i) => (
                        <div key={i} className={styles.officeCard}>
                          <img
                            className={styles.flag}
                            src={office.flag}
                            alt={office.country}
                          />

                          <h4>{office.country}</h4>
                          <p className="leading-3">
                            <span className="flex gap-20">
                              E-mail:
                              <a
                                className="border-b border-b-[#3494AD] py-0.5 text-[#3494AD]"
                                href="#"
                              >
                                abc@gmail.com
                              </a>
                            </span>
                            <br />
                            <span className="flex gap-20 ">
                              Tel:{' '}
                              <a className="text-white" href="#">
                                +92 333 3000000
                              </a>
                            </span>
                            <br />
                            Working Hours: 9AM–PM (Mon to Fri)
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div>
                    <h4 className={styles.help}>Need Help</h4>
                    <div className={styles.formCard}>
                      <input
                        className={styles.input}
                        placeholder="Your name*"
                      />
                      <input
                        className={styles.input}
                        placeholder="Your email*"
                      />
                      <input
                        className={styles.input}
                        placeholder="Your Phone number*"
                      />
                      <textarea
                        className={`${styles.input} ${styles.textarea}`}
                        placeholder="Description*"
                      />

                      <div className={styles.attach}>
                        <span className="flex justify-end">
                          <Image
                            src="AboutUs/attach-pin.svg"
                            alt=""
                            width={15}
                            height={15}
                          />{' '}
                          Attach a file{' '}
                          <span className="text-[#686868] ml-1">
                            (-max size 25MB)
                          </span>{' '}
                        </span>
                      </div>

                      <label className={styles.checkbox}>
                        <input type="checkbox" />
                        Sign me up to newsletter – Useful insights only and
                        frequency just right.
                      </label>

                      <button className={styles.sendBtn}>Send</button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </section>
    </>
  )
}
