import {
	Card,
	CardHeader,
	CardTitle,
	CardDescription,
	CardContent,
	CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Movie } from "@/types/Movie";
import popcorn from "../assets/pop.jpg";

type MovieCardProps = {
	movie: Movie;
};

const MovieCard = ({ movie }: MovieCardProps) => {
	return (
		<Card className="flex flex-col h-full overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-lg">
			<img
				src={
					movie.poster_path
						? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
						: popcorn
				}
				alt={movie.title}
				className="w-full h-80 object-cover"
				loading="lazy"
			/>
			<CardHeader className="p-4">
				<CardTitle className="text-lg font-bold">{movie.title}</CardTitle>
				<CardDescription>
					{movie.release_date?.split("-")[0]} · {movie.vote_average.toFixed(1)}
					/10
				</CardDescription>
			</CardHeader>
			<CardContent className="p-4 pt-0">
				<p className="text-sm text-muted-foreground line-clamp-3">
					{movie.overview || "No synopsis available."}
				</p>
			</CardContent>
			<CardFooter className="p-4 flex justify-between items-center">
				<Badge variant="secondary">⭐ {movie.vote_count}</Badge>
				<Button variant="link">View more</Button>
			</CardFooter>
		</Card>
	);
}

export default MovieCard;