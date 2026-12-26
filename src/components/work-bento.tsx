import {
  fontAdvent,
  fontBricolage,
  fontInstrument,
  fontLilita,
  fontRaleway,
} from "@/components/case-study-fonts";
import { WorkReveal } from "@/components/work-reveal";
import {
  CASE_STUDIES,
  caseStudyHref,
  DEFAULT_TILE,
  type CaseStudy,
} from "@/data/case-studies";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Lays out every case study in CASE_STUDIES plus DATA.projects ("other work").
// On sm+ it's a 6-column grid: the first two case studies sit side by side,
// then other work next to the third, so the big tiles zigzag. With four or more,
// the third and fourth split evenly and later pairs run narrow then wide.

const ROW = 158;
const GAP = 12;
const MINI = 58 + 8;
const LABEL = 24;

// Grid rows needed to fit a given content height
const rowsFor = (height: number) => Math.ceil((height + GAP) / (ROW + GAP));

type Span = "wide" | "narrow" | "half" | "full";

const SPAN: Record<Span, string> = {
  wide: "sm:col-span-4",
  narrow: "sm:col-span-2",
  half: "sm:col-span-3",
  full: "sm:col-span-6",
};

const SIZES: Record<Span, string> = {
  wide: "(min-width: 640px) 480px, 100vw",
  narrow: "(min-width: 640px) 240px, 100vw",
  half: "(min-width: 640px) 360px, 100vw",
  full: "(min-width: 640px) 720px, 100vw",
};

// Row span comes from a CSS variable so it can follow the content
const rowSpan = "sm:[grid-row:span_var(--rows)]";
const rowsStyle = (rows: number) => ({ "--rows": rows }) as React.CSSProperties;

const tile =
  "group/tile relative flex min-w-0 flex-col overflow-hidden rounded-[22px] transition duration-300 ease-out hover:-translate-y-[3px] hover:-rotate-[0.6deg] hover:shadow-xl motion-reduce:transition-none motion-reduce:hover:transform-none";

const chip = "rounded-full px-2.5 py-1.5 text-[11.5px] font-medium leading-none";

function GoArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute right-3.5 top-3.5 z-10 grid size-8 place-items-center rounded-full text-white backdrop-blur transition duration-300 group-hover/tile:rotate-45 group-hover/tile:bg-portfolio-coral group-hover/tile:text-[#2d2a31]",
        className
      )}
    >
      <ArrowUpRight className="size-4" />
    </span>
  );
}

type TileProps = { study: CaseStudy; span: Span; rows: number };

// Cover image on top with nothing over it; a solid band holds the text
function PhotoTile({ study, span, rows }: TileProps) {
  const colors = study.tile ?? DEFAULT_TILE;
  return (
    <Link
      href={caseStudyHref(study.slug)}
      style={rowsStyle(rows)}
      className={cn(
        tile,
        "grid grid-rows-[170px_auto] sm:grid-rows-[minmax(0,1fr)_auto]",
        SPAN[span],
        rowSpan
      )}
    >
      <div className="relative min-h-0 overflow-hidden">
        <Image
          src={study.image}
          alt=""
          fill
          sizes={SIZES[span]}
          className="object-cover transition duration-500 group-hover/tile:scale-[1.04] motion-reduce:transition-none"
        />
      </div>
      <GoArrow className="bg-[#2d2a31]/35" />
      <div
        className="flex flex-col gap-1 px-4 pb-3.5 pt-3"
        style={{ backgroundColor: colors.band, color: colors.ink }}
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.06em] opacity-70">
          Case study · {study.dates}
        </span>
        {colors.font === "instrument" ? (
          <h3 className="font-[family-name:var(--font-instrument)] text-[32px] italic leading-none">
            {study.name}
          </h3>
        ) : colors.font === "advent" ? (
          <h3 className="font-[family-name:var(--font-advent)] text-[26px] font-semibold leading-tight">
            {study.name}
          </h3>
        ) : colors.font === "lilita" ? (
          <h3 className="font-[family-name:var(--font-lilita)] text-[26px] leading-tight">
            {study.name}
          </h3>
        ) : (
          <h3 className="font-heading text-[22px] font-bold leading-tight tracking-tight">
            {study.name}
          </h3>
        )}
        <p className="max-w-[46ch] text-[13px] leading-snug opacity-85">
          {study.tagline}
        </p>
        <div className="mt-0.5 flex flex-wrap gap-1.5">
          <span
            className={chip}
            style={{ backgroundColor: colors.roleChip.bg, color: colors.roleChip.ink }}
          >
            {study.role}
          </span>
          <span
            className={chip}
            style={{
              backgroundColor: colors.highlightChip.bg,
              color: colors.highlightChip.ink,
            }}
          >
            {study.highlight}
          </span>
        </div>
      </div>
    </Link>
  );
}

// Hand-built to echo the ATTUNE deck: brand blue, Raleway, tilted heatmap
function AttuneTile({ study, span, rows }: TileProps) {
  return (
    <Link
      href={caseStudyHref(study.slug)}
      style={rowsStyle(rows)}
      className={cn(
        tile,
        "min-h-[300px] justify-between bg-[#7ea8b8] p-4 sm:min-h-0",
        SPAN[span],
        rowSpan,
        fontRaleway.variable
      )}
    >
      <GoArrow className="bg-white/20" />
      <div className="relative z-10 font-[family-name:var(--font-raleway)] text-white [text-shadow:0_1px_2px_rgba(28,39,45,0.35)]">
        <h3 className="text-[26px] leading-none tracking-wide">ATTUNE,</h3>
        <p className="text-[15px] font-medium">the sixth sense</p>
      </div>
      <Image
        src="/case-studies/attune/heatmap.jpg"
        alt=""
        width={801}
        height={1472}
        sizes="(min-width: 640px) 130px, 40vw"
        className={cn(
          "absolute -bottom-[26%] -right-[8%] w-[42%] rotate-[10deg] rounded-[14px] shadow-[0_10px_24px_rgba(30,40,45,0.35)] transition duration-500 group-hover/tile:-translate-y-2 group-hover/tile:rotate-6 motion-reduce:transition-none",
          // Keep the heatmap about the same size whatever the tile's width
          span === "narrow" ? "sm:-right-[14%] sm:w-[62%]" : "sm:-right-[3%] sm:w-[38%]"
        )}
      />
      <div className="relative z-10 flex max-w-[52%] flex-col gap-1.5">
        <span className="text-[13px] font-semibold leading-snug text-[#1c272d]">
          {study.tagline}
        </span>
        <span className={cn(chip, "w-fit bg-white/70 text-[#1c272d]")}>
          {study.highlight}
        </span>
      </div>
    </Link>
  );
}

// The Blank Slate mark: two rings with the overlap filled in
function BlankSlateMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 66 40" aria-hidden className={className}>
      <defs>
        <clipPath id="bs-left">
          <circle cx="22" cy="20" r="15" />
        </clipPath>
      </defs>
      <circle cx="44" cy="20" r="15" fill="currentColor" clipPath="url(#bs-left)" />
      <circle cx="22" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="44" cy="20" r="15" fill="none" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}

// Dark take on the deck's lavender ombre, with one screen from each side of
// the marketplace leaning out of the corner
function BlankSlateTile({ study, span, rows }: TileProps) {
  return (
    <Link
      href={caseStudyHref(study.slug)}
      style={rowsStyle(rows)}
      className={cn(
        tile,
        "min-h-[300px] justify-between p-5 sm:min-h-0",
        "bg-[radial-gradient(ellipse_70%_90%_at_100%_100%,#7b80f3_0%,transparent_62%),radial-gradient(ellipse_55%_70%_at_80%_0%,#3f43c9_0%,transparent_65%),linear-gradient(140deg,#0e0e22,#1c1c48)]",
        SPAN[span],
        rowSpan
      )}
    >
      <GoArrow className="bg-white/15" />
      <div className="relative z-10 flex items-center gap-2 text-[#c9caff]">
        <BlankSlateMark className="h-5 w-auto" />
        <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-white/60">
          Case study · {study.dates}
        </span>
      </div>
      <div className="pointer-events-none absolute -bottom-[3%] -right-[6%] z-0 flex items-end gap-2.5 sm:-right-[3%]">
        <Image
          src="/case-studies/blank-slate/owner/swipe.jpg"
          alt=""
          width={402}
          height={874}
          sizes="140px"
          className="hidden w-[114px] -rotate-[8deg] rounded-[18px] shadow-[0_16px_36px_rgba(8,8,30,0.55)] transition duration-500 group-hover/tile:-translate-y-2 group-hover/tile:-rotate-[11deg] motion-reduce:transition-none sm:block"
        />
        <Image
          src="/case-studies/blank-slate/designer/live-draft.jpg"
          alt=""
          width={402}
          height={874}
          sizes="140px"
          className="mb-10 w-[106px] rotate-[7deg] rounded-[18px] shadow-[0_16px_36px_rgba(8,8,30,0.55)] transition duration-500 group-hover/tile:-translate-y-3 group-hover/tile:rotate-[10deg] motion-reduce:transition-none sm:w-[114px]"
        />
      </div>
      <div className="relative z-10 flex max-w-[60%] flex-col gap-2 sm:max-w-[48%]">
        <h3 className="font-[family-name:var(--font-bricolage)] text-[34px] font-extrabold leading-[0.95] tracking-[-0.03em] text-white">
          Blank <span className="text-[#c9caff]">Slate</span>
        </h3>
        <p className="text-[13px] leading-snug text-white/75">{study.tagline}</p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          <span className={cn(chip, "whitespace-nowrap bg-white/[0.12] text-white ring-1 ring-white/20")}>
            {study.role}
          </span>
          <span className={cn(chip, "whitespace-nowrap bg-[#c9caff] text-[#16162a]")}>
            {study.highlight}
          </span>
        </div>
      </div>
    </Link>
  );
}

// Case studies that need a one-off tile; everything else uses PhotoTile
const CUSTOM_TILES: Record<string, (props: TileProps) => React.ReactNode> = {
  attune: AttuneTile,
  "blank-slate": BlankSlateTile,
};

function CaseStudyTile(props: TileProps) {
  const Tile = CUSTOM_TILES[props.study.slug] ?? PhotoTile;
  return <Tile {...props} />;
}

function OtherWork({
  span,
  rows,
  className,
}: {
  span: Span;
  rows: number;
  className?: string;
}) {
  const full = span === "full";
  return (
    <div
      style={rowsStyle(rows)}
      className={cn(
        "order-last flex flex-col gap-2 sm:order-none",
        SPAN[span],
        rowSpan,
        className
      )}
    >
      <span className="pl-1 text-xs font-semibold text-muted-foreground">
        Other work
      </span>
      <div
        className={cn(
          "grid flex-1 gap-2",
          full ? "sm:grid-cols-3 sm:content-start" : "auto-rows-fr"
        )}
      >
        {DATA.projects.map((project) => (
          <Link
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex min-h-[58px] min-w-0 flex-col justify-center rounded-2xl border bg-portfolio-sage/70 py-2.5 pl-3 pr-9 transition duration-200 hover:translate-x-0.5 hover:border-portfolio-coral motion-reduce:transition-none dark:bg-card"
          >
            <span className="text-[13.5px] font-semibold">
              {project.title.split(":")[0]}
            </span>
            {"tagline" in project && project.tagline && (
              <span className="truncate text-[11.5px] text-muted-foreground">
                {project.tagline}
              </span>
            )}
            <ArrowUpRight className="absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-portfolio-coral" />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function WorkBento() {
  const [first, second, third, ...more] = CASE_STUDIES;
  const projectCount = DATA.projects.length;
  const [fourth, ...rest] = more;

  // With four or more case studies the first row is wide/narrow, the second
  // splits 50/50, and the rest pair up narrow/wide. An odd one out shares its row
  // with Other work instead of running full width; otherwise Other work is a
  // full-width strip below. With fewer, Other work sits beside the third case
  // study, or goes full width without one.
  const oddOneOut = rest.length % 2 === 1 && projectCount > 0;
  const otherFull = !third || (!!fourth && !oddOneOut);
  const otherRows = otherFull
    ? rowsFor(LABEL + Math.ceil(projectCount / 3) * MINI)
    : Math.max(2, rowsFor(LABEL + projectCount * MINI));

  return (
    <WorkReveal
      className={cn(
        "grid grid-cols-1 gap-3 sm:auto-rows-[158px] sm:grid-cols-6",
        fontInstrument.variable,
        fontBricolage.variable,
        fontLilita.variable,
        fontAdvent.variable
      )}
    >
      {first && (
        <CaseStudyTile study={first} span={second ? "wide" : "full"} rows={2} />
      )}
      {second && <CaseStudyTile study={second} span="narrow" rows={2} />}
      {fourth ? (
        <>
          <CaseStudyTile study={third} span="half" rows={2} />
          <CaseStudyTile study={fourth} span="half" rows={2} />
          {rest.map((study, i) => {
            const last = i === rest.length - 1 && rest.length % 2 === 1;
            return (
              <CaseStudyTile
                key={study.slug}
                study={study}
                span={
                  last
                    ? oddOneOut
                      ? "half"
                      : "full"
                    : i % 2 === 0
                      ? "narrow"
                      : "wide"
                }
                rows={last && oddOneOut ? otherRows : 2}
              />
            );
          })}
          {projectCount > 0 && (
            <OtherWork
              span={oddOneOut ? "half" : "full"}
              rows={otherRows}
            />
          )}
        </>
      ) : (
        <>
          {projectCount > 0 && (
            <OtherWork span={otherFull ? "full" : "narrow"} rows={otherRows} />
          )}
          {third && (
            <CaseStudyTile
              study={third}
              span={projectCount > 0 ? "wide" : "full"}
              rows={projectCount > 0 ? otherRows : 2}
            />
          )}
        </>
      )}
    </WorkReveal>
  );
}
