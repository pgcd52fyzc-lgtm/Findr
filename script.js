// Findr - JavaScript funktionalitet

const searchBtn = document.getElementById('search-btn');
const descriptionInput = document.getElementById('description');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const errorMessage = document.getElementById('error-message');
const productName = document.getElementById('product-name');
const productDescription = document.getElementById('product-description');
const storesList = document.getElementById('stores-list');

// Butiker där man kan köpa
const stores = [
    { name: 'Amazon', url: 'https://www.amazon.se/s?k=' },
    { name: 'eBay', url: 'https://www.ebay.com/sch/i.html?_nkw=' },
    { name: 'Prisjakt', url: 'https://www.prisjakt.nu/search.php?q=' },
    { name: 'Elgiganten', url: 'https://www.elgiganten.se/search?q=' },
    { name: 'Webhallen', url: 'https://www.webhallen.com/se/search?q=' }
];

// Sök-knapp handler
searchBtn.addEventListener('click', performSearch);
descriptionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

function performSearch() {
    const description = descriptionInput.value.trim();
    
    // Validering
    if (!description) {
        showError('Vänligen beskriv produkten!');
        return;
    }
    
    // Rensa gamla resultat
    errorMessage.classList.add('hidden');
    results.classList.add('hidden');
    
    // Visa loading
    loading.classList.remove('hidden');
    
    // Simulera API-anrop (2 sekunder)
    setTimeout(() => {
        loading.classList.add('hidden');
        showResults(description);
    }, 2000);
}

function showResults(description) {
    // Enkel logik för att gissa produktnamn
    const productGuess = guessProductName(description);
    
    console.log('Gissat produkt:', productGuess);
    
    // Uppdatera resultatet
    productName.textContent = productGuess.name;
    productDescription.textContent = productGuess.description;
    
    // Generera butikslänkar
    storesList.innerHTML = '';
    stores.forEach(store => {
        const link = document.createElement('a');
        link.href = store.url + encodeURIComponent(productGuess.name);
        link.target = '_blank';
        link.className = 'store-link';
        link.innerHTML = `
            <span>${store.name}</span>
            <span>→</span>
        `;
        storesList.appendChild(link);
    });
    
    // Visa resultat
    results.classList.remove('hidden');
}

function guessProductName(description) {
    // Enkel AI-logik
    const lower = description.toLowerCase();
    
    const products = [
        { 
            keywords: ['lampa', 'ljus', 'belysning'], 
            name: 'LED-lampa', 
            description: 'Energieffektiv LED-lampa för hemmet.' 
        },
        { 
            keywords: ['vattenflaska', 'flaska', 'dricka'], 
            name: 'Vattenflaska', 
            description: 'En praktisk vattenflaska för att hålla dig hydrerad under dagen.' 
        },
        { 
            keywords: ['hörlur', 'öron', 'musik', 'trådlös'], 
            name: 'Trådlösa hörlur', 
            description: 'Bekväma och moderna trådlösa hörlur för musik och samtal.' 
        },
        { 
            keywords: ['kamera', 'foto', 'bild'], 
            name: 'Digitalkamera', 
            description: 'En professionell kamera för fotografi och videoinspelning.' 
        },
        { 
            keywords: ['telefon', 'smartphone', 'mobil'], 
            name: 'Smartphone', 
            description: 'En modern smartphone med senaste teknologi.' 
        },
        { 
            keywords: ['dator', 'laptop', 'bärbar'], 
            name: 'Bärbar Dator', 
            description: 'En kraftfull bärbar dator för arbete och underhållning.' 
        }
    ];
    
    // Söka efter matchande produkt
    for (let product of products) {
        for (let keyword of product.keywords) {
            if (lower.includes(keyword)) {
                return product;
            }
        }
    }
    
    // Standard-svar om inget matchas
    return {
        name: description.charAt(0).toUpperCase() + description.slice(1),
        description: 'En produkt som matchar din beskrivning. Sök på butikerna nedan för att hitta den!'
    };
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}