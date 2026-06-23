// ==========================
// MOVIE DATA
// ==========================

let movies = [
{
    id: 1,
    name: "Avengers Doomsday",
    price: 200,
    image: "Avengers_doomsday.jpeg",
    bookedSeats: [2, 5, 8, 15]
},
{
    id: 2,
    name: "Spider-Man Brand New Day",
    price: 250,
    image: "Spider-man brand new day.jpeg",
    bookedSeats: [1, 3, 7, 20]
},
{
    id: 3,
    name: "Toxic",
    price: 300,
    image: "Toxic.jpg",
    bookedSeats: [4, 10, 12, 18]
},
{
    id: 4,
    name: "Ramayan",
    price: 220,
    image: "Ramayan.jpg",
    bookedSeats: [6, 9, 11, 22]
},
{
    id: 5,
    name: "Alpha",
    price: 180,
    image: "Alpha.jpeg",
    bookedSeats: [13, 14, 17, 25]
}
];

let selectedMovie = null;
let selectedSeats = [];

// ==========================
// PAGE LOAD
// ==========================

window.onload = function () {
    displayMovies();
    createSeats();
    showBookings();
};

// ==========================
// MESSAGE BOX
// ==========================

function showMessage(message) {

    document.getElementById("messageBox").innerHTML =
    message;

}

// ==========================
// DISPLAY MOVIES
// ==========================

function displayMovies(movieList = movies) {

    let movieDiv =
    document.getElementById("movies");

    movieDiv.innerHTML = "";

    movieList.forEach(function(movie){

        movieDiv.innerHTML += `
        <div class="movie-card">

            <img src="${movie.image}" alt="${movie.name}">

            <h3>${movie.name}</h3>

            <p>Ticket Price: ₹${movie.price}</p>

            <button onclick="selectMovie(${movie.id})">
                Select Movie
            </button>

        </div>
        `;
    });
}

// ==========================
// SEARCH MOVIE
// ==========================

function searchMovie() {

    let text =
    document.getElementById("search")
    .value
    .toLowerCase();

    let filteredMovies =
    movies.filter(function(movie){

        return movie.name
        .toLowerCase()
        .includes(text);

    });

    displayMovies(filteredMovies);
}

// ==========================
// SELECT MOVIE
// ==========================

function selectMovie(id) {

    selectedMovie =
    movies.find(function(movie){

        return movie.id === id;

    });

    selectedSeats = [];

    document.getElementById("movieName")
    .innerHTML =
    "Movie: " + selectedMovie.name;

    createSeats();

    calculateTotal();

    showMessage(
        "🎬 " +
        selectedMovie.name +
        " Selected"
    );
}

// ==========================
// CREATE SEATS
// ==========================

function createSeats() {

    let seatDiv =
    document.getElementById("seats");

    seatDiv.innerHTML = "";

    let bookedSeats = [];

    if(selectedMovie){
        bookedSeats =
        selectedMovie.bookedSeats;
    }

    for(let i=1;i<=40;i++){

        let className = "seat";

        if(bookedSeats.includes(i)){
            className += " booked-seat";
        }

        seatDiv.innerHTML += `
        <div
            class="${className}"
            onclick="selectSeat(${i}, this)">
            ${i}
        </div>
        `;
    }
}

// ==========================
// SELECT SEAT
// ==========================

function selectSeat(seatNumber, element) {

    if(
        element.classList.contains(
            "booked-seat"
        )
    ){
        return;
    }

    if(
        selectedSeats.includes(
            seatNumber
        )
    ){

        selectedSeats =
        selectedSeats.filter(function(seat){

            return seat !== seatNumber;

        });

        element.classList.remove(
            "selected-seat"
        );

    }
    else{

        selectedSeats.push(
            seatNumber
        );

        element.classList.add(
            "selected-seat"
        );
    }

    calculateTotal();
}

// ==========================
// CALCULATE TOTAL
// ==========================

function calculateTotal() {

    if(selectedMovie === null){

        document.getElementById("seatCount")
        .innerHTML = "Seats: 0";

        document.getElementById("total")
        .innerHTML = "Total: ₹0";

        return;
    }

    let total =
    selectedSeats.length *
    selectedMovie.price;

    document.getElementById("seatCount")
    .innerHTML =
    "Seats: " +
    selectedSeats.length;

    document.getElementById("total")
    .innerHTML =
    "Total: ₹" + total;
}

// ==========================
// CLEAR SELECTION
// ==========================

function clearSelection() {

    selectedSeats = [];

    document
    .querySelectorAll(".seat")
    .forEach(function(seat){

        seat.classList.remove(
            "selected-seat"
        );

    });

    calculateTotal();

    showMessage(
        "❌ Seat Selection Cleared"
    );
}

// ==========================
// SAVE BOOKING
// ==========================

function saveBooking() {

    return new Promise(function(resolve){

        setTimeout(function(){

            let bookings =
            JSON.parse(
                localStorage.getItem(
                    "bookings"
                )
            ) || [];

            bookings.push({

                movie:
                selectedMovie.name,

                seats:
                [...selectedSeats],

                total:
                selectedSeats.length *
                selectedMovie.price,

                date:
                new Date()
                .toLocaleString()

            });

            localStorage.setItem(
                "bookings",
                JSON.stringify(bookings)
            );

            resolve();

        },1500);

    });
}

// ==========================
// BOOK TICKET
// ==========================

async function bookTicket() {

    if(
        selectedMovie === null ||
        selectedSeats.length === 0
    ){

        showMessage(
            "⚠ Please Select Movie and Seats"
        );

        return;
    }

    document.getElementById("total")
    .innerHTML =
    "Booking...";

    await saveBooking();

    selectedMovie.bookedSeats.push(
        ...selectedSeats
    );

    createSeats();

    showBookings();

    showMessage(
        "✅ Ticket Booked Successfully!"
    );

    clearSelection();
}

// ==========================
// SHOW BOOKINGS
// ==========================

function showBookings() {

    let bookingDiv =
    document.getElementById(
        "bookingList"
    );

    let bookings =
    JSON.parse(
        localStorage.getItem(
            "bookings"
        )
    ) || [];

    bookingDiv.innerHTML = "";

    bookings.forEach(function(booking){

        bookingDiv.innerHTML += `
        <div class="booking-card">

            <h3>${booking.movie}</h3>

            <p>
                Seats:
                ${booking.seats.join(", ")}
            </p>

            <p>
                Total:
                ₹${booking.total}
            </p>

            <p>
                Date:
                ${booking.date}
            </p>

        </div>
        `;
    });
}

// ==========================
// TOTAL BOOKINGS
// ==========================

function showTotalBookings() {

    let bookings =
    JSON.parse(
        localStorage.getItem(
            "bookings"
        )
    ) || [];

    showMessage(
        "📊 Total Bookings: " +
        bookings.length
    );
}

// ==========================
// CLEAR HISTORY
// ==========================

function clearBookings() {

    localStorage.removeItem(
        "bookings"
    );

    showBookings();

    showMessage(
        "🗑 Booking History Cleared"
    );
}