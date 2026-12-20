/**
 * ARVIN OMIDVAR - DATA CONFIGURATION
 * Edit this file to add/remove performances, videos, and photos.
 */

// Format: YYYY-MM-DD (automatically sorted into Upcoming or Past based on today's date)
const performances = [
    {
        date: "2026-11-15",
        event: "Toronto Youth Wind Orchestra Fall Concert",
        venue: "Toronto, ON",
        role: "Trumpet"
    },
    {
        date: "2026-12-10",
        event: "Maze Ensemble Winter Showcase",
        venue: "Aurora, ON",
        role: "Trumpet & Piano"
    },
    {
        date: "2026-05-20",
        event: "Ontario Band Association Provincial Band Festival",
        venue: "Toronto, ON",
        role: "Symphonic Band - Silver+ Award"
    },
    {
        date: "2026-04-12",
        event: "OBA Jazz Festival",
        venue: "Toronto, ON",
        role: "Jazz Doctors - Gold Award"
    },
    {
        date: "2025-05-15",
        event: "OBA Provincial Band Festival",
        venue: "Toronto, ON",
        role: "Concert Band - Gold Award"
    }
];

// YouTube Video IDs (the part after v= in a YouTube URL)
const videos = [
    { id: "Rs1Ba60voE8", title: "'La La Land', Played By Brassquake!" },
    { id: "hFeYe3W4uUc", title: "'The 12 Days Of Christmas', Played By Brassquake!" }
];

// Gallery Images (stored in assets/images/)
const gallery = [
    { src: "assets/images/fifths.jpg", alt: "Arvin performing with the Imperfect Fifths Brass Band" },
    { src: "assets/images/maze-photo.jpg", alt: "Maze ensemble photo" },
    { src: "assets/images/arvin-andrew.jpg", alt: "Arvin next to his friend Andrew" },
    { src: "assets/images/arvin-brian-sheldon.jpg", alt: "Arvin with his friend Brian after a performance with Robert Sheldon" }
];