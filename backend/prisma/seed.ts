// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import * as dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const prisma = new PrismaClient();
const TMDB_API_KEY = process.env.TMDB_API_KEY;

// Base URLs
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const PLACEHOLDER_BASE = "https://placehold.co/300x450?text=";

// Estructura exacta para Movie
interface MovieInsert {
  title: string;
  genre: string;
  description: string;
  actors: string;
  director: string;
  country: string;
  episodes: number;
  duration: number;
  release: number;
  imdb: number;
  keywords?: string | null;
  poster?: string | null;
  type?: string;
  videoUrl?: string | null;
}

const movieData = [
    // --- Películas
    { title: "The Matrix", genre: "Sci-Fi", description: "A computer hacker learns about the true nature of reality.", actors: "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss", director: "The Wachowskis", country: "USA", episodes: 1, duration: 136, release: 1999, imdb: 8.7, keywords: "action, sci-fi, hacker", type: "movie" },
    { title: "Parasite", genre: "Thriller", description: "A poor family schemes to work for a wealthy household.", actors: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong", director: "Bong Joon-ho", country: "South Korea", episodes: 1, duration: 132, release: 2019, imdb: 8.6, keywords: "thriller, drama, class", type: "movie" },
    { title: "Inception", genre: "Sci-Fi & Fantasy", description: "A thief steals secrets through dream-sharing technology.", actors: "Leonardo DiCaprio, Joseph Gordon-Levitt", director: "Christopher Nolan", country: "USA", episodes: 1, duration: 148, release: 2010, imdb: 8.8, keywords: "dream, action, thriller", type: "movie" },
    { title: "Avengers: Endgame", genre: "Action & Adventure", description: "Superheroes assemble to reverse the damage caused by Thanos.", actors: "Robert Downey Jr., Chris Evans, Scarlett Johansson", director: "Anthony Russo, Joe Russo", country: "USA", episodes: 1, duration: 181, release: 2019, imdb: 8.4, keywords: "superhero, action, marvel", type: "movie" },
    { title: "Interstellar", genre: "Sci-Fi & Adventure", description: "Explorers travel through a wormhole in space.", actors: "Matthew McConaughey, Anne Hathaway", director: "Christopher Nolan", country: "USA", episodes: 1, duration: 169, release: 2014, imdb: 8.6, keywords: "space, adventure, drama", type: "movie" },
    { title: "Joker", genre: "Drama & Thriller", description: "The origin story of the iconic Batman villain.", actors: "Joaquin Phoenix, Robert De Niro", director: "Todd Phillips", country: "USA", episodes: 1, duration: 122, release: 2019, imdb: 8.4, keywords: "villain, drama, thriller", type: "movie" },
    { title: "The Dark Knight", genre: "Action & Crime", description: "Batman faces the Joker in Gotham City.", actors: "Christian Bale, Heath Ledger", director: "Christopher Nolan", country: "USA", episodes: 1, duration: 152, release: 2008, imdb: 9.0, keywords: "batman, action, crime", type: "movie" },
    { title: "Spirited Away", genre: "Animation & Fantasy", description: "A young girl enters a world of spirits.", actors: "Rumi Hiiragi, Miyu Irino", director: "Hayao Miyazaki", country: "Japan", episodes: 1, duration: 125, release: 2001, imdb: 8.6, keywords: "anime, fantasy, adventure", type: "movie" },
    { title: "The Godfather", genre: "Crime & Drama", description: "The aging patriarch transfers control of his empire.", actors: "Marlon Brando, Al Pacino", director: "Francis Ford Coppola", country: "USA", episodes: 1, duration: 175, release: 1972, imdb: 9.2, keywords: "mafia, crime, drama", type: "movie" },
    { title: "The Shawshank Redemption", genre: "Drama", description: "Two imprisoned men bond over years.", actors: "Tim Robbins, Morgan Freeman", director: "Frank Darabont", country: "USA", episodes: 1, duration: 142, release: 1994, imdb: 9.3, keywords: "prison, friendship, drama", type: "movie" },
    { title: "Pulp Fiction", genre: "Crime & Drama", description: "Interwoven stories of crime in Los Angeles.", actors: "John Travolta, Uma Thurman", director: "Quentin Tarantino", country: "USA", episodes: 1, duration: 154, release: 1994, imdb: 8.9, keywords: "crime, drama, cult", type: "movie" },
    { title: "Fight Club", genre: "Drama", description: "An insomniac forms an underground fight club.", actors: "Brad Pitt, Edward Norton", director: "David Fincher", country: "USA", episodes: 1, duration: 139, release: 1999, imdb: 8.8, keywords: "fight, drama, cult", type: "movie" },
    { title: "Forrest Gump", genre: "Drama & Romance", description: "The story of a man with a low IQ experiencing life events.", actors: "Tom Hanks, Robin Wright", director: "Robert Zemeckis", country: "USA", episodes: 1, duration: 142, release: 1994, imdb: 8.8, keywords: "life, drama, romance", type: "movie" },
    { title: "Gladiator", genre: "Action & Drama", description: "A Roman general seeks revenge against a corrupt emperor.", actors: "Russell Crowe, Joaquin Phoenix", director: "Ridley Scott", country: "USA", episodes: 1, duration: 155, release: 2000, imdb: 8.5, keywords: "action, roman, drama", type: "movie" },
    { title: "The Lion King", genre: "Animation & Adventure", description: "A lion cub flees his kingdom after his father's death.", actors: "Matthew Broderick, James Earl Jones", director: "Roger Allers, Rob Minkoff", country: "USA", episodes: 1, duration: 88, release: 1994, imdb: 8.5, keywords: "animation, adventure, lions", type: "movie" },
    { title: "Toy Story", genre: "Animation & Family", description: "Toys come to life when humans are not around.", actors: "Tom Hanks, Tim Allen", director: "John Lasseter", country: "USA", episodes: 1, duration: 81, release: 1995, imdb: 8.3, keywords: "animation, toys, family", type: "movie" },
    { title: "Coco", genre: "Animation & Fantasy", description: "A boy discovers his family's history through music.", actors: "Anthony Gonzalez, Gael García Bernal", director: "Lee Unkrich", country: "USA", episodes: 1, duration: 105, release: 2017, imdb: 8.4, keywords: "music, family, fantasy", type: "movie" },
    { title: "Your Name", genre: "Animation & Romance", description: "Two teenagers swap bodies mysteriously.", actors: "Ryunosuke Kamiki, Mone Kamishiraishi", director: "Makoto Shinkai", country: "Japan", episodes: 1, duration: 106, release: 2016, imdb: 8.4, keywords: "anime, romance, body-swap", type: "movie" },
    { title: "Seven Samurai", genre: "Action & Drama", description: "Samurai defend a village from bandits.", actors: "Toshirô Mifune, Takashi Shimura", director: "Akira Kurosawa", country: "Japan", episodes: 1, duration: 207, release: 1954, imdb: 8.6, keywords: "samurai, action, classic", type: "movie" },
    { title: "Oldboy", genre: "Thriller & Mystery", description: "A man is imprisoned for 15 years without reason.", actors: "Choi Min-sik, Yoo Ji-tae", director: "Park Chan-wook", country: "South Korea", episodes: 1, duration: 120, release: 2003, imdb: 8.4, keywords: "thriller, revenge, mystery", type: "movie" },
    { title: "Amélie", genre: "Romance & Comedy", description: "A young woman decides to change the lives of those around her.", actors: "Audrey Tautou, Mathieu Kassovitz", director: "Jean-Pierre Jeunet", country: "France", episodes: 1, duration: 122, release: 2001, imdb: 8.3, keywords: "romance, comedy, france", type: "movie" },
    { title: "The Pianist", genre: "Biography & Drama", description: "A Polish pianist survives the Holocaust.", actors: "Adrien Brody, Thomas Kretschmann", director: "Roman Polanski", country: "Poland", episodes: 1, duration: 150, release: 2002, imdb: 8.5, keywords: "holocaust, biography, drama", type: "movie" },
    { title: "La La Land", genre: "Romance & Musical", description: "An aspiring actress and a jazz musician fall in love.", actors: "Ryan Gosling, Emma Stone", director: "Damien Chazelle", country: "USA", episodes: 1, duration: 128, release: 2016, imdb: 8.0, keywords: "romance, musical, hollywood", type: "movie" },
    { title: "The Social Network", genre: "Biography & Drama", description: "The story of Facebook's founding.", actors: "Jesse Eisenberg, Andrew Garfield", director: "David Fincher", country: "USA", episodes: 1, duration: 120, release: 2010, imdb: 7.7, keywords: "facebook, drama, biography", type: "movie" },
    { title: "Mad Max: Fury Road", genre: "Action & Adventure", description: "In a post-apocalyptic world, a woman rebels against a tyrant.", actors: "Tom Hardy, Charlize Theron", director: "George Miller", country: "Australia", episodes: 1, duration: 120, release: 2015, imdb: 8.1, keywords: "action, adventure, dystopia", type: "movie" },
    { title: "Guardians of the Galaxy", genre: "Action & Sci-Fi", description: "A group of intergalactic criminals must save the universe.", actors: "Chris Pratt, Zoe Saldana", director: "James Gunn", country: "USA", episodes: 1, duration: 121, release: 2014, imdb: 8.0, keywords: "marvel, action, space", type: "movie" },
    { title: "Black Panther", genre: "Action & Adventure", description: "The king of Wakanda must save his nation and the world.", actors: "Chadwick Boseman, Michael B. Jordan", director: "Ryan Coogler", "country": "USA", episodes: 1, duration: 134, release: 2018, imdb: 7.3, keywords: "marvel, action, wakanda", type: "movie" },
    { title: "The Revenant", genre: "Adventure & Drama", description: "A frontiersman fights for survival after being left for dead.", actors: "Leonardo DiCaprio, Tom Hardy", director: "Alejandro González Iñárritu", country: "USA", episodes: 1, duration: 156, release: 2015, imdb: 8.0, keywords: "survival, adventure, drama", type: "movie" },
    { title: "Django Unchained", genre: "Western & Drama", description: "A freed slave sets out to rescue his wife from a brutal plantation owner.", actors: "Jamie Foxx, Christoph Waltz", director: "Quentin Tarantino", country: "USA", episodes: 1, duration: 165, release: 2012, imdb: 8.4, keywords: "western, drama, slavery", type: "movie" },
    { title: "The Grand Budapest Hotel", genre: "Comedy & Drama", description: "The adventures of a hotel concierge and his lobby boy.", actors: "Ralph Fiennes, Tony Revolori", director: "Wes Anderson", country: "USA", episodes: 1, duration: 99, release: 2014, imdb: 8.1, keywords: "comedy, drama, hotel", type: "movie" },
    // --- Series
    { title: "Breaking Bad", genre: "Crime & Drama", description: "A chemistry teacher turns into a meth producer.", actors: "Bryan Cranston, Aaron Paul", director: "Vince Gilligan", country: "USA", episodes: 62, duration: 47, release: 2008, imdb: 9.5, keywords: "crime, drama, meth", type: "series" },
    { title: "Game of Thrones", genre: "Fantasy & Drama", description: "Noble families fight for the Iron Throne.", actors: "Emilia Clarke, Kit Harington", director: "David Benioff, D.B. Weiss", country: "USA", episodes: 73, duration: 57, release: 2011, imdb: 9.3, keywords: "fantasy, dragons, medieval", type: "series" },
];

// TMDB Response interface
interface TMDBSearchResponse {
  results?: {
    poster_path?: string | null;
  }[];
}

// Función para obtener póster desde TMDB con fallback
async function fetchPosterUrl(title: string, releaseYear: number) {
  const fallback = `${PLACEHOLDER_BASE}${encodeURIComponent(title)}`;
  if (!TMDB_API_KEY) return fallback;

  try {
    const { data } = await axios.get<TMDBSearchResponse>(
      "https://api.themoviedb.org/3/search/movie",
      { params: { api_key: TMDB_API_KEY, query: title, year: releaseYear } }
    );

    const found = data.results?.[0];
    return found?.poster_path ? `${TMDB_IMAGE_BASE}${found.poster_path}` : fallback;
  } catch {
    return fallback;
  }
}

// Seed principal
async function main() {
  console.log("⚡ Limpiando tabla Movie...");
  await prisma.movie.deleteMany({});

  console.log("⚡ Obteniendo pósters desde TMDB...");
  const moviesWithPosters: MovieInsert[] = await Promise.all(
    movieData.map(async (movie) => ({
      ...movie,
      poster: await fetchPosterUrl(movie.title, movie.release),
    }))
  );

  console.log("⚡ Insertando en base de datos...");
  await prisma.movie.createMany({ data: moviesWithPosters, skipDuplicates: true });

  console.log("✅ Seed completado correctamente.");
}

// Ejecución
main()
  .catch((err) => {
    console.error("❌ Error en seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });