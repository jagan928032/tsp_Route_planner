document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("locationForm");
    const inputContainer = document.getElementById("inputs");
    const addMoreButton = document.getElementById("addMoreButton");
  
    let locations = [];
  
    // Initialize the map
    let map = L.map('map').setView([20, 0], 2); // Set initial view
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  
    // Add a marker on the map
    function addMarker(lat, lng) {
      L.marker([lat, lng]).addTo(map).bindPopup(`Lat: ${lat}, Lng: ${lng}`).openPopup();
    }
  
    // Add a new location input
    addMoreButton.addEventListener('click', () => {
      const inputHtml = `
        <input type="text" placeholder="Latitude" name="lat" required />
        <input type="text" placeholder="Longitude" name="lng" required />
      `;
      inputContainer.innerHTML += inputHtml; // Add the new input fields
    });
  
    // Handle form submission
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent form from resetting
  
      const inputs = inputContainer.querySelectorAll("input");
      locations = []; // Clear existing locations
  
      // Collect latitude and longitude from the form
      let i = 0;
      while (i < inputs.length) {
        const lat = parseFloat(inputs[i].value);
        const lng = parseFloat(inputs[i + 1].value);
        if (lat && lng) {
          locations.push({ lat, lng });
          addMarker(lat, lng); // Add marker to map
        }
        i += 2; // Move to the next pair of inputs (lat, lng)
      }
  
      // Optional: Call a function to solve TSP here
      console.log("Locations:", locations);
  
      // For now, you can log locations or do the optimization logic
      alert("Locations collected, you can implement TSP logic here!");
    });
  });
  