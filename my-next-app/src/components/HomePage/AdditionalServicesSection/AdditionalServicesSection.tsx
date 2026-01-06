// src/components/homepage/AdditionalServicesSection.tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import styles from './AdditionalServicesSection.module.scss'

const accordionItems = [
  {
    value: 'item-1',
    number: '01',
    title: 'We have also separate professional internal team',
    content: 'Detailed content about professional internal team services...',
  },
  {
    value: 'item-2',
    number: '02',
    title: 'Services to your diverse business needs',
    content: 'Detailed content about diverse business services...',
  },
  {
    value: 'item-3',
    number: '03',
    title: 'We have also separate professional internal team',
    content: 'Detailed content...',
  },
  {
    value: 'item-4',
    number: '04',
    title: 'We have also separate professional internal team',
    content: 'Detailed content...',
  },
  {
    value: 'item-5',
    number: '05',
    title: 'We have also separate professional',
    content: 'Detailed content...',
  },
]

export default function AdditionalServicesSection() {
  return (
    <section className={styles.section}>
      <div className="container px-4 mx-auto">
        {/* Newsletter Bar */}
        <div className={styles.newsletterBar}>
          <div className={styles.newsletterText}>
            <h3>Sign Up To Get The Latest</h3>
            <h3>Digital Trends</h3>
          </div>
          <div className={styles.newsletterForm}>
            <input
              type="email"
              className={styles.emailInput}
            />
            <button className={styles.signUpBtn}>SIGN UP</button>
          </div>
        </div>

        {/* Main Heading & Subtext */}
        <h2 className={styles.mainHeading}>Additional Services</h2>
        <p className={styles.subText}>
          We have also separate professional internal team
          <br />
          that can provide tailored solutions for your business needs.
        </p>

        {/* ShadCN Accordion */}
        <Accordion type='single' className={styles.accordion}>
          {accordionItems.map((item) => (
            <AccordionItem
              value={item.value}
              key={item.value}
              className={styles.accordionItem}
            >
              <AccordionTrigger className={styles.trigger}>
                <div className={styles.headerContent}>
                  <span className={styles.number}>{item.number}</span>
                  <span className={styles.title}>{item.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className={styles.content}>
                {item.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
