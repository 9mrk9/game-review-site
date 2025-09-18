export interface GameData {
    name: string;
    rating: number;
    wiki: string;
}

export interface RatingsJSON {
    averageRating: number;
    games: GameData[];
}