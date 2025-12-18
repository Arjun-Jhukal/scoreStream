export type TwitterCardType = 'summary' | 'summary_large_image';
export type GameStatus = 'DRAFT' | 'PUBLISHED';

export interface MetaData {
    id?: string;
    title: string;
    description: string;
    twitterCard: TwitterCardType;
}
