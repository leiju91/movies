import "./App.css";
import Searchbar from "@/components/Searchbar";
import MovieList from "@/components/MovieList";
import { useState, useEffect } from "react";

function App() {
	const [movies, setMovies] = useState([]);
	const [page, setPage] = useState(1);
	const [totalPages, setTotalPages] = useState(1);
	const [resultsCount, setResultsCount] = useState(0);
	const [query, setQuery] = useState("");

	const handleOnSearch = (value: string) => {
		setQuery(value);
		console.log("🔥 Valeur reçue dans App :", value);
	};

	useEffect(() => {
		const fetchMovies = async () => {
			const token = import.meta.env.VITE_TMDB_TOKEN;
			const options = {
				method: "GET",
				headers: {
					accept: "application/json",
					Authorization: `Bearer ${token}`,
				},
			};

			const baseUrl: string = "https://api.themoviedb.org/3";
			const urlDiscover = `${baseUrl}/discover/movie?include_adult=false&language=en-US&page=${page}`;
			const urlSearch = `${baseUrl}search/movie?include_adult=false&language=en-US&page=${page}&query=${encodeURIComponent(
				query
			)}`;

			const fetchUrl = query.trim() === "" ? urlDiscover : urlSearch;

			// ici est ce que l'on peut checker si query est vide ou pas. Si c'est vide on fetch l'endpoint discover, sinon on fetch l'endpoint search.
			// Comme ca c'est L'api qui fait le boulot de filtrer les films en fonction de la recherche.
			// Voir comment utiliser un debuncer pour eviter de faire trop d'appels API quand l'utilisateur tape sa recherche.

			try {
				const res = await fetch(fetchUrl, options);
				const data = await res.json();
				setMovies(data.results);
				setTotalPages(data.total_pages);
				setResultsCount(data.total_results);
				console.log("✅ Réponse TMDB :", data);
			} catch (err) {
				console.error("❌ Erreur lors du call TMDB :", err);
			}
		};

		fetchMovies();
	}, [page, query]);

	return (
		<div className="App">
			<Searchbar resultsCount={resultsCount} onSearch={handleOnSearch} />
			<MovieList
				movies={movies}
				page={page}
				totalPages={totalPages}
				onPageChange={setPage}
			/>
		</div>
	);
}

export default App;
