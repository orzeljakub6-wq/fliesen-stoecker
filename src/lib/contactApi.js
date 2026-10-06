// EINZIGE Stelle mit Backend-Anbindung: das Anfrageformular.
// Beim Export auf eigenes Hosting hier nur diese zwei Funktionen ersetzen
// (z. B. durch einen Formspree-/Netlify-/eigenen API-Endpunkt oder ein mailto:).
import { base44 } from "@/api/base44Client";

// Sendet eine Projektanfrage. Muss bei Fehler eine Exception werfen.
export async function submitProjectRequest(payload) {
  return base44.entities.ProjectRequest.create(payload);
}

// Lädt einen Anhang hoch und liefert { file_uri }. Optional – kann beim Export entfallen.
export async function uploadAttachment(file) {
  return base44.integrations.Core.UploadPrivateFile({ file });
}
