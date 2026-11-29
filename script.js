// URL API iTunes
const API_URL = "https://itunes.apple.com/search";

// Mengambil elemen HTML
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const musicContainer = document.getElementById("musicContainer");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const totalData = document.getElementById("totalData");

// Fungsi mencari musik
async function searchMusic(keyword) {

    loading.classList.remove("hidden");
    error.classList.add("hidden");
    musicContainer.innerHTML = "";

    try {

        // Mengambil data dari API
        const response = await fetch(
            `${API_URL}?term=${encodeURIComponent(keyword)}&entity=song&limit=20`
        );

        if (!response.ok) {
            throw new Error("Gagal mengambil data musik");
        }

        const result = await response.json();

        const musicData = result.results;

        if (musicData.length === 0) {
            throw new Error("Lagu tidak ditemukan");
        }

        // Menampilkan data musik
        displayMusic(musicData);

    } catch (err) {

        error.textContent = err.message;
        error.classList.remove("hidden");
        totalData.textContent = "0 lagu";

    } finally {

        loading.classList.add("hidden");

    }
}

// Fungsi menampilkan musik
function displayMusic(data) {

    musicContainer.innerHTML = "";

    totalData.textContent = data.length + " lagu ditemukan";

    data.forEach(music => {

        // Membuat card
        const card = document.createElement("div");

        card.className =
            "bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-purple-500 transition";

        // Gambar album
        const image = document.createElement("img");

        image.src = music.artworkUrl100
            ? music.artworkUrl100.replace("100x100", "300x300")
            : "";

        image.alt = "Album Cover";
        image.className = "w-full aspect-square object-cover";

        // Informasi musik
        const content = document.createElement("div");
        content.className = "p-4";

        const title = document.createElement("h3");
        title.className = "font-bold text-lg truncate";
        title.textContent = music.trackName;

        const artist = document.createElement("p");
        artist.className = "text-purple-400 text-sm mt-1 truncate";
        artist.textContent = music.artistName;

        const album = document.createElement("p");
        album.className = "text-gray-400 text-xs mt-2 truncate";
        album.textContent = music.collectionName || "Single";

        const genre = document.createElement("p");
        genre.className = "text-gray-500 text-xs mt-2";
        genre.textContent = music.primaryGenreName || "Music";

        // Audio preview
        if (music.previewUrl) {

            const audio = document.createElement("audio");

            audio.src = music.previewUrl;
            audio.controls = true;
            audio.preload = "none";
            audio.className = "w-full mt-4";

            content.appendChild(audio);

        }

        // Link iTunes
        const link = document.createElement("a");

        link.href = music.trackViewUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "Lihat Lagu →";

        link.className =
            "block text-center bg-purple-600 hover:bg-purple-700 rounded-lg py-2 mt-4 text-sm";

        // Memasukkan elemen ke card
        content.prepend(genre);
        content.prepend(album);
        content.prepend(artist);
        content.prepend(title);

        content.appendChild(link);

        card.appendChild(image);
        card.appendChild(content);

        musicContainer.appendChild(card);

    });

}

// Event pencarian
searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const keyword = searchInput.value.trim();

    if (keyword !== "") {
        searchMusic(keyword);
    }

});

// Menampilkan lagu pertama kali
searchMusic("Taylor Swift");
