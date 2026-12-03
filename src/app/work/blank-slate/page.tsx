import {
  CaseStudyArticle,
  CaseStudyFooter,
  CaseStudyHeader,
  caseStudyMetadata,
  Figure,
  Prose,
  Section,
  SubHeading,
} from "@/components/case-study";
import { fontBricolage } from "@/components/case-study-fonts";
import { FigmaPhoneEmbed } from "@/components/figma-phone-embed";
import { getCaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";
import { RoleToggle } from "./role-toggle";

const study = getCaseStudy("blank-slate");

export const metadata = caseStudyMetadata(study);

const IMG = "/case-studies/blank-slate";

const FIGMA_FILE = "vHIGfpAnUepC43XXKuKSy7/Prototypes";

// Each side of the marketplace has its own prototype flow in the Figma file
const prototypeUrl = (node: string) =>
  `https://www.figma.com/proto/${FIGMA_FILE}?node-id=${node}&starting-point-node-id=${node.replace("-", "%3A")}&page-id=1%3A3&scaling=min-zoom&content-scaling=fixed`;

// Figma serves embeddable prototypes from embed.figma.com
const embedUrl = (node: string) =>
  `https://embed.figma.com/proto/${FIGMA_FILE}?node-id=${node}&starting-point-node-id=${node.replace("-", "%3A")}&page-id=1%3A3&scaling=scale-down&content-scaling=fixed&embed-host=share&hide-ui=1`;

// Panels keep the deck's light lavender in both themes, so text inside them
// uses fixed ink instead of the theme foreground
const INK = "text-[#16162a]";
const INK_SOFT = "text-[#16162a]/70";
const BRAND = "text-[#5b5fe9]";

function Panel({
  ombre,
  className,
  children,
}: {
  ombre?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl p-4",
        ombre
          ? "bg-[image:var(--cs-ombre)]"
          : "bg-[color:var(--cs-panel)]",
        className
      )}
    >
      {children}
    </div>
  );
}

// Chapter break in the deck's style: dark title on a lavender wash
function Chapter({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex h-32 flex-col justify-end rounded-2xl bg-[image:var(--cs-ombre-strong)] p-6 sm:h-40">
      <p className={cn("text-sm font-semibold", BRAND)}>{n}</p>
      <p className={cn("font-[family-name:var(--font-bricolage)] text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl", INK)}>
        {title}
      </p>
    </div>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[color:var(--cs-accent)]">
      {children}
    </p>
  );
}

const PROBLEMS = [
  {
    who: "Owners",
    text: "No time, budget or design know-how.",
    quote:
      "Beautiful work, just totally wrong for a bakery like mine.",
    by: "Bakery owner, after paying a deposit",
  },
  {
    who: "Designers",
    text: "No clear way to find real clients.",
    quote: "No idea where to even start looking.",
    by: "Student designer",
  },
  {
    who: "Both",
    text: "Trust, pricing and feedback all break down.",
    quote: "It just feels off.",
    by: "Feedback that took longer to decode than to fix",
  },
];

const PERSONAS = [
  {
    name: "Raphael Jones",
    tag: "35 · Head chef & owner",
    quote:
      "I find it hard to connect with freelance designers who stick to our brand identity.",
    goals: ["Market beyond word of mouth", "Stay on brand", "Small budget, fast turnaround"],
    pains: ["Doesn't know where to look", "No marketing budget", "Knows food, not design"],
  },
  {
    name: "Alex Matthews",
    tag: "20 · Student & freelance designer",
    quote:
      "I find it hard to find small businesses willing to work with a student.",
    goals: ["Land real clients", "Stretch her skills", "Get clear feedback"],
    pains: ["Few local leads", "Mostly student-org work", "Vague notes cost hours"],
  },
];

const OPPORTUNITIES = [
  {
    gap: "Free-text briefs can't capture a “handmade, not corporate” feel.",
    fix: "Guided brief",
    detail: "Style tags and reference images.",
  },
  {
    gap: "Owners guess a budget with nothing to compare it to.",
    fix: "Price estimator",
    detail: "A suggested range before the request.",
  },
  {
    gap: "Open comments take longer to decode than to fix.",
    fix: "Structured feedback",
    detail: "A category, a pin and a reason.",
  },
];

const CRAZY_8S: { theme: string; title: string; text: string; pick?: number; folded?: boolean }[] = [
  { theme: "Discovery", title: "Swipe to match", text: "Owners and designers swipe on each other. A mutual like is a match.", pick: 1 },
  { theme: "Discovery", title: "QR table tent", text: "A “Need a designer? Scan” card in the shop opens a listing." },
  { theme: "Brand fit", title: "Brand-fit score", text: "Compare vibe tags and budget with past work, as a percentage.", pick: 3 },
  { theme: "Brand fit", title: "AR design tester", text: "Preview a menu on your own table before printing." },
  { theme: "Feedback", title: "Speech-to-text feedback", text: "Tap the draft and talk. AI turns it into a pinned note.", pick: 2 },
  { theme: "Feedback", title: "Order-ticket feedback", text: "Pick a category, add a reason, send a task.", folded: true },
  { theme: "Progress", title: "Milestone bar", text: "Sketching, Color, Polishing, Ready.", folded: true },
  { theme: "Progress", title: "Live canvas & cost timer", text: "Watch the draft with a running cost beside it." },
];

const STORYBOARD = [
  "Raphael preps for opening day, worried nobody will show up.",
  "Between prep, he downloads Blank Slate.",
  "He fills in a brand recipe for an Instagram refresh.",
  "Alex, a third-year at Georgia Tech, can't find freelance work.",
  "She downloads Blank Slate too.",
  "She builds a profile around her food and social work.",
  "Raphael passes on poor fits, then swipes right on Alex.",
  "Alex sees Raphael's project and swipes right.",
];

type Screen = { src: string; alt: string; label: string; w?: number; h?: number };
type Flow = { title: string; text: string; screens: Screen[] };

const OWNER_FLOWS: Flow[] = [
  {
    title: "Find the right designer",
    text: "A brand recipe sets the brief. Every like lands on a ranked matches page, so a left swipe is never final, and each profile explains its fit score.",
    screens: [
      { src: "owner/new-project.jpg", alt: "New project form with project type, brand vibe, reference images and a budget range", label: "Brand recipe" },
      { src: "owner/swipe.jpg", alt: "Swipe card for a designer with school, work and portfolio", label: "Swipe" },
      { src: "owner/matches.jpg", alt: "Ranked matches with overall fit and style and budget bars", label: "Matches" },
      { src: "owner/match-profile.jpg", alt: "Designer profile with brand fit broken down by style, project type and budget", label: "Fit breakdown" },
    ],
  },
  {
    title: "See the price, then send",
    text: "A suggested range and timeline come before an itemized estimate. Payment is held until the owner approves.",
    screens: [
      { src: "owner/budget.jpg", alt: "Budget and scope with a suggested range, timeline and scope chips", label: "Budget & scope" },
      { src: "owner/review.jpg", alt: "Review request with a $75 cost breakdown and protected payment", label: "Review" },
      { src: "owner/sent.jpg", alt: "Request sent confirmation", label: "Sent", w: 307, h: 338 },
      { src: "owner/accepted.jpg", alt: "Request accepted with a button to start chatting", label: "Accepted", w: 307, h: 338 },
    ],
  },
  {
    title: "Give feedback in seconds",
    text: "Drafts arrive in chat. The owner records a voice note, then sharpens it into a ticket: what kind of change, and why.",
    screens: [
      { src: "owner/chat.jpg", alt: "Chat where the designer shares an updated menu", label: "Chat", h: 880 },
      { src: "owner/draft.jpg", alt: "Draft preview with hours logged, budget used and design stages", label: "Draft" },
      { src: "owner/audio.jpg", alt: "Audio feedback recorder with a waveform", label: "Voice note", w: 354, h: 434 },
      { src: "owner/ticket.jpg", alt: "Feedback ticket with change type and reason chips", label: "Ticket" },
    ],
  },
];

const DESIGNER_FLOWS: Flow[] = [
  {
    title: "Find a project that fits",
    text: "Designers swipe on projects, not people, and see each business's brand recipe, fit and estimated price before requesting.",
    screens: [
      { src: "designer/home.jpg", alt: "Designer home with today's activity and ongoing projects", label: "Home" },
      { src: "designer/swipe.jpg", alt: "Swipe card for a menu redesign project from Unique Eatery", label: "Swipe" },
      { src: "designer/matches.jpg", alt: "Matched businesses ranked by fit", label: "Matches" },
      { src: "designer/match-detail.jpg", alt: "Business match with its brand recipe, fit breakdown and estimated price", label: "Brand recipe" },
    ],
  },
  {
    title: "Agree on scope",
    text: "The designer reviews the same cost breakdown the owner sees, so both sides start from one agreed scope.",
    screens: [
      { src: "designer/review.jpg", alt: "Designer's review of the cost breakdown before beginning the project", label: "Review" },
      { src: "designer/accepted.jpg", alt: "Accepted confirmation with a button to review project details", label: "Accepted", w: 307, h: 338 },
      { src: "designer/chat.jpg", alt: "First chat message from the owner", label: "Chat" },
      { src: "designer/insert-draft.jpg", alt: "Insert draft dialog with a draft name and an uploaded menu", label: "Upload draft", w: 307, h: 533 },
    ],
  },
  {
    title: "Work through feedback",
    text: "Pins land on the exact spot, and each becomes a ticket. If a note is unclear, the designer asks right on the ticket.",
    screens: [
      { src: "designer/live-draft.jpg", alt: "Menu draft with two numbered feedback pins", label: "Pinned draft" },
      { src: "designer/tickets.jpg", alt: "Feedback tickets marked open or resolved", label: "Tickets" },
      { src: "designer/ask.jpg", alt: "Ask a clarifying question dialog over the tickets", label: "Ask a question" },
    ],
  },
];

const TESTING = [
  {
    area: "Trust & matching",
    worked: "Swiping made discovery simple.",
    wanted: "Portfolio previews and clearer match scores.",
    revision: "Portfolio previews, reviews and a fit breakdown.",
  },
  {
    area: "Pricing",
    worked: "Seeing the price up front helped people decide.",
    wanted: "Clear deadlines and extra revision costs.",
    revision: "A timeline and clearer revision policies.",
  },
  {
    area: "Feedback",
    worked: "Pins and tickets made revisions easy to track.",
    wanted: "Clearer interactions and better communication.",
    revision: "Pin instructions, ticket replies and notifications.",
  },
];

function Screen({ src, alt, label, w = 402, h = 874 }: Screen) {
  const popup = w < 400;
  return (
    <figure className="flex flex-col items-center justify-center gap-2">
      <Figure
        src={`${IMG}/${src}`}
        alt={alt}
        width={w}
        height={h}
        sizes="(min-width: 640px) 170px, 45vw"
        imageClassName={cn(
          "border border-[color:var(--cs-line)] shadow-[0_8px_24px_rgba(91,95,233,0.12)]",
          popup ? "rounded-xl" : "rounded-[1.6rem]"
        )}
      />
      <figcaption className={cn("text-xs font-medium", INK_SOFT)}>{label}</figcaption>
    </figure>
  );
}

function Flows({
  flows,
  note,
  node,
}: {
  flows: Flow[];
  note: string;
  node: string;
}) {
  return (
    <div className="flex flex-col gap-10">
      <p className="text-center text-sm text-muted-foreground">{note}</p>
      {flows.map((flow) => (
        <div key={flow.title} className="space-y-3">
          <SubHeading>{flow.title}</SubHeading>
          <Prose>
            <p>{flow.text}</p>
          </Prose>
          <Panel ombre className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
            {flow.screens.map((s) => (
              <Screen key={s.src} {...s} />
            ))}
          </Panel>
        </div>
      ))}
      <div className="space-y-3">
        <SubHeading>Try it</SubHeading>
        <div className="mx-auto w-full max-w-[380px] rounded-[2rem] bg-[image:var(--cs-ombre-strong)] p-2.5">
          <FigmaPhoneEmbed
            src={embedUrl(node)}
            title="Blank Slate interactive prototype"
            className="rounded-[1.5rem] bg-white"
          />
        </div>
        <p className="text-center text-sm text-muted-foreground">
          <a
            href={prototypeUrl(node)}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Open in Figma
          </a>
        </p>
      </div>
    </div>
  );
}

export default function BlankSlatePage() {
  return (
    <CaseStudyArticle theme={cn("cs-blank-slate", fontBricolage.variable)}>
      <CaseStudyHeader
        study={study}
        hero={
          <Figure
            src={`${IMG}/cover.jpg`}
            alt="Blank Slate title slide: two illustrated designers working at a large drawing tablet"
            width={1400}
            height={788}
            imageClassName="rounded-2xl"
            priority
          />
        }
        meta={[
          { label: "Role", value: study.role },
          { label: "Course", value: "CS 3751, Georgia Tech" },
          { label: "Timeline", value: study.dates },
          { label: "Methods", value: "Interviews, surveys, HTA, usability testing" },
        ]}
      />

      <Chapter n="01" title="Research" />

      <Section title="The problem">
        <Prose>
          <p>
            Small food businesses constantly need menus, shelf tags and social
            posts, but rarely have the time, budget or skills to make them
            well. Student designers want exactly that kind of real-world work,
            and can&apos;t find it. The two groups need each other and have no
            good way to meet.
          </p>
          <p>
            To understand why, the research drew on{" "}
            <strong>6 interviews</strong> (3 owners and 3 student designers at
            Georgia Tech) and <strong>10 surveys</strong>. Three problems kept
            coming up.
          </p>
        </Prose>
        <div className="grid gap-4 sm:grid-cols-3">
          {PROBLEMS.map((p) => (
            <Panel key={p.who} ombre className="flex flex-col gap-2 p-5">
              <p className={cn("text-xs font-semibold uppercase tracking-[0.12em]", BRAND)}>
                {p.who}
              </p>
              <p className={cn("text-sm font-semibold leading-6", INK)}>{p.text}</p>
              <blockquote className="mt-auto pt-2">
                <p className={cn("text-sm italic leading-6", INK)}>&ldquo;{p.quote}&rdquo;</p>
                <p className={cn("mt-1 text-xs", INK_SOFT)}>{p.by}</p>
              </blockquote>
            </Panel>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          56% of small businesses have an hour or less a day for marketing, and
          73% lack confidence in their strategy (Constant Contact, 2024).
        </p>
      </Section>

      <Section title="Who I designed for">
        <Prose>
          <p>
            I led the personas. I affinity mapped each group&apos;s interviews
            separately, then grounded every goal and pain point in a real
            quote so the personas stayed specific instead of generic.
          </p>
        </Prose>
        <div className="grid gap-4 sm:grid-cols-2">
          {PERSONAS.map((p) => (
            <Panel key={p.name} className="flex flex-col gap-4 p-5">
              <div>
                <p className={cn("text-lg font-bold", INK)}>{p.name}</p>
                <p className={cn("text-xs", INK_SOFT)}>{p.tag}</p>
              </div>
              <p className={cn("text-sm italic leading-6", INK)}>&ldquo;{p.quote}&rdquo;</p>
              <div className="grid grid-cols-2 gap-4 text-sm leading-6">
                {[
                  ["Goals", p.goals],
                  ["Pain points", p.pains],
                ].map(([label, items]) => (
                  <div key={label as string}>
                    <p className={cn("mb-1 font-semibold", INK)}>{label}</p>
                    <ul className={cn("list-disc space-y-1 pl-4", INK_SOFT)}>
                      {(items as string[]).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="Task analysis">
        <Prose>
          <p>
            For each persona, I took the goal that came up most in interviews
            and broke it into a hierarchical task analysis. Walking through
            every step showed exactly where today&apos;s process breaks, and
            each break became a design requirement.
          </p>
        </Prose>
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              kicker: "Owner",
              goal: "Get a project done with transparent pricing",
              src: "hta-owner.jpg",
              h: 1348,
              alt: "Owner task analysis: define needs, browse designers, collaborate, approve",
            },
            {
              kicker: "Designer",
              goal: "Find a client and get actionable feedback",
              src: "hta-designer.jpg",
              h: 1388,
              alt: "Designer task analysis: create a profile, find listings, confirm scope, incorporate feedback",
            },
          ].map((hta) => (
            <div key={hta.kicker} className="space-y-2">
              <Kicker>{hta.kicker}</Kicker>
              <SubHeading>{hta.goal}</SubHeading>
              <Panel className="bg-white p-2 ring-1 ring-[color:var(--cs-line)]">
                <Figure
                  src={`${IMG}/${hta.src}`}
                  alt={hta.alt}
                  width={1316}
                  height={hta.h}
                  sizes="(min-width: 640px) 340px, 100vw"
                />
              </Panel>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {OPPORTUNITIES.map((o, i) => (
            <div
              key={o.fix}
              className="grid gap-2 rounded-2xl border border-[color:var(--cs-line)] p-4 dark:border-border sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4"
            >
              <p className="text-sm leading-6 text-foreground/80">
                <span className="mr-2 font-semibold text-[color:var(--cs-accent)]">
                  0{i + 1}
                </span>
                {o.gap}
              </p>
              <span aria-hidden className="hidden text-[color:var(--cs-accent)] sm:block">
                →
              </span>
              <p className="text-sm leading-6">
                <strong>{o.fix}:</strong>{" "}
                <span className="text-foreground/80">{o.detail}</span>
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Chapter n="02" title="Ideation" />

      <Section title="Crazy 8s">
        <Prose>
          <p>
            With the gaps mapped, I sketched fast and sorted the ideas into
            four themes: discovery, brand fit, feedback and progress. These are
            the eight that made the cut.
          </p>
        </Prose>
        <Panel ombre className="grid grid-cols-2 gap-2 p-2 sm:grid-cols-4">
          {CRAZY_8S.map((idea, i) => (
            <div
              key={idea.title}
              className={cn(
                "flex flex-col gap-1.5 rounded-xl bg-white/90 p-3",
                idea.pick && "ring-2 ring-[#5b5fe9]"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-[#16162a]/50">
                  {i + 1} · {idea.theme}
                </span>
                {idea.pick && (
                  <span className="rounded-full bg-[#5b5fe9] px-2 py-0.5 text-[10px] font-semibold text-white">
                    #{idea.pick}
                  </span>
                )}
              </div>
              <p className={cn("text-sm font-semibold leading-snug", INK)}>{idea.title}</p>
              <p className="text-xs leading-5 text-[#16162a]/70">{idea.text}</p>
              {idea.folded && (
                <p className={cn("mt-auto pt-1 text-[11px] font-medium", BRAND)}>
                  Folded into the final design
                </p>
              )}
            </div>
          ))}
        </Panel>
        <Prose>
          <p>
            I ranked each idea against three goals: transparent pricing,
            real-time visibility and actionable feedback.{" "}
            <strong>Swipe matching</strong> came first because it fixes the
            root problem of the two sides never meeting.{" "}
            <strong>Voice feedback</strong> came second. It keeps a project
            moving but doesn&apos;t help anyone meet. <strong>Brand-fit
            scoring</strong> came third, since fit is subjective and hard to
            put a number on.
          </p>
          <p>
            Rather than pick one, I combined all three: swipe to match, check
            brand fit before committing, then give feedback by voice. The
            order-ticket categories and milestone bar came along as supporting
            features.
          </p>
        </Prose>
        <div className="space-y-3">
          <SubHeading>Paths we didn&apos;t take</SubHeading>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: "AR/VR design tester",
                text: "Seeing a menu on your own counter is useful, but most small businesses and students don't own AR/VR hardware. It would shut out the very people we were designing for.",
              },
              {
                title: "Live canvas with a cost timer",
                text: "It catches a wrong turn early, but puts the designer under a microscope. The milestone bar shows progress without anyone hovering.",
              },
            ].map((path) => (
              <div
                key={path.title}
                className="space-y-1.5 rounded-2xl border border-[color:var(--cs-line)] p-4 dark:border-border"
              >
                <p className="text-sm font-semibold">{path.title}</p>
                <p className="text-sm leading-6 text-foreground/80">{path.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Low fidelity">
        <Prose>
          <p>
            The first sketches were on paper: nine screens across the three
            core tasks. They were then redrawn as clean wireframes, so the
            details were easier to discuss and test against the task analysis.
          </p>
        </Prose>
        <Panel className="bg-white p-3 ring-1 ring-[color:var(--cs-line)]">
          <Figure
            src={`${IMG}/sketches.jpg`}
            alt="Eight hand-drawn phone screen sketches in a row, from new project to new feedback"
            width={2000}
            height={462}
            caption="Paper sketches, in task order"
          />
        </Panel>
        <div className="flex flex-col gap-6">
          {[
            {
              title: "Get matched",
              text: "Owners pick a vibe instead of describing it. Match cards show fit, price and past work.",
              src: "lofi-match.jpg",
              w: 1386,
              h: 850,
              alt: "Wireframes for the brand recipe, match results and designer profile",
            },
            {
              title: "Review the price",
              text: "A suggested range, an itemized estimate, and payment held until approval.",
              src: "lofi-price.jpg",
              w: 1356,
              h: 826,
              alt: "Wireframes for budget and scope, review request and live workspace",
            },
            {
              title: "Give feedback",
              text: "Tap to pin. Each pin becomes a ticket with a category and a required reason.",
              src: "lofi-feedback.jpg",
              w: 1400,
              h: 787,
              alt: "Wireframes for the live draft, feedback ticket and designer ticket list",
            },
          ].map((item) => (
            <div key={item.title} className="space-y-2">
              <SubHeading>{item.title}</SubHeading>
              <p className="text-sm text-muted-foreground">{item.text}</p>
              <Panel ombre>
                <Figure src={`${IMG}/${item.src}`} alt={item.alt} width={item.w} height={item.h} />
              </Panel>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Storyboard">
        <Prose>
          <p>
            I owned the storyboard for the matching task. Raphael is days from
            opening Vibrante Cocina with almost no social media presence, and
            Alex has spent months looking for freelance work. Putting both
            personas in one story let me check that matching works from each
            side, in the moments they actually live in.
          </p>
        </Prose>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STORYBOARD.map((caption, i) => (
            <li key={caption} className="flex flex-col gap-2">
              <Figure
                src={`${IMG}/sb1-${i + 1}.jpg`}
                alt={caption}
                width={800}
                height={600}
                sizes="(min-width: 640px) 170px, 50vw"
                imageClassName="rounded-xl border border-[color:var(--cs-line)] dark:border-border"
              />
              <p className="text-xs leading-5 text-muted-foreground">
                <span className="mr-1 font-semibold text-[color:var(--cs-accent)]">{i + 1}</span>
                {caption}
              </p>
            </li>
          ))}
        </ol>
        <Figure
          src={`${IMG}/sb1-9.jpg`}
          alt="Split panel showing Raphael's and Alex's match pages, each listing the other at 92 percent fit"
          width={1142}
          height={366}
          caption="It's a match: each sees the other at the top of their list."
          imageClassName="rounded-xl border border-[color:var(--cs-line)] dark:border-border"
        />
      </Section>

      <Chapter n="03" title="Design" />

      <Section title="High fidelity">
        <Prose>
          <p>
            I owned the high-fidelity prototype end to end: both sides of the
            marketplace, the solution and the final demo walkthrough.
          </p>
          <p>
            I also led how the design responded to critique. At our poster
            session, people worried about &ldquo;swiping regret,&rdquo; so
            every like stays visible on the matches page. Navigation tabs were
            unclear, so I made each one a clear destination. And since
            AI-generated feedback can be wrong, owners refine every voice note
            before it reaches the designer. Switch sides below.
          </p>
        </Prose>
        <RoleToggle
          owner={
            <Flows
              flows={OWNER_FLOWS}
              note="Raphael's side: find a designer, see the price, give feedback."
              node="204-566"
            />
          }
          designer={
            <Flows
              flows={DESIGNER_FLOWS}
              note="Alex's side: find a project, agree on scope, work through feedback."
              node="204-1150"
            />
          }
        />
      </Section>

      <Chapter n="04" title="Testing" />

      <Section title="Usability testing">
        <Prose>
          <p>
            The prototype went through <strong>3 think-aloud sessions</strong>{" "}
            with student and freelance designers and a small food business
            owner. Each worked through scenario-based tasks for matching,
            pricing and feedback, followed by an interview and a 5-point
            Likert survey.
          </p>
          <p>
            I turned what we learned into design revisions. They&apos;re
            already in the screens above: the fit breakdown on each match, the
            project timeline, and clarifying questions on tickets.
          </p>
        </Prose>
        <div className="grid gap-4 sm:grid-cols-3">
          {TESTING.map((t) => (
            <Panel key={t.area} ombre className="flex flex-col gap-3 p-5">
              <p className={cn("font-bold", INK)}>{t.area}</p>
              <div>
                <p className={cn("text-xs font-semibold", BRAND)}>Worked</p>
                <p className={cn("text-sm leading-6", INK)}>{t.worked}</p>
              </div>
              <div>
                <p className={cn("text-xs font-semibold", INK_SOFT)}>Wanted</p>
                <p className={cn("text-sm leading-6", INK)}>{t.wanted}</p>
              </div>
              <div className="mt-auto rounded-xl bg-white/90 p-3">
                <p className={cn("text-xs font-semibold", BRAND)}>Revision</p>
                <p className={cn("text-sm leading-6", INK)}>{t.revision}</p>
              </div>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="Reflection">
        <Prose>
          <ul>
            <li>
              <strong>The bottleneck was communication, not skill.</strong>{" "}
              Most failures were mismatched expectations about brand, price or
              meaning.
            </li>
            <li>
              <strong>Structure gives people vocabulary.</strong> Tags, ranges
              and categories let owners say what they want without design terms.
            </li>
            <li>
              <strong>Two-sided means designing twice.</strong> Every feature
              had to work for the owner and the designer at once.
            </li>
          </ul>
        </Prose>
      </Section>

      <CaseStudyFooter
        study={study}
        credits={
          <>
            Title illustration by{" "}
            <a
              href="https://storyset.com/work"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Storyset
            </a>
            .
          </>
        }
      />
    </CaseStudyArticle>
  );
}
