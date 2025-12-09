document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".toggle-button");
    const label = document.querySelector(".toggle-label");
    const linksWrapper = document.querySelector(".links-wrapper");

    let linksVisible = true;                 // start as visible
    label.textContent = "Hide links";        // match the initial state

    button.addEventListener("click", () => {
        linksVisible = !linksVisible;        // flip true/false
        label.textContent = linksVisible ? "Hide links" : "Show links";

        // apply or remove the .hidden class based on the state
        linksWrapper.classList.toggle("hidden", !linksVisible);
    });
});