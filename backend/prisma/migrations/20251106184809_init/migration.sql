-- CreateTable
CREATE TABLE "Movie" (
    "id" SERIAL NOT NULL,
    "title" TEXT NOT NULL,
    "genre" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "actors" TEXT NOT NULL,
    "director" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "episodes" INTEGER NOT NULL,
    "duration" INTEGER NOT NULL,
    "release" INTEGER NOT NULL,
    "imdb" DOUBLE PRECISION NOT NULL,
    "keywords" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Movie_pkey" PRIMARY KEY ("id")
);
