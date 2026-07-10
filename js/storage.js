/**
 * LocalStorage Core Engine State Management API Module Module Object
 */
const StorageController = (() => {
    const KEYS = {
        THEME: 'symphony_theme',
        FAVORITES: 'symphony_favs',
        RECENTS: 'symphony_recent'
    };

    const getTheme = () => localStorage.getItem(KEYS.THEME) || 'dark';
    const setTheme = (theme) => localStorage.setItem(KEYS.THEME, theme);

    const getFavorites = () => JSON.parse(localStorage.getItem(KEYS.FAVORITES)) || [];
    
    const toggleFavorite = (trackId) => {
        let favs = getFavorites();
        const index = favs.indexOf(trackId);
        if (index === -1) {
            favs.push(trackId);
        } else {
            favs.splice(index, 1);
        }
        localStorage.setItem(KEYS.FAVORITES, JSON.stringify(favs));
        return index === -1; // Returns true if added, false if removed
    };

    const getRecentlyPlayed = () => JSON.parse(localStorage.getItem(KEYS.RECENTS)) || [];

    const addRecentlyPlayed = (trackId) => {
        let recents = getRecentlyPlayed();
        recents = recents.filter(id => id !== trackId); // Remove duplicates
        recents.unshift(trackId); // Prepend to history stack
        if (recents.length > 20) recents.pop(); // Enforce history boundary constraints
        localStorage.setItem(KEYS.RECENTS, JSON.stringify(recents));
    };

    return { getTheme, setTheme, getFavorites, toggleFavorite, getRecentlyPlayed, addRecentlyPlayed };
})();