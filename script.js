const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const progressBar = document.getElementById('progress-bar');
const progressContainer = document.querySelector('.progress-container');
const songList = document.getElementById('song-list');

const songs = ['song1.mp3', 'song2.mp3', 'song3.mp3'];
let currentSongIndex = 0;
let isSongLoaded = false;

function loadSong(index) {
    audio.src = `songs/${songs[index]}`;
    audio.load();
    isSongLoaded = true;
    updateSongList();
}

async function playSong() {
    try {
        await audio.play();
        playBtn.textContent = 'Pause';
    } catch (error) {
        console.error('Playback failed:', error);
    }
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = 'Play';
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    loadSong(currentSongIndex);
    playSong();
}

function updateProgress() {
    if (!audio.duration) return;
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progress}%`;
}

function setProgress(e) {
    if (!audio.duration) return;
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
}

function updateSongList() {
    songList.innerHTML = '';
    songs.forEach((song, index) => {
        const div = document.createElement('div');
        div.textContent = song;
        if (index === currentSongIndex) {
            div.style.fontWeight = 'bold';
        }
        div.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(index);
            playSong();
        });
        songList.appendChild(div);
    });
}

/* Controls */

playBtn.addEventListener('click', async () => {
    if (!isSongLoaded) {
        loadSong(currentSongIndex);
        await new Promise(resolve =>
            audio.addEventListener('canplay', resolve, { once: true })
        );
    }

    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong);

audio.addEventListener('error', () => {
    console.error('Audio load error:', audio.error);
});
