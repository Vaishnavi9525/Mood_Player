const player = document.getElementById("player");
const quote = document.getElementById("quote");

let currentMood = "";
let currentSongIndex = 0;

const moods = {
  happy: {
    songs: [
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    ],
    quote: "Smile, it’s a beautiful day!",
    background: "linear-gradient(to right, #ffefba, #ffffff)"
  },
  sad: {
    songs: [
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
    ],
    quote: "It’s okay to feel blue sometimes.",
    background: "linear-gradient(to right,rgb(195, 154, 244), #516395)"
  },
  energetic: {
    songs: [
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
    ],
    quote: "Let’s crush it! ",
    background: "linear-gradient(to right, #ff4e50, #f9d423)"
  },
  chill: {
    songs: [
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3"
    ],
    quote: "Take it easy, breathe in peace.",
    background: "linear-gradient(to right, #43cea2, #185a9d)"
  }
};

function setMood(mood) {
  currentMood = mood;
  currentSongIndex = 0;

  const moodData = moods[mood];
  quote.textContent = moodData.quote;
  document.body.style.background = moodData.background;

  loadCurrentSong();
}

function loadCurrentSong() {
  const song = moods[currentMood].songs[currentSongIndex];
  player.src = song;
  player.play();
}

function nextSong() {
  const moodData = moods[currentMood];
  currentSongIndex = (currentSongIndex + 1) % moodData.songs.length;
  loadCurrentSong();
}

function prevSong() {
  const moodData = moods[currentMood];
  currentSongIndex =
    (currentSongIndex - 1 + moodData.songs.length) % moodData.songs.length;
  loadCurrentSong();
}
