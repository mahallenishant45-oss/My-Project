const movies = [
  {
    poster: "kids/movie1.jpeg",
    background: "kids/banner1.jpg",
    titleImage: "kids/title1.png",
    year: "2024",
    genre: "Family/Adventure",
    duration: "1h 40m",
    description: "After receiving an unexpected call from her wayfinding ancestors, Moana must journey to the far seas of Oceania and into dangerous, long-lost waters for an adventure unlike anything she's ever faced."
  },
  {
    poster: "kids/movie2.jpg",
    background: "kids/back2.jpg",
    titleImage: "kids/title2.png",
    year: "2017",
    genre: "Family/Sport",
    duration: "1h 42m",
    description: "Lightning McQueen sets out to prove to a new generation of racers that he's still the best race car in the world."
  },
  {
    poster: "kids/movie3.png",
    background: "kids/back3.jpg",
    titleImage: "kids/title3.png",
    year: "2008",
    genre: "Family/Comedy",
    duration: "1h 32m",
    description: "To everyone's surprise, including his own, Po, an overweight, clumsy panda, is chosen as protector of the Valley of Peace. His suitability will soon be tested as the valley's arch-enemy is on his way."
  },
  {
    poster: "kids/movie4.png",
    background: "kids/back4.jpg",
    titleImage: "kids/title4.png",
    year: "2007",
    genre: "Family/Comedy",
    duration: "1h 51m",
    description: "A rat who can cook makes an unusual alliance with a young kitchen worker at a famous Paris restaurant."
  },
    {
    poster: "kids/movie5.jpg",
    background: "kids/back5.webp",
    titleImage: "kids/title5.png",
    year: "2019",
    genre: "Family/Fantasy",
    duration: " 1h 43m",
    description: "Anna, Elsa, Kristoff, Olaf and Sven leave Arendelle to travel to an ancient, autumn-bound forest of an enchanted land. They set out to find the origin of Elsa's powers in order to save their kingdom."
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
