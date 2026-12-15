"use client"

import { Disclosure } from '@headlessui/react';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';
import { Bars3Icon } from '@heroicons/react/24/outline';
import Drawer from "./Drawer";
import Drawerdata from "./Drawerdata";
import Contactusform from './Contactus';
import ContactsPopup from './ContactsPopup';

import { usePathname } from 'next/navigation'

interface NavigationItem {
    name: string;
    href: string;
    current: boolean;
}

const navigation: NavigationItem[] = [
    { name: 'Хто ми є', href: '/#aboutus-section', current: false },
    { name: 'Ремонт', href: '/#services-section', current: false },
    { name: 'Встановлення', href: '/#vstanovlennya-avtomativ', current: false },
    { name: 'Доставка', href: '/dostavka-kavy-ta-obladnannia', current: false },
    { name: 'Для кафе', href: '/dlia-kafe', current: false },
    { name: 'Статті', href: '/statti', current: false },
    { name: 'Магазин', href: 'https://coffee-boom.com/', current: false },

]

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
}

const Navbar = () => {

    const [isOpen, setIsOpen] = React.useState(false);
    const pathname = usePathname()

    return (
        <Disclosure as="nav" className="navbar">
            <>
                <div className="mx-auto max-w-7xl p-3 md:p-4">
                    <div className="relative flex h-12 sm:h-20 items-center">
                        <div className="flex flex-1 items-center justify-between">

                            {/* LOGO */}

                            <Link href="/" className="">
                                <span className="">
                                    <Image
                                        src="/images/logo/logo.png"
                                        width={60}
                                        height={60}
                                        alt="Coffee-Boom Сервіс — головна" /></span>
                            </Link>

                            {/* LINKS */}

                            <div className="hidden lg:flex items-center ">
                                <div className="flex justify-end space-x-1 xl:space-x-3">
                                    {navigation.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className={classNames(
                                                item.current ? 'bg-gray-900' : 'navlinks hover:text-black',
                                                'px-2 py-4 rounded-md text-md font-normal'
                                            )}
                                            aria-current={pathname === item.href ? 'page' : undefined}
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>

                            </div>
                            <Contactusform />
                            <ContactsPopup btnName={"Контакти"} />

                            {/* DRAWER FOR MOBILE VIEW */}

                            {/* DRAWER ICON */}

                            <div className='block lg:hidden'>
                                <button type="button" className="p-2" aria-label="Відкрити меню"
                                    aria-expanded={isOpen} onClick={() => setIsOpen(true)}>
                                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                                </button>
                            </div>

                            {/* DRAWER LINKS DATA */}

                            <Drawer isOpen={isOpen} setIsOpen={setIsOpen}>
                                <Drawerdata />
                            </Drawer>
                        </div>



                    </div>
                </div>
            </>
        </Disclosure>
    )
}

export default Navbar;
