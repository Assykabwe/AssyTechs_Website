
// --------------------------
// Countdown Timer
// --------------------------
const countdown = () => {
  const countDate = new Date("October 30, 2025 09:00:00").getTime(); // set your event date here
  const now = new Date().getTime();
  const gap = countDate - now;

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  // Calculate time parts
  const textDay = Math.floor(gap / day);
  const textHour = Math.floor((gap % day) / hour);
  const textMinute = Math.floor((gap % hour) / minute);
  const textSecond = Math.floor((gap % minute) / second);

  // Update HTML
  document.querySelector(".day").innerText = String(textDay).padStart(2, '0');
document.querySelector(".hour").innerText = String(textHour).padStart(2, '0');
document.querySelector(".minute").innerText = String(textMinute).padStart(2, '0');
document.querySelector(".second").innerText = String(textSecond).padStart(2, '0');

  // If time is up
  if (gap < 0) {
    document.querySelector(".countdown").innerHTML = "<h3>Event has started!</h3>";
  }
};

setInterval(countdown, 1000);

// --------------------------
// Smooth Scroll for Nav Links
// --------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// --------------------------
// Simple Live Chat Toggle (Demo)
// --------------------------
const chatButton = document.querySelector("#chat-toggle");
const chatBox = document.querySelector(".chat-box");

if (chatButton && chatBox) {
  chatButton.addEventListener("click", () => {
    chatBox.classList.toggle("show");
  });
}

// Mobile menu toggle
document.addEventListener("DOMContentLoaded", function() {
  const menuIcon = document.getElementById("menu-icon");
  const navList = document.querySelector("nav ul");

  menuIcon.addEventListener("click", function() {
    navList.classList.toggle("active");
  });
});

// Check registration status
  const isRegistered = localStorage.getItem("assytechs_registered");
  const statusMessage = document.getElementById("registration-status");

  if (isRegistered) {
    // User is registered
    statusMessage.textContent = " You are registered for the Assy Techs Innovation Summit 2025.";
    statusMessage.style.color = "green";
  } else {
    // User not registered yet
    statusMessage.textContent = " Please register before making a payment.";
    statusMessage.style.color = "red";
  }

  // Protect payment buttons
  document.querySelectorAll(".payment-btn").forEach((button) => {
    button.addEventListener("click", function (e) {
      if (!isRegistered) {
        e.preventDefault();
        alert(" Please register for the event before making a payment.");
        window.location.href = "event.html";
      }
    });
  });

  document.querySelector('.logout-btn')?.addEventListener('click', () => {
  alert('You have been logged out for demo purposes.');
  window.location.href = 'index.html';
});




