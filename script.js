"use strict";

// Dark Mode/Light Mode Switch
// Uses switch to see if it is clicked to change colors of background and buttons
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
// Changes the service information based on the button the user clicks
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

// economy class
economyBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateService(
    "Economy Class",
    "images/economy.png",
    "Smart Travel Comfortable Savings",
    "Economy Class offers travelers a reliable and budget friendly option without having to give up comfort, making it the most reasonable way to fly. Designed with efficiency in mind, it provides all the essentials you need to land to your destination, including standard seats, entertainment, and complimentary refreshments on certain routes. This class is ideal for those who find the importance in affordability while still enjoying a safe and pleasant trip. This can be for traveling for work, school, or pleasure. The economy class ensures you can make it to your destination comfortably all without splurging. This is a smart choice for all kinds of people looking to discover the world at a reasonable cost."
  );
});

// business class
businessBtn.addEventListener("click", (e) => {
  e.preventDefault();
  updateService(
    "Business Class",
    "images/business.png",
    "Elevate Your Journey with Business Class",
    "Business Class is designed for the discerning traveler who values both comfort and productivity. Offering spacious seating, enhanced dining options, and priority services, this class ensures a seamless travel experience. Whether you're flying for business or leisure, Business Class provides the perfect balance of luxury and convenience. Enjoy access to exclusive lounges, extra baggage allowance, and personalized service that caters to your every need. With Business Class, your journey becomes an integral part of your overall travel experience, allowing you to arrive at your destination refreshed and ready."
  );
});

// first class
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

// function that checks if value is between 1 and 10 and uses a random number to check if the user wins to display something, if the user loses, it displays other text
guessBtn.addEventListener("click", function() {
  const userGuess = Number(userInput.value);
  //makes user put a number from 1-10
  if (userGuess < 1 || userGuess > 10 || isNaN(userGuess)) {
    resultMessage.textContent = "Please enter a valid number between 1 and 10.";
    return;
  }

  // chooses a random number between 1 and 10
  const winningNumber = Math.floor(Math.random() * 10) + 1;

  userGuessDisplay.textContent = userGuess;
  winningNumberDisplay.textContent = winningNumber;

  // checks to see if users number matches the random number and displays text based on whether they win or not
  if (userGuess === winningNumber) {
    resultMessage.textContent = "🎉 You Win! You get $100 off your next flight!";
  } else {
    resultMessage.textContent = "❌ You Lost. Try again!";
  }

  userInput.value = "";
});

//prevent from going to top
const form = document.getElementById("game-form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 
});

//Form
// sets variables to the answers the user inputs
const contactRadios = document.querySelectorAll('input[name="contact-method"]');
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

emailInput.required = false;
phoneInput.required = false;

// checks to see if the user chooses phone or email and requires them to input whichever one they chose/preferred
contactRadios.forEach(radio => {
  radio.addEventListener("change", () =>{
    if (radio.value === "email") {
      emailInput.required = true;
      phoneInput.required = false;
    }
    else if(radio.value === "phone") {
      phoneInput.required = true;
      emailInput.required = false;
    }
  });
});

//Submit Form
const contactForm = document.querySelector("#contact form");
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const firstName = document.getElementById("firstname").value.trim();
  const lastName = document.getElementById("lastname").value.trim();
  const contactMethod = document.querySelector('input[name="contact-method"]:checked')?.value;
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  const userInfo = {
    firstName: firstName,
    lastName: lastName,
    preferredContact: contactMethod,
    email: email,
    phone: phone,
    message: message
  };

  // alerts the information to the user
  alert(`Hello, ${userInfo.firstName}!\nHere is your information:\nFirst Name: ${userInfo.firstName}\nLast Name: ${userInfo.lastName}\nYour Preferred Method of Contact: ${userInfo.preferredContact}\nEmail: ${userInfo.email}\nPhone: ${userInfo.phone}\nMessage: ${userInfo.message}`);
});