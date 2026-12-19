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
import { fontLilita } from "@/components/case-study-fonts";
import { FigmaPhoneEmbed } from "@/components/figma-phone-embed";
import { getCaseStudy } from "@/data/case-studies";
import { cn } from "@/lib/utils";

const study = getCaseStudy("copycat");

export const metadata = caseStudyMetadata(study);

const IMG = "/case-studies/copycat";

const GITHUB = "https://github.com/jacobdma/copycat-demo";

const EMBED =
  "https://embed.figma.com/proto/oqFUaUefQaJLs84WJWW74S/Onboarding-Figma-Prototype?node-id=22-3291&starting-point-node-id=22%3A3291&page-id=0%3A1&scaling=scale-down&content-scaling=fixed&embed-host=share&hide-ui=1";

// Panels keep the app's cream in both themes, so text inside them uses fixed
// ink instead of the theme foreground
const INK = "text-[#02283a]";
const INK_SOFT = "text-[#02283a]/70";

// The color blocks that run along the bottom of every slide in the deck
const STRIPE = ["#68b8b4", "#0061b8", "#fbb432", "#ff4a3f", "#ffb1bc"];

function Stripe({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex h-2 overflow-hidden rounded-full", className)}>
      {STRIPE.map((color) => (
        <span key={color} className="flex-1" style={{ backgroundColor: color }} />
      ))}
    </div>
  );
}

function Panel({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-2xl bg-[color:var(--cs-panel)] p-4", className)}>
      {children}
    </div>
  );
}

// Chapter break in the deck's style: navy title over the color stripe
function Chapter({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex flex-col gap-3 pt-4">
      <p className="text-sm font-semibold text-[color:var(--cs-accent)]">{n}</p>
      <p className="font-[family-name:var(--font-lilita)] text-4xl text-[color:var(--cs-heading)] sm:text-5xl">
        {title}
      </p>
      <Stripe />
    </div>
  );
}

const DESIGN_GOALS = [
  {
    title: "Hands",
    text: "PopSign teaches single-handed ASL. CopyCat teaches two-handed ASL, so both hands need to stay in frame.",
  },
  {
    title: "Facial expression",
    text: "Like PopSign, CopyCat needs the face visible while signing, since it carries body language cues.",
  },
  {
    title: "Body movements",
    text: "The whole upper body, head to fingertips, should stay on screen, and CopyCat should show when it doesn't.",
  },
  {
    title: "Language",
    text: "PopSign teaches hearing parents. CopyCat teaches Deaf children who may not read English yet.",
  },
];

const INSIGHTS = {
  Strengths: [
    "Live skeleton overlays and visual progress show users when they are detected",
    "Illustrated, low-text setup guides physical placement",
    "Signers and large icon buttons make navigation easy for young children",
  ],
  Weaknesses: [
    "Instructions depend on written English or audio",
    "Little guidance when framing or lighting is wrong",
    "Setup geared towards adults",
  ],
};

const DECISIONS = [
  "Physical setup should be taught visually with minimal text",
  "Visual progress should be shown",
  "A skeletal overlay shows hands, face and upper body detection",
];

type Screen = { src: string; alt: string; label: string };

const MIDFI: Screen[] = [
  { src: "midfi/welcome.jpg", alt: "Welcome screen with fingerspelled WELCOME and the ASL interpreting symbol", label: "Welcome" },
  { src: "midfi/game.jpg", alt: "Game intro card inviting the player to talk to Iris the cat", label: "Meet Iris" },
  { src: "midfi/rest-phone.jpg", alt: "How to play: video of a person resting the phone on a table", label: "Set up the phone" },
  { src: "midfi/frame-correctly.jpg", alt: "How to play: signer with a skeleton overlay showing face and both arms in frame", label: "Frame correctly" },
  { src: "midfi/frame-yourself.jpg", alt: "Large camera icon with a tap hint", label: "Open the camera" },
  { src: "midfi/frame-overlay.jpg", alt: "Camera view with face and arm overlays and a Play button", label: "Frame yourself" },
];

const HIFI: { title: string; text: string; screens: Screen[] }[] = [
  {
    title: "Get set up",
    text: "An animated signer gives each instruction in ASL, with 0.5x speed and replay. Below it, an illustration shows the phone standing upright an arm's length away. In framing, a stick figure mirrors the child. Anything out of view turns red with an arrow, and four indicators tick off the face, each hand and the body.",
    screens: [
      { src: "hifi/welcome.jpg", alt: "Welcome to CopyCat with an animated signer and Iris the cat", label: "Welcome" },
      { src: "hifi/setup.jpg", alt: "Set up the phone upright an arm's length away, with a signer and a setup illustration", label: "Device setup" },
      { src: "hifi/framing.jpg", alt: "Stick figure with the right arm in red, an arrow, and the right hand indicator marked wrong", label: "Body framing" },
      { src: "hifi/framed.jpg", alt: "Stick figure fully green with a large check mark and all four indicators checked", label: "In frame" },
    ],
  },
  {
    title: "Help Iris get the star",
    text: "The tutorial is the game itself. The monkey has a star and Iris wants it. If the child waits, an arrow points to the sign button. Tapping it opens the camera with the signer in the corner, and signing MONKEY passes the star to Iris.",
    screens: [
      { src: "hifi/tutorial.jpg", alt: "Help Iris get the star: signer, a monkey holding a star, Iris, and a sign button", label: "Gameplay tutorial" },
      { src: "hifi/tutorial-hint.jpg", alt: "The same screen with a blue arrow pointing to the sign button", label: "Hint" },
      { src: "hifi/camera.jpg", alt: "Sign MONKEY: camera view with the stick figure and the signer in the corner", label: "Camera opens" },
      { src: "hifi/signing.jpg", alt: "Stick figure mid-sign with an arrow pointing to the button to finish", label: "Sign, then tap" },
      { src: "hifi/signed.jpg", alt: "The star moves from the monkey to Iris", label: "Star to Iris" },
      { src: "hifi/success.jpg", alt: "Large green check mark over the monkey with Iris holding the star", label: "Success" },
    ],
  },
];

const STATS = [
  { value: "4/4", label: "completed onboarding" },
  { value: "75.6", label: "average SUS score, against a benchmark of 68" },
  { value: "3.25/5", label: "average confidence (SUS item 9)" },
];

const FINDINGS = [
  {
    finding: "Small demos and 2D animation signs were hard to copy",
    count: "3/4",
    quote: "The 2D animations were difficult to interpret and translate into real movements.",
  },
  {
    finding: "“Watch” vs. “your turn” was unclear",
    count: "2/4",
    quote: "Wasn't sure when I was supposed to sign along… or when the guy was just talking to me.",
  },
];

const CHANGES = [
  {
    task: "Testing methods",
    plan: "Formative and summative rounds against the old CopyCat",
    change: "Formative only: onboarding flow and CV model tests",
    why: "A full build of the old CopyCat on mobile doesn't exist",
  },
  {
    task: "User testing group",
    plan: "Deaf children",
    change: "Hearing college students",
    why: "Not enough time for full IRB approval",
  },
  {
    task: "Scope",
    plan: "Onboarding and gameplay loop redesign",
    change: "Focus on onboarding only",
    why: "Game levels were handled by a group in another section",
  },
];

function Phone({ src, alt, label }: Screen) {
  return (
    <figure className="flex flex-col items-center gap-2">
      <Figure
        src={`${IMG}/${src}`}
        alt={alt}
        width={393}
        height={852}
        sizes="(min-width: 640px) 160px, 45vw"
        imageClassName="rounded-[1.4rem] border border-[color:var(--cs-line)] shadow-[0_8px_24px_rgba(2,40,58,0.10)]"
      />
      <figcaption className={cn("text-center text-xs font-medium", INK_SOFT)}>{label}</figcaption>
    </figure>
  );
}

// Screens wrap four to a row and center a short last row
function Screens({ screens }: { screens: Screen[] }) {
  return (
    <Panel className="flex flex-wrap justify-center gap-4 p-5">
      {screens.map((s) => (
        <div key={s.src} className="w-[calc(50%-0.5rem)] sm:w-[calc(25%-0.75rem)]">
          <Phone {...s} />
        </div>
      ))}
    </Panel>
  );
}

export default function CopyCatPage() {
  return (
    <CaseStudyArticle theme={cn("cs-copycat", fontLilita.variable)}>
      <CaseStudyHeader
        study={study}
        hero={
          <Figure
            src={`${IMG}/cover.jpg`}
            alt="CopyCat Onboarding title slide with three phone screens: device setup, body framing and signing MONKEY"
            width={1400}
            height={788}
            imageClassName="rounded-2xl border border-[color:var(--cs-line)] dark:border-border"
            priority
          />
        }
        meta={[
          { label: "Role", value: study.role },
          { label: "Team", value: "Jacob, Tessa and Alex" },
          { label: "Course", value: "CS 4605, Georgia Tech" },
          { label: "Timeline", value: study.dates },
        ]}
      />

      <Chapter n="01" title="Research" />

      <Section title="Introduction">
        <Prose>
          <p>
            CopyCat is a two-handed sign language learning platform for
            children 5-10 years old, where kids help Iris the cat by signing to
            her. About <strong>90% of deaf and hard-of-hearing children are
            born to hearing parents</strong>, so many don&apos;t have anyone
            at home to sign with.
          </p>
          <p>
            Moving CopyCat to phones creates a new problem. A child has to sit
            far enough away for the camera to see their face, hands and upper
            body, but close enough to tap the screen. Most can&apos;t read
            English instructions yet, either. Our goal was to design and build{" "}
            <strong>ASL-first onboarding for children</strong> that could later
            be merged into the full mobile version of CopyCat.
          </p>
        </Prose>
      </Section>

      <Section title="Starting from PopSign">
        <Prose>
          <p>
            <a href="https://www.popsign.org/" target="_blank" rel="noopener noreferrer" className="underline">
              PopSign
            </a>{" "}
            comes from the same lab as CopyCat. It teaches single-handed ASL to
            hearing parents of deaf and hard-of-hearing children, and its
            onboarding was our starting point. It already handles camera setup
            well, but it was built for adults who can read.
          </p>
        </Prose>
        <Panel className="bg-white p-3 ring-1 ring-[color:var(--cs-line)]">
          <Figure
            src={`${IMG}/popsign.jpg`}
            alt="Seven PopSign onboarding screens: bond with your child, Bubble Pop, sign, aim, frame correctly, extend your arm, practice your signs"
            width={2000}
            height={586}
            caption="PopSign's current onboarding"
          />
        </Panel>
        <div className="grid gap-3 sm:grid-cols-4">
          {DESIGN_GOALS.map((goal) => (
            <Panel key={goal.title} className="flex flex-col gap-1.5">
              <p className={cn("font-[family-name:var(--font-lilita)] text-lg", INK)}>{goal.title}</p>
              <p className={cn("text-sm leading-6", INK_SOFT)}>{goal.text}</p>
            </Panel>
          ))}
        </div>
      </Section>

      <Section title="Competitive analysis">
        <Prose>
          <p>
            We reviewed eight products to see how they handle camera setup and
            sign-based instructions: sign language apps (Fingerspelling.xyz,
            NVIDIA Signs, the VL2 storybook apps, ASL Kids and Ziggy ASL) and
            camera-based onboarding (Osmo, Xbox Kinect and Apple&apos;s Face
            ID).
          </p>
        </Prose>
        <Panel className="bg-white p-2 ring-1 ring-[color:var(--cs-line)]">
          <Figure
            src={`${IMG}/competitive.jpg`}
            alt="Competitive analysis table with features, strengths, weaknesses and opportunities for eight products"
            width={2401}
            height={897}
          />
        </Panel>
        <div className="grid gap-4 sm:grid-cols-2">
          {Object.entries(INSIGHTS).map(([label, items]) => (
            <div key={label} className="space-y-2">
              <SubHeading>{label}</SubHeading>
              <Prose>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Prose>
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <SubHeading>Design decisions</SubHeading>
          <div className="grid gap-3 sm:grid-cols-3">
            {DECISIONS.map((decision, i) => (
              <div
                key={decision}
                className="rounded-2xl border border-[color:var(--cs-line)] p-4 text-sm leading-6 dark:border-border"
              >
                <span className="mr-2 font-semibold text-[color:var(--cs-accent)]">0{i + 1}</span>
                {decision}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Chapter n="02" title="Design" />

      <Section title="Mid-fidelity wireframes">
        <Prose>
          <p>
            I designed the mid-fi wireframes. I adapted PopSign&apos;s
            onboarding to make it interactive and easy for children to
            understand: a fingerspelled welcome, Iris as the guide, and
            &ldquo;How To Play&rdquo; steps for setting up the phone and
            framing yourself, ending in a live camera check before play.
          </p>
        </Prose>
        <Screens screens={MIDFI} />
        <Prose>
          <p>
            By our halftime presentation, the flow had become more visual and
            less wordy. Placeholder videos of a signer give each instruction,
            framing became a stick figure that shows exactly which part is out
            of view, and the steps end with a two-handed sign to copy.
          </p>
        </Prose>
        <Panel className="bg-white p-2 ring-1 ring-[color:var(--cs-line)]">
          <Figure
            src={`${IMG}/midfi-halftime.jpg`}
            alt="Six mid-fi wireframes: welcome, set up the phone, move your right hand in, reach each star, watch then copy, and a success check"
            width={2001}
            height={709}
            caption="Mid-fi wireframes from the halftime presentation"
          />
        </Panel>
      </Section>

      <Section title="Figma prototype">
        <Prose>
          <p>
            Tessa took the wireframes to high fidelity, and the team then
            built the same flow in Unity. It covers welcome, device setup, body
            framing, and a gameplay tutorial where the first sign is part of
            the game.
          </p>
        </Prose>
        <div className="flex flex-col gap-10">
          {HIFI.map((flow) => (
            <div key={flow.title} className="space-y-3">
              <SubHeading>{flow.title}</SubHeading>
              <Prose>
                <p>{flow.text}</p>
              </Prose>
              <Screens screens={flow.screens} />
            </div>
          ))}
          <div className="space-y-3">
            <SubHeading>Try it</SubHeading>
            <div className="mx-auto w-full max-w-[380px] rounded-[2rem] bg-[color:var(--cs-panel)] p-2.5">
              <FigmaPhoneEmbed
                src={EMBED}
                title="CopyCat onboarding interactive prototype"
                frameWidth={393}
                frameHeight={852}
                className="rounded-[1.5rem] bg-white"
              />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              <a href={study.deck} target="_blank" rel="noopener noreferrer" className="underline">
                Open in Figma
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section title="From Figma to Unity">
        <Prose>
          <p>
            The Figma onboarding is implemented in a working Unity build, led
            by Jacob, that runs on macOS and Windows with a webcam and a
            phone-shaped layout. In the build, the framing screen is driven by
            live tracking: each part of the stick figure turns red when it
            leaves the camera&apos;s view, the title names what to fix, and the
            flow moves on once the face, both hands and the body have all been
            in view. Signing MONKEY to give Iris the star is checked by a real
            sign recognition model.
          </p>
          <p>
            That model started as a Kaggle ASL Signs model (250 signs), with
            BlazeHand, BlazePose and BlazeFace for tracking. Jacob retrained
            it to 315 signs, adding 65 new words from Microsoft&apos;s ASL
            Citizen dataset to cover CopyCat&apos;s vocabulary. The same
            landmarks that recognize a sign also tell the onboarding whether
            the child is in frame. The code is on{" "}
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="underline">
              GitHub
            </a>
            .
          </p>
        </Prose>
      </Section>

      <Chapter n="03" title="Testing" />

      <Section title="Usability testing">
        <Prose>
          <p>
            I ran 3 of our 4 sessions on the Figma prototype. Participants
            followed the onboarding until the app said they were ready to play,
            then filled out the System Usability Scale (SUS) and answered five
            cognitive understanding questions about what the app asked of them.
          </p>
        </Prose>
        <div className="grid gap-3 sm:grid-cols-3">
          {STATS.map((stat) => (
            <Panel key={stat.value} className="flex flex-col gap-1 p-5">
              <p className={cn("font-[family-name:var(--font-lilita)] text-4xl", INK)}>{stat.value}</p>
              <p className={cn("text-sm leading-6", INK_SOFT)}>{stat.label}</p>
            </Panel>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {FINDINGS.map((f) => (
            <div
              key={f.count + f.finding}
              className="flex flex-col gap-2 rounded-2xl border border-[color:var(--cs-line)] p-4 dark:border-border"
            >
              <p className="text-sm font-semibold leading-6">
                {f.finding} <span className="font-normal text-muted-foreground">({f.count})</span>
              </p>
              <blockquote className="text-sm italic leading-6 text-foreground/80">
                &ldquo;{f.quote}&rdquo;
              </blockquote>
            </div>
          ))}
        </div>
        <Prose>
          <p>
            Lower confidence mostly came from the camera not working in a Figma
            prototype. Alex followed up with think-aloud testing in the Unity
            build: 6 participants completed 23 of 24 tracking tasks, 18 of them
            without help.
          </p>
        </Prose>
      </Section>

      <Section title="Changes to original plan">
        <div className="overflow-x-auto rounded-2xl ring-1 ring-[color:var(--cs-line)] dark:ring-border">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm leading-6">
            <thead>
              <tr className="bg-[color:var(--cs-panel)]">
                {["", "Plan", "Change", "Why?"].map((h) => (
                  <th key={h} className={cn("px-4 py-2.5 font-semibold", INK)}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CHANGES.map((row) => (
                <tr key={row.task} className="border-t border-[color:var(--cs-line)] dark:border-border">
                  <th className="px-4 py-3 align-top font-semibold">{row.task}</th>
                  <td className="px-4 py-3 align-top text-foreground/80">{row.plan}</td>
                  <td className="px-4 py-3 align-top text-foreground/80">{row.change}</td>
                  <td className="px-4 py-3 align-top text-foreground/80">{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Prose>
          <p>
            At halftime, another team asked how we would account for testing
            with adults instead of children. It was a good reminder not to treat
            positive feedback from hearing adults as proof the design works for
            Deaf children. We paid close attention to whether instructions
            were simple, and whether the setup visuals worked without much
            written English.
          </p>
        </Prose>
      </Section>

      <Section title="Reflection & next steps">
        <Prose>
          <ul>
            <li>
              <strong>The user makes a big difference.</strong> College
              students got through onboarding very easily, but hard-of-hearing
              children may not.
            </li>
            <li>
              <strong>Not relying on text means every visual cue must be
              unambiguous.</strong> There&apos;s no sentence to fall back on
              when an icon or animation is unclear.
            </li>
            <li>
              <strong>What confused hearing adults will likely confuse
              hard-of-hearing children.</strong> The problems we found should
              transfer, even if the scores don&apos;t.
            </li>
          </ul>
        </Prose>
        <Panel className="space-y-2 p-5">
          <p className={cn("font-[family-name:var(--font-lilita)] text-lg", INK)}>Next steps</p>
          <ul className={cn("list-disc space-y-1 pl-5 text-sm leading-6 marker:text-[#0061b8]", INK)}>
            <li>Port the Unity build to mobile and improve accuracy on phone footage</li>
            <li>Evaluate the project summatively with Deaf and hard-of-hearing children</li>
            <li>Merge it into the main CopyCat Unity game</li>
          </ul>
        </Panel>
      </Section>

      <CaseStudyFooter
        study={study}
        credits={
          <>
            Team: Tessa (hi-fi UI, 1/4 SUS testing), Jacob (CV model training
            and Unity implementation), Alex (Unity think-aloud testing).
          </>
        }
      />
    </CaseStudyArticle>
  );
}
