export type Movie = {
	id: number;
	poster_path: string;
	title: string;
	release_date: string;
	vote_average: number;
	overview: string;
	vote_count: number;
	genre_ids?: number[];
	original_language?: string;
};
