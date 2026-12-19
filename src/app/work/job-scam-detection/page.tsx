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
import { getCaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";

const study = getCaseStudy("job-scam-detection");

export const metadata = caseStudyMetadata(study);

// All numbers come from the team's final report and models/results/*.csv

// Colors match the dots in cover.jpg, which keeps its dark background in both
// themes, so the legend sits on the same color
const DOTS = [
  { label: "Scam, caught (121)", className: "bg-[#ff7961]" },
  { label: "Scam, missed (51)", className: "border-2 border-[#ff7961]" },
  { label: "Real job, flagged by mistake (21)", className: "bg-[#e6cc8c]" },
  { label: "Real job, left alone (3,318)", className: "bg-[#6b6672]" },
];

function Hero() {
  return (
    <div className="overflow-hidden rounded-2xl bg-[#1d1a21] ring-1 ring-white/10">
      <Figure
        src={study.image}
        alt="A field of 3,511 dots, one per test posting. 121 scams were caught, 51 were missed and 21 real jobs were flagged by mistake."
        width={1400}
        height={788}
        priority
      />
      <div className="flex flex-col gap-3 px-5 pb-5 pt-2 text-xs text-[#faf6ec]">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {DOTS.map((dot) => (
            <li key={dot.label} className="flex items-center gap-2">
              <span aria-hidden className={cn("size-2.5 shrink-0 rounded-full", dot.className)} />
              {dot.label}
            </li>
          ))}
        </ul>
        <p className="text-[#faf6ec]/70">
          Each dot is one posting from the test set, placed at random and
          colored by how our best model handled it.
        </p>
      </div>
    </div>
  );
}

function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("rounded-2xl border bg-card p-5", className)}>{children}</div>;
}

const PREP = [
  {
    title: "Clean",
    text: "Stripped leftover HTML and removed 327 exact duplicates, leaving 17,553 postings.",
  },
  {
    title: "Group the reposts",
    text: "Linked postings that shared the same text, even when the title or city had changed. That found 1,113 groups covering 4,189 postings.",
  },
  {
    title: "Split by group",
    text: "Divided the data 60/20/20 into training, validation and test sets. Each group stayed in one set, with the share of scams kept even.",
  },
  {
    title: "Encode the metadata",
    text: "Turned location, industry, job function, required experience and other fields into 373 features. Blank fields got their own category, since a blank can be a clue.",
  },
];

type Score = { label: string; val: number; test: number };

const CHARTS: { title: string; goal: number; scores: Score[] }[] = [
  {
    title: "Average precision",
    goal: 0.85,
    scores: [
      { label: "Text only", val: 0.878, test: 0.847 },
      { label: "Metadata only", val: 0.477, test: 0.353 },
      { label: "Text + metadata", val: 0.898, test: 0.839 },
    ],
  },
  {
    title: "F1",
    goal: 0.8,
    scores: [
      { label: "Text only", val: 0.827, test: 0.771 },
      { label: "Metadata only", val: 0.488, test: 0.41 },
      { label: "Text + metadata", val: 0.857, test: 0.718 },
    ],
  },
];

// Both charts share one scale, 0.2 to 1.0
const at = (score: number) => `${((score - 0.2) / 0.8) * 100}%`;

function ScoreDot({ score, kind }: { score: number; kind: "val" | "test" }) {
  return (
    <>
      <span
        className={cn(
          "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full",
          kind === "val" ? "bg-[color:var(--cs-val)]" : "bg-[color:var(--cs-test)]"
        )}
        style={{ left: at(score) }}
      />
      {/* Test is always the lower score, so its label goes on the left */}
      <span
        className={cn(
          "absolute top-1/2 -translate-y-1/2 text-xs tabular-nums",
          kind === "val" ? "ml-2 px-1" : "-ml-2 -translate-x-full px-1 font-semibold"
        )}
        style={{ left: at(score) }}
      >
        {score.toFixed(3)}
      </span>
    </>
  );
}

function ScoreChart({ title, goal, scores }: (typeof CHARTS)[number]) {
  return (
    <div>
      <div className="grid sm:grid-cols-[8rem_1fr] sm:gap-x-3">
        <div className="whitespace-nowrap">
          <SubHeading>{title}</SubHeading>
        </div>
        <div className="relative mr-10 h-6">
          <span
            className="absolute bottom-1 -translate-x-1/2 whitespace-nowrap text-xs text-muted-foreground"
            style={{ left: at(goal) }}
          >
            Goal {goal.toFixed(2)}
          </span>
        </div>
      </div>
      {scores.map((s) => (
        <div key={s.label} className="grid sm:grid-cols-[8rem_1fr] sm:items-center sm:gap-x-3">
          <span className="text-sm text-muted-foreground">{s.label}</span>
          <div className="relative mr-10 h-9">
            <span
              className="absolute inset-y-0 border-l-[1.5px] border-dashed border-muted-foreground/70"
              style={{ left: at(goal) }}
            />
            <span
              className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-muted-foreground/50"
              style={{ left: at(s.test), width: `${((s.val - s.test) / 0.8) * 100}%` }}
            />
            <ScoreDot score={s.test} kind="test" />
            <ScoreDot score={s.val} kind="val" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ResultsChart() {
  return (
    <figure className="flex flex-col gap-2">
      <Card className="flex flex-col gap-6">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 rounded-full bg-[color:var(--cs-val)]" />
            Validation, used to tune the models
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 rounded-full bg-[color:var(--cs-test)]" />
            Test, scored once at the end
          </li>
        </ul>
        {/* The table below carries the same numbers for screen readers */}
        <div aria-hidden className="flex flex-col gap-6">
          {CHARTS.map((chart) => (
            <ScoreChart key={chart.title} {...chart} />
          ))}
        </div>
        <table className="sr-only">
          <caption>Logistic regression scores on validation and test</caption>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Features</th>
              <th>Validation</th>
              <th>Test</th>
              <th>Goal</th>
            </tr>
          </thead>
          <tbody>
            {CHARTS.flatMap((chart) =>
              chart.scores.map((s) => (
                <tr key={chart.title + s.label}>
                  <td>{chart.title}</td>
                  <td>{s.label}</td>
                  <td>{s.val}</td>
                  <td>{s.test}</td>
                  <td>{chart.goal}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </Card>
      <figcaption className="text-xs text-muted-foreground">
        Logistic regression with three sets of features. Scale runs from 0.2 to
        1.0. A perfect score is 1.0, and random guessing gets an average
        precision of about 0.05.
      </figcaption>
    </figure>
  );
}

const FLAG_RATES = [
  { rate: "3.2%", who: "of real postings without a company profile", count: "17 of 538" },
  { rate: "0.14%", who: "of real postings with a company profile", count: "4 of 2,801" },
];

export default function JobScamDetectionPage() {
  return (
    <CaseStudyArticle theme="cs-default" className="cs-job-scam">
      <CaseStudyHeader
        study={study}
        hero={<Hero />}
        meta={[
          { label: "Role", value: study.role },
          { label: "Team", value: "5 students, CS 7641 Machine Learning" },
          { label: "Timeline", value: "Oct - Dec 2026" },
          { label: "Tools", value: "Python, scikit-learn, pandas" },
        ]}
      />

      <Section title="The problem">
        <Prose>
          <p>
            Fake job postings trick people into handing over money or personal
            information. We wanted to know how well a model could spot one from
            what the posting says and how it was filled out.
          </p>
          <p>
            We used EMSCAD, a public dataset of 17,880 postings from 2012 to
            2014. <strong>Only 4.8% are scams</strong>, so a model that calls
            every job real would be 95% accurate and catch nothing. So we set
            two goals that measure how well a model finds the scams:
          </p>
          <ul>
            <li>
              <strong>F1 of at least 0.80.</strong> F1 balances how many flags
              are right (precision) with how many scams get caught (recall).
            </li>
            <li>
              <strong>Average precision of at least 0.85.</strong> This measures
              how well the model ranks scams above real jobs, at any cutoff.
            </li>
          </ul>
        </Prose>
      </Section>

      <Section title="What I worked on">
        <Prose>
          <p>
            I built the data preprocessing that all of our models trained on,
            then the two logistic regression models that use metadata: one that
            never reads the job description, and one that combines metadata with
            the text features.
          </p>
        </Prose>
      </Section>

      <Section title="Keeping the test honest">
        <Prose>
          <p>
            The same ad often gets reposted with a new city or title. If one copy
            lands in training and another in testing, the model can score well
            just by remembering it. Most of the preprocessing went into
            preventing that.
          </p>
        </Prose>
        <ol className="grid gap-3 sm:grid-cols-2">
          {PREP.map((step, i) => (
            <li key={step.title} className="rounded-2xl border bg-card p-5">
              <SubHeading>
                {i + 1}. {step.title}
              </SubHeading>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
        <Prose>
          <p>
            Close copies with small edits could still cross between sets, so we
            measured them and noted it as a limitation.
          </p>
        </Prose>
      </Section>

      <Section title="Can you spot a scam without reading it?">
        <Prose>
          <p>
            We trained the same kind of model on three inputs: the text, the
            metadata, and both together. I chose each metadata model&apos;s
            settings and cutoff using the validation set.
          </p>
          <p>
            Metadata alone was far better than guessing, but it caught only about
            half of the scams. Adding it to the text gave us our best validation
            scores, and false alarms fell from 29 to 13. Both goals were met, and
            the combined model looked like the clear winner.
          </p>
        </Prose>
      </Section>

      <Section title="Then we ran the test set">
        <Prose>
          <p>
            With every setting locked, we scored each model once on 3,511
            postings it had never seen.{" "}
            <strong>
              The combined model fell behind the one that only read the text.
            </strong>{" "}
            Its false alarms went from 13 to 35, and no model met either goal.
          </p>
        </Prose>
        <ResultsChart />
        <Prose>
          <p>
            Metadata patterns turned out to be less stable than wording. One
            example is business development jobs: none of the 129 in training
            were scams, but 12 of the 53 in validation were. A model that learns
            &ldquo;this category is safe&rdquo; gets caught out when the mix
            changes.
          </p>
          <p>
            There were only about 170 scams in each set, so some of the gap could
            be chance. What we can say is that we have no solid evidence metadata
            helps on new postings.
          </p>
        </Prose>
      </Section>

      <Section title="What the other models taught us">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <SubHeading>Naive Bayes</SubHeading>
            <Prose>
              <p>
                It reached an average precision of 0.750 on the test set, against
                0.847 for logistic regression on the same text. Many of its
                strongest clues were phrases reused by a few posters, so it
                partly learned who wrote an ad.
              </p>
            </Prose>
          </div>
          <div className="space-y-2">
            <SubHeading>K-means clustering</SubHeading>
            <Prose>
              <p>
                Without labels, postings grouped by type of job and not by fraud.
                One cluster of admin and data entry jobs did stand out: 19.8% of
                its test postings were scams, about four times the average.
              </p>
            </Prose>
          </div>
        </div>
      </Section>

      <Section title="Who gets flagged by mistake?">
        <Prose>
          <p>
            A false alarm means a real employer gets treated like a scammer, so
            we checked who that happened to. Employers without a company profile,
            who are more likely to be small or new, took 17 of our best
            model&apos;s 21 false alarms.
          </p>
        </Prose>
        <div className="grid gap-3 sm:grid-cols-2">
          {FLAG_RATES.map((item) => (
            <Card key={item.rate}>
              <p className="text-4xl font-semibold text-[color:var(--cs-heading)]">{item.rate}</p>
              <p className="mt-2 text-sm">{item.who} were flagged</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{item.count}</p>
            </Card>
          ))}
        </div>
        <Prose>
          <p>
            The model also missed 51 of 172 scams. With both kinds of mistakes in
            mind, we&apos;d use it to decide which postings a person reviews
            first, and never to remove a posting automatically.
          </p>
        </Prose>
      </Section>

      <Section title="Next steps">
        <Prose>
          <ul>
            <li>
              <strong>Choose models with cross-validation.</strong> One
              validation set with 171 scams wasn&apos;t enough to pick a reliable
              winner.
            </li>
            <li>
              <strong>Split by company.</strong> This would show whether the
              model recognizes scams or just familiar posters.
            </li>
            <li>
              <strong>Test on newer postings.</strong> Scams have changed since
              2014, so the model would likely do worse on current ones.
            </li>
          </ul>
        </Prose>
      </Section>

      <CaseStudyFooter
        study={study}
        credits={
          <>
            Team: Sarvesh Tiku (text features, text-only logistic regression,
            test evaluation), Vidhi Kulkarni (Naive Bayes), Serra Sencar (K-means
            implementation and analysis), Mukil Sundaravadivel (K-means features,
            report). Data:{" "}
            <a
              href="https://doi.org/10.3390/fi9010006"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              EMSCAD, Vidros et al., 2017
            </a>
            .
          </>
        }
      />
    </CaseStudyArticle>
  );
}
