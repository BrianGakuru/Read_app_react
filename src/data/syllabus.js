// src/data/syllabus.js
export const syllabusData = [
  {
    id: "mod-1",
    title: "1. Introduction & Instruments",
    pdfPath: "/manuals/module-1-instruments-and-lines.pdf",
    slidesPath: "/manuals/module-1-instruments-and-lines.pptx",
    topics: [
      { id: "t1-1", name: "Drawing Instruments & Paper Sizes (A0-A4)", status: "completed" },
      { id: "t1-2", name: "Line Work Standards & Alphabet of Lines", status: "completed" },
      { id: "t1-3", name: "Lettering Types and Spacing Guidelines", status: "current" }
    ]
  },
  {
    id: "mod-2",
    title: "2. Geometric Constructions",
    pdfPath: "/manuals/module-2-geometric-constructions.pdf",
    slidesPath: "/manuals/module-2-geometric-constructions.pptx",
    topics: [
      { id: "t2-1", name: "Dividing Lines & Tangency Rules", status: "locked" },
      { id: "t2-2", name: "Construction of Polygons", status: "locked" },
      { id: "t2-3", name: "Conic Sections (Ellipse, Parabola, Hyperbola)", status: "locked" }
    ]
  },
  {
    id: "mod-3",
    title: "3. Scales",
    pdfPath: "/manuals/module-3-scales.pdf",
    slidesPath: "/manuals/module-3-scales.pptx",
    topics: [
      { id: "t3-1", name: "Full Size vs. Reduced vs. Enlarged Scales", status: "locked" },
      { id: "t3-2", name: "Representative Fractions (R.F.) Calculation", status: "locked" }
    ]
  },
  {
    id: "mod-4",
    title: "4. Theory of Projection",
    pdfPath: "/manuals/module-4-projection-theory.pdf",
    slidesPath: "/manuals/module-4-projection-theory.pptx",
    topics: [
      { id: "t4-1", name: "1st Angle vs. 3rd Angle Orthographic Projection", status: "locked" },
      { id: "t4-2", name: "Developing Isometric and Pictorial Views", status: "locked" }
    ]
  }
];