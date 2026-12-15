import Image from "next/image";
import Link from "next/link";

const Beliefs = () => {
    return (
        <div id="vstanovlennya-avtomativ" className='mx-auto max-w-2xl lg:max-w-7xl sm:py-4 lg:px-8 rounded-3xl'>
            <div className='grid grid-cols-1 lg:grid-cols-2 my-16 mx-5 gap-5'>

                <Link href={'/vstanovlennia-vendyngovyh-avtomativ'}>
                    <div className="installation-card py-10 px-10 sm:px-18 md:pb-70 rounded-3xl">
                        <Image
                            src="/images/beliefs/vending_machine.webp"
                            alt=""
                            fill
                            loading="lazy"
                            fetchPriority="low"
                            sizes="(min-width: 1150px) 694px, (min-width: 712px) 694px, max(694px, calc(100vw - 40px))"
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                        />
                        <h3 className="relative muvokan-tekstas text-4xl sm:text-50xl font-bold text-white leading-snug mb-5 text-center p-2 content-center opacity-80 rounded-2xl">Встановлення вендингових автоматів</h3>
                    </div>
                </Link>

                <Link href={'/vstanovlennia-avtomatychnyh-kavovarok'}>
                    <div className="installation-card py-10 px-10 sm:px-18 md:pb-70 rounded-3xl">
                        <Image
                            src="/images/beliefs/bg.webp"
                            alt=""
                            fill
                            loading="lazy"
                            fetchPriority="low"
                            sizes="(min-width: 1150px) 578px, (min-width: 712px) 632px, max(540px, calc(100vw - 40px))"
                            style={{ objectFit: 'cover', objectPosition: 'right center' }}
                        />
                        <h3 className="relative muvokan-tekstas text-4xl sm:text-50xl font-bold text-white leading-snug mb-5 text-center p-2 content-center opacity-80 rounded-2xl">Встановлення <br /> кавомашин</h3>
                    </div>
                </Link>


            </div>
        </div>
    )
}

export default Beliefs;
