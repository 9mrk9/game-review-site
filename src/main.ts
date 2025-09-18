import './style.css'
import type { RatingsJSON } from "./interfaces";

function createStars(rating: number): string {
    const stars = Math.round(rating);
    return "⭐".repeat(stars);
}

function getCardColor(rating: number): string {
    if (rating >= 4.8) return "lightgreen";
    if (rating < 4) return "lightyellow";
    return "white";
}

async function init() {
    const response = await fetch("/ratings.json");
    const data: RatingsJSON = await response.json();

    const averageEl = document.getElementById("average")!;
    averageEl.style.textAlign = "center" 
    averageEl.textContent = `Az játékok átlagos értékelése az adatok alapján: ${data.averageRating}⭐`;

    const container = document.getElementById("game-list")!;
    container.style.display = "flex";
    container.style.flexWrap = "wrap";
    container.style.gap = "1rem";

    data.games.forEach(game => {
        const card = document.createElement("div");
        card.style.border = "1px solid #ccc";
        card.style.borderRadius = "8px";
        card.style.padding = "1rem";
        card.style.width = "200px";
        card.style.textAlign = "center"
        card.style.backgroundColor = getCardColor(game.rating);

        const title = document.createElement("h3");
        title.textContent = game.name;

        const stars = document.createElement("p");
        stars.textContent = createStars(game.rating);

        const wikiLink = document.createElement("a");
        wikiLink.href = game.wiki;
        wikiLink.textContent = "Wikipédia";
        wikiLink.target = "_blank";
        wikiLink.rel = "noopener noreferrer";
        wikiLink.style.display = "inline-block";
        wikiLink.style.marginTop = "0.5rem";
        wikiLink.style.color = "#007BFF";
        wikiLink.style.textDecoration = "none";

        wikiLink.onmouseenter = () => {
            wikiLink.style.textDecoration = "underline";
        };
        wikiLink.onmouseleave = () => {
            wikiLink.style.textDecoration = "none";
        };

        card.appendChild(title);
        card.appendChild(stars);
        card.appendChild(wikiLink);
        container.appendChild(card);
    });
}

init();