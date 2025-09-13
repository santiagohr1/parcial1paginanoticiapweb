document.addEventListener("DOMContentLoaded", () => {
    const searchBtn = document.getElementById("searchBtn");
    const searchInput = document.getElementById("searchInput");

    if (searchBtn && searchInput) {
    searchBtn.addEventListener("click", () => {
        let query = searchInput.value.trim();
        if (query) {
        console.log("Texto buscado:", query);
        } else {
        console.log("El campo de búsqueda está vacío.");
        }
    });
    }
});
