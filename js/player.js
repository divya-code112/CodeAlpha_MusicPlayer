/**
 * Core Native Audio Interface Playback Controller State Module
 */
const PlaybackEngine = (() => {
    const audio = document.getElementById('audio-engine');
    let currentPlaylist = [];
    let currentIndex = 0;
    
    const REPEAT_MODES = { NONE: 0, ALL: 1, ONE: 2 };
    let currentRepeatMode = REPEAT_MODES.NONE;
    let isShuffleOn = false;
    let preShuffleOrder = [];

    const initializePlaylist = (tracks) => {
        currentPlaylist = [...tracks];
    };

    const loadTrack = (index) => {
        if(index < 0 || index >= currentPlaylist.length) return;
        currentIndex = index;
        const track = currentPlaylist[currentIndex];
        audio.src = track.audio;
        audio.load();
        StorageController.addRecentlyPlayed(track.id);
    };

    const play = () => audio.play();
    const pause = () => audio.pause();
    const isPlaying = () => !audio.paused;

    const nextTrack = () => {
        if (currentRepeatMode === REPEAT_MODES.ONE) {
            audio.currentTime = 0;
            play();
            return;
        }
        let nextIdx = currentIndex + 1;
        if (nextIdx >= currentPlaylist.length) {
            nextIdx = (currentRepeatMode === REPEAT_MODES.ALL) ? 0 : currentPlaylist.length - 1;
            if (currentRepeatMode === REPEAT_MODES.NONE && currentIndex === currentPlaylist.length - 1) {
                pause();
                return;
            }
        }
        loadTrack(nextIdx);
        play();
    };

    const prevTrack = () => {
        let prevIdx = currentIndex - 1;
        if (prevIdx < 0) {
            prevIdx = (currentRepeatMode === REPEAT_MODES.ALL) ? currentPlaylist.length - 1 : 0;
        }
        loadTrack(prevIdx);
        play();
    };

    const toggleShuffle = () => {
        isShuffleOn = !isShuffleOn;
        if (isShuffleOn) {
            preShuffleOrder = [...currentPlaylist];
            const currentTrack = currentPlaylist[currentIndex];
            // Fisher-Yates array shuffling loop logic implementation
            for (let i = currentPlaylist.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [currentPlaylist[i], currentPlaylist[j]] = [currentPlaylist[j], currentPlaylist[i]];
            }
            // Reposition running index safely onto matching track reference entry point
            currentIndex = currentPlaylist.indexOf(currentTrack);
        } else {
            const currentTrack = currentPlaylist[currentIndex];
            currentPlaylist = [...preShuffleOrder];
            currentIndex = currentPlaylist.indexOf(currentTrack);
        }
        return isShuffleOn;
    };

    const cycleRepeatMode = () => {
        currentRepeatMode = (currentRepeatMode + 1) % 3;
        return currentRepeatMode;
    };

    return {
        audio,
        initializePlaylist,
        loadTrack,
        play,
        pause,
        isPlaying,
        nextTrack,
        prevTrack,
        toggleShuffle,
        cycleRepeatMode,
        getPlaylist: () => currentPlaylist,
        getCurrentIndex: () => currentIndex,
        getCurrentTrack: () => currentPlaylist[currentIndex],
        getShuffleState: () => isShuffleOn,
        getRepeatMode: () => currentRepeatMode,
        REPEAT_MODES
    };
})();