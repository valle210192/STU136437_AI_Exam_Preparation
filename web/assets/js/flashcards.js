console.log("FLASHCARDS ENGINE (flip-only) LOADED");

let sessionLogged = false;

document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".flashcard-wrapper");
    const materialId = window.materialId;

    if (!cards.length) {
        console.warn("Flashcards: no cards found on page.");
        return;
    }

    if (!materialId) {
        console.warn("Flashcards: materialId is missing.");
        return;
    }

    cards.forEach(card => {
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", "Flashcard. Press Enter or Space to flip.");

        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                (card.querySelector(".flashcard") || card).click();
            }
        });

        card.addEventListener("click", () => {
            if (!sessionLogged) {
                sessionLogged = true;
                logFlashcardSession(materialId);
            }
        });
    });
});

function logFlashcardSession(materialId) {
    fetch("/api/flashcard_session.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ material_id: materialId })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Flashcard session logged:", data);
    })
    .catch(err => console.error("Flashcard session error:", err));
}
