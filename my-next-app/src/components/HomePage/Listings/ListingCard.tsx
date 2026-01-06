import Image from 'next/image';
import styles from './Listings.module.scss';

interface Props {
  image: string
  title: string
  titleimg: string
  vacancies: number
}

const ListingCard = ({ image, title, titleimg, vacancies }: Props) => {
  return (
    <div className={styles.card}>
      <Image src={image} alt='images' fill className={styles.cardImg} />
      <div className={styles.cardOverlay}>
        <div className={styles.cardHeader}>
          <Image
            src={titleimg}
            alt="image"
            width={16}
            height={16}
            className={styles.cardHeaderImg}
          />
          <h4 className={styles.cardTitle}>{title}</h4>
        </div>

        <div className={styles.cardFooter}>
          <p className={styles.cardVacancy}>Vacancies</p>
          <span>{vacancies}</span>
        </div>
      </div>
    </div>
  )
}

export default ListingCard;
