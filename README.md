# CineStream 

CineStream is a movie discovery web application built with **Next.js** and **TMDB API**.  
It allows users to browse popular movies, view ratings, release dates, and explore detailed information about each movie.

This project was built as part of my learning journey in **Next.js, React, and API integration**.


## Features

- Browse **popular movies**
- View **movie details page**
- Movie cards with:
  - Poster
  - Title
  - Release year
  - Rating
- Responsive grid layout
- Clean and modern UI using **Tailwind CSS**
- Dynamic routing for movie details


## 🛠 Tech Stack

- **Next.js (App Router)**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **Axios**
- **TMDB API**


## Project Structure


cine-stream-next
│
├── app
│ ├── movie
│ │ └── [id]
│ │ └── page.tsx
│ ├── globals.css
│ ├── layout.tsx
│ └── page.tsx
│
├── components
│ ├── MovieCard.tsx
│ ├── LoadMore.tsx
│ ├── Navbar.tsx
│ └── SearchBar.tsx
│
├── lib
│ └── tmdb.ts
│
│
├── public
│
└── README.md


## Setup Instructions

### Clone the repository


git clone https://github.com/your-username/cine-stream-next.git

cd cine-stream-next


### 2️⃣ Install dependencies


npm install



### Add environment variables

Create a `.env.local` file:


NEXT_PUBLIC_TMDB_KEY=your_tmdb_api_key


You can get the API key from:  
https://www.themoviedb.org/

---

### Run the development server


npm run dev


Open:


http://localhost:3000



## 📚What I Learned

While building this project I practiced:

- Next.js App Router
- Dynamic routing
- API integration
- Component-based architecture
- TypeScript interfaces
- UI building with Tailwind

##  Acknowledgements

Movie data provided by **TMDB API**.
