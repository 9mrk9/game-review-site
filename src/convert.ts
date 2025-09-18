import { writeFileSync, readFileSync } from "node:fs";
import type { GameData, RatingsJSON } from "./interfaces";

const filePath = "games.csv"
const content = readFileSync(filePath, "utf-8");

const lines = content.split("\n").filter(l => l.trim() !== "");
const dataLines = lines.slice(1);

const games: GameData[] = [];

for (const line of dataLines) {
    const parts = line.split(",");
    if (parts.length < 3) continue;

    const name = parts[0].trim().replace(/�/g, "");
    const rating = parseFloat(parts[1]);
    const wiki = parts.slice(2).join(",").trim();

    if (!isNaN(rating) && wiki.length > 0) {
        games.push({ name, rating, wiki });
    }
}

const sum = games.reduce((acc, g) => acc + g.rating, 0);
const averageRating = parseFloat((sum / games.length).toFixed(3));

games.sort((a, b) => b.rating - a.rating);

const result: RatingsJSON = {
    averageRating,
    games
};

const outputPath ="public/ratings.json"
writeFileSync(outputPath, JSON.stringify(result, null, 2), "utf-8");

console.log("✅ ratings.json sikeresen létrehozva (wiki URL-ekkel).");
