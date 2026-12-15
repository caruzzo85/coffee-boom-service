'use client'

import { Fragment, useState } from "react";
import { Dialog, Transition } from '@headlessui/react';
import MailToLink from "../MailToLink";
import PhoneToLink from "../PhoneToLink";
import { useForm } from 'react-hook-form';
import { sendEmail } from '../Joinus/sendEmail';


export type FormData = {
  name: string;
  email: string;
  message: string;
};

const ContactsPopup = ({btnName}: any) => {

    const [isOpen, setIsOpen] = useState(false)
    const { register, handleSubmit, reset, formState: {errors, isSubmitting} } = useForm<FormData>();
    const [status, setStatus] = useState<string | null>(null);

    async function onSubmit(data: FormData) {
        setStatus(null);
        const error = await sendEmail(data);
        if (!error) reset();
        setStatus(error || 'Дякуємо! Повідомлення надіслано.');
    }

    const closeModal = () => {
        if (!isSubmitting) setIsOpen(false)
    }

    const openModal = () => {
        setStatus(null)
        setIsOpen(true)
    }

    return(
<>

<div className="text-center lg:hidden inset-y-0 right-0 items-center pr-2 sm:static sm:inset-auto md:ml-6 sm:pr-0">
<button type="button" className='max-lg:visible  justify-end text-xl font-semibold bg-transparent py-4 px-6 lg:px-12 navbutton rounded-full border hover:bg-darkgreen hover:text-white' onClick={openModal}>
                        {btnName}
                    </button>

</div>


<div className={`text-center pr-2 sm:static sm:inset-auto md:ml-6 sm:pr-0`}>
                <div className='max-lg:hidden'>
                    <button type="button" className='text-xl font-semibold bg-transparent py-4 px-6 lg:px-12 navbutton rounded-full border hover:bg-darkgreen hover:text-white' onClick={openModal}>
                        {btnName}
                    </button>
                </div>
            </div>
            
                    <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={closeModal}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black bg-opacity-25" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-7xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <button onClick={closeModal} className=''>
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                                    <div className="py-8 lg:py-8 px-4 mx-auto max-w-screen-lg">
                                        <div className="flex flex-shrink-0 items-center justify-center">
                                            <span className='text-2xl sm:text-4xl font-semibold text-black'>
                                                Наші контакти
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap">
      <div className="mb-12 w-full shrink-0 grow-0 basis-auto md:px-3 lg:mb-0 lg:w-5/12 lg:px-6">
        <form onSubmit={handleSubmit(onSubmit)} onChange={() => setStatus(null)}>
          <div className="relative mb-6" data-te-input-wrapper-init>
            <input type="text" readOnly={isSubmitting}
              className="peer block min-h-[auto] w-full rounded border-0 bg-transparent py-[0.32rem] px-3 leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none text-black placeholder:text-neutral-600 dark:peer-focus:text-primary [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
              id="exampleInput90"
              placeholder="Ім&apos;я"
                                        maxLength={32}
                                        autoComplete="off"
                                        {...register('name', {
                                            required: {value: true, message: 'Введіть ім’я.'},
                                            validate: {}
                                             })}/>
            <label
              className="pointer-events-none absolute top-0 left-3 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
              htmlFor="exampleInput90">Ім&apos;я
            </label>
          </div>
          <div className="relative mb-6" data-te-input-wrapper-init>
            <input type="email" readOnly={isSubmitting}
              className="peer block min-h-[auto] w-full rounded border-0 bg-transparent py-[0.32rem] px-3 leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 peer-focus:text-primary data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none text-black placeholder:text-neutral-600 dark:peer-focus:text-primary [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
              id="exampleInput91" placeholder="Електронна пошта"
                                        maxLength={254}
                                        autoComplete="off"
                                        {...register('email', {
                                            required: {value: true, message: 'Введіть електронну адресу.'},
                                            validate: {}
                                             })}/>
            <label
              className="pointer-events-none absolute top-0 left-3 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary"
              htmlFor="exampleInput91">Електронна пошта
            </label>
          </div>
          <div className="relative mb-6" data-te-input-wrapper-init>
            <textarea readOnly={isSubmitting} maxLength={4000}
              className="peer block min-h-[auto] w-full rounded border-0 bg-transparent py-[0.32rem] px-3 leading-[1.6] outline-none transition-all duration-200 ease-linear focus:placeholder:opacity-100 data-[te-input-state-active]:placeholder:opacity-100 motion-reduce:transition-none text-black placeholder:text-neutral-600 [&:not([data-te-input-placeholder-active])]:placeholder:opacity-0"
              id="exampleFormControlTextarea1" rows={3} placeholder="Введіть повідомлення"
              autoComplete="off"
              {...register('message', {
                  required: {value: true, message: 'Введіть повідомлення.'},
                  validate: {}
                   })}></textarea>
            <label htmlFor="exampleFormControlTextarea1"
              className="pointer-events-none absolute top-0 left-3 mb-0 max-w-[90%] origin-[0_0] truncate pt-[0.37rem] leading-[1.6] text-neutral-500 transition-all duration-200 ease-out peer-focus:-translate-y-[0.9rem] peer-focus:scale-[0.8] peer-focus:text-primary peer-data-[te-input-state-active]:-translate-y-[0.9rem] peer-data-[te-input-state-active]:scale-[0.8] motion-reduce:transition-none dark:text-neutral-200 dark:peer-focus:text-primary">Повідомлення</label>
          </div>
          <button disabled={isSubmitting} type="submit" data-te-ripple-init data-te-ripple-color="light"
            className="px-4 py-5 text-xl text-white font-semibold text-center rounded-xl sm:rounded-full bg-darkgreen hover:bg-[#105e10] whitespace-nowrap md:text-md">
            {isSubmitting ? 'Надсилаємо…' : 'Надіслати'}
          </button>
          <p className="mt-3 text-black" role="status">
            {errors.name?.message || errors.email?.message || errors.message?.message || status}
          </p>
        </form>
      </div>
      <div className="w-full shrink-0 grow-0 basis-auto lg:w-7/12">
        <div className="flex flex-wrap">
          <div className="mb-12 w-full shrink-0 grow-0 basis-auto md:w-6/12 md:px-3 lg:px-6">
            <div className="flex items-start">
              <div className="shrink-0">
                <div className="inline-block rounded-md bg-primary-100 p-4 text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" className="h-6 w-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 grow">
                <p className="mb-2 font-bold dark:text-white">
                  З питань ремонту
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                  <MailToLink email='remont@service.coffee-boom.com.ua'/>
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <PhoneToLink phone='+38 067 389-98-74' />
                </p>
              </div>
            </div>
          </div>
          <div className="mb-12 w-full shrink-0 grow-0 basis-auto md:w-6/12 md:px-3 lg:px-6">
            <div className="flex items-start">
              <div className="shrink-0">
                <div className="inline-block rounded-md bg-primary-100 p-4 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" className="h-6 w-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 grow">
                <p className="mb-2 font-bold dark:text-white">
                  Встановлення автоматів
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <MailToLink email='avtomaty@service.coffee-boom.com.ua'/>
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <PhoneToLink phone='+38 093 981-73-47' />
                </p>
              </div>
            </div>
          </div>
          <div className="mb-12 w-full shrink-0 grow-0 basis-auto md:w-6/12 md:px-3 lg:px-6">
            <div className="align-start flex">
              <div className="shrink-0">
                <div className="inline-block rounded-md bg-primary-100 p-4 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" className="h-6 w-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 grow">
                <p className="mb-2 font-bold dark:text-white">Встановлення кавоварок</p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <MailToLink email='kavovarky@service.coffee-boom.com.ua'/>
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <PhoneToLink phone='+380 95 581 94 85' />
                </p>
              </div>
            </div>
          </div>
          <div className="mb-12 w-full shrink-0 grow-0 basis-auto md:w-6/12 md:px-3 lg:px-6">
            <div className="align-start flex">
              <div className="shrink-0">
                <div className="inline-block rounded-md bg-primary-100 p-4 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
                    stroke="currentColor" className="h-6 w-6">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M14.25 9.75v-4.5m0 4.5h4.5m-4.5 0l6-6m-3 18c-8.284 0-15-6.716-15-15V4.5A2.25 2.25 0 014.5 2.25h1.372c.516 0 .966.351 1.091.852l1.106 4.423c.11.44-.054.902-.417 1.173l-1.293.97a1.062 1.062 0 00-.38 1.21 12.035 12.035 0 007.143 7.143c.441.162.928-.004 1.21-.38l.97-1.293a1.125 1.125 0 011.173-.417l4.423 1.106c.5.125.852.575.852 1.091V19.5a2.25 2.25 0 01-2.25 2.25h-2.25z" />
                  </svg>
                </div>
              </div>
              <div className="ml-6 grow">
                <p className="mb-2 font-bold dark:text-white">Інші питання</p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <MailToLink email='office@service.coffee-boom.com.ua'/>
                </p>
                <p className="text-neutral-500 dark:text-neutral-200">
                <PhoneToLink phone='+38 066 088-67-50'/>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
            </>
    )
}


export default ContactsPopup