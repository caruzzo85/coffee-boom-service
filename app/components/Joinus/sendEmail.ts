type RequestData = { name: string } & ({ phone: string } | { email: string; message: string });

function adsChoice(): string | null {
  try {
    const prefix = 'cb_service_consent_v3=';
    const entries = document.cookie.split(/;\s*/).filter(item => item.startsWith(prefix));
    const code = entries.length === 1 ? entries[0].slice(prefix.length) : '';
    if (!['010', '011', '110', '111'].includes(code)) return null;
    return document.getElementById('GTM-P7T8BCFN')?.dataset.choice === code ? code : null;
  } catch {
    return null;
  }
}

function reportLead(initial: string | null, form: 'callback' | 'contact') {
  if (!initial || adsChoice() !== initial) return;
  try {
    const layer = (window as Window & { dataLayer?: unknown[] }).dataLayer;
    layer?.push({ event: 'cb_lead_success', form_type: form });
  } catch {
    // Tracking must never turn a successful request into a failed submission.
  }
}

export async function sendEmail(data: RequestData): Promise<string | null> {
  const initial = adsChoice();
  const failure = 'Не вдалося підтвердити надсилання. Спробуйте ще раз або зателефонуйте нам.';
  try {
    const response = await fetch('/api/emailsender', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(45000),
    });
    if (response.status === 400) return 'Перевірте заповнені поля й спробуйте ще раз.';
    if (!response.ok || (await response.json())?.ok !== true) return failure;
    reportLead(initial, 'phone' in data ? 'callback' : 'contact');
    return null;
  } catch {
    return failure;
  }
}
