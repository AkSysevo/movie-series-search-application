const apiKey = "24a4beca";

const form = document.getElementById("filmForm");
const input = document.getElementById("filmInput");
const filmSonucu = document.getElementById("filmSonucu");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const film = input.value.trim();

    if (film === "") {
        alert("Lütfen bir film adı girin.");
        return;
    }

    // Önceki sonucu temizle
    filmSonucu.innerHTML = "";

    filmAra(film);

    input.value = "";
});

function filmAra(filmInput) {
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&t=${filmInput}`;



    fetch(url)
        .then((response) => response.json())
        .then((data) => {
            // Hata kontrolü: yanlış film ismi girildiyse
            if (data.Response === "False") {
                filmSonucu.innerHTML = `
             <div class="alert alert-warning text-center" role="alert">
            <strong>Film bulunamadı.</strong> Lütfen ismi doğru yazdığınızdan emin olun.
             </div>
`;
                return;
            }

            // Film bulunduysa kart olarak göster
            // Açıklamayı karaktere göre ayır
            const plot = data.Plot;
            const shortPlot = plot.length > 150 ? plot.substring(0, 150) + "..." : plot;
            const needsToggle = plot.length > 150;

            // Kart yapısını güncelle
            filmSonucu.innerHTML = `
    <div class="card mx-auto mt-3" style="width: 18rem;">
        <img src="${data.Poster}" class="card-img-top" alt="${data.Title}">
        <div class="card-body">
            <h5 class="card-title">${data.Title}</h5>
            <p id="plotText">${shortPlot}</p>
            ${needsToggle ? `<button class="btn btn-sm btn-primary" id="toggleBtn">Devamını Göster</button>` : ""}
            <ul class="list-group list-group-flush mt-2">
                <li class="list-group-item"><strong>Yıl:</strong> ${data.Year}</li>
                <li class="list-group-item"><strong>Tür:</strong> ${data.Genre}</li>
                <li class="list-group-item"><strong>IMDB:</strong> ${data.imdbRating}</li>
            </ul>
        </div>
    </div>
`;

            // Butona tıklanınca açıklamayı değiştir
            const toggleBtn = document.getElementById("toggleBtn");
            const plotText = document.getElementById("plotText");

            if (toggleBtn) {
                let expanded = false;

                toggleBtn.addEventListener("click", () => {
                    expanded = !expanded;
                    plotText.textContent = expanded ? plot : shortPlot;
                    toggleBtn.textContent = expanded ? "Gizle" : "Devamını Göster";
                });
            }


        })
        .catch((error) => {
            filmSonucu.innerHTML = `<p style="color:red;">Bir hata oluştu: ${error}</p>`;
        });
}
