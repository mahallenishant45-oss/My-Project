const movies = [
  {
    poster: "movie1.jpg",
    background: "banner1.jpg",
    titleImage: "title1.png",
    year: "2022",
    genre: "Action/Sci-fi",
    duration: "3h 12m",
    description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns, Jake must work with Neytiri and the Na'vi to protect their home."
  },
  {
    poster: "movie2.jpeg",
    background: "back2.jpg",
    titleImage: "title2.png",
    year: "2024",
    genre: "Sci-fi/Adventure",
    duration: "2h 46m",
    description: "Paul Atreides unites with the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future."
  },
  {
    poster: "movie3.jpg",
    background: "back3.jpg",
    titleImage: "title3.png",
    year: "2025",
    genre: "Action/Adventure",
    duration: "2h 28m",
    description: "Five years post-Jurassic World: Dominion (2022), an expedition braves isolated equatorial regions to extract DNA from three massive prehistoric creatures for a groundbreaking medical breakthrough."
  },
  {
    poster: "movie4.webp",
    background: "back4.jpg",
    titleImage: "title4.png",
    year: "2025",
    genre: "Sport/Action",
    duration: "2h 35m",
    description: "A Formula One driver comes out of retirement to mentor and team up with a younger driver."
  },
    {
    poster: "movie5.jpg",
    background: "back5.jpg",
    titleImage: "title5.png",
    year: " 2014",
    genre: "Sci-fi/Adventure",
    duration: "2h 49m",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans."
  }
];

let index = 0;

function updatePoster() {
  const movie = movies[index];
  document.getElementById("poster").src = movie.poster;
  document.getElementById("img1").src = movie.titleImage;
  document.getElementById("year").textContent = movie.year;
  document.getElementById("genre").textContent = movie.genre;
  document.getElementById("duration").textContent = movie.duration;
  document.getElementById("description").textContent = movie.description;
  document.getElementById("content").style.backgroundImage = `url('${movie.background}')`;
}

function nextImage() {
  index = (index + 1) % movies.length;
  updatePoster();
}

function prevImage() {
  index = (index - 1 + movies.length) % movies.length;
  updatePoster();
}


updatePoster();


function addToList(index) {
  const movie = movies[index];
  let list = JSON.parse(localStorage.getItem("myList")) || [];

 
  if (!list.some(m => m.titleImage === movie.titleImage)) {
    list.push(movie);
    localStorage.setItem("myList", JSON.stringify(list));
    alert(movie.genre + " movie added to My List!");
  } else {
    alert("This movie is already in your list.");
  }
}
