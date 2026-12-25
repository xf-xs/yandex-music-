
import { useState, useRef, useEffect } from "react";
import "./index.css";

const tracks = [
  {
    id: 1,
    title: "Снег",
    artist: "Miyagi",
    album: "Снег",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Птичка",
    artist: "HammAli & Navai",
    album: "Птичка",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Minor",
    artist: "Miyagi & Andy Panda",
    album: "YAMAKASI",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
  {
    id: 4,
    title: "Камин",
    artist: "Emin",
    album: "Камин",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
  },
  {
    id: 5,
    title: "Поезда",
    artist: "JONY",
    album: "Поезда",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
  },
  {
    id: 6,
    title: "Комета",
    artist: "JONY",
    album: "Комета",
    image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
  },
];

const playlists = [
  {
    title: "Мне нравится",
    subtitle: "Твоя любимая музыка",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=500",
  },
  {
    title: "Премьера",
    subtitle: "Новые релизы",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500",
  },
  {
    title: "Вечер",
    subtitle: "Музыка для отдыха",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500",
  },
  {
    title: "Топ 100",
    subtitle: "Самые популярные",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500",
  },
  {
    title: "Настроение",
    subtitle: "Твой музыкальный день",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=500",
  },
];

function formatTime(time) {
  if (!Number.isFinite(time)) return "0:00";

  const min = Math.floor(time / 60);
  const sec = Math.floor(time % 60);

  return `${min}:${String(sec).padStart(2, "0")}`;
}

function App() {
  const audioRef = useRef(null);

  const [activePage, setActivePage] = useState("Главная");
  const [currentTrack, setCurrentTrack] = useState(tracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [liked, setLiked] = useState([]);
  const [search, setSearch] = useState("");
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  const playTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [currentTrack, isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const nextTrack = () => {
    const index = tracks.findIndex((t) => t.id === currentTrack.id);
    const next = tracks[(index + 1) % tracks.length];

    setCurrentTrack(next);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const prevTrack = () => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    const index = tracks.findIndex((t) => t.id === currentTrack.id);
    const prev = tracks[(index - 1 + tracks.length) % tracks.length];

    setCurrentTrack(prev);
    setIsPlaying(true);
    setCurrentTime(0);
  };

  const toggleLike = (id) => {
    setLiked((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const filteredTracks = tracks.filter((track) =>
    `${track.title} ${track.artist}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const navigation = [
    { icon: "⌂", name: "Главная" },
    { icon: "⌕", name: "Поиск" },
    { icon: "♫", name: "Коллекция" },
  ];

  return (
    <div className="app">
      <audio
        ref={audioRef}
        src={currentTrack.audio}
        onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={nextTrack}
        onError={() => setIsPlaying(false)}
      />

      <aside className="sidebar">
        <div className="logo">
          <span className="logo-icon">♫</span>
          <span>Яндекс <b>Музыка</b></span>
        </div>

        <div className="nav-title">МЕНЮ</div>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => {
                setActivePage(item.name);
                setSearch("");
              }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-line" />

        <div className="nav-title">ТВОЯ МУЗЫКА</div>

        {["Плейлисты", "Артисты", "Альбомы"].map((item, i) => (
          <button
            className="nav-item"
            key={item}
            onClick={() => {
              setActivePage(item);
              setSearch("");
            }}
          >
            <span className="nav-icon">
              {["▣", "♙", "▤"][i]}
            </span>
            {item}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="premium-card">
            <div className="premium-icon">✦</div>
            <h3>Яндекс Плюс</h3>
            <p>Музыка без ограничений</p>
            <button onClick={() => alert("Демонстрационная версия")}>
              Подробнее
            </button>
          </div>

          <div className="profile">
            <div className="avatar">H</div>
            <div>
              <b>Humoyun</b>
              <span>Мой аккаунт</span>
            </div>
            <span className="dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="history-buttons">
            <button onClick={() => setActivePage("Главная")}>‹</button>
            <button onClick={() => setActivePage("Главная")}>›</button>
          </div>

          <div className="search-box">
            <span>⌕</span>
            <input
              placeholder="Треки, альбомы, исполнители..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setActivePage("Поиск");
              }}
            />
            {search && (
              <button onClick={() => setSearch("")}>×</button>
            )}
          </div>

          <button className="plus-button">
            ✦ Плюс
          </button>
        </header>

        <div className="content">
          {activePage === "Главная" && !search && (
            <>
              <section className="hero">
                <div className="hero-content">
                  <span className="hero-label">ТВОЯ МУЗЫКА</span>
                  <h1>
                    Музыка, которая
                    <br />
                    чувствует тебя.
                  </h1>
                  <p>
                    Открывай новые треки и наслаждайся
                    любимыми исполнителями.
                  </p>
                  <button onClick={() => playTrack(tracks[0])}>
                    ▶ Слушать музыку
                  </button>
                </div>

                <div className="hero-decoration">♫</div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Твои плейлисты</h2>
                    <p>Под настроение и на каждый день</p>
                  </div>
                  <button onClick={() => setActivePage("Плейлисты")}>
                    Все →
                  </button>
                </div>

                <div className="playlist-grid">
                  {playlists.map((playlist) => (
                    <div
                      className="playlist-card"
                      key={playlist.title}
                      onClick={() => playTrack(tracks[0])}
                    >
                      <div className="playlist-image">
                        <img src={playlist.image} alt={playlist.title} />
                        <button className="card-play">▶</button>
                      </div>
                      <h3>{playlist.title}</h3>
                      <p>{playlist.subtitle}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Популярные треки</h2>
                    <p>То, что сейчас слушают</p>
                  </div>
                </div>

                <TrackList
                  tracks={tracks}
                  liked={liked}
                  currentTrack={currentTrack}
                  isPlaying={isPlaying}
                  onPlay={playTrack}
                  onLike={toggleLike}
                />
              </section>

              <section className="section">
                <div className="section-heading">
                  <div>
                    <h2>Твоя коллекция</h2>
                    <p>Музыка, которую ты сохранил</p>
                  </div>
                </div>

                <div className="collection-banner">
                  <div className="collection-icon">♥</div>
                  <div>
                    <h3>Мне нравится</h3>
                    <p>{liked.length} сохранённых треков</p>
                  </div>
                  <button onClick={() => setActivePage("Коллекция")}>
                    Открыть
                  </button>
                </div>
              </section>
            </>
          )}

          {(activePage === "Поиск" || search) && (
            <section className="section page-section">
              <h1>Поиск музыки</h1>
              <p className="page-subtitle">
                Найди любимые треки и исполнителей
              </p>

              <div className="search-large">
                <span>⌕</span>
                <input
                  placeholder="Что будем слушать?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <h2 className="subheading">Результаты поиска</h2>

              {filteredTracks.length ? (
                <TrackList
                  tracks={filteredTracks}
                  liked={liked}
                  currentTrack={currentTrack}
                  isPlaying={isPlaying}
                  onPlay={playTrack}
                  onLike={toggleLike}
                />
              ) : (
                <p className="empty">Ничего не найдено.</p>
              )}
            </section>
          )}

          {activePage === "Коллекция" && !search && (
            <section className="section page-section">
              <h1>Моя коллекция</h1>
              <p className="page-subtitle">Всё, что тебе нравится</p>

              <h2 className="subheading">Любимые треки</h2>

              {liked.length ? (
                <TrackList
                  tracks={tracks.filter((t) => liked.includes(t.id))}
                  liked={liked}
                  currentTrack={currentTrack}
                  isPlaying={isPlaying}
                  onPlay={playTrack}
                  onLike={toggleLike}
                />
              ) : (
                <p className="empty">
                  Пока здесь пусто. Нажми ♥ возле любого трека.
                </p>
              )}
            </section>
          )}

          {["Плейлисты", "Артисты", "Альбомы"].includes(activePage) && (
            <section className="section page-section">
              <h1>{activePage}</h1>
              <p className="page-subtitle">
                Открывай и слушай любимую музыку
              </p>

              <div className="playlist-grid">
                {playlists.map((playlist) => (
                  <div
                    className="playlist-card"
                    key={playlist.title}
                    onClick={() => playTrack(tracks[0])}
                  >
                    <div className="playlist-image">
                      <img src={playlist.image} alt={playlist.title} />
                      <button className="card-play">▶</button>
                    </div>
                    <h3>{playlist.title}</h3>
                    <p>{playlist.subtitle}</p>
                  </div>
                ))}
              </div>

              <h2 className="subheading">Популярные треки</h2>

              <TrackList
                tracks={tracks}
                liked={liked}
                currentTrack={currentTrack}
                isPlaying={isPlaying}
                onPlay={playTrack}
                onLike={toggleLike}
              />
            </section>
          )}

          <footer>
            Яндекс Музыка — твой музыкальный мир.
            <span>Made with React</span>
          </footer>
        </div>
      </main>

      <div className="player">
        <div className="player-track">
          <img src={currentTrack.image} alt={currentTrack.title} />

          <div>
            <b>{currentTrack.title}</b>
            <span>{currentTrack.artist}</span>
          </div>

          <button
            className={`like-button ${
              liked.includes(currentTrack.id) ? "liked" : ""
            }`}
            onClick={() => toggleLike(currentTrack.id)}
          >
            {liked.includes(currentTrack.id) ? "♥" : "♡"}
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button onClick={prevTrack}>⏮</button>

            <button
              className="main-play"
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? "Ⅱ" : "▶"}
            </button>

            <button onClick={nextTrack}>⏭</button>
          </div>

          <div className="progress-row">
            <span>{formatTime(currentTime)}</span>

            <input
              type="range"
              min="0"
              max={duration || 100}
              value={Math.min(currentTime, duration || 100)}
              onChange={(e) => {
                if (audioRef.current) {
                  audioRef.current.currentTime = Number(e.target.value);
                }
              }}
            />

            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="player-right">
          <span>♫</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
          <span>▤</span>
        </div>
      </div>
    </div>
  );
}

function TrackList({
  tracks,
  liked,
  currentTrack,
  isPlaying,
  onPlay,
  onLike,
}) {
  return (
    <div className="track-list">
      {tracks.map((track, index) => (
        <div
          className={`track-row ${
            currentTrack.id === track.id ? "selected" : ""
          }`}
          key={track.id}
        >
          <div className="track-number">
            <span>
              {currentTrack.id === track.id && isPlaying
                ? "♫"
                : String(index + 1).padStart(2, "0")}
            </span>
            <button onClick={() => onPlay(track)}>▶</button>
          </div>

          <img
            className="track-cover"
            src={track.image}
            alt={track.title}
          />

          <div className="track-info">
            <b>{track.title}</b>
            <span>{track.artist}</span>
          </div>

          <span className="track-album">{track.album}</span>

          <button
            className={`track-like ${
              liked.includes(track.id) ? "liked" : ""
            }`}
            onClick={() => onLike(track.id)}
          >
            {liked.includes(track.id) ? "♥" : "♡"}
          </button>

          <span className="track-more">•••</span>
        </div>
      ))}
    </div>
  );
}

export default App;
