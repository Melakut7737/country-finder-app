
// 1. SELECT HTML ELEMENTS


const searchForm = document.getElementById("searchForm");
const countryInput = document.getElementById("countryInput");
const searchBtn = document.getElementById("searchBtn");
const status = document.getElementById("status");
const result = document.getElementById("result");
const themeToggle = document.getElementById("themeToggle");



// 2. DARK / LIGHT THEME


themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "Dark Mode";
    } else {
        themeToggle.textContent = "Light Mode";
    }
});



// 3. HANDLE FORM SUBMISSION


searchForm.addEventListener("submit", async (event) => {

    // Prevent the page from reloading
    event.preventDefault();

    // Get the country code entered by the user
    const countryCode = countryInput.value.trim().toUpperCase();

    // Clear previous results
    result.replaceChildren();

    // Display loading message
    status.textContent = "Loading country information...";

    // Disable button while fetching
    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    try {

       
        // 4. FETCH DATA FROM COUNTRIES.DEV API
      

        const response = await fetch(
            `https://countries.dev/alpha/${encodeURIComponent(countryCode)}`
        );

        // Check whether the request was successful
        if (!response.ok) {
            throw new Error("Country not found. Please enter a valid country code.");
        }

        // Convert JSON response into JavaScript data
        const country = await response.json();


      
        // 5. DISPLAY COUNTRY INFORMATION
      

        // Create country card
        const countryCard = document.createElement("div");
        countryCard.className = "country-card";

        // Country flag
        if (country.flags && country.flags.svg) {
            const flag = document.createElement("img");
            flag.src = country.flags.svg;
            flag.alt = `Flag of ${country.name}`;
            flag.onerror = () => flag.remove();
            countryCard.appendChild(flag);
        }

        // Country name
        const countryName = document.createElement("h2");
        countryName.textContent = `${country.flag || ""} ${country.name || "Unknown Country"}`;
        countryCard.appendChild(countryName);

        // Country information
        const information = [
            ["Official Name", country.officialName],
            ["Capital", country.capital],
            ["Region", country.region],
            ["Subregion", country.subregion],
            ["Population", country.population?.toLocaleString()],
            ["Area", country.area ? `${country.area.toLocaleString()} km²` : null],
            ["Country Code", country.iso2],
            ["Currency", country.currency],
            ["Languages", country.languages]
        ];

        // Display each information item
        information.forEach(([label, value]) => {

            if (value !== undefined && value !== null && value !== "") {

                const paragraph = document.createElement("p");

                const strong = document.createElement("strong");
                strong.textContent = `${label}: `;

                paragraph.appendChild(strong);
                paragraph.appendChild(document.createTextNode(String(value)));

                countryCard.appendChild(paragraph);
            }

        });

        // Add country card to the webpage
        result.appendChild(countryCard);

        // Success message
        status.textContent = "Country information loaded successfully!";

    } catch (error) {

        // Display error message
        status.textContent = error.message;

    } finally {

        // Enable search button again
        searchBtn.disabled = false;
        searchBtn.textContent = "Search →";

    }

});
