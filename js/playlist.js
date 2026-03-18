// ================= AUDIO & ELEMENTS =================
const audio = document.getElementById("audioPlayer");
const songs = document.querySelectorAll(".song-item");
const lyricsBg = document.getElementById("lyricsBackground");

let currentSong = null;
let lyricTimer = null;
let lyricLines = [];
let lineIndex = 0;
let sideToggle = false;

// ================= CREATE FLOATING LYRIC =================
function showFloatingLyric(line) {
    if (!line.trim()) return;

    const div = document.createElement("div");
    div.classList.add("bg-lyric-line");
    div.classList.add(sideToggle ? "bg-lyric-right" : "bg-lyric-left");
    sideToggle = !sideToggle;

    const words = line.split(" ");
    words.forEach((word, i) => {
        const span = document.createElement("span");
        span.textContent = word;
        span.style.animationDelay = `${i * 0.25}s`;
        div.appendChild(span);
    });

    lyricsBg.appendChild(div);

    setTimeout(() => div.remove(), 8000);
}

// ================= START LYRICS =================
function startLyrics(song) {
    stopLyrics();

    const rawLyrics = song.dataset.lyrics;
    if (!rawLyrics) return;

    lyricLines = rawLyrics
        .split("\n")
        .map(l => l.trim())
        .filter(Boolean);

    lineIndex = 0;

    lyricTimer = setInterval(() => {
        if (!currentSong || audio.paused) return;

        showFloatingLyric(lyricLines[lineIndex]);
        lineIndex++;

        if (lineIndex >= lyricLines.length) {
            lineIndex = 0;
        }
    }, 4200); // smooth background flow
}

// ================= STOP LYRICS =================
function stopLyrics() {
    clearInterval(lyricTimer);
    lyricTimer = null;
    lyricsBg.innerHTML = "";
}

// ================= SONG CLICK =================
songs.forEach(song => {
    song.addEventListener("click", () => {

        if (currentSong === song) {
            stopSong();
            return;
        }

        if (currentSong) {
            currentSong.classList.remove("playing");
        }

        audio.src = song.dataset.src;
        audio.play();

        song.classList.add("playing");
        currentSong = song;

        startLyrics(song);
    });

    song.addEventListener("dblclick", stopSong);
});

// ================= STOP SONG =================
function stopSong() {
    audio.pause();
    audio.currentTime = 0;

    if (currentSong) {
        currentSong.classList.remove("playing");
        currentSong = null;
    }

    stopLyrics();
}

audio.addEventListener("ended", stopSong);
