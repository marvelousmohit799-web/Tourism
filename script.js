// Search Functionality
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keyup", function () {
    let filter = searchInput.value.toLowerCase();
    let places = document.querySelectorAll(".place-card");

    places.forEach(place => {
        let name = place.querySelector("h3").textContent.toLowerCase();

        if (name.includes(filter)) {
            place.style.display = "block";
        } else {
            place.style.display = "none";
        }
    });
});

// Explore Button
const exploreBtn = document.querySelector(".hero button");

exploreBtn.addEventListener("click", () => {
    alert("Exploring Top Tourist Destinations!");
});

// AI Assistant Button
const aiBtn = document.querySelector(".assistant button");

aiBtn.addEventListener("click", () => {
    let question = prompt("Ask your travel question:");

    if (!question) return;

    question = question.toLowerCase();

    let answer = "Sorry, I don't know the answer.";

    if (question.includes("taj mahal")) {
        answer = "Taj Mahal is located in Agra, Uttar Pradesh.";
    }
    else if (question.includes("goa")) {
        answer = "Goa is famous for its beaches, nightlife, and Portuguese heritage.";
    }
    else if (question.includes("best time")) {
        answer = "The best time to visit most tourist destinations in India is October to March.";
    }
    else if (question.includes("hotel")) {
        answer = "You can find hotels in the Hotels section of the app.";
    }

    alert(answer);
});

// Category Cards
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        let category = card.querySelector("p").textContent;
        alert(`Opening ${category} section`);
    });
});

// Place Cards
const placeCards = document.querySelectorAll(".place-card");

placeCards.forEach(place => {
    place.addEventListener("click", () => {
        let placeName = place.querySelector("h3").textContent;
        alert(`Viewing details for ${placeName}`);
    });
});

// Bottom Navigation
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {

        navLinks.forEach(item => {
            item.style.color = "#555";
        });

        this.style.color = "#0ea5e9";
    });
});

// Welcome Message
window.onload = () => {
    console.log("Smart Tourism Platform Loaded Successfully!");
};