import "server-only";

// These links are rendered only inside the authenticated owner area.
// Google Drive must independently restrict each file to the intended owner.
export type OwnerDocumentLink = {
  area: "property" | "agency";
  label: string;
  href: string;
};

const pilotOwnerDocuments: readonly OwnerDocumentLink[] = [
  {
    area: "property",
    label: "Dokumentacja fotograficzna (ZIP)",
    href: "https://drive.google.com/file/d/1oeWrPAKlbnkjnSSOri9B3-N-u6rQHLhQ/view?usp=drivesdk",
  },
  {
    area: "agency",
    label: "Harmonogram płatności (PDF)",
    href: "https://drive.google.com/file/d/1g9FKD3HvjzvkB_uLALg-YIjQvNprzX_K/view?usp=drivesdk",
  },
  {
    area: "agency",
    label: "Umowa pośrednictwa (PDF)",
    href: "https://drive.google.com/file/d/1tFXx4wZrofb95UUgaABkm3yVO19cqzq7/view?usp=drivesdk",
  },
];

export function getOwnerDocumentLinks(offerId: string, ownerFolderUrl?: string): readonly OwnerDocumentLink[] {
  // Removing the folder configuration must also remove document shortcuts from the dashboard.
  if (!ownerFolderUrl) return [];
  return offerId === "01U-1126" ? pilotOwnerDocuments : [];
}

// Reserve these IDs across all tenancies, even when the owner folder is disabled.
export function isOwnerDocumentId(fileId: string) {
  return pilotOwnerDocuments.some(({ href }) => href.includes("/d/" + fileId + "/"));
}
