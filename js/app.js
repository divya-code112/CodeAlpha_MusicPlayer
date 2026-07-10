/**
 * Primary Application Runtime Initialization Lifecycle Module Bootstrapper
 */
document.addEventListener('DOMContentLoaded', () => {
    let activeView = 'discover'; // Current running filter target view state scope tracking pointer

    const init = () => {
        applyStoredTheme();
        loadActiveViewDataset();
        console.log(
    UIController.dom.playBtn,
    UIController.dom.prevBtn,
    UIController.dom.nextBtn
);
        setupEventPipeline();
        
        // Graceful operational layout screen clearance fade out delay processing routine execution
        setTimeout(() => {
            UIController.dom.loadingScreen.classList.add('fade-out');
        }, 600);
    };

    const applyStoredTheme = () => {
        const theme = StorageController.getTheme();
        document.documentElement.setAttribute('data-theme', theme);
        UIController.dom.themeToggle.innerHTML = theme === 'dark' ? `<i class="fa-solid fa-moon"></i>` : `<i class="fa-solid fa-sun"></i>`;
    };

    const loadActiveViewDataset = () => {
        const masterTracks = PlaylistModel.getAllTracks();
        let targetTracks = [];

        if (activeView === 'discover') {
            targetTracks = masterTracks;
        } else if (activeView === 'favorites') {
            const favIds = StorageController.getFavorites();
            targetTracks = masterTracks.filter(t => favIds.includes(t.id));
        } else if (activeView === 'recent') {
            const recentIds = StorageController.getRecentlyPlayed();
            // Map items sequentially tracking order constraints correctly
            targetTracks = recentIds.map(id => PlaylistModel.getTrackById(id)).filter(Boolean);
        }

        PlaybackEngine.initializePlaylist(targetTracks);
        
        if (targetTracks.length > 0) {
            PlaybackEngine.loadTrack(0);
            syncUIState();
        } else {
            UIController.renderPlaylist([], null);
        }
    };

    const syncUIState = () => {
        const track = PlaybackEngine.getCurrentTrack();
        UIController.renderPlaylist(PlaybackEngine.getPlaylist(), track ? track.id : null);
        UIController.updateTrackMeta(track, PlaybackEngine.isPlaying());
        UIController.updateControlsState(PlaybackEngine.getShuffleState(), PlaybackEngine.getRepeatMode());
    };

    const setupEventPipeline = () => {
        // Core Audio Element Engine Event Wire Hooks
        PlaybackEngine.audio.addEventListener('timeupdate', () => {
            UIController.updateProgress(PlaybackEngine.audio.currentTime, PlaybackEngine.audio.duration);
        });

        PlaybackEngine.audio.addEventListener('ended', () => {
            PlaybackEngine.nextTrack();
            syncUIState();
        });

        // Controller Buttons Interactivity Layout Core Triggers
        UIController.dom.playBtn.addEventListener('click', () => {
            if (PlaybackEngine.isPlaying()) {
                PlaybackEngine.pause();
            } else {
                if(PlaybackEngine.getPlaylist().length > 0) PlaybackEngine.play();
            }
            syncUIState();
        });

        UIController.dom.nextBtn.addEventListener('click', () => { PlaybackEngine.nextTrack(); syncUIState(); });
        UIController.dom.prevBtn.addEventListener('click', () => { PlaybackEngine.prevTrack(); syncUIState(); });

        UIController.dom.shuffleBtn.addEventListener('click', () => {
            const state = PlaybackEngine.toggleShuffle();
            UIController.showToast(state ? "Shuffle Track Sequences Enabled" : "Shuffle Standard Mode Clear");
            syncUIState();
        });

        UIController.dom.repeatBtn.addEventListener('click', () => {
            const mode = PlaybackEngine.cycleRepeatMode();
            const msgs = ["Repeat Disabled", "Repeat All Active", "Loop Single Track Mode"];
            UIController.showToast(msgs[mode]);
            syncUIState();
        });

        // Playlist Item Execution Clicks Mapping Delegates Interception
        UIController.dom.playlistContainer.addEventListener('click', (e) => {
            const card = e.target.closest('.track-card');
            const favBtn = e.target.closest('.card-fav-btn');

            if (favBtn) {
                e.stopPropagation();
                const id = favBtn.getAttribute('data-track-id');
                const added = StorageController.toggleFavorite(id);
                UIController.showToast(added ? "Added into Favorites Store" : "Removed from Favorites List");
                if (activeView === 'favorites') loadActiveViewDataset();
                else syncUIState();
                return;
            }

            if (card) {
                const targetIdx = parseInt(card.getAttribute('data-index'), 10);
                PlaybackEngine.loadTrack(targetIdx);
                PlaybackEngine.play();
                syncUIState();
            }
        });

        // Search Engine Live Input Capture Pipeline Filter Hooks
        document.getElementById('search-input').addEventListener('input', (e) => {
            const results = PlaylistModel.queryTracks(e.target.value);
            PlaybackEngine.initializePlaylist(results);
            const activeTrack = PlaybackEngine.getCurrentTrack();
            UIController.renderPlaylist(results, activeTrack ? activeTrack.id : null);
        });

        // Bottom Dock Dynamic Synchronization Hooks
        UIController.dom.dockFavBtn.addEventListener('click', () => {
            const track = PlaybackEngine.getCurrentTrack();
            if(!track) return;
            const added = StorageController.toggleFavorite(track.id);
            UIController.showToast(added ? "Added into Favorites Store" : "Removed from Favorites List");
            syncUIState();
        });

        // Timeline Seek Navigation Calculation Logic Hooks
        UIController.dom.progressContainer.addEventListener('click', (e) => {
            const boundingWidth = UIController.dom.progressContainer.clientWidth;
            const absoluteClickX = e.offsetX;
            const calculatedPercentageRatio = absoluteClickX / boundingWidth;
            if(!isNaN(PlaybackEngine.audio.duration)) {
                PlaybackEngine.audio.currentTime = calculatedPercentageRatio * PlaybackEngine.audio.duration;
            }
        });

        // Audio Input Volume Modification System Triggers
        UIController.dom.volumeSlider.addEventListener('input', (e) => {
            PlaybackEngine.audio.volume = e.target.value;
            if(PlaybackEngine.audio.volume === 0) {
                UIController.dom.muteBtn.innerHTML = `<i class="fa-solid fa-volume-xmark"></i>`;
            } else {
                UIController.dom.muteBtn.innerHTML = `<i class="fa-solid fa-volume-high"></i>`;
            }
        });

        UIController.dom.muteBtn.addEventListener('click', () => {
            PlaybackEngine.audio.muted = !PlaybackEngine.audio.muted;
            UIController.dom.muteBtn.innerHTML = PlaybackEngine.audio.muted ? 
                `<i class="fa-solid fa-volume-xmark"></i>` : `<i class="fa-solid fa-volume-high"></i>`;
            UIController.showToast(PlaybackEngine.audio.muted ? "Audio Streams Muted" : "Sound Output Restored");
        });

        // Theme Custom Toggle Switchers Action Hook
        UIController.dom.themeToggle.addEventListener('click', () => {
            const activeTheme = document.documentElement.getAttribute('data-theme');
            const targetTheme = activeTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', targetTheme);
            StorageController.setTheme(targetTheme);
            applyStoredTheme();
            UIController.showToast(`Switched into ${targetTheme} environment interface`);
        });

        // Layout View Navigation Menu Target Binding Router Engine Simulation Loops
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
                btn.classList.add('active');
                activeView = btn.getAttribute('data-target');
                UIController.dom.viewTitle.textContent = btn.textContent.trim();
                loadActiveViewDataset();
            });
        });

        // Interactive Sleep Timer Integration Engine Hook
        UIController.dom.timerBtn.addEventListener('click', () => {
            const minutesString = prompt("Enter configuration execution limit cutoff window period delay counter boundary index range limit (in minutes):", "15");
            const parsedMinutes = parseInt(minutesString, 10);
            if (!isNaN(parsedMinutes) && parsedMinutes > 0) {
                UIController.showToast(`Sleep Countdown Timer Initialized: System shutdown sequence will execute in ${parsedMinutes} mins.`);
                setTimeout(() => {
                    PlaybackEngine.pause();
                    syncUIState();
                    UIController.showToast("Sleep timer complete. Track execution suspended safely.");
                }, parsedMinutes * 60 * 1000);
            }
        });

        // Universal Keyboard Hotkey Shortcut Triggers Interception Map Handler Router Engine
        window.addEventListener('keydown', (e) => {
            if (document.activeElement.tagName === 'INPUT') return; // Bypass intercept operations when typing in search bars
            
            switch(e.code) {
                case 'Space':
                    e.preventDefault();
                    UIController.dom.playBtn.click();
                    break;
                case 'ArrowLeft':
                    e.preventDefault();
                    UIController.dom.prevBtn.click();
                    break;
                case 'ArrowRight':
                    e.preventDefault();
                    UIController.dom.nextBtn.click();
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    const upVol = Math.min(PlaybackEngine.audio.volume + 0.1, 1);
                    PlaybackEngine.audio.volume = upVol;
                    UIController.dom.volumeSlider.value = upVol;
                    break;
                case 'ArrowDown':
                    e.preventDefault();
                    const downVol = Math.max(PlaybackEngine.audio.volume - 0.1, 0);
                    PlaybackEngine.audio.volume = downVol;
                    UIController.dom.volumeSlider.value = downVol;
                    break;
                case 'KeyM':
                    UIController.dom.muteBtn.click();
                    break;
                case 'KeyS':
                    UIController.dom.shuffleBtn.click();
                    break;
                case 'KeyR':
                    UIController.dom.repeatBtn.click();
                    break;
            }
        });
    };

    // Initialize application execution cycle context mappings safely
    init();
});