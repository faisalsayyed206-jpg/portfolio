const CASE_STUDIES = {
  bhamla: {
    category: "NGO & Event Campaigns",
    title: "Bhamla Foundation — Republic Day Event Poster",
    image: "assets/bhamla-republic-day.jpg",
    summary:
      "Designed the official Republic Day (26 Jan 2026) flag-hoisting invitation poster for Bhamla Foundation in Bandra (W), Mumbai, combining dignitary photo compositing, tricolour Gateway of India illustration, and clean print typography.",
    role: "Graphic Designer",
    tools: "CorelDRAW, Adobe Photoshop",
    specs: "CMYK Print Poster & Social Media Format",
    deliverables: "Event Invitation Poster, Dignitary Composite, Print-Ready PDF"
  },
  supermobile: {
    category: "Branding & Print",
    title: "Super Mobile Solution — Brand Identity & Visiting Card",
    image: "assets/super-mobile-card.jpg",
    summary:
      "Created a complete brand identity and double-sided visiting card for Super Mobile Solution, featuring a custom geometric 'S' monogram, dark-gold circuit board background, and scannable Instagram QR code.",
    role: "Brand & Print Designer",
    tools: "CorelDRAW, Adobe Photoshop",
    specs: "CMYK, 300 DPI, 3mm Bleed, Front & Back Print Layout",
    deliverables: "Custom Monogram Logo, Visiting Card, Standing Poster"
  },
  apparel: {
    category: "Illustration & Apparel",
    title: "Against The Fear — Streetwear Graphic & Mockup",
    image: "assets/against-the-fear-tee.png",
    summary:
      "Designed an original high-impact streetwear back-print illustration and distressed brush typography for 'Against The Fear', presented on an oversized black tee mockup.",
    role: "Illustrator & Apparel Designer",
    tools: "Adobe Illustrator, CorelDRAW, Photoshop",
    specs: "High-Res Transparent PNG & Vector Separation for Screen Print",
    deliverables: "Character Illustration, Typography, Apparel Mockup"
  },
  earthing: {
    category: "Photo Manipulation",
    title: "#EARTHING — 3D Grass & Floral Typography",
    image: "assets/earthing-typography.png",
    summary:
      "Crafted a custom #EARTHING typographic artwork for Bhamla Foundation's environmental awareness campaign, blending realistic grass textures, wildflowers, and dimensional shadows in Adobe Photoshop.",
    role: "Graphic & Photo Manipulation Artist",
    tools: "Adobe Photoshop",
    specs: "High-Resolution Transparent PNG & Print CMYK Master",
    deliverables: "Campaign Key Visual, Social & Banner Typography"
  },
  mudlamp: {
    category: "YouTube & Video",
    title: "Mudlamp Stories — Channel Branding & Storytelling",
    image: "assets/mudlamp-stories.png",
    summary:
      "Directed visual branding, storyboards, character sheets, thumbnails, and Premiere Pro / AI-assisted video production for narrative YouTube channels including Mudlamp Stories, Atomic Dark, and Masti Toons Kids.",
    role: "Visual Designer & Video Editor",
    tools: "Premiere Pro, Photoshop, ComfyUI / GenAI Workflows",
    specs: "1080p / 4K MP4 (16:9 & 9:16 Shorts), High-CTR Thumbnails",
    deliverables: "Channel Branding, Character Visuals, Storyboards, Edited Videos"
  },
  adiltea: {
    category: "FMCG & Menu Design",
    title: "Adil Tea — Brand & Illustrated Café Menu Assets",
    image: "assets/adil-tea-menu.png",
    summary:
      "Produced consistent illustrated food and chai menu assets (samosa, vada pav, bun maska, dhokla, cutting chai, mithai) for Adil Tea, combining Generative AI illustration with CorelDRAW layout precision.",
    role: "Brand & Menu Designer",
    tools: "CorelDRAW, Adobe Photoshop, GenAI Workflows",
    specs: "High-Res Transparent Cutouts & Print Menu Layout",
    deliverables: "Menu Illustrations, Product Cutouts, Café Promo Visuals"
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
