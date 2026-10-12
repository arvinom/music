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
    { src: "assets/images/gallery-1.jpg", alt: "Arvin performing solo at festival" },
    { src: "assets/images/gallery-2.jpg", alt: "Brassquake Quintet performance" },
    { src: "assets/images/gallery-3.jpg", alt: "Portrait with trumpet" }
];
