// Versand beider Formulare über das PHP-Mailskript, das auf dem Strato-Webspace liegt (/mail/send.php).
// Das Skript ist nicht Teil dieses Projekts und darf auf dem Server nicht gelöscht werden.
// Felder und Längen: name ≤ 120, email ≤ 200, phone ≤ 50, message 10–5000, website (Spamfalle), startedAt.
const ENDPOINT = "/mail/send.php";

// Wirft bei Fehlern; `userMessage` enthält – falls vorhanden – den Hinweis des Servers.
export async function sendContactMail(data) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  const body = await res.json().catch(() => null);
  // Ohne JSON-Antwort (z. B. Skript fehlt) gilt die Nachricht als nicht gesendet.
  if (!res.ok || !body || body.error) {
    throw Object.assign(new Error("send failed"), { userMessage: body?.error });
  }
}
