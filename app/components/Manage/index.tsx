import Image from 'next/image';
import Link from 'next/link';

const names = [
    {
        heading: "Ремонт побутових кавоварок",
        price: 500,
        user: 'Ремонт здійснюється виключно в сервіс-центрі',
        button: "Докладніше",
        profiles: 'Діагностика',
        posts: 'Чистка',
        templates: "Декальцинація",
        view: "Профілактичні роботи",
        support: 'Налаштування',
        link: 'remont-pobutovyh-kavovarok'
    },
    {
        heading: "Ремонт вендингових автоматів",
        price: 1000,
        user: 'Ремонт здійснюється виключно в сервіс-центрі',
        button: "Докладніше",
        profiles: 'Діагностика',
        posts: 'Чистка',
        templates: "Декальцинація",
        view: "Профілактичні роботи",
        support: 'Налаштування',
        link: 'remont-vendingovyh-avtomativ'
    },
    {
        heading: "Ремонт професійних кавомашин",
        price: 1000,
        user: 'Ремонт здійснюється виключно в сервіс-центрі',
        button: "Докладніше",
        profiles: 'Діагностика',
        posts: 'Чистка',
        templates: "Декальцинація",
        view: "Профілактичні роботи",
        support: 'Налаштування',
        link: 'remont-profesynyh-kavomashyn'
    },

]

const Manage = () => {

    return (
        <div id="services-section">
            <div className='mx-auto max-w-7xl sm:py-20 lg:px-8 my-16'>
                <h2 className='text-center text-4xl sm:text-65xl font-black'>
                    Пропонуємо наші послуги:
                </h2>

                <div className='md:flex md:justify-around mt-20'>
                    <div className='flex gap-5 justify-center md:justify-start'>
                        <Image src="/images/manage/right.svg" alt="" className="self-center shrink-0" width={21} height={14} />
                        <p className='text-lg font-semibold'>Гарантія 6 місяців</p>
                    </div>
                    <div className='flex gap-5 justify-center md:justify-start'>
                        <Image src="/images/manage/right.svg" alt="" className="self-center shrink-0" width={21} height={14} />
                        <p className='text-lg font-semibold'>Безкоштовний виклик майстра</p>
                    </div>
                    <div className='flex gap-5 justify-center md:justify-start'>
                        <Image src="/images/manage/right.svg" alt="" className="self-center shrink-0" width={21} height={14} />
                        <p className='text-lg font-semibold'>Знижка постійним клієнтам 20%</p>
                    </div>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 my-16 mx-5 gap-14 manage'>
                    {names.map((items, i) => (
                        <div className='manageTabs text-center p-10' key={i}>
                            <h3 className='text-2xl font-bold mb-3'>{items.heading}</h3>
                            <p className='text-5xl sm:text-30xl font-bold mb-3'>від &#8372; {items.price}</p>
                            <p className={'text-sm font-medium mb-6'}>{items.user}</p>
                            <Link href={'/' + items.link} aria-label={items.button + ' — ' + items.heading}
                                className='inline-block text-sm font-bold text-darkgreen bg-transparent hover:bg-darkgreen hover:text-white border-2 border-darkgreen rounded-full py-4 px-12 mb-6'>
                                {items.button}
                            </Link>
                            <hr style={{ color: "darkgrey", width: "50%", margin: "auto" }} />
                            <p className='text-sm font-medium text-darkgrey mb-3 mt-6'>{items.profiles}</p>
                            <p className='text-sm font-medium text-darkgrey mb-3'>{items.posts}</p>
                            <p className='text-sm font-medium text-darkgrey mb-3'>{items.templates}</p>
                            <p className='text-sm font-medium text-darkgrey mb-3'>{items.view}</p>
                            <p className='text-sm font-medium text-darkgrey mb-3'>{items.support}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Manage;
