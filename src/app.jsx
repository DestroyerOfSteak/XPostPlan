import { useState } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const pillars = [
  {
    id: "build",
    label: "Build in Public",
    color: "#00e5ff",
    emoji: "🔨",
    description: "Ship real projects, document the process",
    frequency: "2x / week",
    why: "Visual proof > any opinion. Your games are rare content.",
  },
  {
    id: "basics",
    label: "Explain the Basics",
    color: "#ff6b35",
    emoji: "📖",
    description: "Make AI concepts click for beginners",
    frequency: "2x / week",
    why: "Beginner content gets saved & shared the most. Huge reach.",
  },
  {
    id: "projects",
    label: "Personal Projects",
    color: "#c8ff00",
    emoji: "🚀",
    description: "Showcase what you've built, lessons learned",
    frequency: "1x / week",
    why: "Your portfolio, in public. This is what gets you hired.",
  },
];

const schedule = [
  { day: "Mon", pillar: "build", label: "Build in Public", task: "Monday kickoff — share what you're working on this week + why", example: '"Starting week 3 of building a Balatro clone in Swift with AI. This week: getting the joker system working. Here\'s the current state 👇 [video]"' },
  { day: "Tue", pillar: "basics", label: "Explain the Basics", task: "Explainer post — pick one AI term and make it crystal clear for beginners", example: '"What is vibe coding? (the actual explanation)\n\nVibe coding = describing what you want in plain English and letting AI write the code.\n\nNo syntax. No Stack Overflow. Just vibes.\n\nHere\'s how to start today 🧵"' },
  { day: "Wed", pillar: "projects", label: "Personal Projects", task: "Deep-dive on one of your projects — what you built, how, what you'd do differently", example: '"I built a full space shooter game using Claude in a weekend.\n\nHere\'s what the AI got right, what it got wrong, and what surprised me:\n\n[screenshot/video]"' },
  { day: "Thu", pillar: "basics", label: "Explain the Basics", task: "Answer a question beginners are scared to ask about AI", example: '"Nobody explains what an API actually is.\n\nHere\'s the clearest explanation I know:\n\nAn API is a waiter. You (the app) tell the waiter (API) your order. The kitchen (service) makes it. The waiter brings it back.\n\nThat\'s it. That\'s Claude, ChatGPT, all of it."' },
  { day: "Fri", pillar: "build", label: "Build in Public", task: "End-of-week ship update — what you finished, what broke, what's next", example: '"Week 3 done. Joker system is WORKING.\n\n✅ What shipped\n❌ What I gave up on\n🎯 Next week\n\n[demo video] — follow for weekly updates"' },
  { day: "Sat", pillar: "projects", label: "Personal Projects", task: "Casual behind-the-scenes — your actual workflow, tools, setup", example: '"My actual AI dev stack as a high schooler:\n\n→ Claude for code\n→ [tool] for [thing]\n→ [tool] for [thing]\n\nTotal cost: $X/month\nOutput: [what you\'ve built]\n\nYou don\'t need much."' },
  { day: "Sun", pillar: null, label: "Rest / Repurpose", task: "Reply to comments on your best post, or reshare with new context", example: "Spend 20 mins engaging with replies. Don't post new content — let existing posts breathe." },
];

const templates = {
  build: [
    {
      title: "Weekly kickoff",
      body: `Building [PROJECT] — week [N] update.

This week I'm working on: [specific feature]

Current progress: [honest status]

The hardest part so far: [real challenge]

[screenshot or video]

Following along? 👀`,
    },
    {
      title: "AI did something wild",
      body: `I asked Claude to [task] and it [result].

I expected [X]. I got [Y].

What I learned:

→ [insight 1]
→ [insight 2]
→ [insight 3]

Building with AI is genuinely different from regular coding.`,
    },
    {
      title: "Ship post",
      body: `Shipped: [feature/project] ✅

What it does: [one sentence]
Built with: [tools]
Time it took: [N hours/days]

The part AI couldn't do for me: [honest answer]

[demo video/screenshot]`,
    },
    {
      title: "What broke",
      body: `I spent [N] hours trying to get [thing] to work.

It kept [problem].

What finally fixed it: [solution]

If you're also building [X] with AI, save this.`,
    },
  ],
  basics: [
    {
      title: "\"What is X\" explainer",
      body: `What is [AI TERM]? (actually explained)

Most explanations make this confusing. Here's the simple version:

[Analogy that makes it click]

In practice, it means:
→ [real world example 1]
→ [real world example 2]

That's it. Bookmark this for when someone asks.`,
    },
    {
      title: "Getting started guide",
      body: `How to start [AI SKILL] from zero:

Step 1: [concrete first action]
Step 2: [second step]
Step 3: [third step]

Common mistake beginners make: [mistake]

What to do instead: [fix]

Start with Step 1 today. Seriously, 10 minutes.`,
    },
    {
      title: "Myth-buster",
      body: `"[Common belief about AI]" — not quite.

Here's what's actually true:

[corrected explanation]

Why this matters:

[practical implication]

Most people get this wrong because [reason].`,
    },
    {
      title: "Analogy post",
      body: `Nobody explains [CONCEPT] well. Here's an analogy that actually works:

[CONCEPT] is like [FAMILIAR THING].

[Extend the analogy with 2-3 sentences]

So when you hear [CONCEPT], just think: [one-liner].

Save this.`,
    },
    {
      title: "\"I tried X for the first time\" beginner POV",
      body: `I tried [AI TOOL/TECHNIQUE] for the first time.

Here's my honest beginner reaction:

First 5 minutes: [feeling]
After [time]: [new feeling]
Now: [where I'm at]

For anyone who hasn't tried it yet — here's exactly how to start:

[simple first step]`,
    },
  ],
  projects: [
    {
      title: "Project reveal",
      body: `I've been quietly building [PROJECT].

It's [description].

Why I built it: [honest reason]

What I used: Claude + [tools]

Here's a look at what it actually does 👇

[video/screenshots]`,
    },
    {
      title: "Lessons from building",
      body: `I built [PROJECT] over [timeframe].

3 things I'd do differently:

1. [lesson]
2. [lesson]
3. [lesson]

The biggest surprise: [unexpected thing]

Worth it? [honest take]`,
    },
    {
      title: "Portfolio thread",
      body: `Everything I've built with AI in [timeframe]:

1. [Project] — [one line description]
2. [Project] — [one line description]
3. [Project] — [one line description]

I'm [age/background]. If I can do this, you can too.

[link to best project]`,
    },
  ],
};

const growthMoves = [
  {
    priority: "🔴 High impact",
    action: "Post screen recordings",
    detail: "Your Danastro and Balatro clone are rare. A 30-second Loom of the game running with a one-liner caption will outperform any text tweet.",
  },
  {
    priority: "🔴 High impact",
    action: "Reply to big AI accounts daily",
    detail: "Spend 15 mins/day leaving smart replies on @karpathy, @emollick, @sama, @AnthropicAI posts. One good reply = 50+ follows. This is how you grow before you have an audience.",
  },
  {
    priority: "🟡 Medium impact",
    action: "Tag the tools you use",
    detail: 'When you build with Claude, add "@AnthropicAI" — companies RT builders. Free distribution from accounts with 100k+ followers.',
  },
  {
    priority: "🟡 Medium impact",
    action: "Reframe your bio",
    detail: 'Avoid "interested in AI." Try: "High schooler shipping games with AI | Building in public | watching the future happen in real time"',
  },
  {
    priority: "🟢 Slow burn",
    action: "Write one beginner explainer per week",
    detail: "Educational content gets saved. Saves = algorithm boost. One post explaining vibe coding clearly can drive follows for months.",
  },
  {
    priority: "🟢 Slow burn",
    action: "DM founders after 3 months",
    detail: "Once you have 200-500 followers and a body of work: cold DM founders at companies you like. Link your timeline as your portfolio.",
  },
];

const pillarColor = (id) => pillars.find((p) => p.id === id)?.color || "#444";

// ─── COMPONENT ────────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [tab, setTab] = useState("plan");
  const [activePillar, setActivePillar] = useState("build");
  const [openTemplate, setOpenTemplate] = useState(null);
  const [copied, setCopied] = useState(null);
  const [expandedDay, setExpandedDay] = useState(null);

  const copy = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1600);
  };

  const TABS = ["plan", "templates", "growth"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      color: "#ddd",
      fontFamily: "'DM Serif Display', Georgia, serif",
    }}>
      {/* Top bar */}
      <div style={{
        padding: "28px 36px 0",
        borderBottom: "1px solid #161616",
        background: "#080808",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div>
              <div style={{ fontSize: 10, fontFamily: "monospace", letterSpacing: "0.25em", color: "#444", marginBottom: 4 }}>X GROWTH SYSTEM — DANIEL</div>
              <h1 style={{ margin: 0, fontSize: 26, fontWeight: 400, color: "#f0f0f0", lineHeight: 1 }}>
                Post AI content. <span style={{ color: "#c8ff00" }}>Get hired.</span>
              </h1>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {pillars.map(p => (
                <div key={p.id} style={{
                  width: 8, height: 8, borderRadius: "50%", background: p.color,
                  boxShadow: `0 0 8px ${p.color}66`
                }} />
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 0 }}>
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} style={{
                background: "none", border: "none",
                borderBottom: tab === t ? "2px solid #c8ff00" : "2px solid transparent",
                color: tab === t ? "#c8ff00" : "#555",
                padding: "10px 18px", cursor: "pointer",
                fontSize: 11, fontFamily: "monospace",
                letterSpacing: "0.15em", textTransform: "uppercase",
              }}>
                {t === "plan" ? "weekly plan" : t === "templates" ? "tweet templates" : "growth moves"}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 820, margin: "0 auto", padding: "32px 36px 60px" }}>

        {/* ── PLAN TAB ── */}
        {tab === "plan" && (
          <div>
            {/* Pillars */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 32 }}>
              {pillars.map(p => (
                <div key={p.id} style={{
                  padding: "18px 20px",
                  background: "#0e0e0e",
                  borderTop: `3px solid ${p.color}`,
                  border: `1px solid #1a1a1a`,
                  borderTopColor: p.color,
                }}>
                  <div style={{ fontSize: 18, marginBottom: 6 }}>{p.emoji}</div>
                  <div style={{ fontSize: 13, color: p.color, fontFamily: "monospace", marginBottom: 4 }}>{p.label}</div>
                  <div style={{ fontSize: 12, color: "#666", marginBottom: 8, lineHeight: 1.5 }}>{p.description}</div>
                  <div style={{ fontSize: 11, fontFamily: "monospace", color: "#444", borderTop: "1px solid #1a1a1a", paddingTop: 8 }}>
                    {p.frequency}
                  </div>
                </div>
              ))}
            </div>

            {/* Schedule */}
            <div style={{ fontSize: 11, fontFamily: "monospace", letterSpacing: "0.15em", color: "#444", marginBottom: 12 }}>WEEKLY SCHEDULE</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {schedule.map((s, i) => {
                const color = s.pillar ? pillarColor(s.pillar) : "#333";
                const isOpen = expandedDay === i;
                return (
                  <div key={i} onClick={() => setExpandedDay(isOpen ? null : i)} style={{
                    background: isOpen ? "#111" : "#0d0d0d",
                    borderLeft: `3px solid ${color}`,
                    cursor: "pointer",
                    transition: "background 0.1s",
                  }}>
                    <div style={{ display: "grid", gridTemplateColumns: "48px 130px 1fr 24px", gap: 16, padding: "14px 18px", alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontFamily: "monospace", color: "#555" }}>{s.day}</span>
                      <span style={{ fontSize: 12, color: color, fontFamily: "monospace" }}>{s.label}</span>
                      <span style={{ fontSize: 13, color: "#888" }}>{s.task}</span>
                      <span style={{ color: "#444", fontFamily: "monospace", textAlign: "right" }}>{isOpen ? "−" : "+"}</span>
                    </div>
                    {isOpen && (
                      <div style={{ padding: "0 18px 16px 82px" }}>
                        <div style={{ fontSize: 11, fontFamily: "monospace", color: "#555", marginBottom: 6, letterSpacing: "0.1em" }}>EXAMPLE TWEET</div>
                        <div style={{
                          background: "#090909",
                          border: "1px solid #1e1e1e",
                          padding: "12px 16px",
                          fontSize: 13,
                          color: "#aaa",
                          lineHeight: 1.7,
                          whiteSpace: "pre-line",
                          fontFamily: "monospace",
                        }}>{s.example}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 24, padding: "16px 20px", background: "#0e0e0e", borderLeft: "3px solid #ff6b35" }}>
              <span style={{ fontSize: 11, fontFamily: "monospace", color: "#ff6b35", letterSpacing: "0.1em" }}>YOUR EDGE </span>
              <span style={{ fontSize: 13, color: "#888", lineHeight: 1.7 }}>
                — You build actual games. Most AI accounts just talk. A 30-second clip of Danastro running beats 10 opinion tweets. Ship, record, post.
              </span>
            </div>
          </div>
        )}

        {/* ── TEMPLATES TAB ── */}
        {tab === "templates" && (
          <div>
            {/* Pillar selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
              {pillars.map(p => (
                <button key={p.id} onClick={() => { setActivePillar(p.id); setOpenTemplate(null); }} style={{
                  background: activePillar === p.id ? p.color + "18" : "none",
                  border: `1px solid ${activePillar === p.id ? p.color : "#222"}`,
                  color: activePillar === p.id ? p.color : "#555",
                  padding: "8px 16px", cursor: "pointer",
                  fontSize: 12, fontFamily: "monospace",
                  letterSpacing: "0.1em", transition: "all 0.15s",
                }}>
                  {p.emoji} {p.label}
                </button>
              ))}
            </div>

            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#444", marginBottom: 14, letterSpacing: "0.15em" }}>
              {templates[activePillar].length} TEMPLATES — click to expand
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {templates[activePillar].map((t, i) => {
                const key = `${activePillar}-${i}`;
                const isOpen = openTemplate === key;
                const c = pillarColor(activePillar);
                return (
                  <div key={i} style={{
                    background: isOpen ? "#111" : "#0c0c0c",
                    border: `1px solid ${isOpen ? "#252525" : "#161616"}`,
                    borderLeft: `3px solid ${isOpen ? c : "#1a1a1a"}`,
                    transition: "all 0.15s",
                  }}>
                    <div onClick={() => setOpenTemplate(isOpen ? null : key)} style={{
                      padding: "14px 18px", cursor: "pointer",
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                    }}>
                      <span style={{ fontSize: 13, color: isOpen ? c : "#888", fontFamily: "monospace" }}>{t.title}</span>
                      <span style={{ color: "#444", fontFamily: "monospace", fontSize: 18 }}>{isOpen ? "−" : "+"}</span>
                    </div>
                    {isOpen && (
                      <div style={{ padding: "0 18px 18px" }}>
                        <pre style={{
                          background: "#080808",
                          border: "1px solid #1a1a1a",
                          padding: "16px", margin: "0 0 12px",
                          fontSize: 13, color: "#bbb",
                          whiteSpace: "pre-wrap", fontFamily: "monospace",
                          lineHeight: 1.8,
                        }}>{t.body}</pre>
                        <button onClick={() => copy(t.body, key)} style={{
                          background: copied === key ? "#1a2e00" : "#0a0a0a",
                          border: `1px solid ${copied === key ? "#c8ff00" : "#2a2a2a"}`,
                          color: copied === key ? "#c8ff00" : "#666",
                          padding: "8px 14px", cursor: "pointer",
                          fontSize: 11, fontFamily: "monospace",
                          letterSpacing: "0.12em",
                        }}>
                          {copied === key ? "COPIED ✓" : "COPY"}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── GROWTH TAB ── */}
        {tab === "growth" && (
          <div>
            <p style={{ color: "#555", fontSize: 13, fontFamily: "monospace", marginBottom: 28 }}>
              Ranked by impact. Do the red ones first.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 40 }}>
              {growthMoves.map((g, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "120px 160px 1fr",
                  gap: 20, padding: "18px 20px",
                  background: "#0d0d0d",
                  border: "1px solid #161616",
                  alignItems: "start",
                }}>
                  <span style={{ fontSize: 12, fontFamily: "monospace", color: "#666", paddingTop: 2 }}>{g.priority}</span>
                  <span style={{ fontSize: 13, color: "#ddd", fontWeight: 600 }}>{g.action}</span>
                  <span style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>{g.detail}</span>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div style={{ fontSize: 11, fontFamily: "monospace", color: "#444", letterSpacing: "0.15em", marginBottom: 16 }}>THE 6-MONTH ARC</div>
            <div style={{ background: "#0d0d0d", border: "1px solid #161616", padding: "24px" }}>
              {[
                ["Months 1–2", "#555", "Post daily. Reply to big accounts. Experiment with all 3 pillars. Find what gets engagement."],
                ["Months 3–4", "#888", "Double down on what worked. Start getting followers from your project posts. 200–500 followers."],
                ["Months 5–6", "#bbb", "Your timeline is now a portfolio. DM founders. Apply to companies with your X as proof of work."],
                ["Month 6+", "#c8ff00", "Someone offers you something because they've been watching you build for months."],
              ].map(([phase, color, desc], i) => (
                <div key={i} style={{ display: "flex", gap: 20, marginBottom: i < 3 ? 0 : 0, alignItems: "stretch" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 20, flexShrink: 0 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0, marginTop: 18 }} />
                    {i < 3 && <div style={{ width: 1, flex: 1, background: "#1e1e1e", minHeight: 24 }} />}
                  </div>
                  <div style={{ padding: "14px 0", borderBottom: i < 3 ? "1px solid #111" : "none", flex: 1 }}>
                    <div style={{ fontSize: 11, fontFamily: "monospace", color, marginBottom: 4 }}>{phase}</div>
                    <div style={{ fontSize: 13, color: "#666", lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, padding: "16px 20px", background: "#0d0d0d", borderLeft: "3px solid #c8ff00" }}>
              <div style={{ fontSize: 11, fontFamily: "monospace", color: "#c8ff00", marginBottom: 6 }}>WHY THE BASICS PILLAR IS UNDERRATED</div>
              <p style={{ fontSize: 13, color: "#777", margin: 0, lineHeight: 1.7 }}>
                "Explain AI to beginners" content reaches people who don't follow AI accounts yet. When they find a clear explanation they share it — giving you distribution way beyond your follower count. One good explainer on vibe coding or MCP can bring in 200 followers in a day. Companies also notice educators, not just builders.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}