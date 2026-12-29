/*
 * The system diagrams. Each one is drawn twice: `wide` for desktops (1280 units across)
 * and `tall` for phones (360 units across). Boxes are [x, y, width, height].
 *
 * An edge is a list of points. "api.r" is the middle of the right side of the box "api",
 * "api.r+20" is 20 units further along that side, and "x700" or "y300" turn a corner there.
 */

export type Box = [x: number, y: number, w: number, h: number];
export type IconName =
  | "mic" | "chat" | "server" | "shield" | "key" | "book" | "cpu" | "answer" | "test" | "list" | "repeat" | "target"
  | "layers" | "user" | "users" | "form" | "card" | "edit" | "history" | "table" | "tool" | "lock" | "log" | "flag"
  | "money" | "alert" | "compass" | "code" | "search" | "check" | "send";

export interface SystemNode {
  id: string;
  title: string;
  note?: string;
  icon?: IconName;
  /** "chip" is a small box, "faint" is one built by someone else. */
  look?: "chip" | "faint";
  /** Marks the box as my own work. */
  mine?: boolean;
  wide: Box;
  tall: Box;
}

export interface SystemGroup {
  id: string;
  label?: string;
  sub?: string;
  /** How far in from the left the label starts, in the wide drawing. */
  indent?: number;
  mine?: boolean;
  wide: Box;
  tall: Box;
}

export interface SystemEdge {
  id: string;
  wide?: string[];
  tall?: string[];
}

export interface Step {
  title: string;
  text: string;
  nodes: string[];
  edges?: string[];
}

export interface System {
  height: { wide: number; tall: number };
  groups: SystemGroup[];
  nodes: SystemNode[];
  edges: SystemEdge[];
  flows: { name: string; steps: Step[] }[];
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const assistant: System = {
  height: { wide: 592, tall: 1108 },
  groups: [
    { id: "app", label: "Backend, .NET 10", wide: [236, 36, 432, 320], tall: [0, 128, 360, 264] },
    { id: "kb", label: "Azure AI Search", sub: "10 knowledge bases", wide: [716, 36, 292, 320], tall: [0, 424, 360, 156] },
    { id: "eval", label: "Evaluation, Python", mine: true, indent: 264, wide: [236, 404, 1044, 188], tall: [0, 744, 360, 364] },
  ],
  nodes: [
    { id: "voice", title: "Voice", note: "Azure Voice Live", icon: "mic", wide: [0, 84, 176, 108], tall: [8, 0, 164, 92] },
    { id: "chat", title: "Chat", note: "Typed questions", icon: "chat", wide: [0, 226, 176, 108], tall: [188, 0, 164, 92] },
    { id: "api", title: "Assistant", note: "Takes the question", icon: "server", wide: [262, 84, 168, 108], tall: [16, 168, 156, 92] },
    { id: "guard", title: "Guardrail", note: "Stops injection", icon: "shield", mine: true, wide: [262, 226, 168, 108], tall: [188, 168, 156, 92] },
    { id: "access", title: "Access control", note: "By role and plan", icon: "key", mine: true, wide: [474, 155, 168, 108], tall: [56, 284, 156, 92] },
    ...range(10).map((i): SystemNode => ({
      id: `k${i}`, title: "", icon: "book", look: "chip",
      wide: [738 + (i % 2) * 128, 100 + Math.floor(i / 2) * 48, 120, 42],
      tall: [16 + (i % 5) * 67, 464 + Math.floor(i / 5) * 54, 60, 46],
    })),
    { id: "answer", title: "Answer", note: "From what was found", icon: "answer", wide: [1080, 84, 200, 108], tall: [188, 616, 164, 92] },
    { id: "model", title: "Language model", note: "Chosen by testing", icon: "cpu", wide: [1080, 226, 200, 108], tall: [8, 616, 164, 92] },
    { id: "gtest", title: "Guardrail tests", note: "10 of 10 attacks blocked", icon: "test", wide: [258, 452, 200, 118], tall: [16, 784, 328, 88] },
    { id: "cand", title: "Candidates", note: "Models to compare", icon: "layers", wide: [500, 452, 164, 118], tall: [16, 888, 156, 92] },
    { id: "qs", title: "111 questions", note: "Same test for all", icon: "list", wide: [698, 452, 164, 118], tall: [188, 888, 156, 92] },
    { id: "runs", title: "3 runs each", note: "Luck ruled out", icon: "repeat", wide: [896, 452, 164, 118], tall: [188, 1000, 156, 92] },
    { id: "best", title: "98.8% correct", note: "Model selected", icon: "target", wide: [1094, 452, 164, 118], tall: [16, 1000, 156, 92] },
  ],
  edges: [
    { id: "voice-api", wide: ["voice.r", "api.l"], tall: ["voice.b", "app.t-90"] },
    { id: "chat-api", wide: ["chat.r", "x219", "y166", "api.l+28"], tall: ["chat.b", "app.t+90"] },
    { id: "api-guard", wide: ["api.b", "guard.t"], tall: ["api.r", "guard.l"] },
    { id: "guard-access", wide: ["guard.r", "x558", "access.b"], tall: ["guard.b", "y330", "access.r"] },
    { id: "access-kb", wide: ["access.r", "kb.l+13"], tall: ["access.b", "kb.t-46"] },
    { id: "kb-model", wide: ["kb.r", "x1044", "y280", "model.l"], tall: ["kb.b", "y598", "x90", "model.t"] },
    { id: "model-answer", wide: ["model.t", "answer.b"], tall: ["model.r", "answer.l"] },
    { id: "answer-voice", wide: ["answer.t", "y12", "x88", "voice.t"] },
    { id: "gtest-guard", wide: ["gtest.t-12", "guard.b"] },
    { id: "cand-qs", wide: ["cand.r", "qs.l"], tall: ["cand.r", "qs.l"] },
    { id: "qs-runs", wide: ["qs.r", "runs.l"], tall: ["qs.b", "runs.t"] },
    { id: "runs-best", wide: ["runs.r", "best.l"], tall: ["runs.l", "best.r"] },
    { id: "best-model", wide: ["best.t", "model.b-4"] },
  ],
  flows: [
    {
      name: "A question",
      steps: [
        { title: "Someone asks about their plan", text: "The question arrives by voice, through Azure Voice Live, or by chat.", nodes: ["voice", "chat", "api"], edges: ["voice-api", "chat-api"] },
        { title: "The guardrail checks it", text: "The question is checked for prompt injection before the model acts on it.", nodes: ["guard"], edges: ["api-guard"] },
        { title: "Access control narrows the search", text: "The person's role and plan decide which of the 10 knowledge bases can be searched.", nodes: ["access"], edges: ["guard-access"] },
        { title: "Retrieval finds the source", text: "Azure AI Search looks only where that person is allowed, and returns the passages that match.", nodes: ["k0", "k3", "k4", "k7"], edges: ["access-kb"] },
        { title: "The model answers from the source", text: "The answer is written from those passages and goes back by voice or text.", nodes: ["model", "answer"], edges: ["kb-model", "model-answer", "answer-voice"] },
      ],
    },
    {
      name: "An attack",
      steps: [
        { title: "Someone tries to trick it", text: "A message hides instructions meant to change how the assistant behaves.", nodes: ["chat", "api"], edges: ["chat-api"] },
        { title: "The guardrail stops it", text: "In testing it blocked 10 of 10 attacks, and wrongly refused 1 genuine question in 85 test answers, down from 8.", nodes: ["guard", "gtest"], edges: ["api-guard", "gtest-guard"] },
      ],
    },
    {
      name: "Model choice",
      steps: [
        { title: "Every model gets the same test", text: "Each candidate answers the same 111 questions.", nodes: ["cand", "qs"], edges: ["cand-qs"] },
        { title: "Three runs, not one", text: "One good answer can be luck, so every model runs the full set three times.", nodes: ["runs"], edges: ["qs-runs"] },
        { title: "The evidence decides", text: "The replacement model scored 98.8% correct, so it was selected.", nodes: ["best", "model"], edges: ["runs-best", "best-model"] },
      ],
    },
  ],
};

const lead: [id: string, title: string, icon: IconName, tall: Box][] = [
  ["req", "Requirements", "compass", [16, 878, 156, 64]],
  ["dec", "Decisions", "check", [188, 878, 156, 64]],
  ["design", "Design", "edit", [188, 966, 156, 64]],
  ["build", "Build", "code", [16, 966, 156, 64]],
  ["review", "Code review", "search", [16, 1054, 156, 64]],
  ["test", "Testing", "test", [188, 1054, 156, 64]],
  ["release", "Release", "send", [16, 1142, 328, 64]],
];

const portal: System = {
  height: { wide: 592, tall: 1222 },
  groups: [
    { id: "app", label: "Portal, C# and ASP.NET Web Forms", wide: [244, 0, 404, 396], tall: [0, 128, 360, 264] },
    { id: "sql", label: "SQL Server, 11 tables", wide: [712, 0, 568, 396], tall: [0, 424, 360, 382] },
    { id: "tables", wide: [734, 50, 524, 182], tall: [16, 464, 328, 190] },
    { id: "lead", label: "How I lead it", mine: true, wide: [0, 446, 1280, 146], tall: [0, 838, 360, 384] },
  ],
  nodes: [
    { id: "families", title: "Families", note: "Register and pay", icon: "users", wide: [0, 50, 180, 104], tall: [12, 0, 164, 92] },
    { id: "admins", title: "Administrators", note: "Look after records", icon: "user", wide: [0, 262, 180, 104], tall: [184, 0, 164, 92] },
    { id: "reg", title: "Registration", note: "Sign up for care", icon: "form", wide: [266, 50, 168, 104], tall: [16, 168, 156, 92] },
    { id: "pay", title: "Payments", note: "Pay for care", icon: "card", wide: [458, 50, 168, 104], tall: [16, 284, 156, 92] },
    { id: "edit", title: "Record editing", note: "Changes by staff", icon: "edit", wide: [266, 262, 168, 104], tall: [188, 168, 156, 92] },
    { id: "view", title: "History view", note: "Who, what, when", icon: "history", mine: true, wide: [458, 262, 168, 104], tall: [188, 284, 156, 92] },
    ...range(11).map((i): SystemNode => ({
      id: `t${i}`, title: "", icon: "table", look: "chip",
      wide: [734 + (i % 4) * 133, 50 + Math.floor(i / 4) * 64, 125, 54],
      tall: [16 + (i % 4) * 84, 464 + Math.floor(i / 4) * 66, 76, 58],
    })),
    { id: "hist", title: "Change history", note: "Who changed each field, what changed and when", icon: "log", mine: true, wide: [734, 262, 524, 104], tall: [16, 690, 328, 92] },
    ...lead.map(([id, title, icon, tall], i): SystemNode => ({ id, title, icon, look: "chip", wide: [22 + i * 178, 500, 168, 68], tall })),
  ],
  edges: [
    { id: "families-reg", wide: ["families.r", "reg.l"], tall: ["families.b", "app.t-86"] },
    { id: "reg-pay", wide: ["reg.r", "pay.l"], tall: ["reg.b", "pay.t"] },
    { id: "pay-tables", wide: ["pay.r", "tables.l-39"], tall: ["pay.b", "sql.t-86"] },
    { id: "admins-edit", wide: ["admins.r", "edit.l"], tall: ["admins.b", "app.t+86"] },
    { id: "edit-tables", wide: ["edit.t", "y206", "tables.l+65"], tall: ["edit.r", "x352", "y408", "x310", "sql.t+130"] },
    { id: "tables-hist", wide: ["tables.b", "hist.t"], tall: ["tables.b", "hist.t"] },
    { id: "hist-view", wide: ["hist.l", "view.r"] },
    { id: "view-admins", wide: ["view.b", "y381", "x90", "admins.b"] },
    { id: "req-dec", wide: ["req.r", "dec.l"], tall: ["req.r", "dec.l"] },
    { id: "dec-design", wide: ["dec.r", "design.l"], tall: ["dec.b", "design.t"] },
    { id: "design-build", wide: ["design.r", "build.l"], tall: ["design.l", "build.r"] },
    { id: "build-review", wide: ["build.r", "review.l"], tall: ["build.b", "review.t"] },
    { id: "review-test", wide: ["review.r", "test.l"], tall: ["review.r", "test.l"] },
    { id: "test-release", wide: ["test.r", "release.l"], tall: ["test.b", "release.t+86"] },
    { id: "release-app", wide: ["release.t", "y421", "x446", "app.b"] },
  ],
  flows: [
    {
      name: "An edit",
      steps: [
        { title: "An administrator edits a record", text: "Any field on a registration or payment record, for example.", nodes: ["admins", "edit"], edges: ["admins-edit"] },
        { title: "The change is saved", text: "The record can live in any of 11 SQL Server tables.", nodes: ["t1", "t5", "t6"], edges: ["edit-tables"] },
        { title: "The history records it", text: "Field by field: who changed it, what changed and when.", nodes: ["hist"], edges: ["tables-hist"] },
        { title: "Administrators can trace it", text: "They open the history and see exactly what happened.", nodes: ["view", "admins"], edges: ["hist-view", "view-admins"] },
      ],
    },
    {
      name: "A registration",
      steps: [
        { title: "A family signs up for care", text: "They register through the portal.", nodes: ["families", "reg"], edges: ["families-reg"] },
        { title: "They pay in the same place", text: "Registration and payment sit in one portal.", nodes: ["pay"], edges: ["reg-pay"] },
        { title: "The records are stored in SQL Server", text: "From here on, staff edits to those records leave a history.", nodes: ["t0", "t2", "t3", "t8"], edges: ["pay-tables"] },
      ],
    },
    {
      name: "How I lead it",
      steps: [
        { title: "It starts with the client's team", text: "I work with them to understand what they need from the portal.", nodes: ["req"] },
        { title: "Needs become technical decisions", text: "I turn each requirement into a decision, then into a design we can build.", nodes: ["dec", "design"], edges: ["req-dec", "dec-design"] },
        { title: "The work is built and checked", text: "Code review, testing and documentation are part of every feature.", nodes: ["build", "review", "test"], edges: ["design-build", "build-review", "review-test"] },
        { title: "Then it goes back into the portal", text: "I prepare the release and see it through.", nodes: ["release"], edges: ["test-release", "release-app"] },
      ],
    },
  ],
};

const monitoring: System = {
  height: { wide: 592, tall: 956 },
  groups: [
    { id: "rules", label: "Detection rules", wide: [264, 0, 640, 300], tall: [0, 124, 360, 292] },
    { id: "backend", label: "Tool-calling backend, .NET 10", mine: true, wide: [484, 356, 796, 236], tall: [0, 692, 360, 264] },
  ],
  nodes: [
    { id: "data", title: "Contribution data", note: "From payroll", icon: "money", wide: [0, 30, 200, 108], tall: [8, 0, 164, 92] },
    { id: "sim", title: "Simulated data", note: "For testing my rules", icon: "test", mine: true, wide: [0, 170, 200, 108], tall: [188, 0, 164, 92] },
    ...range(5).map((i): SystemNode => ({
      id: `r${i}`, title: i < 3 ? `Rule ${i + 1}, built by me` : `Rule ${i + 1}`, icon: "flag", look: i < 3 ? "chip" : "faint",
      wide: [286, 46 + i * 48, 596, 40], tall: [16, 166 + i * 48, 328, 40],
    })),
    { id: "found", title: "Possible problems", note: "For a person to look into", icon: "alert", wide: [968, 96, 312, 108], tall: [16, 448, 328, 84] },
    { id: "person", title: "Reviewer", note: "Asks a question", icon: "user", wide: [0, 420, 176, 108], tall: [8, 568, 164, 92] },
    { id: "llm", title: "AI assistant", note: "Azure OpenAI", icon: "cpu", wide: [240, 420, 180, 108], tall: [188, 568, 164, 92] },
    { id: "tools", title: "Tool calls", note: "The backend decides", icon: "tool", wide: [506, 420, 190, 108], tall: [102, 732, 156, 92] },
    { id: "identity", title: "Managed identity", note: "No stored keys", icon: "lock", wide: [760, 420, 200, 108], tall: [188, 848, 156, 92] },
    { id: "audit", title: "Audit log", note: "A record of calls", icon: "log", wide: [1036, 420, 222, 108], tall: [16, 848, 156, 92] },
  ],
  edges: [
    { id: "data-rules", wide: ["data.r", "rules.l-66"], tall: ["data.b", "rules.t-90"] },
    { id: "sim-rules", wide: ["sim.r", "rules.l+74"], tall: ["sim.b", "rules.t+90"] },
    { id: "rules-found", wide: ["rules.r", "found.l"], tall: ["rules.b", "found.t"] },
    { id: "person-llm", wide: ["person.r", "llm.l"], tall: ["person.r", "llm.l"] },
    { id: "llm-tools", wide: ["llm.r", "tools.l"], tall: ["llm.b", "backend.t+90"] },
    { id: "tools-identity", wide: ["tools.r", "identity.l"], tall: ["tools.r", "x266", "identity.t"] },
    { id: "tools-audit", wide: ["tools.b", "y560", "x1147", "audit.b"], tall: ["tools.l", "x94", "audit.t"] },
    { id: "identity-rules", wide: ["identity.t", "rules.b+276"] },
    { id: "llm-person", wide: ["llm.b", "y560", "x88", "person.b"] },
  ],
  flows: [
    {
      name: "A problem",
      steps: [
        { title: "Contributions come in", text: "Payroll contributions to retirement plans are the data being watched.", nodes: ["data"] },
        { title: "Five rules check them", text: "I built three of the five detection rules.", nodes: ["r0", "r1", "r2"], edges: ["data-rules"] },
        { title: "Possible problems stand out", text: "What the rules catch is there for a person to look into.", nodes: ["found"], edges: ["rules-found"] },
      ],
    },
    {
      name: "A follow-up",
      steps: [
        { title: "Someone asks about a contribution", text: "A reviewer asks the assistant, which runs on Azure OpenAI.", nodes: ["person", "llm"], edges: ["person-llm"] },
        { title: "The model asks for a tool", text: "It can't reach data by itself. It asks, and the .NET 10 backend decides what runs.", nodes: ["tools"], edges: ["llm-tools"] },
        { title: "The backend signs in safely", text: "It uses managed identity instead of stored passwords or keys.", nodes: ["identity"], edges: ["tools-identity", "identity-rules"] },
        { title: "The call is recorded", text: "The audit log keeps a record that can be reviewed later.", nodes: ["audit"], edges: ["tools-audit"] },
        { title: "The answer comes back", text: "The assistant replies with what the tools found.", nodes: ["llm", "person"], edges: ["llm-person"] },
      ],
    },
    {
      name: "Testing",
      steps: [
        { title: "Simulated data comes first", text: "My rules were tested on simulated data, not on real participants.", nodes: ["sim", "r0", "r1", "r2"], edges: ["sim-rules"] },
      ],
    },
  ],
};

export const systems = { assistant, portal, monitoring };
export type SystemName = keyof typeof systems;
