import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import CTASection from "@/components/CTASection";

const galleryPhotos = [
  {
    id: 1,
    category: "FIELDS",
    image: "/assets/2c31534d-dd21-4d1c-9cec-5447eb00062c.webp",
    alt: "Zero Residue Paddy Fields",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 2,
    category: "PRODUCTS",
    image: "/assets/2d0409d4-2122-4b70-9b43-7b523a1532e7.webp",
    alt: "Natural Crop Harvest",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 3,
    category: "FIELDS",
    image: "/assets/a125763c-6891-422d-91fc-9773a0c96162.webp",
    alt: "Lush Green Agricultural Rows",
    span: "md:col-span-1 md:row-span-2 h-[260px] md:h-full min-h-[260px]",
  },
  {
    id: 4,
    category: "FARMERS",
    image: "/assets/f781069e-8cb8-4649-8aee-60aae5126251.webp",
    alt: "Farmers Adopting Biopesticides",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 5,
    category: "CROPS",
    image: "/assets/769c747b-9089-4022-8419-d0c33bb11dcd.webp",
    alt: "Sustainable Wheat Cultivation",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 6,
    category: "PRODUCTS",
    image: "/assets/295e6eaa-544e-484d-8156-7afa1f8178b7.webp",
    alt: "Organic Soil Health",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 7,
    category: "SOIL",
    image: "/assets/8e5a215a-e019-4fc3-a2f6-3adff9fad4be.webp",
    alt: "Seedling Microbial Regeneration",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 8,
    category: "FARMERS",
    image: "/assets/0120f110-89a9-4280-81ba-dc981192c5db.webp",
    alt: "Farm Workers Health and Safety",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
  {
    id: 9,
    category: "FIELDS",
    image: "/assets/9a630eae-792a-4025-b784-bdb3d19727a6.webp",
    alt: "Healthy Crop Leaves",
    span: "md:col-span-1 h-[220px] sm:h-[240px]",
  },
];

const fieldVideos = [
  {
    id: 1,
    tag: "FIELD TRIAL",
    title: "Beauver Bio-Insecticide Field Trial",
    duration: "14:32 min",
    image: "/assets/36bdd50f-11ef-4fd4-b23c-d8c7846fab3b.webp",
  },
  {
    id: 2,
    tag: "FARMER STORY",
    title: "Lorem Singh — Haryana",
    duration: "08:15 min",
    image: "/assets/c6eff2fb-4f69-4fe9-a947-85f21e5bc645.webp",
  },
  {
    id: 3,
    tag: "TRAINING",
    title: "Dealer Training Programme",
    duration: "11:00 min",
    image: "/assets/beed8c8b-68c1-4240-9d66-6521d6ab2676.webp",
  },
];

export default function GalleryPage() {
  return (
    <main className="w-full bg-[#F7F5F0] overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative w-full h-[360px] sm:h-[460px] lg:h-[520px] flex items-end bg-[#0A1910] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/assets/00086ba3-375f-4410-82f8-cdb0dbf1e82a.webp"
            alt="Gallery Header Apple Branch"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] w-full px-5 sm:px-10 lg:px-[120px] pb-10 sm:pb-14">
          <h1 className="font-bebas text-5xl sm:text-7xl lg:text-[72px] text-white tracking-tight leading-none uppercase">
            OUR <span className="text-[#FFC000]">GALLERY</span>
          </h1>
        </div>
      </section>

      {/* 2. FIELD PHOTOS BENTO GRID (Clean Photos + Yellow Badges matching Figma Node 2856:1858) */}
      <section className="w-full py-14 sm:py-20 px-5 sm:px-10 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] tracking-wide leading-none mb-8 sm:mb-10 uppercase">
            FIELD <span className="text-[#70AD47]">PHOTOS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 auto-rows-auto">
            {galleryPhotos.map((item) => (
              <div
                key={item.id}
                className={`relative rounded-[14px] overflow-hidden border border-[#DCDFE3] shadow-sm group bg-white ${item.span}`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 z-10">
                  <span className="bg-[#FFC000] text-[#0F2318] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm font-sans">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FIELD VIDEOS (3-Col Row + Centered Explore All Pill matching Figma) */}
      <section className="w-full pb-16 sm:pb-24 px-5 sm:px-10 lg:px-[120px]">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-bebas text-3xl sm:text-5xl text-[#0F2318] tracking-wide leading-none mb-8 uppercase">
            FIELD <span className="text-[#70AD47]">VIDEOS</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {fieldVideos.map((vid) => (
              <div
                key={vid.id}
                className="relative h-[300px] sm:h-[360px] rounded-[16px] overflow-hidden shadow-md group"
              >
                <Image
                  src={vid.image}
                  alt={vid.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-3.5 left-3.5">
                  <span className="bg-[#0F2318]/85 text-[#FFC000] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full font-sans">
                    {vid.tag}
                  </span>
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-14 rounded-full bg-[#FFC000] text-[#0F2318] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 ml-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="font-bebas text-xl sm:text-2xl text-white leading-tight uppercase">
                    {vid.title}
                  </h3>
                  <span className="text-xs text-[#E8E0D0] font-sans">
                    {vid.duration}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 bg-[#0F2318] hover:bg-[#163A24] text-white text-sm sm:text-base font-medium px-10 py-3.5 rounded-full transition-colors shadow-md font-sans"
            >
              <span>Explore All</span>
              <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  );
}
