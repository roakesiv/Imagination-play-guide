// Chapter ranges use the PDF page numbers, including the contents on page 1.
const ninesiaVolumeChapters = {
  1: [
    ['Amor', 2, 11],
    ['Twinkle', 12, 21],
    ['Popstar', 22, 31],
    ['Bluebell', 32, 41],
    ['Dash', 42, 51],
    ['River Snow', 52, 61],
    ['Sara', 62, 71],
    ['Princess', 72, 81],
    ['Libre', 82, 91]
  ],
  2: [
    ['Archimedes', 2, 11],
    ['Nebula', 12, 21],
    ['Spot', 22, 31],
    ['Rene', 32, 41],
    ['Locke', 42, 51]
  ]
};

// Shared by the print shelf and Grove preparation, independent of the age picker.
window.WINTER_BOOK = {
  title: "My First Winter Book",
  file: "printables/my-first-winter-book-2026-27.pdf",
  cover: "printables/my-first-winter-book-2026-27.webp",
  ref: "Winter 2026–27 · 10 pages · 19.7 MB"
};

// Finished volumes that parents can download directly.
window.NINESIA_BOOKS = [
  {
    id: "ninesia-toddler-volume-1", title: "Ninesia Volume 1, Age 1 - 2",
    file: "printables/ninesia-toddler-volume-1.pdf", pages: 91, age: "Ages 1–2", downloadSize: "0.6 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Big shapes and simple pictures with nine Ninesia friends."
  },
  {
    id: "ninesia-toddler-volume-2", title: "Ninesia Volume 2, Age 1 - 2",
    file: "printables/ninesia-toddler-volume-2.pdf", pages: 51, age: "Ages 1–2", downloadSize: "0.3 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Big shapes and simple pictures with five Ninesia friends."
  },
  {
    id: "ninesia-daycare-volume-1", title: "Ninesia Volume 1, Age 2 - 3",
    file: "printables/ninesia-daycare-volume-1.pdf", pages: 91, age: "Ages 2–3", downloadSize: "1.6 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Nine friends, ten pages each. Point, play and make marks in this Daycare edition."
  },
  {
    id: "ninesia-daycare-volume-2", title: "Ninesia Volume 2, Age 2 - 3",
    file: "printables/ninesia-daycare-volume-2.pdf", pages: 51, age: "Ages 2–3", downloadSize: "0.8 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Five friends, ten pages each. Point, play and make marks in this Daycare edition."
  },
  {
    id: "ninesia-preschool-volume-1", title: "Ninesia Volume 1, Age 3 - 4",
    file: "printables/ninesia-preschool-volume-1.pdf", pages: 91, age: "Ages 3–4", downloadSize: "5.8 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Nine Ninesia friends with ten coloring, counting, matching and drawing pages each."
  },
  {
    id: "ninesia-preschool-volume-2", title: "Ninesia Volume 2, Age 3 - 4",
    file: "printables/ninesia-preschool-volume-2.pdf", pages: 51, age: "Ages 3–4", downloadSize: "2.8 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Five Ninesia friends with ten coloring, counting, matching and drawing pages each."
  },
  {
    id: "ninesia-tk-volume-1", title: "Ninesia Volume 1, Age 4 - 5",
    file: "printables/ninesia-tk-volume-1.pdf", pages: 91, age: "Ages 4–5", downloadSize: "6.0 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Count to five, find first letters and play with friends from Ninesia."
  },
  {
    id: "ninesia-tk-volume-2", title: "Ninesia Volume 2, Age 4 - 5",
    file: "printables/ninesia-tk-volume-2.pdf", pages: 51, age: "Ages 4–5", downloadSize: "3.1 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Count to five, find first letters and play with friends from Ninesia."
  },
  {
    id: "ninesia-kindergarten-volume-1", title: "Ninesia Volume 1, Age 5 - 6",
    file: "printables/ninesia-kindergarten-volume-1.pdf", pages: 91, age: "Ages 5–6", downloadSize: "6.8 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Color, count, match letters and solve picture puzzles with friends from Ninesia."
  },
  {
    id: "ninesia-kindergarten-volume-2", title: "Ninesia Volume 2, Age 5 - 6",
    file: "printables/ninesia-kindergarten-volume-2.pdf", pages: 51, age: "Ages 5–6", downloadSize: "2.9 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Color, count, match letters and solve picture puzzles with friends from Ninesia."
  },
  {
    id: "ninesia-first-grade-volume-1", title: "Ninesia Volume 1, Age 6 - 7",
    file: "printables/ninesia-first-grade-volume-1.pdf", pages: 91, age: "Ages 6–7", downloadSize: "5.8 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Read picture words, add and subtract, and play with friends from Ninesia."
  },
  {
    id: "ninesia-first-grade-volume-2", title: "Ninesia Volume 2, Age 6 - 7",
    file: "printables/ninesia-first-grade-volume-2.pdf", pages: 51, age: "Ages 6–7", downloadSize: "2.4 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Read picture words, add and subtract, and play with friends from Ninesia."
  },
  {
    id: "ninesia-second-grade-volume-1", title: "Ninesia Volume 1, Age 7 - 8",
    file: "printables/ninesia-second-grade-volume-1.pdf", pages: 91, age: "Ages 7–8", downloadSize: "4.5 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Read short stories, work with two-digit numbers, and read picture graphs."
  },
  {
    id: "ninesia-second-grade-volume-2", title: "Ninesia Volume 2, Age 7 - 8",
    file: "printables/ninesia-second-grade-volume-2.pdf", pages: 51, age: "Ages 7–8", downloadSize: "1.9 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Read short stories, work with two-digit numbers, and read picture graphs."
  },
  {
    id: "ninesia-third-grade-volume-1", title: "Ninesia Volume 1, Age 8 - 9",
    file: "printables/ninesia-third-grade-volume-1.pdf", pages: 91, age: "Ages 8–9", downloadSize: "2.3 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Read and explain, multiply and divide, explore fractions and write a scene."
  },
  {
    id: "ninesia-third-grade-volume-2", title: "Ninesia Volume 2, Age 8 - 9",
    file: "printables/ninesia-third-grade-volume-2.pdf", pages: 51, age: "Ages 8–9", downloadSize: "6.2 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Read and explain, multiply and divide, explore fractions and write a scene."
  },
  {
    id: "ninesia-fourth-grade-volume-1", title: "Ninesia Volume 1, Age 9 - 10",
    file: "printables/ninesia-fourth-grade-volume-1.pdf", pages: 91, age: "Ages 9–10", downloadSize: "6.1 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Solve multi-step problems, read a map grid, measure rectangles, and work with fractions."
  },
  {
    id: "ninesia-fourth-grade-volume-2", title: "Ninesia Volume 2, Age 9 - 10",
    file: "printables/ninesia-fourth-grade-volume-2.pdf", pages: 51, age: "Ages 9–10", downloadSize: "2.9 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Solve multi-step problems, read a map grid, measure rectangles, and work with fractions."
  },
  {
    id: "ninesia-fifth-grade-volume-1", title: "Ninesia Volume 1, Age 10 - 11",
    file: "printables/ninesia-fifth-grade-volume-1.pdf", pages: 91, age: "Ages 10–11", downloadSize: "6.1 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Compare accounts, solve with decimals and fractions, and measure box volumes."
  },
  {
    id: "ninesia-fifth-grade-volume-2", title: "Ninesia Volume 2, Age 10 - 11",
    file: "printables/ninesia-fifth-grade-volume-2.pdf", pages: 51, age: "Ages 10–11", downloadSize: "2.9 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Compare accounts, solve with decimals and fractions, and measure box volumes."
  },
  {
    id: "ninesia-sixth-grade-volume-1", title: "Ninesia Volume 1, Age 11 - 12",
    file: "printables/ninesia-sixth-grade-volume-1.pdf", pages: 91, age: "Ages 11–12", downloadSize: "6.1 MB",
    chapters: ninesiaVolumeChapters[1],
    description: "Explore ratios, equations, data, fraction division, and arguments using evidence."
  },
  {
    id: "ninesia-sixth-grade-volume-2", title: "Ninesia Volume 2, Age 11 - 12",
    file: "printables/ninesia-sixth-grade-volume-2.pdf", pages: 51, age: "Ages 11–12", downloadSize: "2.9 MB",
    chapters: ninesiaVolumeChapters[2],
    description: "Explore ratios, equations, data, fraction division, and arguments using evidence."
  }
];
