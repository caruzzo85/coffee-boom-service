'use client';

import { FC, useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendEmail } from './sendEmail';

export type FormData = { name: string; phone: string };

const Join: FC = () => {
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<FormData>();
    const [status, setStatus] = useState<string | null>(null);

    async function onSubmit(data: FormData) {
        setStatus(null);
        const error = await sendEmail(data);
        if (!error) reset();
        setStatus(error || 'Дякуємо! Ми зв’яжемося з вами найближчим часом.');
    }

    return (
        <>

            <div className="my-32" id="callback">
                <div className='mx-auto max-w-3xl lg:max-w-7xl sm:py-4 lg:px-8'>

                    <div className="text-center">
                        <h2 className="text-4xl sm:text-6xl font-bold my-6 leading-10">Отримати консультацію</h2>
                        <p className="text-lightblack text-base font-normal">Якщо у вас є запитання, залишіть будь ласка ім&apos;я та номер телефону, аби наш менеджер зв&apos;язався з Вами</p>
                    </div>


                    <form onSubmit={handleSubmit(onSubmit)} onChange={() => setStatus(null)}>
                        <div className="mx-auto max-w-4xl pt-5">
                            <div className="sm:flex items-center mx-5 p-5 sm:p-0 rounded-xl justify-between bg-lightgrey sm:rounded-full">
                                <div>
                                    <input
                                        type="text" aria-label="Ім’я" readOnly={isSubmitting}
                                        className="my-4 py-4 sm:pl-6 lg:text-xl text-black sm:rounded-full bg-lightgrey pl-1 focus:outline-none bg-emailbg focus:text-black"
                                        placeholder="Ім&apos;я"
                                        maxLength={32}
                                        autoComplete="off"
                                        {...register('name', {
                                            validate: value => !!value.trim() || 'Введіть ім’я.'
                                        })} />

                                </div>
                                <div>

                                    <input

                                        type="tel" aria-label="Телефон" maxLength={32} readOnly={isSubmitting}
                                        className={`${errors.phone ? "border-b border-red " : ""} my-4 py-4 sm:pl-6 lg:text-xl text-black bg-lightgrey focus:outline-none bg-emailbg focus:text-black`}
                                        placeholder="* Телефон"
                                        autoComplete="off"
                                        {...register('phone', {
                                            validate: value => (/^\+?[0-9 ()-]+$/.test(value.trim()) &&
                                                /^\d{7,15}$/.test(value.replace(/\D/g, ''))) ||
                                                'Введіть номер телефону, наприклад +380 67 123 45 67.'
                                        })} />

                                </div>
                                <div className="sm:mr-3">
                                    <button disabled={isSubmitting} type="submit" className="px-4 py-5 text-xl text-white font-semibold text-center rounded-xl sm:rounded-full bg-darkgreen hover:bg-[#105e10] whitespace-nowrap md:text-md">
                                        {isSubmitting ? 'Надсилаємо…' : 'Зателефонуйте мені'}
                                    </button>
                                </div>
                            </div>
                            <p className="mt-3 text-center text-black" role="status">
                                {errors.name?.message || errors.phone?.message || status}
                            </p>
                        </div>
                    </form>

                </div>
            </div>
        </>)
}

export default Join;
