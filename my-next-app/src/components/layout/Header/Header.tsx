import styles from './Header.module.scss'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <nav className="flex items-end justify-between">
        <div>
          <Image
            src="/Home/header-logo/logo.svg"
            alt="My Arda Logo"
            width={120}
            height={40}
            priority
          />
        </div>
        <ul className="flex items-center gap-8 px-2 py-1 border border-[hsl(218,61%,18%)] bg-black/50 rounded">
          <li className={clsx('flex items-center gap-1', styles.header__item)}>
            <Image src="/Home/navbar/1.svg" alt="" width={16} height={16} />
            <Link href="/">Home</Link>
          </li>
          <li className={clsx('flex items-center gap-1', styles.header__item)}>
            <Image src="/Home/navbar/2.svg" alt="" width={16} height={16} />
            <Link href="/our-services">Our Services</Link>
          </li>
          <li className={clsx('flex items-center gap-1', styles.header__item)}>
            <Image src="/Home/navbar/3.svg" alt="" width={16} height={16} />
            <Link href="/About-Us">About Us</Link>
          </li>
          <li className={clsx('flex items-center gap-1', styles.header__item)}>
            <Image src="/Home/navbar/4.svg" alt="" width={16} height={16} />
            <Link href="ContactUs">Contact Us</Link>
          </li>
          <li className={clsx('flex items-center gap-1', styles.header__item)}>
            <DropdownMenu>
              <Image src="/Home/navbar/5.svg" alt="" width={16} height={16} />
              <DropdownMenuTrigger
                className={clsx(
                  'flex items-center gap-1',
                  styles.header__dropdownTrigger
                )}
              >
                Register
                <ChevronDown className="w-4 h-4 text-white " />
              </DropdownMenuTrigger>
              <DropdownMenuContent className={styles.header__dropdownContent}>
                <DropdownMenuItem>As Customer</DropdownMenuItem>
                <DropdownMenuItem>As Provider</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
          <li
            className={clsx(
              'flex items-center gap-1',
              styles.header__item,
              styles.header__item__noUnderline
            )}
          >
            <DropdownMenu>
              <DropdownMenuTrigger
                className={clsx(
                  'flex items-center gap-2',
                  styles.header__dropdownTrigger
                )}
              >
                ENG
                <Image
                  src="/Home/navbar/6.svg"
                  alt="flag"
                  width={18}
                  height={18}
                />
                <ChevronDown className="w-4 h-4 text-white" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className={styles.header__dropdownContent}>
                <DropdownMenuItem>English</DropdownMenuItem>
                <DropdownMenuItem>Urdu</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </li>
        </ul>

        <div>
          <Button variant="login" className={styles.header__loginBtn}>
            <Image
              src="/Home/login-btn/login.svg"
              alt="login icon"
              width={16}
              height={16}
            />
            <span>Login</span>
          </Button>
        </div>
      </nav>

      <div className="flex justify-start mt-6 gap-24 ml-[195px]">
        <div className={styles.dropdownWrapper}>
          <Select>
            <SelectTrigger className={styles.select}>
              <SelectValue placeholder="Select Country & City" />
            </SelectTrigger>
          </Select>
        </div>

        <div className={styles.dropdownWrapper}>
          <Select>
            <SelectTrigger className={styles.select}>
              <SelectValue placeholder="Select Service" />
            </SelectTrigger>
          </Select>
        </div>
      </div>
    </header>
  )
}

export default Header
