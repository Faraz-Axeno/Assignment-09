const cards = document.querySelectorAll(".assignment-1 .card");

function updateCards(activeIndex) {
    const total = cards.length;
    cards.forEach((card, index) => {
        const position =
            (index - activeIndex + total) % total;
        card.style.setProperty(
            "--x",
            `${-position * 20}px`
        );
        card.style.setProperty(
            "--y",
            `${-position * 20}px`
        );
        card.style.setProperty(
            "--scale",
            `${1 - position * 0.02}`
        );
        card.style.zIndex = total - position;
        card.classList.remove("active");
    });
    cards[activeIndex].classList.add("active");
}
cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        updateCards(index);
    });
});

updateCards(0);