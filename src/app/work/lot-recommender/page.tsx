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
import { fontAdvent } from "@/components/case-study-fonts";
import { getCaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";

const study = getCaseStudy("lot-recommender");

export const metadata = caseStudyMetadata(study);

// All numbers come from the project's README, PLAN.md and results/*.md.
// Look borrowed from the thesis deck: navy panels, ice-blue lines, amber for caveats.

const ADVENT = "font-[family-name:var(--font-advent)]";

function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[color:var(--cs-line)] bg-[color:var(--cs-card)] p-5",
        className
      )}
    >
      {children}
    </div>
  );
}

const CHANGES = [
  {
    planned: "A public, interactive gateway",
    actual: "Built, and it works offline. Hosting it on GitHub Pages is next.",
  },
  {
    planned: "Use the paper's error and time models",
    actual:
      "Their predictions aren't public, so I built a simpler stand-in and left a slot for the real ones.",
  },
  {
    planned: "Measure every error against CCSD(T)/CBS",
    actual:
      "That column isn't in the public data, so I used the next most accurate method as the reference.",
  },
  {
    planned: "A small user study",
    actual: "Written and waiting on IRB review.",
  },
  {
    planned: "Not in the proposal",
    actual: "A search experiment for chemistry the benchmark doesn't cover.",
  },
];

// Gateway screenshots come in two versions: the gateway's light theme, and its
// dark theme retinted to the deck's navy so it sits on the dark page.
function ThemedFigure(props: Omit<React.ComponentProps<typeof Figure>, "src"> & { name: string }) {
  const { name, ...rest } = props;
  return (
    <>
      <Figure {...rest} src={`/case-studies/lot-recommender/${name}.jpg`} className="dark:hidden" />
      <Figure
        {...rest}
        src={`/case-studies/lot-recommender/${name}-dark.jpg`}
        className="hidden dark:flex"
        imageClassName={cn(rest.imageClassName, "border-[color:var(--cs-line)]")}
      />
    </>
  );
}

const STEPS = [
  {
    title: "Measure the error",
    text: "I scored every method against the benchmark's most accurate reference. My averages landed close to the paper's (HF: 3.04 vs 2.89 kcal/mol), so I knew the data was set up right.",
  },
  {
    title: "Estimate the time",
    text: "Only 11 of the 78 methods have real timings. I fit a curve to each from molecule size, and gave the other 67 a stand-in cost from the closest measured method, written down so it can be checked.",
  },
  {
    title: "Correct the error",
    text: "A small gradient-boosted model learns each method's error so it can be subtracted. Every method improved, by 76% at the median, but less so on chemistry it hadn't seen.",
  },
  {
    title: "Recommend",
    text: "Of the methods that meet your error limit and fit your budget, it picks the fastest. It also lists the runners-up, and if nothing fits, the closest misses.",
  },
];

const TRUST = [
  {
    title: "Every number has a tag",
    text: "Measured error, corrected estimate, fitted time or stand-in time, right next to the value.",
  },
  {
    title: "Warnings sit next to the pick",
    text: "If a method's worst errors are much bigger than its average, or its time is a stand-in, a warning shows up right under the pick.",
  },
  {
    title: "It answers \u201Cwhy not that one?\u201D",
    text: "It explains why it skipped the most accurate method and the fastest one, since those are the first two people ask about.",
  },
  {
    title: "No chemistry degree needed",
    text: "Terms like basis set, MAE and SAPT have a ? button with a one-line definition.",
  },
];

const SEARCH = [
  { label: "Start from the other groups", rate: 81, best: true },
  { label: "Random", rate: 74 },
  { label: "Cheapest first", rate: 46 },
];

function SearchBars() {
  return (
    <Panel className="flex flex-col gap-3">
      <p className="text-sm font-medium">
        How often the pick truly met a 0.3 kcal/mol limit, after 10 tests
      </p>
      <ul className="flex flex-col gap-2.5">
        {SEARCH.map((s) => (
          <li key={s.label} className="grid grid-cols-[8.5rem_1fr] items-center gap-3 sm:grid-cols-[12rem_1fr]">
            <span className={cn("text-sm", s.best ? "font-medium" : "text-muted-foreground")}>
              {s.label}
            </span>
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "h-5 rounded-sm",
                  s.best ? "bg-[color:var(--cs-bar)]" : "bg-[color:var(--cs-bar-muted)]"
                )}
                style={{ width: `${s.rate * 0.85}%` }}
              />
              <span className={cn(ADVENT, "text-lg font-semibold tabular-nums")}>{s.rate}%</span>
            </div>
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        300 runs per strategy: each of the 6 groups hidden in turn, 50 random starts each.
        Random got there by spending about 3× more compute.
      </p>
    </Panel>
  );
}

export default function LotRecommenderPage() {
  return (
    <CaseStudyArticle theme={cn("cs-lot", fontAdvent.variable)}>
      <CaseStudyHeader
        study={study}
        hero={
          <Figure
            src={study.image}
            alt="The gateway's accuracy-vs-cost plot: 78 methods placed by estimated time and error, with the region that meets a 0.5 kcal/mol limit within a 10 minute budget shaded, and the pick circled."
            width={1400}
            height={788}
            imageClassName="rounded-2xl"
            priority
          />
        }
        meta={[
          { label: "Role", value: study.role },
          { label: "Advisors", value: "Dr. Suresh Marru and Dr. Giri Krishnan" },
          { label: "Timeline", value: study.dates },
          { label: "Tools", value: "Python, scikit-learn, pandas, JavaScript" },
        ]}
      />

      <Section title="Why I built this">
        <Prose>
          <p>
            Quantum chemistry lets you calculate how strongly two molecules stick
            together, which matters for things like how a drug binds to a
            protein. The catch is cost. The most trusted method can take hours
            for a single pair and gets much slower as molecules grow, so most
            people pick something cheaper. There are dozens of cheaper options,
            and <strong>how far off each one is depends on the chemistry</strong>.
          </p>
          <p>
            In 2025, Wallace, Sherrill and Krishnan benchmarked 78 of these
            methods on 3,816 molecule pairs and trained models to predict each
            one&apos;s error. Everything you&apos;d need to choose well was in
            there, but you had to dig through a dataset to find it. I wanted to
            build the layer on top: a page where you say how much error you can
            live with and how long you can wait, and it tells you what to run
            and why.
          </p>
        </Prose>
      </Section>

      <Section title="What changed from my proposal">
        <Prose>
          <p>
            A couple of things in my proposal didn&apos;t survive contact with
            the public data, and I added one thing I hadn&apos;t planned.
          </p>
        </Prose>
        <Panel className="p-0">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[color:var(--cs-line)] text-xs text-muted-foreground">
                <th className="px-5 py-3 font-medium">I planned to</th>
                <th className="px-5 py-3 font-medium">What happened</th>
              </tr>
            </thead>
            <tbody>
              {CHANGES.map((row) => (
                <tr key={row.planned} className="border-b border-[color:var(--cs-line)] last:border-0">
                  <td className="px-5 py-3 align-top sm:w-[38%]">{row.planned}</td>
                  <td className="px-5 py-3 align-top text-muted-foreground">{row.actual}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </Section>

      <Section title="From benchmark to recommendation">
        <ol className="grid gap-3 sm:grid-cols-2">
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <Panel className="h-full">
                <p className={cn(ADVENT, "text-3xl font-semibold leading-none text-[color:var(--cs-accent)]")}>
                  {i + 1}
                </p>
                <div className="mt-3">
                  <SubHeading>{step.title}</SubHeading>
                </div>
                <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.text}</p>
              </Panel>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="The gateway">
        <Prose>
          <p>
            I kept it to one HTML file with no server, so anyone can open it,
            even offline. You choose the kind of chemistry and the size of your
            molecules, then drag two sliders: error limit and time budget. The
            recommendation updates as you drag.
          </p>
        </Prose>
        <ThemedFigure
          name="recommend"
          alt="A recommendation card for sSAPT0/aug-cc-pVDZ/SA: 0.39 kcal/mol average error, about 22 seconds, one of 44 options that meet both limits, with a one-sentence explanation, two warnings and five runners-up."
          width={1400}
          height={834}
          imageClassName="rounded-2xl border"
          caption="The pick for a typical molecule pair with a 0.5 kcal/mol limit and a 10 minute budget, about 24× faster than the most accurate method that also fits."
        />
        <Prose>
          <p>
            The plot at the top of this page shows all 78 methods at once. Time
            runs left to right and error bottom to top, so the shaded corner holds
            everything that fits, and the line traces the methods nothing else
            beats on both.
          </p>
          <p>
            The page does its math in JavaScript, but I wrote the logic in Python
            first. I checked that the two agree on 20 random settings, and they
            matched on all 20.
          </p>
        </Prose>
      </Section>

      <Section title="Showing what I'm unsure about">
        <Prose>
          <p>
            Some numbers in this tool are measured and some are my estimates. I
            didn&apos;t want them to look equally solid, because someone picking
            a method for real research should know which is which.
          </p>
        </Prose>
        <div className="grid gap-3 sm:grid-cols-2">
          {TRUST.map((item) => (
            <Panel key={item.title}>
              <SubHeading>{item.title}</SubHeading>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.text}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="What about chemistry the benchmark doesn't cover?">
        <Prose>
          <p>
            The benchmark covers six groups of molecules. If yours isn&apos;t
            one of them, you&apos;d have to run a few test calculations to see
            which methods hold up, and I wanted to know which ones are worth
            testing first.
          </p>
          <p>
            So I hid one group at a time and let a search strategy test up to 10
            methods, each on 10 sample pairs. The goal was the cheapest method
            whose true error on the whole group met the limit.
          </p>
        </Prose>
        <SearchBars />
        <Prose>
          <p>
            Testing the cheapest methods first is the natural habit, and at
            strict limits it did worst. It tends to stop at a method that looked
            fine on 10 pairs and wasn&apos;t. Starting from how each method did
            on the other groups avoided most of those traps, and the gap only
            grew as the limit got stricter.
          </p>
        </Prose>
        <ThemedFigure
          name="search"
          alt="Three line charts of how often each strategy's pick truly met the limit, against the number of tests allowed, at limits of 0.3, 0.5 and 1 kcal/mol."
          width={1400}
          height={395}
          imageClassName="rounded-2xl border"
          caption="The full results from the gateway's Search benchmark tab. At a loose limit of 1 kcal/mol, every strategy does fine."
        />
      </Section>

      <Section title="Where it falls short">
        <div className="rounded-xl border border-[color:var(--cs-caveat)] p-5">
          <Prose>
            <ul>
              <li>
                Errors are measured against the best reference in the public
                data, which isn&apos;t the true answer. The gateway says so
                everywhere.
              </li>
              <li>
                67 of the 78 times are stand-ins, and I still need to check my
                rules with the paper&apos;s authors.
              </li>
              <li>
                My error correction is a simple baseline. The paper&apos;s
                neural network does about four times better.
              </li>
              <li>
                Recommendations use averages for a whole group of molecules,
                not your exact molecule.
              </li>
            </ul>
          </Prose>
        </div>
      </Section>

      <Section title="What's next">
        <Prose>
          <p>
            The gateway works. What I don&apos;t know yet is whether its picks
            hold up, and whether it helps people choose better. Next, I
            want to:
          </p>
          <ul>
            <li>
              Build recommendations from part of the data and check that the pick
              really meets the limit on molecules it didn&apos;t see.
            </li>
            <li>
              Add confidence ranges, so it can say a method meets the limit with
              about 80% confidence and mean it.
            </li>
            <li>
              Swap in the paper&apos;s real error model once I have its
              predictions.
            </li>
            <li>
              Run the think-aloud study I wrote: 10 to 12 people, half
              experienced chemists and half students, working through 6 realistic
              tasks.
            </li>
          </ul>
        </Prose>
      </Section>

      <CaseStudyFooter
        study={study}
        credits={
          <>
            Advisor: Dr. Suresh Marru. Second reader: Dr. Giri Krishnan. Data:{" "}
            <a
              href="https://github.com/Awallace3/BFDBext-Dataset"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              BFDB-Ext
            </a>{" "}
            and{" "}
            <a
              href="https://arxiv.org/abs/2511.17753"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Wallace, Sherrill &amp; Krishnan, 2025
            </a>
            .
          </>
        }
      />
    </CaseStudyArticle>
  );
}
