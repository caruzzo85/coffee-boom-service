import { cache } from 'react'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import prisma from '@/app/db'
import RepairContent from '../repair-content'

export const dynamic = 'force-dynamic'

type RepairProps = { params: Promise<{ slug: string }> }

const fetchRepair = cache(async (slug: string) => {
  const repair = await prisma.repairdevice.findUnique({ where: { slug } })
  if (!repair?.text?.trim()) notFound()
  return {
    text: repair.text,
    heading: repair.title?.trim() || `Ремонт кавоварок ${slug} у Києві`,
    description: repair.description?.trim(),
    keywords: repair.keywords,
  }
})

export default async function RepairPage({ params }: RepairProps) {
  const { slug } = await params
  const { text, heading } = await fetchRepair(slug)
  return <RepairContent slug={slug} text={text} heading={heading} />
}

export async function generateMetadata({ params }: RepairProps): Promise<Metadata> {
  const { slug } = await params
  const { heading, description, keywords } = await fetchRepair(slug)
  return {
    title: heading,
    description: description && description !== heading
      ? description
      : `${heading}. Залиште номер телефону для зворотного дзвінка. Під час розмови назвіть модель кавоварки й опишіть несправність.`,
    keywords,
    alternates: { canonical: '/remont-pobutovyh-kavovarok/' + encodeURIComponent(slug) },
  }
}
