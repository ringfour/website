export type WorkshopEntry = { title: string; type: 'Integration' | 'Article' | 'Release'; href: string; summary: string };
// Populate only with reviewed, published material. An empty list renders the honest launch state.
export const workshopEntries: WorkshopEntry[] = [];
