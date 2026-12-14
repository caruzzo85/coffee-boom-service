import Banner from './components/Banner/index';
import Aboutus from './components/Aboutus/index';
import Dedicated from './components/Dedicated/index';
import Digital from './components/Digital/index';
import Beliefs from './components/Beliefs/index';
import Wework from './components/Wework/index';
import Ourteam from './components/Ourteam/index';
import Featured from './components/Featured/index';
import Manage from './components/Manage/index';
import FAQ from './components/FAQ/index';
import Testimonials from './components/Testimonials/index';
import Articles from './components/Articles/index';
import Joinus from './components/Joinus/index';
import Insta from './components/Insta/index';
import Shop from './components/Shop';


export const metadata = {
  alternates: { canonical: '/' },
  description: 'Ремонтуємо побутові кавоварки й професійні кавомашини в Києві. Встановлюємо та обслуговуємо вендингові автомати. Оберіть послугу й замовте дзвінок.',
}

export default function Home() {
  return (
    <main>
      <Banner />
      <Aboutus />
      {/*  */}
      {/*<Wework />
      <Ourteam />
      <Featured /> */}
      <Manage />
      <Beliefs />
      <FAQ />
      <Shop />
      {/* <Testimonials /> */}
      {/*<Articles />*/}
      <Joinus />
    </main>
  )
}
