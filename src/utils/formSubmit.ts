export interface FormSubmitResult {
  ok: boolean;
  message?: string;
}

export async function submitLeadForm(
  payload: Record<string, string | number | boolean | undefined>
): Promise<FormSubmitResult> {
  try {
    const response = await fetch('/api/submit-form', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok || !data?.success) {
      return {
        ok: false,
        message:
          data?.message ||
          'Die Anfrage konnte momentan nicht übermittelt werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@rheinfinanz.com.',
      };
    }

    return { ok: true, message: data.message };
  } catch {
    return {
      ok: false,
      message:
        'Verbindungsfehler beim Übermitteln. Bitte versuchen Sie es erneut oder kontaktieren Sie uns direkt unter info@rheinfinanz.com.',
    };
  }
}
