/**
 * ARVIN OMIDVAR - DATA CONFIGURATION
 * Edit this file to add/remove performances, videos, and photos.
 */

// Format: YYYY-MM-DD (automatically sorted into Upcoming or Past based on today's date)
const performances = [
    {
        date: "2026-11-27",
        event: "Toronto Youth Wind Orchestra November Concert",
        venue: "Meridian Arts Centre, Toronto, ON",
        role: "Trumpet"
    },
    {
        date: "2026-12-02",
        event: "GWW Winter Concert Night 2",
        venue: "New Roads Performing Arts Centre, Newmarket, ON",
        role: "Trumpet"
    },
    {
        date: "2026-12-01",
        event: "GWW Winter Concert Night 1",
        venue: "New Roads Performing Arts Centre, Newmarket, ON",
        role: "Trumpet"
    },
];

// YouTube Video IDs (the part after v= in a YouTube URL)
const videos = [
    { id: "zFm2pzB0TbY", title: "The Second Movement From Haydn's Trumpet Concerto" },
    { id: "Rs1Ba60voE8", title: "'La La Land', Played By Brassquake" },
    { id: "hFeYe3W4uUc", title: "'The 12 Days Of Christmas', Played By Brassquake" },
];

// Gallery Images (stored in assets/images/)
const gallery = [
    { src: "assets/images/fifths.jpg", alt: "Arvin performing with the Imperfect Fifths Brass Band" },
    { src: "assets/images/maze-photo.jpg", alt: "Maze ensemble photo" },
    { src: "assets/images/arvin-andrew.jpg", alt: "Arvin next to his friend Andrew" },
    { src: "assets/images/arvin-brian-sheldon.jpg", alt: "Arvin with his friend Brian after a performance with Robert Sheldon" },
];