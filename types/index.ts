// types/index.ts
export interface Feature {
    icon: unknown;
    title: string;
    description: string;
}

export interface StatusMessage {
    type: 'success' | 'error';
    message: string;
}