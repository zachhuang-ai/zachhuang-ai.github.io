export interface DisplayMeta {
    label?: string;
    value: string;
    datetime?: string;
}

export interface DisplayLink {
    href: string;
    label: string;
}

export interface ListingPublication {
    title: string;
    journal?: string;
    externalUrl?: string;
    status?: string;
}

export interface ListingItem {
    title: string;
    subTitle?: string;
    description?: string;
    currentDirection?: string;
    date?: string;
    authors?: string;
    extraInput?: string;
    tags: string[];
    externalUrl?: string;
    image?: string;
    publications?: ListingPublication[];
}

export interface DetailItem extends ListingItem {
    backHref: string;
}
