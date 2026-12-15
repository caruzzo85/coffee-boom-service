'use client'

import { useEffect, useRef, useState } from 'react'

type Choice = '000' | '100' | '010' | '011' | '110' | '111'
const key = 'cb_service_consent_v3'
const id = 'GTM-P7T8BCFN'
// Enable only once all tags in the published container have consent checks.
const ready = process.env.NEXT_PUBLIC_CB_GTM_GATED === '1'

function readChoice(): Choice | null {
  try {
    const values = document.cookie.split(/;\s*/).filter(item => item.startsWith(key + '='))
    const value = values.length === 1 ? values[0].slice(key.length + 1) : ''
    switch (value) {
      case '000': case '100': case '010': case '011': case '110': case '111': return value
      default: return null
    }
  } catch {
    return null
  }
}

function consent(code: Choice) {
  const grant = (digit: string) => digit === '1' ? 'granted' : 'denied'
  return {
    analytics_storage: grant(code[0]), ad_storage: grant(code[1]),
    ad_user_data: grant(code[1]), ad_personalization: grant(code[2])
  }
}

function signal(action: 'default' | 'update', code: Choice) {
  const target = window as Window & { dataLayer?: unknown[] }
  const queue = target.dataLayer ??= []
  function enqueue(...args: unknown[]) {
    if (args.length) queue.push(arguments)
  }
  enqueue('consent', action, consent(code))
  return queue
}

function syncTags(current: Choice | null) {
  const existing = document.getElementById(id)
  if (existing) {
    if (existing.dataset.choice !== current) {
      signal('update', '000')
      window.location.reload()
    }
    return
  }
  if (!current || current === '000') return
  // Local comparison isolates only ad_personalization on the existing container.
  const comparison = process.env.NEXT_PUBLIC_CB_COMPARE === '1' && location.hostname === '127.0.0.1' && current === '110'
  if (current !== '111' && !ready && !comparison) return
  signal('default', '000')
  const queue = signal('update', current)
  queue.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.id = id
  script.dataset.choice = current
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtm.js?id=' + id
  document.head.appendChild(script)
}

const button = 'min-h-[44px] rounded px-4 py-2 font-semibold bg-[#ffd42d] text-[#241a24] focus-visible:outline focus-visible:outline-white'
const textButton = 'min-h-[44px] px-2 underline text-white'

export default function CookieBanner() {
  const [choice, setChoice] = useState<Choice | null | undefined>(undefined)
  const [draft, setDraft] = useState<Choice | null>(null)
  const [error, setError] = useState(false)
  const panel = useRef<HTMLElement>(null)
  const settings = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function sync() {
      const current = readChoice()
      syncTags(current)
      setChoice(current)
    }
    const timer = window.setTimeout(sync, 0)
    window.addEventListener('pageshow', sync)
    window.addEventListener('focus', sync)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('pageshow', sync)
      window.removeEventListener('focus', sync)
    }
  }, [])

  function edit() {
    setDraft(choice || '000')
    requestAnimationFrame(() => panel.current?.focus())
  }

  function close() {
    setError(false)
    setDraft(null)
    requestAnimationFrame(() => (settings.current || panel.current)?.focus())
  }

  function save(next: Choice) {
    try {
      document.cookie = key + '=' + next + '; Max-Age=12960000; Path=/; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '')
      if (readChoice() !== next) throw new Error('Cookie unavailable')
    } catch {
      if (document.getElementById(id)) signal('update', '000')
      setError(true)
      return
    }
    syncTags(next)
    setChoice(next)
    setDraft(null)
    setError(false)
    if (choice) requestAnimationFrame(() => settings.current?.focus())
  }

  if (choice === undefined) return null
  if (choice && !draft) return (
    <div className="bg-[#333] text-center text-white">
      <button ref={settings} type="button" className={textButton} onClick={edit}>Налаштування cookies</button>
    </div>
  )
  return (
    <aside ref={panel} tabIndex={-1} aria-label="Вибір cookies"
      onKeyDown={event => { if (draft && event.key === 'Escape') close() }}
      className="fixed inset-x-0 bottom-0 z-[100] max-h-[75vh] overflow-auto bg-[#333] p-4 text-sm text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-3">
        <div className="min-w-0 flex-[1_1_340px]">
          З дозволу відвідувача Google Analytics та Google Ads використовують cookies і дані про дії на сайті для аналітики, вимірювання конверсій і персоналізації реклами.
          Вибір збережемо на 150 днів. Змінити його можна внизу сторінки.
          {draft && <fieldset className="mt-3">
            <legend className="font-bold">Налаштування cookies</legend>
            <p>Необхідні cookies зберігають ваш вибір і завжди ввімкнені.</p>
            <label className="flex min-h-[44px] items-center gap-2">
              <input type="checkbox" checked={draft[0] === '1'} onChange={e =>
                setDraft((e.target.checked ? '1' : '0') + draft.slice(1) as Choice)} />
              Аналітика відвідувань (GA4)
            </label>
            <label className="flex min-h-[44px] items-center gap-2">
              <input type="checkbox" checked={draft[1] === '1'} onChange={e =>
                setDraft(draft[0] + (e.target.checked ? '10' : '00') as Choice)} />
              Вимірювання конверсій і передача даних про них у Google Ads
            </label>
            <label className="flex min-h-[44px] items-center gap-2">
              <input type="checkbox" disabled={draft[1] !== '1'} checked={draft[2] === '1'} onChange={e =>
                setDraft(draft.slice(0, 2) + (e.target.checked ? '1' : '0') as Choice)} />
              Персоналізація реклами (потребує дозволу Google Ads)
            </label>
            {choice && choice !== '000' && <p>Після зміни дозволів сторінка може перезавантажитися.</p>}
          </fieldset>}
          {error && <p role="alert">Не вдалося зберегти вибір. Перевірте налаштування cookies у браузері.</p>}
        </div>
        {draft ? <>
          <button type="button" className={button} onClick={() => save(draft)}>Зберегти вибір</button>
          <button type="button" className={textButton} onClick={close}>Скасувати</button>
        </> : <>
          <button type="button" className={textButton} onClick={edit}>Налаштувати</button>
          <button type="button" className={button} onClick={() => save('111')}>Прийняти всі</button>
        </>}
        <button type="button" className={button} onClick={() => save('000')}>Відхилити всі</button>
      </div>
    </aside>
  )
}
