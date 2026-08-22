import type { ListingItem, DetailItem } from "../types";

function formatDate(dateValue: string | Date | undefined): string | undefined {
    if (!dateValue) return undefined;
    const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    if (isNaN(date.getTime())) return undefined;
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
}

export function getListingItem(entry: any, collection?: string): ListingItem {
    const d = entry.data;
    const publications = d.publications?.map((publication: any) => ({
        title: publication.title,
        journal: publication.journal || publication.jouranl,
        externalUrl: publication.external_url || publication["external-url"],
        status: publication.status,
    }));
    
    return {
        title: d.title,
        subTitle: d["sub-title"],
        description: d.description,
        currentDirection: d["current-direction"] || d.current_direction,
        date: formatDate(d.date),
        authors: d.author,
        extraInput: d.journal || d.event || d.institution,
        tags: d.tags || [],
        externalUrl: d.external_url,
        image: d.image,
        publications,
    };
}

export function getDetailItem(entry: any, collection: string): DetailItem {
    const listing = getListingItem(entry, collection);
    
    return {
        ...listing,
        backHref: `/${collection}`,
    };
}
