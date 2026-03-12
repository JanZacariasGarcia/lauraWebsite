import Navigation from "@/app/components/Navigation";
import Hero from "@/app/components/Hero";
import About from "@/app/components/About";
import ProjectSection from "@/app/components/ProjectSection";
import ExhibitingSection from "@/app/components/ExhibitingSection";
import Footer from "@/app/components/Footer";
import SectionDivider from "@/app/components/SectionDivider";
import type { GalleryImage } from "@/app/components/Gallery";

// ── Beached Assemblage ─────────────────────────────────────────────────────────
// Wire & thread cocoons 2024, slip-casted bowls 2024
const beachedAssemblageImages: GalleryImage[] = [
  {
    src: "/images/image_000_1200x1600.jpg",
    alt: "Wire & thread cocoon",
    dimensions: "Varied dimensions, 2024",
  },
  {
    src: "/images/image_001_1200x1600.jpg",
    alt: "Wire & thread cocoon detail",
    dimensions: "Varied dimensions, 2024",
    span: "wide",
  },
  {
    src: "/images/image_002_720x960.jpg",
    alt: "Slip-casted bowl",
    dimensions: "10cm × 12cm × 5cm, 2024",
  },
  {
    src: "/images/image_003_1200x1600.jpg",
    alt: "Slip-casted bowl — profile",
    dimensions: "25cm × 25cm, 2024",
  },
  {
    src: "/images/image_004_720x960.jpg",
    alt: "Slip-casted bowl — detail",
    dimensions: "13cm × 15cm, 2024",
  },
  {
    src: "/images/image_005_1134x1512.jpg",
    alt: "Beached assemblage — arrangement",
    dimensions: "25cm × 35cm, 2024",
    span: "wide",
  },
  {
    src: "/images/image_006_1588x2117.jpg",
    alt: "Wire cocoon — large",
    dimensions: "33cm × 28cm, 2024",
    span: "tall",
  },
  {
    src: "/images/image_007_1134x1512.jpg",
    alt: "Thread detail",
    dimensions: "Varied, 2024",
  },
  {
    src: "/images/image_008_908x1210.jpg",
    alt: "Assemblage grouping",
    dimensions: "Varied, 2024",
  },
  {
    src: "/images/image_009_1134x1512.jpg",
    alt: "Slip-cast bowl — overhead",
    dimensions: "10cm × 12cm × 5cm, 2024",
  },
  {
    src: "/images/image_010_1200x1600.jpg",
    alt: "Wire & thread — installed",
    dimensions: "Varied, 2024",
  },
];

// ── Mollusk ────────────────────────────────────────────────────────────────────
// Wheel-thrown vessels 2025–2026, fused glass tiles 2025
const molluskImages: GalleryImage[] = [
  {
    src: "/images/image_011_960x1280.jpg",
    alt: "Wheel-thrown vessel",
    dimensions: "14cm × 14cm, 2025",
  },
  {
    src: "/images/image_012_960x1280.jpg",
    alt: "Wheel-thrown vessel — pair",
    dimensions: "22cm × 22cm, 2025–2026",
    span: "wide",
  },
  {
    src: "/images/image_013_900x1600.jpg",
    alt: "Fused glass tile",
    dimensions: "20cm × 20cm, 2025",
    span: "tall",
  },
  {
    src: "/images/image_014_840x1120.jpg",
    alt: "Fused glass tile — detail",
    dimensions: "18cm × 18cm, 2025",
  },
  {
    src: "/images/image_015_960x1280.jpg",
    alt: "Vessel — rim detail",
    dimensions: "14cm × 14cm, 2025",
  },
  {
    src: "/images/image_016_1200x1600.jpg",
    alt: "Wheel-thrown vessel — 2026",
    dimensions: "22cm × 22cm, 2026",
  },
  {
    src: "/images/image_017_1200x1600.jpg",
    alt: "Vessel grouping",
    dimensions: "Varied, 2025–2026",
    span: "wide",
  },
  {
    src: "/images/image_018_1200x1600.jpg",
    alt: "Fused glass — light study",
    dimensions: "20cm × 20cm, 2025",
  },
  {
    src: "/images/image_019_1200x1600.jpg",
    alt: "Glass tile — illuminated",
    dimensions: "18cm × 18cm, 2025",
  },
  {
    src: "/images/image_020_960x1280.jpg",
    alt: "Vessel interior",
    dimensions: "14cm × 14cm, 2025",
  },
  {
    src: "/images/image_021_1200x1600.jpg",
    alt: "Wheel-thrown — glaze detail",
    dimensions: "22cm × 22cm, 2026",
  },
];

// ── Reflecting Through Rose-Coloured Glasses ──────────────────────────────────
// Fused glass tiles 2025, glass & ceramic combinations
const roseColouredImages: GalleryImage[] = [
  {
    src: "/images/image_022_1200x1600.jpg",
    alt: "Rose-tinted glass tile",
    dimensions: "20cm × 20cm, 2025",
    span: "wide",
  },
  {
    src: "/images/image_023_1200x1600.jpg",
    alt: "Fused glass — rose light",
    dimensions: "18cm × 18cm, 2025",
  },
  {
    src: "/images/image_024_1588x2117.jpg",
    alt: "Glass tile — large format",
    dimensions: "20cm × 20cm, 2025",
    span: "tall",
  },
  {
    src: "/images/image_025_1134x1512.jpg",
    alt: "Layered glass — rose detail",
    dimensions: "18cm × 18cm, 2025",
  },
  {
    src: "/images/image_026_1134x1512.jpg",
    alt: "Glass & ceramic — combined",
    dimensions: "Varied, 2025",
  },
  {
    src: "/images/image_027_960x1280.jpg",
    alt: "Through rose glass — close",
    dimensions: "12cm × 10cm, 2025",
  },
  {
    src: "/images/image_029_1200x1600.jpg",
    alt: "Rose fused glass — ambient",
    dimensions: "20cm × 20cm, 2025",
    span: "wide",
  },
  {
    src: "/images/image_030_720x960.jpg",
    alt: "Glass tile — edge detail",
    dimensions: "18cm × 18cm, 2025",
  },
  {
    src: "/images/image_031_1200x1600.jpg",
    alt: "Large glass piece",
    dimensions: "20cm × 20cm, 2025",
    span: "tall",
  },
  {
    src: "/images/image_032_960x1280.jpg",
    alt: "Rose glass — overhead",
    dimensions: "12cm × 10cm, 2025",
  },
  {
    src: "/images/image_033_960x1280.jpg",
    alt: "Glass — diffused light",
    dimensions: "20cm × 20cm, 2025",
  },
];

// ── Exhibiting 2025 ────────────────────────────────────────────────────────────
const exhibitingImages: GalleryImage[] = [
  {
    src: "/images/image_037_1200x1600.jpg",
    alt: "Exhibition view — installed works",
    dimensions: "Installation, 2025",
  },
  {
    src: "/images/image_038_1200x1600.jpg",
    alt: "Gallery installation",
    dimensions: "Installation, 2025",
  },
  {
    src: "/images/image_039_1200x1600.jpg",
    alt: "Exhibition detail",
    dimensions: "2025",
  },
  {
    src: "/images/image_040_1588x2117.jpg",
    alt: "Large-format gallery view",
    dimensions: "Installation, 2025",
  },
  {
    src: "/images/image_041_1200x1600.jpg",
    alt: "Works in situ",
    dimensions: "2025",
  },
];

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <About />

      <SectionDivider label="Material Familiarity" />

      <ProjectSection
        id="beached-assemblage"
        index={1}
        title="Beached Assemblage"
        subtitle="Material Familiarity"
        description={[
          "Beached Assemblage draws from the shoreline — the liminal space between sea and land where objects accumulate, erode and transform. Wire and thread are wound around forms inspired by shells, seed pods and organic debris discovered along the coast.",
          "The slip-casted bowls in this series reference the hollow interiors of molluscs and barnacles. Their surfaces carry the memory of the moulds that shaped them, just as a beach holds the impression of every wave that has passed over it.",
        ]}
        media="Wire, thread, ceramic (slip-cast)"
        years="2024"
        dimensions="10cm × 12cm × 5cm to 33cm × 28cm"
        images={beachedAssemblageImages}
        galleryVariant="masonry"
        headerImage="/images/image_006_1588x2117.jpg"
      />

      <SectionDivider />

      <ProjectSection
        id="mollusk"
        index={2}
        title="Mollusk"
        subtitle="Material Familiarity"
        description={[
          "Mollusk investigates the relationship between ceramic and glass — two materials transformed by heat, each carrying their own transparency and opacity. Wheel-thrown vessels are shaped with the intention of capturing the quiet geometry of a bivalve shell.",
          "Fused glass tiles sit alongside the ceramics, their layered colours reminiscent of the iridescent interiors of pearl oysters and abalone. Together the works explore how light behaves differently when mediated through material.",
        ]}
        media="Stoneware (wheel-thrown), fused glass"
        years="2025–2026"
        dimensions="14cm × 14cm & 20cm × 20cm"
        images={molluskImages}
        galleryVariant="featured"
        bgColor="bg-cream-dark"
        headerImage="/images/image_040_1588x2117.jpg"
      />

      <SectionDivider />

      <ProjectSection
        id="rose-coloured-glasses"
        index={3}
        title="Reflecting Through Rose-Coloured Glasses"
        subtitle="Material Familiarity"
        description={[
          "This series centres on a single question: what happens to our perception of the world when it is filtered through coloured glass? The fused glass tiles — layered in pinks, corals and amber — act as screens through which the familiar becomes unfamiliar.",
          "Placed in windows or held to light, each tile transforms the environment around it. The works invite the viewer to choose their filter — to consider how the materials we surround ourselves with shape what we are able to see.",
        ]}
        media="Fused glass"
        years="2025"
        dimensions="12cm × 10cm to 20cm × 20cm"
        images={roseColouredImages}
        galleryVariant="masonry"
        headerImage="/images/image_024_1588x2117.jpg"
      />

      <ExhibitingSection images={exhibitingImages} />

      <Footer />
    </main>
  );
}
