var searchInput = document.getElementById("searchInput");
var genreFilter = document.getElementById("genreFilter");
var movieCards = document.getElementsByClassName("movie-card");
var movieCount = document.getElementById("movieCount");
var noResults = document.getElementById("noResults");



function searchMovies() {

    var searchText = searchInput.value.toLowerCase();
    var selectedGenre = genreFilter.value;

    var count = 0;

    for (var i = 0; i < movieCards.length; i++) {

        var title = movieCards[i].getElementsByTagName("h3")[0].innerHTML.toLowerCase();

        var genre = movieCards[i].getAttribute("data-genre");

        if (title.includes(searchText) &&
            (selectedGenre == "All" || genre == selectedGenre)) {

            movieCards[i].style.display = "block";
            count++;

        } else {

            movieCards[i].style.display = "none";

        }
    }

    movieCount.innerHTML = count + " Movies";

    if (count == 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

}




searchInput.addEventListener("input", searchMovies);

genreFilter.addEventListener("change", searchMovies);




movieCount.innerHTML = movieCards.length + " Movies";
