// Company data
// x: 0 (Bundled) to 100 (Unbundled)
// y: 0 (Vertical) to 100 (Horizontal)
const companies = [
    // Bundled + Vertical (Top-Left Quadrant)
    { name: 'Apple', x: 15, y: 20 },
    { name: 'Tesla', x: 20, y: 15 },
    { name: 'Nvidia', x: 25, y: 25 },
    { name: 'SpaceX', x: 18, y: 10 },
    { name: 'Netflix', x: 30, y: 22 },

    // Bundled + Horizontal (Bottom-Left Quadrant)
    { name: 'Amazon', x: 20, y: 65 },
    { name: 'Microsoft', x: 25, y: 70 },
    { name: 'Google', x: 22, y: 68 },
    { name: 'Meta', x: 28, y: 75 },
    { name: 'Salesforce', x: 30, y: 72 },
    { name: 'Oracle', x: 25, y: 78 },
    { name: 'Adobe', x: 32, y: 70 },

    // Unbundled + Vertical (Top-Right Quadrant)
    { name: 'Coinbase', x: 75, y: 20 },
    { name: 'Robinhood', x: 78, y: 25 },
    { name: 'OpenAI', x: 70, y: 18 },
    { name: 'Anthropic', x: 72, y: 15 },
    { name: 'Figma', x: 68, y: 28 },
    { name: 'Notion', x: 65, y: 30 },
    { name: 'Spotify', x: 62, y: 22 },
    { name: 'Square', x: 80, y: 30 },

    // Unbundled + Horizontal (Bottom-Right Quadrant)
    { name: 'Stripe', x: 85, y: 75 },
    { name: 'Twilio', x: 88, y: 70 },
    { name: 'Plaid', x: 82, y: 78 },
    { name: 'Auth0', x: 90, y: 72 },
    { name: 'Cloudflare', x: 75, y: 68 },
    { name: 'Datadog', x: 78, y: 75 },
    { name: 'MongoDB', x: 72, y: 70 },
    { name: 'Snowflake', x: 70, y: 65 },
    { name: 'Databricks', x: 68, y: 72 },
    { name: 'Vercel', x: 80, y: 68 },
];

// Initialize the matrix
function initMatrix() {
    const matrix = document.getElementById('matrix');
    const matrixRect = matrix.getBoundingClientRect();

    companies.forEach(company => {
        const companyEl = document.createElement('div');
        companyEl.className = 'company';
        companyEl.textContent = company.name;

        // Calculate position (percentage to pixels)
        const left = company.x;
        const top = company.y;

        companyEl.style.left = `${left}%`;
        companyEl.style.top = `${top}%`;

        // Add click event for future interactions
        companyEl.addEventListener('click', () => {
            handleCompanyClick(company);
        });

        matrix.appendChild(companyEl);
    });
}

// Handle company click
function handleCompanyClick(company) {
    const bundledScore = 100 - company.x;
    const verticalScore = 100 - company.y;

    const bundledText = bundledScore > 50 ? 'Bundled' : 'Unbundled';
    const verticalText = verticalScore > 50 ? 'Vertical' : 'Horizontal';

    alert(`${company.name}\n\nPosition:\n- ${bundledText} (${bundledScore.toFixed(0)}%)\n- ${verticalText} (${verticalScore.toFixed(0)}%)\n\nClick to explore more!`);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initMatrix);
