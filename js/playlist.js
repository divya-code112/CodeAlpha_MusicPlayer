/**
 * Track Collection Array Schema Engine Repository Module
 */
const PlaylistModel = (() => {
    const trackRegistry = [
        {
            id: "track_1",
            title: "Electric Dreams",
            artist: "Anwar",
            album: "Cyber City Vibe",
            duration: "2:45",
            image: "assets/images/album1.png",
            audio: "assets/songs/song1.mp3"
        },
        {
            id: "track_2",
            title: "Midnight Drive",
            artist: "Kavinsky Lover",
            album: "Outrun Universe",
            duration: "3:12",
            image: "assets/images/album1.png",
            audio: "assets/songs/song2.mp3"
        },
        {
            id: "track_3",
            title: "Acoustic Sunsets",
            artist: "The Wanderer",
            album: "Backwoods Horizon",
            duration: "1:58",
            image: "assets/images/album4.png",
            audio: "assets/songs/song3.mp3"
        },
        {
            id: "track_4",
            title: "South Indian Songs",
            artist: "RahulBinkstar",
            album: "South_Indian",
            duration: "3:11",
            image: "assets/images/album5.png",
            audio: "assets/songs/song1.mp3"
        },
        {
            id: "track_5",
            title: "Jab Se Tumko Dekha",
            artist: "Martin",
            album: "Love",
            duration: "3:23",
            image: "assets/images/album2.png",
            audio: "assets/songs/song2.mp3"
        },
        {
            id: "track_6",
            title: "Teri Gallon Nasha",
            artist: "The RockStar",
            album: "ArtistBack",
            duration: "4:00",
            image: "assets/images/album3.png",
            audio: "assets/songs/song3.mp3"
        },
        {
            id: "track_7",
            title: "Alone",
            artist: "Alone_artist",
            album: "Alone",
            duration: "4:01",
            image: "assets/images/album4.png",
            audio: "assets/songs/song6.mp3"
        }

    ];

    const getAllTracks = () => trackRegistry;
    
    const getTrackById = (id) => trackRegistry.find(track => track.id === id);

    const queryTracks = (searchTerm) => {
        const term = searchTerm.toLowerCase().trim();
        if(!term) return trackRegistry;
        return trackRegistry.filter(t => 
            t.title.toLowerCase().includes(term) || 
            t.artist.toLowerCase().includes(term) || 
            t.album.toLowerCase().includes(term)
        );
    };

    return { getAllTracks, getTrackById, queryTracks };
})();