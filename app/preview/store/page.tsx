import { PhotoBackdrop } from "@/components/marketing/photo-backdrop";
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
    "QB Elite hoodies, t-shirts, hats, and backpacks.",
};

/**
 * /preview/store: gear from the QB Elite team store run by 1122 Apparel
 * (Greg), copied 2026-12-21. Each item opens its page there for color, size,
 * and checkout. Prices are typed in by hand: update them if that store
 * changes, or if a new season's store gets a new address.
 */
const TEAM_STORE = "https://qbestore2026.itemorder.com/shop";

type Product = {
  name: string;
  price: string;
  was?: string;
  colors: number;
  /** Product number in the team store. */
  id: string;
  /** File name in /public/store. */
  image: string;
};

type Category = { id: string; title: string; products: Product[] };

const CATEGORIES: Category[] = [
  {
    id: "hoodies",
    title: "Hoodies",
    products: [
      {
        name: "Charge Performance Hoodie, Navy",
        price: "$57",
        was: "$68",
        colors: 1,
        id: "59806898",
        image: "charge-hoodie-navy",
      },
      {
        name: "Charge Performance Hoodie, Red",
        price: "$57",
        was: "$68",
        colors: 1,
        id: "64001340",
        image: "charge-hoodie-red",
      },
      {
        name: "Charge Short Sleeve Hoodie",
        price: "$57",
        was: "$64",
        colors: 1,
        id: "59806878",
        image: "charge-short-sleeve-hoodie",
      },
      {
        name: "Perfect Tri Fleece Hoodie",
        price: "$40",
        was: "$49",
        colors: 5,
        id: "63959952",
        image: "perfect-tri-hoodie",
      },
      {
        name: "Essential Fleece Hoodie",
        price: "$40",
        was: "$45",
        colors: 7,
        id: "63927199",
        image: "fleece-hoodie",
      },
    ],
  },
  {
    id: "t-shirts",
    title: "T-Shirts",
    products: [
      {
        name: "Nike Legend Tee",
        price: "$36",
        was: "$48",
        colors: 10,
        id: "63915735",
        image: "nike-tee",
      },
      {
        name: "Hooded Tee, QBE Logo",
        price: "$40",
        was: "$47",
        colors: 2,
        id: "63960688",
        image: "hooded-tee-ball",
      },
      {
        name: "Hooded Tee, QB Elite Laces",
        price: "$40",
        was: "$47",
        colors: 2,
        id: "63960817",
        image: "hooded-tee-laces",
      },
      {
        name: "Performance Long Sleeve Tee",
        price: "$22",
        colors: 5,
        id: "59806899",
        image: "long-sleeve-tee",
      },
      {
        name: "Fine Jersey Tee",
        price: "$18",
        was: "$22",
        colors: 5,
        id: "63960132",
        image: "jersey-tee",
      },
    ],
  },
  {
    id: "headwear",
    title: "Headwear",
    products: [
      {
        name: "New Era Perforated Snapback",
        price: "$34",
        was: "$44",
        colors: 4,
        id: "63924682",
        image: "new-era-snapback",
      },
      {
        name: "Richardson Pro Twill Snapback",
        price: "$27",
        was: "$30",
        colors: 11,
        id: "63924734",
        image: "richardson-snapback",
      },
    ],
  },
  {
    id: "accessories",
    title: "Accessories",
    products: [
      {
        name: "Under Armour Hustle Backpack",
        price: "$80",
        was: "$92",
        colors: 4,
        id: "63927225",
        image: "ua-backpack",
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
      <PhotoBackdrop
        src="/photos/camp-field.webp"
        position="object-[75%_center] md:object-center"
        priority
      />
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-40 md:px-10 md:pb-20 md:pt-44">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-white">
            QB Elite Store
          </span>
        </div>
        <h1 className="mt-6 font-display text-[64px] uppercase leading-[0.92] tracking-tight text-white md:text-[104px] lg:text-[128px]">
          Gear <span className="text-primary">Up.</span>
        </h1>
        <p className="mt-6 max-w-[560px] text-base leading-relaxed text-white/80 md:text-lg">
          Hoodies, tees, hats, and backpacks to wear to training, to camp, and
          on game day.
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
                  <ProductCard key={p.id} product={p} />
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
      href={`${TEAM_STORE}/product/${product.id}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
    >
      <div className="relative aspect-square w-full overflow-hidden border border-brand-navy/12 bg-white transition-colors group-hover:border-primary/60">
        <Image
          src={`/store/${product.image}.webp`}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 33vw, 50vw"
          className="object-contain transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <h4 className="mt-4 text-[15px] font-bold leading-snug text-brand-navy md:text-base">
        {product.name}
      </h4>
      <p className="mt-1 text-[15px] font-semibold text-foreground/85">
        {product.price}
        {product.was && (
          <s className="ml-2 font-normal text-foreground/60">{product.was}</s>
        )}
      </p>
      {product.colors > 1 && (
        <p className="mt-1 text-[14px] text-foreground/70">
          {product.colors} colors
        </p>
      )}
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
