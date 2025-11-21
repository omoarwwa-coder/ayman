document.addEventListener('DOMContentLoaded', () => {
    // Mock Data for Games
    const popularGames = [
        { title: "AI Uprising", rating: "5.0", image: "https://via.placeholder.com/300x200/00f3ff/000000?text=AI+Uprising" },
        { title: "Quantum Heist", rating: "4.9", image: "https://via.placeholder.com/300x200/bc13fe/000000?text=Quantum+Heist" },
        { title: "Cyber Net", rating: "4.8", image: "https://via.placeholder.com/300x200/ffd700/000000?text=Cyber+Net" }
    ];

    const newGames = [
        { title: "Code Breaker 2077", rating: "4.9", image: "https://via.placeholder.com/300x200/ff0055/000000?text=Code+Breaker" },
        { title: "Neural Nexus", rating: "4.7", image: "https://via.placeholder.com/300x200/00ffaa/000000?text=Neural+Nexus" },
        { title: "Deep Learning Sim", rating: "4.8", image: "https://via.placeholder.com/300x200/5500ff/000000?text=Deep+Learning" },
        { title: "Robo Tactics", rating: "4.6", image: "https://via.placeholder.com/300x200/ffaa00/000000?text=Robo+Tactics" }
    ];

    // Render Popular Games
    const popularContainer = document.querySelector('.carousel-container');
    // Simple grid for now, can be upgraded to carousel
    popularContainer.style.display = 'grid';
    popularContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    popularContainer.style.gap = '30px';

    popularGames.forEach(game => {
        const card = createGameCard(game);
        popularContainer.appendChild(card);
    });

    // Render New Games
    const newContainer = document.querySelector('.new-games-grid .grid-container');
    newGames.forEach(game => {
        const card = createGameCard(game);
        newContainer.appendChild(card);
    });

    function createGameCard(game) {
        const div = document.createElement('div');
        div.className = 'game-card';
        div.innerHTML = `
            <div class="game-image" style="background-image: url('${game.image}')"></div>
            <div class="game-info">
                <h3 class="game-title">${game.title}</h3>
                <div class="game-rating">
                    <i class="fas fa-star"></i> ${game.rating}
                </div>
            </div>
        `;
        return div;
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.glass-nav');
        if (window.scrollY > 50) {
            nav.style.background = 'rgba(5, 5, 16, 0.95)';
        } else {
            nav.style.background = 'rgba(5, 5, 16, 0.7)';
        }
    });
});
