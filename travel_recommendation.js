// Travel data embedded directly to avoid CORS issues
const travelData = {
    "countries": [
      {
        "id": 1,
        "name": "Australia",
        "cities": [
          {
            "name": "Sydney, Australia",
            "imageUrl": "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "A vibrant city known for its iconic landmarks like the Sydney Opera House and Sydney Harbour Bridge.",
            "timeZone": "Australia/Sydney"
          },
          {
            "name": "Melbourne, Australia",
            "imageUrl": "https://images.unsplash.com/photo-1549180030-48bf079fb38a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "A cultural hub famous for its art, food, and diverse neighborhoods.",
            "timeZone": "Australia/Melbourne"
          }
        ]
      },
      {
        "id": 2,
        "name": "Japan",
        "cities": [
          {
            "name": "Tokyo, Japan",
            "imageUrl": "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "A bustling metropolis blending tradition and modernity, famous for its cherry blossoms and rich culture.",
            "timeZone": "Asia/Tokyo"
          },
          {
            "name": "Kyoto, Japan",
            "imageUrl": "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "Known for its historic temples, gardens, and traditional tea houses.",
            "timeZone": "Asia/Tokyo"
          }
        ]
      },
      {
        "id": 3,
        "name": "Brazil",
        "cities": [
          {
            "name": "Rio de Janeiro, Brazil",
            "imageUrl": "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "A lively city known for its stunning beaches, vibrant carnival celebrations, and iconic landmarks.",
            "timeZone": "America/Sao_Paulo"
          },
          {
            "name": "São Paulo, Brazil",
            "imageUrl": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            "description": "The financial hub with diverse culture, arts, and a vibrant nightlife.",
            "timeZone": "America/Sao_Paulo"
          }
        ]
      }
    ],
    "temples": [
      {
        "id": 1,
        "name": "Angkor Wat, Cambodia",
        "imageUrl": "https://images.unsplash.com/photo-1563179401-1e7a9f5e9a5c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        "description": "A UNESCO World Heritage site and the largest religious monument in the world.",
        "timeZone": "Asia/Phnom_Penh"
      },
      {
        "id": 2,
        "name": "Taj Mahal, India",
        "imageUrl": "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        "description": "An iconic symbol of love and a masterpiece of Mughal architecture.",
        "timeZone": "Asia/Kolkata"
      }
    ],
    "beaches": [
      {
        "id": 1,
        "name": "Bora Bora, French Polynesia",
        "imageUrl": "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        "description": "An island known for its stunning turquoise waters and luxurious overwater bungalows.",
        "timeZone": "Pacific/Tahiti"
      },
      {
        "id": 2,
        "name": "Copacabana Beach, Brazil",
        "imageUrl": "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        "description": "A famous beach in Rio de Janeiro, Brazil, with a vibrant atmosphere and scenic views.",
        "timeZone": "America/Sao_Paulo"
      }
    ]
};

// JavaScript functionality for TravelBloom website

// Function to get current time for a specific timezone
function getCurrentTime(timeZone) {
    try {
        const now = new Date();
        return now.toLocaleTimeString('en-US', {
            timeZone: timeZone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    } catch (error) {
        return 'Time not available';
    }
}

// Function to get current date for a specific timezone
function getCurrentDate(timeZone) {
    try {
        const now = new Date();
        return now.toLocaleDateString('en-US', {
            timeZone: timeZone,
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    } catch (error) {
        return 'Date not available';
    }
}

// Page navigation
function showPage(pageId) {
    // Hide all page sections
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Hide hero section
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.display = 'none';
    }
    
    // Show selected page
    if (pageId === 'home') {
        if (heroSection) {
            heroSection.style.display = 'flex';
        }
    } else {
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }
}

// Search functionality
function performSearch() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase().trim();
    const searchResultsDiv = document.getElementById('searchResults');
    
    if (searchInput === '') {
        alert('Please enter a search term');
        return;
    }
    
    // Hide all pages and show search results
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(page => page.classList.remove('active'));
    
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heroSection.style.display = 'none';
    }
    
    const searchPage = document.getElementById('search-results');
    if (searchPage) {
        searchPage.classList.add('active');
    }
    
    searchResultsDiv.innerHTML = '<p>Searching...</p>';
    
    // Use embedded data instead of fetching
    const data = travelData;
    let results = [];
    
    // Handle keyword searches for Task 8
    if (searchInput === 'beach' || searchInput === 'beaches') {
        // Show beach recommendations
        results = data.beaches.map(beach => ({
            type: 'beach',
            name: beach.name,
            description: beach.description,
            imageUrl: beach.imageUrl,
            timeZone: beach.timeZone
        }));
    } else if (searchInput === 'temple' || searchInput === 'temples') {
        // Show temple recommendations
        results = data.temples.map(temple => ({
            type: 'temple',
            name: temple.name,
            description: temple.description,
            imageUrl: temple.imageUrl,
            timeZone: temple.timeZone
        }));
    } else if (searchInput === 'country' || searchInput === 'countries') {
        // Show city recommendations from different countries
        data.countries.forEach(country => {
            country.cities.forEach(city => {
                results.push({
                    type: 'city',
                    name: city.name,
                    description: city.description,
                    imageUrl: city.imageUrl,
                    country: country.name,
                    timeZone: city.timeZone
                });
            });
        });
    } else {
        // General search functionality for Task 7
        // Search in countries and cities
        data.countries.forEach(country => {
            country.cities.forEach(city => {
                if (city.name.toLowerCase().includes(searchInput) || 
                    city.description.toLowerCase().includes(searchInput) ||
                    country.name.toLowerCase().includes(searchInput)) {
                    results.push({
                        type: 'city',
                        name: city.name,
                        description: city.description,
                        imageUrl: city.imageUrl,
                        country: country.name,
                        timeZone: city.timeZone
                    });
                }
            });
        });
        
        // Search in temples
        data.temples.forEach(temple => {
            if (temple.name.toLowerCase().includes(searchInput) || 
                temple.description.toLowerCase().includes(searchInput)) {
                results.push({
                    type: 'temple',
                    name: temple.name,
                    description: temple.description,
                    imageUrl: temple.imageUrl,
                    timeZone: temple.timeZone
                });
            }
        });
        
        // Search in beaches
        data.beaches.forEach(beach => {
            if (beach.name.toLowerCase().includes(searchInput) || 
                beach.description.toLowerCase().includes(searchInput)) {
                results.push({
                    type: 'beach',
                    name: beach.name,
                    description: beach.description,
                    imageUrl: beach.imageUrl,
                    timeZone: beach.timeZone
                });
            }
        });
    }
    
    displaySearchResults(results, searchInput);
}

function displaySearchResults(results, searchTerm) {
    const searchResultsDiv = document.getElementById('searchResults');
    
    if (results.length === 0) {
        searchResultsDiv.innerHTML = `<p>No results found for "${searchTerm}". Try searching for "beach", "temple", or "country".</p>`;
        return;
    }
    
    searchResultsDiv.innerHTML = '';
    
    results.forEach(result => {
        const resultCard = document.createElement('div');
        resultCard.className = 'result-card';
        
        // Get current date and time for the destination's timezone
        const currentTime = result.timeZone ? getCurrentTime(result.timeZone) : 'Time not available';
        const currentDate = result.timeZone ? getCurrentDate(result.timeZone) : 'Date not available';
        
        resultCard.innerHTML = `
            <img src="${result.imageUrl}" alt="${result.name}" onerror="this.src='https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=1170&q=80'">
            <h3>${result.name}</h3>
            ${result.country ? `<p style="color: #ffd700; font-weight: bold; margin: 0.5rem 1rem;">${result.country}</p>` : ''}
            <p>${result.description}</p>
            ${result.timeZone ? `
                <div class="timezone-info" style="background: #f8f9fa; padding: 1rem; margin: 1rem; border-radius: 5px; border-left: 4px solid #ffd700;">
                    <p style="margin: 0; font-weight: bold; color: #333;">Local Time</p>
                    <p style="margin: 0.25rem 0; font-size: 1.2rem; color: #ffd700;">${currentTime}</p>
                    <p style="margin: 0; font-size: 0.9rem; color: #666;">${currentDate}</p>
                </div>
            ` : ''}
            <button class="visit-button" onclick="handleVisit('${result.name}')">Visit</button>
        `;
        
        searchResultsDiv.appendChild(resultCard);
    });
}

function handleVisit(placeName) {
    alert(`You clicked to visit: ${placeName}`);
}

function resetSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.value = '';
    
    // Hide search results page if it exists
    const searchPage = document.getElementById('search-results');
    if (searchPage) {
        searchPage.classList.remove('active');
    }
    
    // Return to home page
    showPage('home');
}

// Contact form handling
function handleSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Validate form data
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // In a real implementation, you would send this data to a server
    // For now, we'll just show a success message
    alert(`Thank you for contacting us, ${name}! We will get back to you at ${email} soon.`);
    
    // Reset the form
    event.target.reset();
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    showPage('home');
    
    // Add smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add search functionality on Enter key
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                performSearch();
            }
        });
    }
});

// Utility functions for API integration
async function loadDestinations() {
    try {
        const response = await fetch('travel_recommendation_api.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading destinations:', error);
        return null;
    }
}

function filterDestinations(data, searchTerm) {
    if (!data) return [];
    
    const results = [];
    
    // Search in countries and cities
    data.countries.forEach(country => {
        country.cities.forEach(city => {
            if (city.name.toLowerCase().includes(searchTerm) || 
                city.description.toLowerCase().includes(searchTerm) ||
                country.name.toLowerCase().includes(searchTerm)) {
                results.push({
                    type: 'city',
                    name: city.name,
                    country: country.name,
                    description: city.description,
                    imageUrl: city.imageUrl
                });
            }
        });
    });
    
    // Search in temples
    data.temples.forEach(temple => {
        if (temple.name.toLowerCase().includes(searchTerm) || 
            temple.description.toLowerCase().includes(searchTerm)) {
            results.push({
                type: 'temple',
                name: temple.name,
                description: temple.description,
                imageUrl: temple.imageUrl
            });
        }
    });
    
    // Search in beaches
    data.beaches.forEach(beach => {
        if (beach.name.toLowerCase().includes(searchTerm) || 
            beach.description.toLowerCase().includes(searchTerm)) {
            results.push({
                type: 'beach',
                name: beach.name,
                description: beach.description,
                imageUrl: beach.imageUrl
            });
        }
    });
    
    return results;
}
