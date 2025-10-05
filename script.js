"use strict";

let darkmode = localStorage.getItem("darkmode");
const themeSwitch = document.getElementById("theme-switch");

const enableDarkMode = () => {
  document.body.classList.add("darkmode");
  localStorage.setItem("darkmode", "active");
}

const disableDarkMode = () => {
  document.body.classList.remove("darkmode");
  localStorage.setItem("darkmode", null);
}

if (darkmode === "active") enableDarkMode()

themeSwitch.addEventListener("click", () => {
  darkmode = localStorage.getItem("darkmode");
  darkmode !== "active" ? enableDarkMode() : disableDarkMode();
})

// Service Buttons
const serviceTitle = document.getElementById("service-title");
const serviceImage = document.getElementById("service-image");
const serviceHeading = document.getElementById("service-heading");
const serviceDescription = document.getElementById("service-description");

const economyBtn = document.querySelector(".economy-class");
const businessBtn = document.querySelector(".business-class");
const firstClassBtn = document.querySelector(".first-class");

function updateService(title, imageSrc, heading, description) {
  serviceTitle.textContent = title;
  serviceImage.src = imageSrc;
  serviceHeading.textContent = heading;
  serviceDescription.textContent = description;
}

economyBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateService(
    "Economy Class",
    "images/economy.png",
    "Smart Travel Comfortable Savings",
    "Economy Class offers travelers a reliable and budget friendly option without having to give up comfort, making it the most reasonable way to fly. Designed with efficiency in mind, it provides all the essentials you need to land to your destination, including standard seats, entertainment, and complimentary refreshments on certain routes. This class is ideal for those who find the importance in affordability while still enjoying a safe and pleasant trip. This can be for traveling for work, school, or pleasure. The economy class ensures you can make it to your destination comfortably all without splurging. This is a smart choice for all kinds of people looking to discover the world at a reasonable cost."
  );
});

businessBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateService(
    "Business Class",
    "images/business.png",
    "Elevate Your Journey with Business Class",
    "Business Class is designed for the discerning traveler who values both comfort and productivity. Offering spacious seating, enhanced dining options, and priority services, this class ensures a seamless travel experience. Whether you're flying for business or leisure, Business Class provides the perfect balance of luxury and convenience. Enjoy access to exclusive lounges, extra baggage allowance, and personalized service that caters to your every need. With Business Class, your journey becomes an integral part of your overall travel experience, allowing you to arrive at your destination refreshed and ready."
  );
});

firstClassBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateService(
    "First Class",
    "images/first-class.png",
    "Experience the Pinnacle of Luxury with First Class",
    "First Class represents the ultimate in air travel luxury, offering an unparalleled level of comfort and service. From the moment you step on board, you'll be treated to a world of exclusivity, with private suites, gourmet dining, and personalized attention from dedicated flight attendants. First Class passengers enjoy the finest amenities, including lie-flat seats, premium entertainment systems, and access to exclusive airport lounges. Whether you're traveling for business or pleasure, First Class ensures that every aspect of your journey is exceptional. Indulge in the highest standards of luxury and arrive at your destination feeling pampered and rejuvenated."
  );
});

// game
const guessBtn = document.getElementById("guess-btn");
const userInput = document.getElementById("user-input");
const userGuessDisplay = document.querySelector(".user-guess p");
const winningNumberDisplay = document.querySelector(".winning-number p");
const resultMessage = document.querySelector(".result-message p");

guessBtn.addEventListener("click", function() {
  const userGuess = Number(userInput.value);

  if (userGuess < 1 || userGuess > 10 || isNaN(userGuess)) {
    resultMessage.textContent = "Please enter a valid number between 1 and 10.";
    return;
  }

  const winningNumber = Math.floor(Math.random() * 10) + 1;

  userGuessDisplay.textContent = userGuess;
  winningNumberDisplay.textContent = winningNumber;

  if (userGuess === winningNumber) {
    resultMessage.textContent = "🎉 You Win! You get $100 off your next flight!";
  } else {
    resultMessage.textContent = "❌ You Lost. Try again!";
  }

  userInput.value = "";
});