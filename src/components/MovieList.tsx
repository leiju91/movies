import MovieCard from "./MovieCard";
import type { Movie } from "@/types/Movie";
import { PaginationControls } from "@/components/PaginationControls";

type MovieListProps = {
	movies: Movie[];
	page: number;
	totalPages: number;
	onPageChange: (page: number) => void;
};

const MovieList = ({ movies, page, ...rest }: MovieListProps) => (
	<div>
		{movies.length === 0 && (
			<p className="text-center text-gray-400 py-10 text-lg">
				😕 Désolé, aucun film trouvé pour cette recherche.
			</p>
		)}

		<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-6">
			{movies.map((movie) => (
				<div key={movie.id}>
					<MovieCard movie={movie} />
				</div>
			))}
		</div>

		{movies.length > 0 && <PaginationControls currentPage={page} {...rest} />}
	</div>
);

export default MovieList;
