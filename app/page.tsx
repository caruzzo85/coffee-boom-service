import Banner from './components/Banner/index';
import Aboutus from './components/Aboutus/index';
import Beliefs from './components/Beliefs/index';
import Manage from './components/Manage/index';
import FAQ from './components/FAQ/index';
import Joinus from './components/Joinus/index';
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
      <Manage />
      <Beliefs />
      <FAQ />
      <Shop />
      <Joinus />
    </main>
  )
}
