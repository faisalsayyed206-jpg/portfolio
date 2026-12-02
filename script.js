const CASE_STUDIES = {
  envelope: {
    category: "Events & Packaging",
    title: "50th Anniversary — Luxury Die-Cut Envelope",
    image: "assets/envelope V1.png",
    summary:
      "Designed a bespoke emerald-green and gold-foil die-cut invitation envelope celebrating 50 remarkable years, complete with custom botanical line-art, '50' monogram, and exact fold/cut die-lines.",
    role: "Print & Packaging Designer",
    tools: "CorelDRAW, Adobe Illustrator",
    specs: "CMYK + Gold Foil Spot Layer, Custom Die-Line & Crease Marks",
    deliverables: "Die-Cut Envelope Master, Monogram, Print-Ready PDF"
  },
  superstays: {
    category: "Logo & Brand Identity",
    title: "Superstays — Hospitality Brand Identity",
    image: "assets/LOGO WITH BACKGROUND.png",
    summary:
      "Created a sleek, luxury hospitality brand identity for 'Superstays — Your Home Away From Home', pairing a minimalist gold-gradient bedroom icon with bold geometric typography.",
    role: "Brand & Logo Designer",
    tools: "CorelDRAW, Adobe Illustrator, Photoshop",
    specs: "Scalable Vector Master, Gold Gradient & Dark-Mode Lockup",
    deliverables: "Primary Logo, Icon Mark, Brand Tagline Lockup"
  },
  twister: {
    category: "Large-Format Print",
    title: "Spicy Potato Twister — 92×30 cm Food Banner",
    image: "assets/potato twister 92 x 30 cm copy.jpg",
    summary:
      "Produced a 92×30 cm commercial food counter banner featuring high-impact red/yellow typography, distressed splatter textures, and mouth-watering product photography compositing.",
    role: "Commercial Print Designer",
    tools: "Adobe Photoshop, CorelDRAW",
    specs: "92×30 cm CMYK Flex/Vinyl Print, 300 DPI",
    deliverables: "Counter Facade Banner, Food Composite, Print Master"
  },
  thumbnail: {
    category: "YouTube & Digital",
    title: "Why Did They Stop? — Documentary Thumbnail",
    image: "assets/THUMBNAIL.jpg",
    summary:
      "Designed a high-CTR YouTube documentary thumbnail showcasing a dramatic 12.2 KM subterranean cross-section, balancing cold Arctic storm tones with glowing geothermal magma.",
    role: "Visual & Thumbnail Designer",
    tools: "Adobe Photoshop, GenAI Workflows",
    specs: "1920×1080 sRGB High-Contrast Web Master",
    deliverables: "YouTube Thumbnail, Title Hierarchy, Visual Concept"
  },
  atomicdark: {
    category: "Brand & YouTube",
    title: "Atomic Dark — Channel Identity & Banner",
    image: "assets/atomic-dark-banner.jpg",
    summary:
      "Created the visual identity and channel banner for 'Atomic Dark — The Truth They Buried', featuring a custom neon atom-eye logo, dramatic crime-scene compositing, and glowing metallic typography.",
    role: "Brand & Digital Designer",
    tools: "Adobe Photoshop, Premiere Pro",
    specs: "2560×1440 YouTube Banner Safe-Zone & Transparent Logo Master",
    deliverables: "Channel Logo, YouTube Banner, Episode Visual System"
  },
  apparel: {
    category: "Apparel & Illustration",
    title: "Against The Fear — Streetwear Graphic & Mockup",
    image: "assets/against-the-fear-tee.png",
    summary:
      "Designed an original high-impact streetwear back-print illustration and distressed brush typography for 'Against The Fear', presented on an oversized black tee mockup.",
    role: "Illustrator & Apparel Designer",
    tools: "Adobe Illustrator, CorelDRAW, Photoshop",
    specs: "High-Res Transparent PNG & Vector Separation for Screen Print",
    deliverables: "Character Illustration, Typography, Apparel Mockup"
  },
  bhamlasocial: {
    category: "NGO & Social Campaign",
    title: "Bhamla Foundation — 1500 Hijri Social Campaign",
    image: "assets/social.jpg",
    summary:
      "Designed a community greeting campaign creative for Bhamla Foundation, blending Arabic calligraphy, 3D metallic gold numerals, architectural masking, and clean portrait integration.",
    role: "Graphic Designer",
    tools: "CorelDRAW, Adobe Photoshop",
    specs: "1:1 Square Social Media Master (RGB)",
    deliverables: "Social Campaign Post, 3D Gold Type, Portrait Composite"
  }
};

// Category filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");
const workCards = document.querySelectorAll(".work-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    workCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Case study modal
const modal = document.getElementById("caseModal");
const modalClose = document.getElementById("modalClose");

workCards.forEach((card) => {
  card.addEventListener("click", () => {
    const data = CASE_STUDIES[card.dataset.id];
    if (!data) return;

    const modalImg = document.getElementById("modalImg");
    modalImg.src = data.image;
    modalImg.alt = data.title;
    document.getElementById("modalCat").textContent = data.category;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalRole").textContent = data.role;
    document.getElementById("modalTools").textContent = data.tools;
    document.getElementById("modalSpecs").textContent = data.specs;
    document.getElementById("modalDeliverables").textContent = data.deliverables;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
});
