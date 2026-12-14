import { notFound } from 'next/navigation'
import prisma from '../db'
import RepairContent from './repair-content'

export const dynamic = 'force-dynamic'

const heading = 'Ремонт побутових кавоварок у Києві'

export const metadata = {
  title: heading + ' | Coffee-Boom Сервіс',
  description: 'Оберіть марку побутової кавоварки, щоб дізнатися про ремонт у Києві. Діагностика, очищення від накипу та обслуговування автоматичних кавомашин.',
  alternates: { canonical: '/remont-pobutovyh-kavovarok' },
}

export default async function RepairPage() {
  const repair = await prisma.repairdevice.findFirst()
  if (!repair?.text?.trim()) notFound()
  return <RepairContent text={repair.text} heading={heading} />
}
