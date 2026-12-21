import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  DashedDivider,
  SectionHeader,
} from "@/components/marketing/section-header";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Store | QB Elite",
  description:
    "QB Elite jerseys, hoodies, hats, bags, and quarterback training resources.",
};

/**
 * /preview/store: products copied from qbelite.com/store on 2026-12-21.
 * Not connected to a cart yet, so each product opens its page on the
 * current qbelite.com store. Prices here are typed in by hand: update
 * them if they change there, or swap this list for a live product feed.
 */
const STORE = "https://qbelite.com/product";
const IMG = "https://qbelite.com/wp-content/uploads";

type Product = {
  name: string;
  /** Lowest price; `from` marks products whose price varies by option. */
  price: string;
  from?: boolean;
  slug: string;
  image: string;
};

type Category = { id: string; title: string; products: Product[] };

const CATEGORIES: Category[] = [
  {
    id: "apparel",
    title: "Apparel",
    products: [
      {
        name: "Garment-Dyed Hoodie",
        price: "$52.00",
        from: true,
        slug: "unisex-qb-elite-garment-dyed-hoodie",
        image:
          "unisex-garment-dyed-hooded-sweatshirt-i-comfort-colors-1567-true-navy-front-69733da69a666-600x600.jpg",
      },
      {
        name: "QB Elite Sports Jersey",
        price: "$22.00",
        from: true,
        slug: "unisex-qbelite-sports-jersey",
        image: "unisex-sports-jersey-black-front-69733bb712fe8-600x600.jpg",
      },
      {
        name: "Boxy Football Jersey",
        price: "$52.00",
        from: true,
        slug: "boxy-football-jersey",
        image:
          "all-over-print-boxy-football-jersey-white-front-697344c0639aa-600x600.jpg",
      },
      {
        name: "Premium Pique Polo",
        price: "$23.34",
        from: true,
        slug: "premium-pique-polo-shirt",
        image:
          "unisex-premium-pique-polo-shirt-black-front-69734015a7ddb-600x600.jpg",
      },
      {
        name: "Men's Fleece Shorts",
        price: "$33.74",
        from: true,
        slug: "mens-fleece-shorts",
        image: "mens-fleece-shorts-heather-grey-front-69734015c227d-600x600.jpg",
      },
    ],
  },
  {
    id: "hats",
    title: "Hats",
    products: [
      {
        name: "Dad Hat",
        price: "$19.50",
        slug: "dad-hat",
        image: "classic-dad-hat-black-front-697340158d290-600x600.jpg",
      },
      {
        name: "Trucker Cap",
        price: "$23.26",
        slug: "trucker-cap",
        image: "snapback-trucker-cap-black-front-6973401a282d1-600x600.jpg",
      },
      {
        name: "Organic Bucket Hat",
        price: "$26.98",
        slug: "organic-bucket-hat",
        image: "organic-bucket-hat-bio-white-front-69734015e5a0b-600x600.jpg",
      },
    ],
  },
  {
    id: "bags",
    title: "Bags",
    products: [
      {
        name: "Under Armour Backpack",
        price: "$79.50",
        slug: "under-armour-backpack",
        image: "under-armour-backpack-black-front-6973401a89a9b-600x600.jpg",
      },
      {
        name: "Gym Bag",
        price: "$66.29",
        slug: "all-over-print-gym-bag",
        image: "all-over-print-gym-bag-white-front-69734016be7d6-600x600.jpg",
      },
      {
        name: "Drawstring Bag",
        price: "$19.83",
        slug: "drawstring-bag",
        image:
          "all-over-print-drawstring-bag-white-front-697340160c075-600x600.jpg",
      },
    ],
  },
  {
    id: "extras",
    title: "Bottles & More",
    products: [
      {
        name: "Water Bottle",
        price: "$28.50",
        slug: "stainless-steel-water-bottle",
        image:
          "stainless-steel-water-bottle-white-17-oz-front-697348d0706d3-600x600.jpg",
      },
      {
        name: "Straw Lid Water Bottle",
        price: "$27.78",
        slug: "stainless-steel-water-bottle-with-a-straw-lid",
        image:
          "stainless-steel-water-bottle-with-a-straw-lid-white-32-oz-front-697340163dd5e-600x600.jpg",
      },
      {
        name: "Enamel Mug",
        price: "$16.15",
        slug: "enamel-mug",
        image: "enamel-mug-white-12-oz-right-6973e6e0d2aee-600x600.jpg",
      },
      {
        name: "Spiral Notebook",
        price: "$15.85",
        slug: "spiral-notebook",
        image: "spiral-notebook-dotted-front-69734016218be-600x600.jpg",
      },
    ],
  },
  {
    id: "training",
    title: "Training",
    products: [
      {
        name: "Film Review With Coach Smith",
        price: "$100.00",
        slug: "quarterback-film-review",
        image: "film_review-796201_orig-300x300.jpg",
      },
      {
        name: "Weight Room Tips: 6 Videos",
        price: "$24.99",
        slug: "weight-room-tips-and-warnings-for-quarterback-6-video-package-download",
        image: "video_download-s558576818775052810_p8_i1_w500-300x300.jpg",
      },
      {
        name: "Quarterback Drop Back eBook",
        price: "$19.95",
        slug: "how-to-execute-a-quarterback-drop-back",
        image: "ebook-featured_image-300x300.jpg",
      },
      {
        name: "Perfect Spiral eBook",
        price: "$19.95",
        slug: "how-to-throw-a-perfect-spiral-ebook",
        image: "product-ebook-perfect_spiral.jpg",
      },
    ],
  },
];

export default function StorePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-brand-navyDeep text-white">
      <Hero />
      <Shop />
      <VideosCta />
    </main>
  );
}

function Hero() {
  return (
    <section className="relative isolate flex min-h-[460px] w-full items-end overflow-hidden bg-brand-navy md:min-h-[520px]">
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 md:px-10 md:pb-20 md:pt-44">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-primary">
            QB Elite Store
          </span>
        </div>
        <h1 className="mt-6 font-display text-[64px] uppercase leading-[0.92] tracking-tight text-white md:text-[104px] lg:text-[128px]">
          Gear <span className="text-primary">Up.</span>
        </h1>
        <p className="mt-6 max-w-[560px] text-base leading-relaxed text-white/80 md:text-lg">
          Jerseys, hoodies, hats, and bags, plus film review and training
          resources for quarterbacks.
        </p>
      </div>
      <DashedDivider position="bottom" tone="light" />
    </section>
  );
}

function Shop() {
  return (
    <section className="relative bg-white px-5 py-20 text-foreground md:px-10 md:py-28">
      <div className="mx-auto w-full max-w-[1320px]">
        <SectionHeader
          surface="light"
          number="01"
          eyebrow="Shop"
          title={
            <>
              Rep <span className="text-primary">QB Elite.</span>
            </>
          }
        />

        <nav aria-label="Store categories" className="mt-10 flex flex-wrap gap-2.5">
          {CATEGORIES.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="inline-flex h-11 items-center border border-brand-navy/20 px-5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-brand-navy transition-colors hover:border-brand-navy hover:bg-brand-navy hover:text-white"
            >
              {c.title}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-20">
          {CATEGORIES.map((c) => (
            <div key={c.id} id={c.id} className="scroll-mt-28">
              <h3 className="border-b border-brand-navy/15 pb-4 font-display text-[34px] uppercase leading-none tracking-tight text-brand-navy md:text-[44px]">
                {c.title}
              </h3>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
                {c.products.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <a
      href={`${STORE}/${product.slug}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
    >
      <div className="relative aspect-square w-full overflow-hidden border border-brand-navy/12 bg-white transition-colors group-hover:border-primary/60">
        <Image
          src={`${IMG}/${product.image}`}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
          className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <h4 className="mt-4 text-[15px] font-bold leading-snug text-brand-navy md:text-base">
        {product.name}
      </h4>
      <p className="mt-1 text-[15px] text-foreground/75">
        {product.from && "From "}
        {product.price}
      </p>
      <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-primary">
        Shop
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </a>
  );
}

function VideosCta() {
  return (
    <section className="bg-brand-navyDeep px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-[40px] uppercase leading-[1.02] tracking-tight text-white md:text-[64px]">
            Looking For <span className="text-primary">Training Videos?</span>
          </h2>
          <p className="mt-4 max-w-[520px] text-base leading-relaxed text-white/75 md:text-lg">
            Mechanics and drills, mastering offenses, and dissecting defenses.
          </p>
        </div>
        <Link href="/preview/videos">
          <Button
            size="lg"
            className="h-14 rounded-none bg-primary px-8 text-[13px] font-extrabold uppercase tracking-[0.16em] text-white hover:bg-primary/90"
          >
            See The Videos
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
