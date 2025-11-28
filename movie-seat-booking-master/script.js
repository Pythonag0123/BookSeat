/* ==================== CINEMA SEAT BOOKING - JAVASCRIPT ==================== */
/* Modern UI/UX Enhancement - All functionality preserved */

/* ==================== DOM ELEMENT REFERENCES ==================== */

const movieSelect = document.getElementById('movie-select');
const screen = document.getElementById('screen');

// Movie GIF images mapped to movie IDs
const movieImgs = {
  'gone-with-the-wind': 'https://media.giphy.com/media/XLwrTpDlEGPe0/giphy.gif',
  avatar: 'https://media.giphy.com/media/AxhxIcTMEMqR2/giphy.gif',
  titanic: 'https://media.giphy.com/media/uTp9UJtBzWe5i/giphy.gif',
  'star-wars': 'https://media.giphy.com/media/vzX4OAfFKhpzG/giphy.gif',
  endgame: 'https://media.giphy.com/media/Z9QGyT1RQL00318Lzz/giphy.gif',
  'the-sound-of-music': 'https://media.giphy.com/media/oqyKi6VA1du8M/giphy.gif',
  et: 'https://media.giphy.com/media/14jRWmyHsokyOY/giphy.gif',
  'the-ten-commandments': 'https://media.giphy.com/media/2mzOkV1gI3ynLGWgKZ/giphy.gif',
  'doctor-zhivago': undefined,
  'the-force-awakens': 'https://media.giphy.com/media/1ApqN5QrLUePu/giphy.gif',
};

const selectedMovieId = movieSelect[movieSelect.selectedIndex].id;
const allSeats = document.querySelector('#seating');
const seatCount = document.getElementById('seat-count');
const total = document.getElementById('movie-total');
const seatsElements = document.querySelectorAll('.row .seat');

/* ==================== CORE FUNCTIONS ==================== */

/**
 * Updates the seat count and total price display
 * Also saves the current selection state to localStorage
 */

function updateCount() {
  const selectedSeats = document.querySelectorAll('.row .seat.selected');

  // Update the seat count display
  const numberOfSeats = selectedSeats.length;
  seatCount.innerText = numberOfSeats;

  // Calculate and update the total price
  const moviePrice = +movieSelect.value; // Convert string to number
  total.innerText = numberOfSeats * moviePrice;

  // Save selection state to localStorage
  const seatArr = [];
  seatsElements.forEach((seat) => {
    // Push 'true' if seat has 'selected' class, 'false' otherwise
    seat.classList.contains('selected')
      ? seatArr.push(true)
      : seatArr.push(false);
  });

  // Store in localStorage with error handling
  try {
    localStorage.setItem('selectedSeats', seatArr);
  } catch (error) {
    console.warn('Could not save to localStorage:', error);
  }
}

/**
 * Loads previously selected seats from localStorage
 * Restores the user's seat selection on page load
 */
function loadSelectedSeats() {
  try {
    const selectedSeatsStr = localStorage.getItem('selectedSeats');

    // Exit if no saved data exists
    if (!selectedSeatsStr) return;

    const loadedSelectedSeatsArr = selectedSeatsStr.split(',');

    // Toggle 'selected' class for all seats marked as 'true' in localStorage
    loadedSelectedSeatsArr.forEach((state, index) => {
      state == 'true' ? seatsElements[index].classList.toggle('selected') : false;
    });
  } catch (error) {
    console.warn('Could not load from localStorage:', error);
  }
}

/* ==================== EVENT LISTENERS ==================== */

/**
 * Seat Click Handler
 * Toggles seat selection when clicked (unless occupied)
 */
allSeats.addEventListener('click', (e) => {
  // Only toggle selection if the clicked element is a seat
  if (e.target.classList.contains('seat') && !e.target.classList.contains('occupied')) {
    e.target.classList.toggle('selected');
    updateCount();

    // Smooth scroll to total section on mobile for better UX
    if (window.innerWidth <= 768) {
      const totalSection = document.getElementById('total');
      totalSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
});

/**
 * Movie Selection Change Handler
 * Updates the cinema screen background when a different movie is selected
 */
movieSelect.addEventListener('change', (e) => {
  const movieId = e.target[e.target.selectedIndex].id;
  const movieName = movieImgs[movieId];

  /**
   * Validates if a string is a valid URL
   * @param {string} str - String to validate
   * @returns {boolean} - True if valid URL
   */
  function isUrl(str) {
    // Regex from https://stackoverflow.com/questions/5717093/check-if-a-javascript-string-is-a-url
    const re = new RegExp(
      '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
      'i'
    ); // fragment locator
    return re.test(str);
  }

  // Update screen background if movie image exists
  if (!!movieName) {
    screen.style.backgroundImage = 'url(' + movieImgs[movieId] + ')';
  } else {
    // Show default background if image can't be found
    screen.style.backgroundImage =
      "url('https://media.giphy.com/media/YXyxtg0oyzDP2/giphy.gif')";
  }

  // Update the count and total price
  updateCount();
});

/**
 * Confirm Booking Button Handler
 * Validates selection and simulates booking process
 */
const bookingBtn = document.getElementById('btn');

bookingBtn.addEventListener('click', () => {
  const selectedSeats = document.querySelectorAll('.row .seat.selected');
  const selectedSeatsCount = selectedSeats.length;

  if (selectedSeatsCount === 0) {
    alert('Please select at least one seat to book.');
  } else {
    const totalPrice = total.innerText;
    alert(`Booking Confirmed!\n\nSeats: ${selectedSeatsCount}\nTotal: ₹${totalPrice}\n\nEnjoy the movie!`);

    // Reset selection after booking
    selectedSeats.forEach(seat => seat.classList.remove('selected'));
    updateCount();
  }
});

/* ==================== INITIALIZATION ==================== */

/**
 * Page Load Initialization
 * Restores saved seat selections and sets initial movie screen
 */

// Load previously selected seats from localStorage
loadSelectedSeats();

// Set the initial movie screen background image
screen.style.backgroundImage = 'url(' + movieImgs[selectedMovieId] + ')';

// Log initialization (for debugging)
console.log('Cinema Seat Booking System Initialized ✓');
