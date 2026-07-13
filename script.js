// ==========================================
// SONG DATA
// ==========================================

const songs = [
{
    title: "Dream Escape",
    artist: "Alex Parker",
    src: "music/song1.mp3",
    cover: "images/cover1.jpg"
},
{
    title: "Summer Night",
    artist: "Emma Stone",
    src: "music/song2.mp3",
    cover: "images/cover2.jpg"
},
{
    title: "Ocean Waves",
    artist: "David Wilson",
    src: "music/song3.mp3",
    cover: "images/cover3.jpg"
},
{
    title: "Future Beats",
    artist: "DJ Nova",
    src: "music/song4.mp3",
    cover: "images/cover4.jpg"
},
{
    title: "Peaceful Mind",
    artist: "Sophia Lee",
    src: "music/song5.mp3",
    cover: "images/cover5.jpg"
}
];

// ==========================================
// ELEMENTS
// ==========================================

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const playBtn = document.getElementById("playBtn");

const prevBtn = document.getElementById("prevBtn");

const nextBtn = document.getElementById("nextBtn");

const playlist = document.getElementById("playlist");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("currentTime");

const duration = document.getElementById("duration");

// ==========================================
// VARIABLES
// ==========================================

let currentSong = 0;

let isPlaying = false;

// ==========================================
// LOAD SONG
// ==========================================

function loadSong(index){

    const song = songs[index];

    audio.src = song.src;

    cover.src = song.cover;

    title.textContent = song.title;

    artist.textContent = song.artist;

    updatePlaylist();

}

loadSong(currentSong);

// ==========================================
// PLAY SONG
// ==========================================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fas fa-pause"></i>';

    cover.classList.add("playing");

}

// ==========================================
// PAUSE SONG
// ==========================================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fas fa-play"></i>';

    cover.classList.remove("playing");

}

// ==========================================
// PLAY BUTTON
// ==========================================

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }else{

        playSong();

    }

});

// ==========================================
// NEXT SONG
// ==========================================

function nextSong(){

    currentSong++;

    if(currentSong>=songs.length){

        currentSong=0;

    }

    loadSong(currentSong);

    playSong();

}

nextBtn.addEventListener("click",nextSong);

// ==========================================
// PREVIOUS SONG
// ==========================================

function previousSong(){

    currentSong--;

    if(currentSong<0){

        currentSong=songs.length-1;

    }

    loadSong(currentSong);

    playSong();

}

prevBtn.addEventListener("click",previousSong);

// ==========================================
// PLAYLIST
// ==========================================

function updatePlaylist(){

    playlist.innerHTML="";

    songs.forEach((song,index)=>{

        const li=document.createElement("li");

        if(index===currentSong){

            li.classList.add("active");

        }

        li.innerHTML=`

        <div>

            <div class="song-name">
                ${song.title}
            </div>

            <div class="song-artist">
                ${song.artist}
            </div>

        </div>

        <i class="fas fa-play"></i>

        `;

        li.addEventListener("click",()=>{

            currentSong=index;

            loadSong(currentSong);

            playSong();

        });

        playlist.appendChild(li);

    });

}
// ==========================================
// TIME UPDATE
// ==========================================

audio.addEventListener("loadedmetadata", () => {

    progress.max = Math.floor(audio.duration);

    duration.textContent = formatTime(audio.duration);

});

audio.addEventListener("timeupdate", () => {

    progress.value = Math.floor(audio.currentTime);

    currentTime.textContent = formatTime(audio.currentTime);

});

// ==========================================
// FORMAT TIME
// ==========================================

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const minutes = Math.floor(time / 60);

    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

}

// ==========================================
// SEEK SONG
// ==========================================

progress.addEventListener("input", () => {

    audio.currentTime = progress.value;

});

// ==========================================
// VOLUME CONTROL
// ==========================================

const volume = document.getElementById("volume");

audio.volume = volume.value / 100;

volume.addEventListener("input", () => {

    audio.volume = volume.value / 100;

});

// ==========================================
// SHUFFLE
// ==========================================

const shuffleBtn = document.getElementById("shuffleBtn");

let shuffle = false;

shuffleBtn.addEventListener("click", () => {

    shuffle = !shuffle;

    shuffleBtn.style.background = shuffle
        ? "#22c55e"
        : "#1e293b";

});

// ==========================================
// REPEAT
// ==========================================

const repeatBtn = document.getElementById("repeatBtn");

let repeat = false;

repeatBtn.addEventListener("click", () => {

    repeat = !repeat;

    repeatBtn.style.background = repeat
        ? "#22c55e"
        : "#1e293b";

});

// ==========================================
// AUTO PLAY
// ==========================================

audio.addEventListener("ended", () => {

    if(repeat){

        audio.currentTime = 0;

        playSong();

        return;

    }

    if(shuffle){

        currentSong = Math.floor(Math.random() * songs.length);

        loadSong(currentSong);

        playSong();

        return;

    }

    nextSong();

});

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", (e) => {

    // Ignore shortcuts while typing
    if (
        document.activeElement.tagName === "INPUT" ||
        document.activeElement.tagName === "TEXTAREA"
    ) return;

    switch(e.code){

        case "Space":

            e.preventDefault();

            if(isPlaying){

                pauseSong();

            }else{

                playSong();

            }

            break;

        case "ArrowRight":

            nextSong();

            break;

        case "ArrowLeft":

            previousSong();

            break;

    }

});

// ==========================================
// PRELOADER
// ==========================================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

// ==========================================
// INITIAL VOLUME
// ==========================================

audio.volume = 0.8;

// ==========================================
// READY
// ==========================================

console.log("🎵 CodeAlpha Music Player Loaded Successfully!");