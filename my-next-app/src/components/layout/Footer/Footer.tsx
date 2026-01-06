// src/components/layout/Footer.tsx
import Image from 'next/image'
import styles from './Footer.module.scss'

const jobColumns = [
  {
    title: 'Jobs by Functional Area',
    items: [
      'Sales & Business Development...',
      'Accounts, Finance & Financial...',
      'Client Services & Customer...',
      'Marketing Jobs',
      'Software & Web Development...',
      'Creative Design Jobs',
      'Operations Jobs',
      'Human Resources Jobs',
      'Administration Jobs',
      'Telemarketing Jobs',
      'Engineering Jobs',
      'Secretarial, Clerical & Front...',
      'Teachers/Education, Training...',
      'Computer Networking Jobs',
    ],
  },
  {
    title: 'Jobs by City',
    items: [
      'Sales & Business Development...',
      'Accounts, Finance & Financial...',
      'Client Services & Customer Support...',
      'Marketing Jobs',
      'Software & Web Development...',
      'Creative Design Jobs',
      'Operations Jobs',
      'Human Resources Jobs',
      'Administration Jobs',
      'Telemarketing Jobs',
      'Engineering Jobs',
      'Secretarial, Clerical & Front Office...',
      'Teachers/Education, Training &...',
      'Computer Networking Jobs',
    ],
  },
  {
    title: 'Jobs by Industry',
    items: [
      'Sales & Business Development...',
      'Accounts, Finance & Financial Services...',
      'Client Services & Customer Support...',
      'Marketing Jobs',
      'Software & Web Development...',
      'Creative Design Jobs',
      'Operations Jobs',
      'Human Resources Jobs',
      'Administration Jobs',
      'Telemarketing Jobs',
      'Engineering Jobs',
      'Secretarial, Clerical & Front Office...',
      'Teachers/Education, Training &...',
      'Computer Networking Jobs',
    ],
  },
  {
    title: 'International Jobs',
    items: [
      'Sales & Business Development...',
      'Accounts, Finance & Financial...',
      'Client Services & Customer...',
      'Marketing Jobs',
      'Jobs',
    ],
    subSections: [
      {
        subTitle: 'Employers',
        subItems: [
          'Sales & Business Development...',
          'Accounts, Finance & Financial...',
          'Client Services & Customer...',
          'Marketing Jobs',
          'Jobs',
        ],
      },
    ],
  },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container px-4 mx-auto">
        <div className={styles.mainGrid}>
          {/* Left Column - Logo & Description */}
          <div className={styles.leftColumn}>
            <div className={styles.logo}>
              <Image
                src="/Home/header-logo/Logo.svg" // <-- Yahan apna logo daalen
                alt="arda.pk"
                width={100}
                height={60}
                className="object-contain"
              />
            </div>
            <p className={styles.description}>
              We take away the pain of searching for a service expert.
              <br />
              No more asking your neighbors, No phone calls, No internet search.
              Just the ‘arda’ App.
            </p>
            <p className={styles.socialText}>Find us on social media:</p>
            <div className={styles.socialIcons}>
              {/* Icons – aap SVG ya Image use kar sakte ho */}
              <div className={styles.icon}>
                <Image
                  src="/footer/fb.svg"
                  alt="facebook Icon"
                  width={25}
                  height={25}
                />
              </div>
              <div className={styles.icon}>
                <Image
                  src="/footer/tt.svg"
                  alt="Tiktok Icon"
                  width={25}
                  height={25}
                />
              </div>
              <div className={styles.icon}>
                <Image
                  src="/footer/pt.svg"
                  alt="Pintrest Icon"
                  width={25}
                  height={25}
                />
              </div>
              <div className={styles.icon}>
                <Image
                  src="/footer/gg.svg"
                  alt="Google Icon"
                  width={25}
                  height={25}
                />
              </div>
              <div className={styles.icon}>
                <Image
                  src="/footer/li.svg"
                  alt="LinkedIn Icon"
                  width={25}
                  height={25}
                />
              </div>
              <div className={styles.icon}>
                <Image
                  src="/footer/yt.svg"
                  alt="Youtube Icon"
                  width={25}
                  height={25}
                />
              </div>
            </div>
          </div>

          {/* Right Columns - Job Lists */}
          <div className={styles.columnsGrid}>
            {jobColumns.map((column, index) => (
              <div key={index} className={styles.column}>
                <h3 className={styles.columnTitle}>{column.title}</h3>
                <ul className={styles.list}>
                  {column.items.map((item, i) => (
                    <li key={i} className={styles.listItem}>
                      {item}
                    </li>
                  ))}
                </ul>
                {column.subSections && (
                  <>
                    {column.subSections.map((sub, subIndex) => (
                      <div key={subIndex} className={styles.subColumn}>
                        <h4 className={styles.subTitle}>{sub.subTitle}</h4>
                        <ul className={styles.list}>
                          {sub.subItems.map((subItem, si) => (
                            <li key={si} className={styles.listItem}>
                              {subItem}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <div className={styles.storeWrapper}>
            <div className={styles.storeCard}>
              <Image
                src="/Home/app-img/android.svg"
                alt="Download from Google Play"
                width={15}
                height={15}
              />
              <div className={styles.storeText}>
                <p className={styles.storeSubtitle}>GET IT ON</p>
                <p className={styles.storeTitle}>Google Play</p>
              </div>
            </div>

            <div className={styles.storeCard}>
              <Image
                src="/Home/app-img/ios.svg"
                alt="Download from App Store"
                width={15}
                height={15}
              />
              <div className={styles.storeText}>
                <p className={styles.storeSubtitle}>DOWNLOAD ON THE</p>
                <p className={styles.storeTitle}>App Store</p>
              </div>
            </div>
          </div>

          <div className={styles.bottomLinks}>
            <a href="#" className={styles.link}>
              Suppliers
            </a>
            <a href="#" className={styles.link}>
              Terms and Conditions
            </a>
            <a href="#" className={styles.link}>
              Privacy
            </a>
            <a href="#" className={styles.link}>
              Cookies
            </a>
            <a href="#" className={styles.link}>
              Security
            </a>
          </div>

          <p className={styles.copyright}>© 2025 ‘arda.pk’ Pvt Ltd</p>
        </div>
      </div>
    </footer>
  )
}
