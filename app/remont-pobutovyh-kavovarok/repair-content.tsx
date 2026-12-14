import BrandList from './brandlist'
import Join from '../components/Joinus'

type Props = { text: string; heading: string; slug?: string }

export default function RepairContent({ text, heading, slug }: Props) {
  // Older CMS entries sometimes include their own heading.
  const hasHeading = /<h1(?:\s|>)/i.test(text)
  return (
    <main className="relative flex flex-col justify-center bg-white overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
        <div className="px-6 py-10 mx-auto">
          <BrandList currentSlug={slug} />
          <div className="mt-10">
            <div className="px-4 lg:px-0 mt-12 text-gray-700 max-w-screen-lg mx-auto text-lg leading-relaxed">
              {!hasHeading && <h1 className="mb-6 text-4xl font-semibold leading-tight text-slate-900">{heading}</h1>}
              <div dangerouslySetInnerHTML={{ __html: text }} />
            </div>
          </div>
          <Join />
        </div>
      </div>
    </main>
  )
}
