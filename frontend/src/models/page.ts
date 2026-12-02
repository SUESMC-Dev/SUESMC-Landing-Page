export interface PageEntry {
    id: number;
    title: string;
    subtitle?: string;
    type: string;
    card_color_light?: string;
    card_color_dark?: string;
    url?: string;
    logo_url?: string;
    banner_url?: string;
}

export interface Page {
    id: number;
    title: string;
    subtitle?: string;
    type: string;
    content: string;
    htmlLight?: string;
    htmlDark?: string;
    views_count: number;
    created_at: string;
    updated_at: string;
}