// Acceptance by the form provider does not prove mailbox delivery.
export async function submitAuditRequest(
  fields: Record<string, string>,
  send: typeof fetch = fetch,
): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await send("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
