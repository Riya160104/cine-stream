import { fetchPopularMovies } from '@/lib/tmdb';
import MovieCard from '@/components/MovieCard';
import LoadMore from '@/components/LoadMore';

console.log('DEBUG: MovieCard import:', MovieCard);
console.log('DEBUG: LoadMore import:', LoadMore);

export default async function HomePage() {
  const data = await fetchPopularMovies(1);
  const movies = data?.results || [];

  // Agar movies nahi hain toh empty array
  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-purple-400">Cine-Stream</h1>
        <p className="text-gray-300 mt-4">Loading movies...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="text-center py-12 bg-gradient-to-r from-purple-900/20 to-pink-900/20 rounded-3xl">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
          Popular Movies
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Discover the most popular movies right now. Scroll to load more!
        </p>
      </section>

      {/* Movies Grid */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map((movie: any) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
        <LoadMore initialPage={1} totalPages={data?.total_pages || 1} />
      </section>
    </div>
  );
}