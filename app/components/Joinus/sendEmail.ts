type RequestData = { name: string } & ({ phone: string } | { email: string; message: string });

export async function sendEmail(data: RequestData): Promise<string | null> {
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
    return null;
  } catch {
    return failure;
  }
}
