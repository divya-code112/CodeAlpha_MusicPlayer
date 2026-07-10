/**
 * Presentation View DOM Manipulation Intermediary Orchestration Object Model
 */
const UIController = (() => {
    // Cache DOM nodes elements selectively
    const dom = {
        playlistContainer: document.getElementById('playlist-container'),
        trackCount: document.getElementById('track-count'),
        mainArt: document.getElementById('main-album-art'),
        mainTitle: document.getElementById('track-title'),
        mainArtist: document.getElementById('track-artist'),
        dockThumb: document.getElementById('dock-thumb'),
        dockTitle: document.getElementById('dock-title'),
        dockArtist: document.getElementById('dock-artist'),
       playBtn: document.getElementById('play-btn'),
prevBtn: document.getElementById('prev-btn'),
nextBtn: document.getElementById('next-btn'),
shuffleBtn: document.getElementById('shuffle-btn'),
repeatBtn: document.getElementById('repeat-btn'), repeatBadge: document.getElementById('repeat-badge'),
        progressBar: document.getElementById('progress-bar'),
        progressContainer: document.getElementById('progress-container'),
        timeCurrent: document.getElementById('time-current'),
        timeTotal: document.getElementById('time-total'),
        volumeSlider: document.getElementById('volume-slider'),
        muteBtn: document.getElementById('mute-btn'),
        themeToggle: document.getElementById('theme-toggle'),
        viewTitle: document.getElementById('current-view-title'),
        loadingScreen: document.getElementById('loading-screen'),
        toastContainer: document.getElementById('toast-container'),
        timerBtn: document.getElementById('timer-btn'),
        dockFavBtn: document.getElementById('dock-fav-btn')
    };

    const formatTime = (secs) => {
        if(isNaN(secs)) return "0:00";
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    const renderPlaylist = (tracks, activeTrackId) => {
        dom.playlistContainer.innerHTML = '';
        dom.trackCount.textContent = `${tracks.length} Song${tracks.length !== 1 ? 's' : ''}`;
        
        if(tracks.length === 0) {
            dom.playlistContainer.innerHTML = `<div class="empty-msg">No tracks matches selection constraint.</div>`;
            return;
        }

        const favorites = StorageController.getFavorites();

        tracks.forEach((track, i) => {
            const isActive = track.id === activeTrackId;
            const isFav = favorites.includes(track.id);
            const card = document.createElement('div');
            card.className = `track-card ${isActive ? 'active' : ''}`;
            card.setAttribute('data-id', track.id);
            card.setAttribute('data-index', i);

            card.innerHTML = `
                <div class="card-lead">
                    <span class="card-index">${i + 1}</span>
                    <img src="${track.image}" alt="" class="card-thumb">
                    <div class="card-details">
                        <h4>${track.title}</h4>
                        <p>${track.artist}</p>
                    </div>
                </div>
                <div class="card-meta">
                    <button class="card-fav-btn ${isFav ? 'active' : ''}" data-track-id="${track.id}">
                        <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                    </button>
                    <span class="card-duration">${track.duration}</span>
                </div>
            `;
            dom.playlistContainer.appendChild(card);
        });
    };

    const updateTrackMeta = (track, isPlaying) => {
        if(!track) return;
        dom.mainTitle.textContent = track.title;
        dom.mainArtist.textContent = track.artist;
        dom.mainArt.src = track.image;
        dom.dockThumb.src = track.image;
        dom.dockTitle.textContent = track.title;
        dom.dockArtist.textContent = track.artist;

        const favorites = StorageController.getFavorites();
        if(favorites.includes(track.id)) {
            dom.dockFavBtn.classList.add('active');
            dom.dockFavBtn.innerHTML = `<i class="fa-solid fa-heart"></i>`;
        } else {
            dom.dockFavBtn.classList.remove('active');
            dom.dockFavBtn.innerHTML = `<i class="fa-regular fa-heart"></i>`;
        }

        if(isPlaying) {
            dom.mainArt.classList.add('playing');
            dom.playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;
        } else {
            dom.mainArt.classList.remove('playing');
            dom.playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
        }
    };

    const updateProgress = (currentTime, duration) => {
        const pct = (currentTime / duration) * 100 || 0;
        dom.progressBar.style.width = `${pct}%`;
        dom.timeCurrent.textContent = formatTime(currentTime);
        dom.timeTotal.textContent = formatTime(duration);
    };

    const showToast = (message) => {
        const el = document.createElement('div');
        el.className = 'toast';
        el.textContent = message;
        dom.toastContainer.appendChild(el);
        setTimeout(() => el.remove(), 2800);
    };

    const updateControlsState = (shuffle, repeatMode) => {
        if(shuffle) dom.shuffleBtn.classList.add('active');
        else dom.shuffleBtn.classList.remove('active');

        dom.repeatBadge.style.display = 'none';
        dom.repeatBtn.classList.remove('active');

        if(repeatMode === 1) { // REPEAT ALL
            dom.repeatBtn.classList.add('active');
        } else if (repeatMode === 2) { // REPEAT ONE
            dom.repeatBtn.classList.add('active');
            dom.repeatBadge.style.display = 'block';
            dom.repeatBadge.textContent = '1';
        }
    };

    return { dom, renderPlaylist, updateTrackMeta, updateProgress, showToast, updateControlsState };
})();