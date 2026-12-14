import { createClientFromRequest } from 'npm:@base44/sdk@0.8.52';

const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    // Nur für den Workflow bzw. Admins aufrufbar
    const user = await base44.auth.me().catch((e) => (e.status === 401 ? null : Promise.reject(e)));
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
    if (user.role !== "admin") return Response.json({ error: "Forbidden" }, { status: 403 });

    const { request_id } = await req.json().catch(() => ({}));
    if (!request_id || typeof request_id !== "string") return Response.json({ error: "request_id fehlt" }, { status: 400 });

    const r = await base44.asServiceRole.entities.ProjectRequest.get(request_id).catch((e) => (e.status === 404 ? null : Promise.reject(e)));
    if (!r) return Response.json({ ok: true });
    // Nur einmal und nur für frisch eingegangene Anfragen senden
    if (r.notified_at || Date.now() - new Date(r.created_date).getTime() > 15 * 60 * 1000) return Response.json({ ok: true });
    await base44.asServiceRole.entities.ProjectRequest.update(r.id, { notified_at: new Date().toISOString() });

    const settings = (await base44.asServiceRole.entities.SiteSettings.list("-updated_date", 1))[0] || {};
    const to = settings.notification_email || "info@fliesen-stoecker.de";
    const name = `${r.first_name || ""} ${r.last_name || ""}`.trim();
    const rows = [
      ["Kategorie", r.category], ["Vorhaben", r.project_type], ["Projektstand", r.stage], ["Zeitraum", r.timeframe],
      ["Name", name], ["E-Mail", r.email], ["Telefon", r.phone], ["PLZ / Ort", `${r.zip || ""} ${r.city || ""}`.trim()],
      ["Seite", r.source_page], ["Anhänge", (r.attachments || []).length ? `${r.attachments.length} Datei(en) – im Adminbereich abrufbar` : "keine"],
    ];
    const html = `<h2 style="font-family:sans-serif">Neue Projektanfrage</h2>
<table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 16px 6px 0;color:#6D6D66">${k}</td><td style="padding:6px 0"><strong>${esc(v || "–")}</strong></td></tr>`).join("")}</table>
<p style="font-family:sans-serif;font-size:14px"><strong>Projektbeschreibung:</strong><br>${esc(r.message || "–").replace(/\n/g, "<br>")}</p>
<p style="font-family:sans-serif;font-size:13px;color:#6D6D66">Alle Details und Anhänge finden Sie im Adminbereich der Website unter /admin.</p>`;
    const subject = `Neue Projektanfrage: ${r.category} – ${name}`;

    try {
      await base44.asServiceRole.integrations.Core.SendEmail({ to, subject, body: html, from_name: "Fliesen Stöcker Website" });
      return Response.json({ ok: true });
    } catch (err) {
      // Fallback: an registrierte Admin-User senden
      const admins = await base44.asServiceRole.entities.User.filter({ role: "admin" });
      for (const a of admins) {
        await base44.asServiceRole.integrations.Core.SendEmail({ to: a.email, subject, body: html, from_name: "Fliesen Stöcker Website" });
      }
      console.error("Primärversand fehlgeschlagen:", err.message);
      return Response.json({ ok: true });
    }
  } catch (error) {
    console.error("notifyNewRequest:", error.message);
    return Response.json({ error: "Interner Fehler" }, { status: 500 });
  }
}