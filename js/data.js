/**
 * ARVIN OMIDVAR - DATA CONFIGURATION
 * Edit this file to add/remove performances, videos, and photos.
 */

// Format: YYYY-MM-DD for accurate sorting
const performances = [
    {
        date: "2026-11-15",
        event: "Toronto Youth Wind Orchestra Fall Concert",
        venue: "Toronto, ON",
        role: "Trumpet",
        status: "upcoming" // 'upcoming' or 'past'
    },
    {
        date: "2026-12-10",
        event: "Maze Ensemble Winter Showcase",
        venue: "Aurora, ON",
        role: "Trumpet & Piano",
        status: "upcoming"
    },
    {
        date: "2026-05-20",
        event: "Ontario Band Association Provincial Band Festival",
        venue: "Toronto, ON",
        role: "Symphonic Band - Silver+ Award",
        status: "past"
    },
    {
        date: "2026-04-12",
        event: "OBA Jazz Festival",
        venue: "Toronto, ON",
        role: "Jazz Doctors - Gold Award",
        status: "past"
    },
    {
        date: "2025-05-15",
        event: "OBA Provincial Band Festival",
        venue: "Toronto, ON",
        role: "Concert Band - Gold Award",
        status: "past"
    }
];

// YouTube Video IDs (found in the URL after v=)
const videos = [
    { id: "dQw4w9WgXcQ", title: "Placeholder Video 1" }, // REPLACE ID
    { id: "dQw4w9WgXcQ", title: "Placeholder Video 2" }  // REPLACE ID
];

// Gallery Images (Place in /assets/images/)
const gallery = [
    { src: "assets/images/Fifths.jpg", alt: "Arvin performing with the Imperfect Fifths Brass Band" },
    { src: "assets/images/Maze Photo.jpg", alt: "Maze ensemble photo" },
    { src: "assets/images/Arvin & Andrew.jpg", alt: "Arvin next to his friend Andrew" }
];
