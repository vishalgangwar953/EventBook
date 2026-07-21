const hiddenElements = document.querySelectorAll(
".event-card, .event-box, .feature, .category"
);

hiddenElements.forEach(function(element){

    element.classList.add("hidden");

});

// ================= Select HTML Elements =================

const bookButtons = document.querySelectorAll(".book-btn");

const bookingModal = document.getElementById("bookingModal");

const closeButton = document.querySelector(".close");

const bookingForm = document.getElementById("bookingForm");

const selectedEvent = document.getElementById("selectedEvent");

const bookingDetails = document.getElementById("bookingDetails");

const searchBox = document.getElementById("searchBox");

const eventCards = document.querySelectorAll(".event-card");

const categories = document.querySelectorAll(".category");

const toast = document.getElementById("toast");

const toastEvent = document.getElementById("toastEvent");

const menuIcon = document.querySelector(".menu-icon");

const navLinks = document.querySelector(".nav-links");

const themeToggle = document.getElementById("themeToggle");

const topBtn = document.getElementById("topBtn");

const sortEvents = document.getElementById("sortEvents");

const eventContainer = document.querySelector(".event-container");


// ================= Open Modal =================

bookButtons.forEach(function(button){

    button.addEventListener("click", function(){

        const eventCard = button.parentElement;

        const eventName = eventCard.querySelector("h3").innerText;

        selectedEvent.innerText = "Event : " + eventName;

        bookingModal.style.display = "flex";

    });

});

// ================= Close Modal =================

closeButton.addEventListener("click", function(){

    bookingModal.style.display = "none";

});

// ================= Close Modal by Clicking Outside =================

window.addEventListener("click", function(event){

    if(event.target === bookingModal){

        bookingModal.style.display = "none";

    }

});


// ================= Booking Form =================

bookingForm.addEventListener("submit", function(event){

    event.preventDefault();

    // Get input values
    const name = bookingForm.elements[0].value;

    const email = bookingForm.elements[1].value;

    const tickets = bookingForm.elements[2].value;

    // Get event name
    const eventName = selectedEvent.innerText.replace("Event : ", "");

    // Create booking object
    const booking = {

        event: eventName,

        name: name,

        email: email,

        tickets: tickets

    };

    // Save booking in Local Storage

    // Get previous bookings
   let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    // Add new booking. 
   bookings.push(booking);

   // Save all bookings
   localStorage.setItem("bookings", JSON.stringify(bookings));

   // Update UI
   showLatestBooking();

    toastEvent.innerText = eventName;

    toast.classList.add("show");

    setTimeout(function(){

    toast.classList.remove("show");

    },3000);

    bookingModal.style.display = "none";

    bookingForm.reset();

});

// ================= Show Latest Booking =================

function showLatestBooking(){

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    if(bookings.length === 0){

        bookingDetails.innerHTML = "<p>No bookings yet.</p>";

        return;

    }

    bookingDetails.innerHTML = "";

    bookings.forEach(function(booking,index){

        bookingDetails.innerHTML += `

        <div class="booking-card">

            <p><strong>Event:</strong> ${booking.event}</p>

            <p><strong>Name:</strong> ${booking.name}</p>

            <p><strong>Email:</strong> ${booking.email}</p>

            <p><strong>Tickets:</strong> ${booking.tickets}</p>

            <button class="delete-btn" data-index="${index}">
                Delete Booking
            </button>

            <hr>

        </div>

        `;

    });


    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(function(button){

    button.addEventListener("click", function(){

        deleteBooking(button.dataset.index);

    });

});

}

showLatestBooking();

function deleteBooking(index){

    const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    bookings.splice(index, 1);

    localStorage.setItem("bookings", JSON.stringify(bookings));

    showLatestBooking();

}

// ================= Search Events =================

searchBox.addEventListener("input", function(){

    const searchText = searchBox.value.toLowerCase();

    eventCards.forEach(function(card){

        const eventName = card.querySelector("h3").innerText.toLowerCase();

        if(eventName.includes(searchText)){

            card.style.display = "block";

        }

        else{

            card.style.display = "none";

        }

    });

});


// ================= Category Filter =================

categories.forEach(function(category){

    category.addEventListener("click", function(){

        const selectedCategory = category.id;

        eventCards.forEach(function(card){

            const cardCategory = card.dataset.category;

            if(selectedCategory === "all"){

                card.style.display = "block";

            }

            else if(cardCategory === selectedCategory){

                card.style.display = "block";

            }

            else{

               card.style.display = "none";

            }

        });
        

    });

});


menuIcon.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});


// Sticky Navbar

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function(){

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }

});


// ================= Scroll Animation =================

function reveal(){

    hiddenElements.forEach(function(element){

        const elementTop = element.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if(elementTop < windowHeight - 100){

            element.classList.add("show");

        }

    });

}

// Call the function

window.addEventListener("scroll", reveal);

reveal();


// ================= SCROLL TO TOP =================

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ================= UPDATE THEME ICON =================

function updateThemeIcon(){

    if(document.body.classList.contains("dark-mode")){

        themeToggle.innerHTML = "☀️";

    }

    else{

        themeToggle.innerHTML = "🌙";

    }

}


// ================= LOAD SAVED THEME =================
const savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

}

updateThemeIcon();

// ================= DARK MODE =================

themeToggle.addEventListener("click", function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

    }

    else{

        localStorage.setItem("theme","light");

    }

    updateThemeIcon();

});


// ================= SORT EVENTS =================


sortEvents.addEventListener("change", function(){

    const cards = Array.from(eventCards);

    if(sortEvents.value === "low"){

        cards.sort(function(a,b){

            const priceA = Number(
                a.querySelector("span").innerText.replace("₹","")
            );

            const priceB = Number(
                b.querySelector("span").innerText.replace("₹","")
            );

            return priceA - priceB;

        });

    }

    else if(sortEvents.value === "high"){

        cards.sort(function(a,b){

            const priceA = Number(
                a.querySelector("span").innerText.replace("₹","")
            );

            const priceB = Number(
                b.querySelector("span").innerText.replace("₹","")
            );

            return priceB - priceA;

        });

    }

    cards.forEach(function(card){

        eventContainer.appendChild(card);

    });

});