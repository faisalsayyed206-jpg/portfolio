const CASE_STUDIES = {
  bhamla: {
    category: "NGO & Event Campaigns",
    title: "Bhamla Foundation — Event & Awareness Campaigns",
    summary:
      "Designed high-visibility public awareness and event creatives for Bhamla Foundation, including Republic Day (26 Jan), World Environment Day (Paryavaran Din), vector logo preparation, and celebrity/dignitary composite posters.",
    role: "Graphic Designer",
    tools: "CorelDRAW, Adobe Photoshop",
    specs: "CMYK Print Posters & RGB Social Media Formats",
    deliverables: "Event Posters, Vector Logo (.CDR), Dignitary Composites"
  },
  adiltea: {
    category: "Branding & Packaging",
    title: "Adil Tea — FMCG Packaging & Brand Visuals",
    summary:
      "Developed beverage brand visuals and packaging layouts for Adil Tea, combining clean CorelDRAW vector typography with high-resolution product cutouts and AI-assisted studio imagery.",
    role: "Brand & Packaging Designer",
    tools: "CorelDRAW, Adobe Photoshop, AI Imagery",
    specs: "CMYK Print Packaging, 300 DPI Layered Masters",
    deliverables: "Packaging Layout, Product Cutouts, Promo Graphics"
  },
  commercial: {
    category: "Branding & Print",
    title: "Commercial Stationery, Invoices & Retail Branding",
    summary:
      "Delivered commercial print and identity collaterals for multiple businesses including Decen Furnishing Mattresses, Tasbiya Attar, Lemongrass, Super Mobile Solution, Zam Zam Enterprises, and bespoke wedding cards.",
    role: "Graphic Designer",
    tools: "CorelDRAW, Adobe Illustrator, Photoshop",
    specs: "CMYK, 300 DPI, 3mm Bleed, Print-Ready PDF",
    deliverables: "Invoices, Visiting Cards, Logos, Wedding Invitations"
  },
  retouching: {
    category: "Photo & Retouching",
    title: "Event & Product Photo Retouching & Composites",
    summary:
      "Executed clean background extraction, tonal colour grading, lighting balance, and multi-subject poster compositing in Adobe Photoshop for print and digital campaigns.",
    role: "Graphic & Photo Editor",
    tools: "Adobe Photoshop",
    specs: "16-bit PSD Master, Print CMYK & Web sRGB",
    deliverables: "Retouched Portraits, Cutout Assets, Campaign Key Visuals"
  },
  youtube: {
    category: "YouTube & Video",
    title: "YouTube Channel Branding, Storyboards & Video Production",
    summary:
      "Directed visual branding, storyboards, thumbnails, and video editing across multiple narrative & kids channels including Mudlamp Stories, Atomic Dark / The Ajeeb File, Compound Daily, and Masti Toons Kids.",
    role: "Visual Designer & Video Editor",
    tools: "Premiere Pro, Photoshop, AI Video/Image Workflows",
    specs: "1080p / 4K MP4 (16:9 & 9:16 Shorts), High-CTR Thumbnails",
    deliverables: "Channel Branding, Thumbnails, Storyboards, Edited Episodes"
  },
  presentations: {
    category: "Corporate Communication",
    title: "Executive Pitch Decks & Business Documentation",
    summary:
      "Combined visual design with executive coordination at Associated Contek Mumbai Pvt. Ltd. to build structured PowerPoint presentations, Excel-backed reports, and clean corporate Word templates.",
    role: "Graphic Designer & Office Executive",
    tools: "MS PowerPoint, MS Excel, MS Word, CorelDRAW",
    specs: "16:9 Widescreen Deck & A4 Print PDF",
    deliverables: "Executive Pitch Decks, Branded Reports, Excel Trackers"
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
