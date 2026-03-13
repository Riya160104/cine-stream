// COMPLETE MOCK DATA - NO AXIOS, NO API KEY
export const fetchPopularMovies = async (page = 1) => {
  // Mock movies data
  const mockMovies = {
    results: [
      {
        id: 1,
        title: "The Batman",
        poster_path: "/b0plSF3lKNEyA3Hq9GJm8N3b7QV.jpg",
        release_date: "2022-03-04",
        vote_average: 7.8
      },
      {
        id: 2,
        title: "Avatar: The Way of Water",
        poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        release_date: "2022-12-16",
        vote_average: 7.6
      },
      {
        id: 3,
        title: "John Wick: Chapter 4",
        poster_path: "/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
        release_date: "2023-03-24",
        vote_average: 8.0
      },
      {
        id: 4,
        title: "Oppenheimer",
        poster_path: "/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
        release_date: "2023-07-21",
        vote_average: 8.5
      },
      {
        id: 5,
        title: "Interstellar",
        poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        release_date: "2014-11-07",
        vote_average: 8.6
      },
      {
        id: 6,
        title: "The Dark Knight",
        poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        release_date: "2008-07-18",
        vote_average: 8.5
      },
      {
        id: 7,
        title: "Inception",
        poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        release_date: "2010-07-16",
        vote_average: 8.4
      },
      {
        id: 8,
        title: "The Matrix",
        poster_path: "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
        release_date: "1999-03-31",
        vote_average: 8.2
      }
    ],
    total_pages: 10
  };
  
  return mockMovies;
};

export const searchMovies = async (query: string, page = 1) => {
  if (!query) return { results: [] };
  
  const allMovies = await fetchPopularMovies(1);
  const filtered = allMovies.results.filter((movie: any) => 
    movie.title.toLowerCase().includes(query.toLowerCase())
  );
  
  return { results: filtered };
};

export const fetchMovieDetails = async (movieId: string) => {
  const allMovies = await fetchPopularMovies(1);
  const movie = allMovies.results.find((m: any) => m.id === parseInt(movieId));
  
  if (movie) {
    return {
      id: movie.id,
      title: movie.title,
      overview: `${movie.title} is an incredible film that captivated audiences worldwide. This masterpiece showcases brilliant performances and stunning cinematography.`,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      vote_average: movie.vote_average,
      runtime: 148,
      genres: [
        { id: 1, name: "Action" },
        { id: 2, name: "Drama" },
        { id: 3, name: "Adventure" }
      ],
      tagline: "Experience the magic of cinema",
      production_companies: [
        { id: 1, name: "Warner Bros" },
        { id: 2, name: "Legendary Pictures" }
      ]
    };
  }
  
  return {
    id: parseInt(movieId),
    title: "Sample Movie",
    overview: "This is a sample movie description. In a world where stories come to life, one film stands above the rest.",
    poster_path: null,
    release_date: "2024-01-01",
    vote_average: 7.5,
    runtime: 120,
    genres: [
      { id: 1, name: "Action" },
      { id: 2, name: "Adventure" }
    ],
    tagline: "Every story has a beginning",
    production_companies: [
      { id: 1, name: "Sample Studios" }
    ]
  };
};

export const getImageUrl = (path: string | null, size = 'w500') => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};