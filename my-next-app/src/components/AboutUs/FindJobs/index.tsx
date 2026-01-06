import styles from "./FindJobs.module.scss";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function FindJobPage() {
  return (
    <section className={styles.section}>
      <div className={styles.findJobs}>
        <div className={styles.headerRow}>
          <h2>Find Jobs</h2>

          <Select>
            <SelectTrigger
              className="w-[300px] rounded-md border border-transparent px-4 font-bold
               py-9 text-[30px] shadow-sm focus:outline-none focus:ring-1 focus:ring-ring
      [&]:bg-transparent text-white"
              style={{
                borderWidth: "1px",
                borderImageSlice: 1,
                borderImageSource:
                  "linear-gradient(67.1deg, #C49A6E 40.47%, #4CBCC7 72.25%)",
              }}
            >
              <SelectValue
                placeholder="Select Country & City"
                className="text-white font-bold "
              />
            </SelectTrigger>

            <SelectContent className="bg-black text-white">
              <SelectItem value="pk">Pakistan</SelectItem>
              <SelectItem value="in">India</SelectItem>
              <SelectItem value="us">USA</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={styles.lists}>
          <ul>
            <li>Jobs in Abu Dhabi</li>
            <li>Jobs in Dubai</li>
            <li>Jobs in Bahrain</li>
            <li>Jobs in Iraq</li>
          </ul>

          <ul>
            <li>Jobs in Egypt</li>
            <li>Jobs in Algeria</li>
            <li>Jobs in India</li>
            <li>Jobs in Jordan</li>
          </ul>

          <ul>
            <li>Jobs in Abu Dhabi</li>
            <li>Jobs in Dubai</li>
            <li>Jobs in Bahrain</li>
            <li>Jobs in Iraq</li>
          </ul>

          <ul className={styles.listNone}>
            <li>Jobs in Egypt</li>
            <li>Jobs in Algeria</li>
            <li>Jobs in India</li>
            <li>Jobs in Jordan</li>
          </ul>

          <ul>
            <li>Jobs in Abu Dhabi</li>
            <li>Jobs in Dubai</li>
            <li>Jobs in Bahrain</li>
            <li>Jobs in Iraq</li>
          </ul>
        </div>
      </div>
     <div className="py-20">
       <div className={styles.wrapper}>
        <div className={styles.overlay}></div>

        <div className={styles.content}>
          <h2 className={styles.title}>
            How <span className={styles.brand}>arda.pk</span> works
          </h2>

          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.number}>1</span>
              <div className="border-r-2 border-r-gray-400 px-5">
                <span className={`${styles.stepTitle} ${styles.yellow}`}>
                  BOOK A SERVICE
                </span>
                <p>
                  Select from our wide range of services in your city on
                  web/mobile app, review prices, set location, date, time, and
                  payment mode as per your convenience.
                </p>
              </div>
            </div>

            <div className={styles.step}>
              <span className={styles.number}>2</span>
              <div className="border-r-2 border-r-gray-400 px-5">
                <span className={`${styles.stepTitle} ${styles.blue}`}>
                  SERVICE DELIVERY
                </span>
                <p>
                  Select from our wide range of services in your city on
                  web/mobile app, review prices, set location, date, time, and
                  payment mode as per your convenience.
                </p>
              </div>
            </div>

            <div className={styles.step}>
              <span className={styles.number}>3</span>
              <span className={`${styles.stepTitle} ${styles.gray}`}>
                PAY & LEAVE FEEDBACK
              </span>
              <p>Select from our wide range of services.</p>
            </div>
          </div>
        </div>
      </div>
     </div>
    </section>
  );
}
