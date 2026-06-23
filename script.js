// ==========================
// MOVIE DATA
// ==========================

const movies = [
{
id:1,
name:"Avengers Doomsday",
price:500,
rating:"⭐ 9.2",
duration:"2h 45m",
genre:"Action, Sci-Fi",
description:"The Avengers reunite to face Doctor Doom in a multiverse war.",
image:"Avengers_doomsday.jpeg",
showTimes:["10:00 AM","2:00 PM","7:00 PM"],
bookedSeats:[2,5,8,15]
},
{
id:2,
name:"Spider-Man Brand New Day",
price:450,
rating:"⭐ 8.8",
duration:"2h 20m",
genre:"Action, Adventure",
description:"Peter Parker begins a new chapter while facing dangerous enemies.",
image:"Spider-man brand new day.jpeg",
showTimes:["11:00 AM","4:00 PM","8:30 PM"],
bookedSeats:[1,3,7,20]
},
{
id:3,
name:"Ramayan",
price:350,
rating:"⭐ 9.5",
duration:"3h",
genre:"Mythology",
description:"Epic retelling of Lord Rama's journey and battle against Ravana.",
image:"Ramayan.jpg",
showTimes:["9:00 AM","1:00 PM","6:00 PM"],
bookedSeats:[6,9,11,22]
},
{
id:4,
name:"Toxic",
price:300,
rating:"⭐ 8.5",
duration:"2h 15m",
genre:"Action",
description:"A stylish gangster action drama.",
image:"Toxic.jpg",
showTimes:["12:00 PM","5:00 PM","9:00 PM"],
bookedSeats:[4,10,12,18]
}
];

// ==========================
// VARIABLES
// ==========================

let selectedMovie = null;
let selectedSeats = [];
let selectedShowTime = "";

// ==========================
// PAGE LOAD
// ==========================

window.onload = function(){

displayMovies();
createSeats();

document.getElementById(
"seatSection"
).style.display = "none";

showMessage(
"🎬 Welcome to Movie Booking System"
);

};

// ==========================
// MESSAGE BOX
// ==========================

function showMessage(message){

const box =
document.getElementById("messageBox");

box.innerHTML = message;

box.classList.add("show");

setTimeout(()=>{
box.classList.remove("show");
},3000);

}

// ==========================
// DISPLAY MOVIES
// ==========================

function displayMovies(movieList = movies){

const movieDiv =
document.getElementById("movies");

movieDiv.innerHTML = "";

movieList.forEach(movie=>{

movieDiv.innerHTML += `

<div class="movie-card">

<img src="${movie.image}" alt="${movie.name}">

<h3>${movie.name}</h3>

<p>${movie.rating}</p>

<p>${movie.duration}</p>

<div style="padding:10px">

<button onclick="selectMovieDirect(${movie.id})">
🎟 Book Now
</button>

<button onclick="showMovieDetails(${movie.id})">
ℹ Details
</button>

</div>

</div>

`;

});

}

// ==========================
// SEARCH MOVIE
// ==========================

function searchMovie(){

const text =
document.getElementById("search")
.value
.toLowerCase();

const filteredMovies =
movies.filter(movie=>
movie.name.toLowerCase()
.includes(text)
);

displayMovies(filteredMovies);

}

// ==========================
// BOOK NOW
// ==========================

function selectMovieDirect(id){

selectedMovie =
movies.find(movie=>movie.id===id);

selectedShowTime =
selectedMovie.showTimes[0];

selectedSeats = [];

document.getElementById(
"seatSection"
).style.display = "block";

document.getElementById(
"movieName"
).innerHTML =
"Movie: " +
selectedMovie.name;

document.getElementById(
"showTime"
).innerHTML =
"Time: " +
selectedShowTime;

createSeats();
calculateTotal();

document.getElementById(
"seatSection"
).scrollIntoView({
behavior:"smooth"
});

showMessage(
"🎬 " +
selectedMovie.name +
" Selected"
);

}

// ==========================
// MOVIE DETAILS MODAL
// ==========================

function showMovieDetails(id){

const movie =
movies.find(
m=>m.id===id
);

let html = `
<div class="movie-info">

<img src="${movie.image}" alt="${movie.name}">

<div class="movie-details">

<h2>${movie.name}</h2>

<p>${movie.rating}</p>

<p>⏱ ${movie.duration}</p>

<p>🎭 ${movie.genre}</p>

<p>${movie.description}</p>

<h3>Select Show Time</h3>
`;

movie.showTimes.forEach(time=>{

html += `
<button
class="time-btn"
onclick="selectMovieTime(${movie.id},'${time}')">

${time}

</button>
`;

});

html += `
</div>
</div>
`;

document.getElementById(
"movieDetails"
).innerHTML = html;

document.getElementById(
"movieModal"
).style.display = "flex";

}

// ==========================
// CLOSE MODAL
// ==========================

function closeModal(){

document.getElementById(
"movieModal"
).style.display = "none";

}

// ==========================
// SELECT SHOW TIME
// ==========================

function selectMovieTime(id,time){

selectedMovie =
movies.find(
movie=>movie.id===id
);

selectedShowTime = time;

selectedSeats = [];

document.getElementById(
"seatSection"
).style.display = "block";

document.getElementById(
"movieName"
).innerHTML =
"Movie: " +
selectedMovie.name;

document.getElementById(
"showTime"
).innerHTML =
"Time: " +
selectedShowTime;

createSeats();
calculateTotal();

closeModal();

document.getElementById(
"seatSection"
).scrollIntoView({
behavior:"smooth"
});

showMessage(
"🎬 " +
selectedMovie.name +
" Selected"
);

}

// ==========================
// CREATE SEATS
// ==========================

function createSeats(){

const seatDiv =
document.getElementById("seats");

seatDiv.innerHTML = "";

let bookedSeats = [];

if(selectedMovie){
bookedSeats =
selectedMovie.bookedSeats;
}

for(let i=1;i<=40;i++){

let seatClass = "seat";

let clickAction =
`selectSeat(${i},this)`;

if(bookedSeats.includes(i)){

seatClass +=
" booked-seat";

clickAction = "";

}

seatDiv.innerHTML += `
<div
class="${seatClass}"
onclick="${clickAction}">
${i}
</div>
`;

}

}

// ==========================
// SELECT SEAT
// ==========================

function selectSeat(
seatNumber,
element
){

if(!selectedMovie){

showMessage(
"⚠ Please Select Movie First"
);

return;
}

if(
selectedSeats.includes(
seatNumber
)
){

selectedSeats =
selectedSeats.filter(
seat=>seat!==seatNumber
);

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

function calculateTotal(){

if(!selectedMovie){

document.getElementById(
"seatCount"
).innerHTML =
"Seats: 0";

document.getElementById(
"total"
).innerHTML =
"Total: ₹0";

return;
}

const total =
selectedSeats.length *
selectedMovie.price;

document.getElementById(
"seatCount"
).innerHTML =
"Seats: " +
selectedSeats.length +
(
selectedSeats.length
? " (" +
selectedSeats.join(", ") +
")"
: ""
);

document.getElementById(
"total"
).innerHTML =
"Total: ₹" +
total;

}

// ==========================
// BOOK TICKET
// ==========================

function bookTicket(){

if(
!selectedMovie ||
selectedSeats.length===0
){

showMessage(
"⚠ Select Movie & Seats"
);

return;
}

const booking = {

id:"BK" +
Math.floor(
Math.random()*100000
),

movie:selectedMovie.name,

time:selectedShowTime,

seats:[...selectedSeats],

total:
selectedSeats.length *
selectedMovie.price,

date:
new Date()
.toLocaleString()

};

const bookings =
JSON.parse(
localStorage.getItem(
"bookings"
)
) || [];

bookings.push(
booking
);

localStorage.setItem(
"bookings",
JSON.stringify(bookings)
);

selectedMovie.bookedSeats.push(
...selectedSeats
);

showMessage(
"✅ Ticket Booked Successfully"
);

createSeats();

selectedSeats = [];
selectedMovie = null;
selectedShowTime = "";

document.getElementById(
"movieName"
).innerHTML =
"Movie: Not Selected";

document.getElementById(
"showTime"
).innerHTML =
"Time: Not Selected";

document.getElementById(
"seatSection"
).style.display = "none";

calculateTotal();

}

// ==========================
// CLEAR SELECTION
// ==========================

function clearSelection(){

selectedSeats = [];

document
.querySelectorAll(".seat")
.forEach(seat=>{

seat.classList.remove(
"selected-seat"
);

});

calculateTotal();

showMessage(
"❌ Selection Cleared"
);

}

// ==========================
// TOTAL BOOKINGS
// ==========================

function showTotalBookings(){

const bookings =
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
// DOWNLOAD TICKET
// ==========================

function downloadTicket(){

const bookings =
JSON.parse(
localStorage.getItem(
"bookings"
)
) || [];

if(bookings.length===0){

showMessage(
"⚠ No bookings found"
);

return;
}

const latest =
bookings[bookings.length-1];

const ticket = `
Booking ID : ${latest.id}
Movie      : ${latest.movie}
Time       : ${latest.time}
Seats      : ${latest.seats.join(", ")}
Total      : ₹${latest.total}
Date       : ${latest.date}
`;

const blob =
new Blob([ticket],
{type:"text/plain"});

const a =
document.createElement("a");

a.href =
URL.createObjectURL(blob);

a.download =
"Movie_Ticket.txt";

a.click();

showMessage(
"📥 Ticket Downloaded"
);

}

// ==========================
// HISTORY PAGE
// ==========================

function goToHistory(){

window.location.href =
"history.html";

}

// ==========================
// MODAL EVENTS
// ==========================

window.onclick = function(event){

const modal =
document.getElementById(
"movieModal"
);

if(event.target === modal){
closeModal();
}

};

document.addEventListener(
"keydown",
function(e){

if(e.key==="Escape"){
closeModal();
}

}
);