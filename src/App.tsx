import { useState } from "react";

const sections = [
  {
    id: "overview",
    icon: "🎯",
    title: "Product Overview",
    subsections: [
      {
        title: "Purpose",
        content: `An AI-powered web application that simulates real visa interview conversations using voice. Users speak directly to an AI interviewer, receive real-time spoken responses, get instant feedback on their answers, and build confidence before facing an actual consular officer.`
      },
      {
        title: "Target Users",
        rows: [
          ["Student visa applicants", "F-1, J-1 visa seekers preparing for US embassy interviews"],
          ["Work visa applicants", "H-1B, L-1, O-1 visa applicants nervous about officer questions"],
          ["Immigrant visa applicants", "CR-1, IR-1, family-based petition holders"],
          ["Language learners", "Non-native English speakers needing fluency + interview coaching"],
        ]
      },
      {
        title: "Key Value Propositions",
        bullets: [
          "Realistic voice-based simulation — not just text Q&A",
          "Instant AI feedback on clarity, confidence, and completeness",
          "Visa-type-specific question banks (F-1, H-1B, tourist, etc.)",
          "Progress tracking and session history",
          "Available 24/7 from any browser — no install required"
        ]
      }
    ]
  },
  {
    id: "architecture",
    icon: "🏗️",
    title: "System Architecture",
    subsections: [
      {
        title: "High-Level Architecture",
        diagram: true,
        diagramNodes: [
          { label: "Browser\n(React SPA)", color: "#3B82F6", x: 0 },
          { label: "API Gateway\n(Next.js / FastAPI)", color: "#8B5CF6", x: 1 },
          { label: "AI Orchestrator\n(LangChain / LlamaIndex)", color: "#10B981", x: 2 },
          { label: "LLM\n(GPT-4o / Claude)", color: "#F59E0B", x: 3 },
          { label: "TTS / STT\n(Whisper + ElevenLabs)", color: "#EF4444", x: 4 },
          { label: "Database\n(PostgreSQL + Redis)", color: "#6366F1", x: 5 },
        ]
      },
      {
        title: "Tech Stack",
        rows: [
          ["Frontend", "React 18 + TypeScript", "Vite, TailwindCSS, shadcn/ui"],
          ["Backend", "FastAPI (Python 3.11+)", "Async endpoints, WebSocket support"],
          ["LLM", "GPT-4o or Claude 3.5 Sonnet", "Via OpenAI / Anthropic SDK"],
          ["Speech-to-Text", "OpenAI Whisper API", "Real-time audio transcription"],
          ["Text-to-Speech", "ElevenLabs or Azure TTS", "Realistic, low-latency voice output"],
          ["Auth", "Auth0 or Supabase Auth", "OAuth, JWT, social login"],
          ["Database", "PostgreSQL + Redis", "Session data, caching, pub/sub"],
          ["Hosting", "Vercel (FE) + Railway/Fly.io (BE)", "Edge deployment, auto-scaling"],
          ["Storage", "AWS S3 / Cloudflare R2", "Audio file storage"],
        ],
        headers: ["Layer", "Technology", "Notes"]
      }
    ]
  },
  {
    id: "features",
    icon: "✨",
    title: "Core Features",
    subsections: [
      {
        title: "F1 — Voice Interview Simulation",
        priority: "P0",
        details: [
          { label: "Description", value: "User selects visa type, then speaks answers to AI-generated consular questions in real-time" },
          { label: "Input", value: "Microphone audio stream (PCM/WebRTC)" },
          { label: "Output", value: "AI voice response + transcript + score" },
          { label: "Latency Target", value: "< 1.5s end-to-end (STT + LLM + TTS)" },
          { label: "Supported Visa Types", value: "F-1, B-1/B-2, H-1B, J-1, CR-1, L-1, O-1" }
        ]
      },
      {
        title: "F2 — AI Feedback Engine",
        priority: "P0",
        details: [
          { label: "Description", value: "After each answer, AI scores and explains quality of response" },
          { label: "Dimensions", value: "Relevance (0–10), Confidence (0–10), Completeness (0–10), Fluency (0–10)" },
          { label: "Delivery", value: "Streamed feedback panel + summary at session end" },
          { label: "LLM Prompt", value: "Strict rubric-based evaluation prompt, per visa type" }
        ]
      },
      {
        title: "F3 — Session History & Progress",
        priority: "P1",
        details: [
          { label: "Description", value: "Dashboard showing past sessions, scores over time, weak areas" },
          { label: "Storage", value: "Session metadata in PostgreSQL, audio in S3 (optional)" },
          { label: "Retention", value: "90 days free / unlimited paid" }
        ]
      },
      {
        title: "F4 — Question Bank Management",
        priority: "P1",
        details: [
          { label: "Description", value: "Curated and AI-generated question pools per visa type" },
          { label: "Categories", value: "Intent, Ties to home country, Financial, Academic, Employment, Travel history" },
          { label: "Difficulty", value: "Easy / Medium / Hard — adapts based on user performance" }
        ]
      },
      {
        title: "F5 — Interviewer Persona",
        priority: "P2",
        details: [
          { label: "Description", value: "Choose interviewer style: Friendly, Neutral, Strict" },
          { label: "Voice", value: "Multiple TTS voices available per persona" },
          { label: "Behavior", value: "Strict mode asks follow-up questions; Friendly provides hints" }
        ]
      }
    ]
  },
  {
    id: "api",
    icon: "🔌",
    title: "API Specification",
    subsections: [
      {
        title: "REST Endpoints",
        apis: [
          { method: "POST", path: "/api/sessions", desc: "Create a new interview session", auth: true },
          { method: "GET", path: "/api/sessions/:id", desc: "Get session details + transcript", auth: true },
          { method: "POST", path: "/api/sessions/:id/answer", desc: "Submit audio answer (base64 or stream)", auth: true },
          { method: "GET", path: "/api/sessions/:id/feedback", desc: "Get AI feedback for latest answer", auth: true },
          { method: "GET", path: "/api/questions/:visaType", desc: "Get question bank for visa type", auth: false },
          { method: "GET", path: "/api/users/me/history", desc: "Get session history for current user", auth: true },
          { method: "DELETE", path: "/api/sessions/:id", desc: "Delete a session and associated data", auth: true },
        ]
      },
      {
        title: "WebSocket Events",
        apis: [
          { method: "WS→", path: "audio_chunk", desc: "Client streams raw audio bytes" },
          { method: "←WS", path: "transcript_partial", desc: "Server streams STT partial transcript" },
          { method: "←WS", path: "transcript_final", desc: "Final STT transcript for the answer" },
          { method: "←WS", path: "ai_response_audio", desc: "TTS audio stream of AI interviewer response" },
          { method: "←WS", path: "feedback", desc: "JSON feedback object for the answer" },
          { method: "←WS", path: "next_question", desc: "Next question text + audio" },
        ]
      }
    ]
  },
  {
    id: "performance",
    icon: "⚡",
    title: "Performance & Latency",
    subsections: [
      {
        title: "Latency Budget (End-to-End Voice Turn)",
        rows: [
          ["Audio capture & encode", "~50ms", "Browser MediaRecorder API"],
          ["Network upload to backend", "~80ms", "WebSocket, compressed audio"],
          ["Speech-to-Text (Whisper)", "~300ms", "OpenAI Whisper API"],
          ["LLM generation (first token)", "~400ms", "GPT-4o with streaming"],
          ["Text-to-Speech generation", "~300ms", "ElevenLabs streaming"],
          ["Network download to browser", "~80ms", "Audio stream"],
          ["Audio playback start", "~50ms", "Web Audio API"],
          ["🎯 Total Target", "< 1,260ms", "P95 target: 1,500ms"],
        ],
        headers: ["Step", "Budget", "Notes"]
      },
      {
        title: "Scalability Targets",
        rows: [
          ["Concurrent sessions", "500+", "Horizontal pod scaling"],
          ["Audio processing throughput", "1,000 req/min", "STT + TTS parallelism"],
          ["API response time (non-voice)", "< 200ms", "p95"],
          ["Uptime SLA", "99.9%", "~8.7 hrs/year downtime budget"],
        ],
        headers: ["Metric", "Target", "Strategy"]
      }
    ]
  },
  {
    id: "security",
    icon: "🔒",
    title: "Security & Privacy",
    subsections: [
      {
        title: "Authentication & Authorization",
        bullets: [
          "JWT-based session tokens (short-lived, 1h access + 7d refresh)",
          "OAuth 2.0 social login (Google, Apple)",
          "Role-based access: Free, Pro, Admin",
          "All API endpoints require Bearer token except public question banks"
        ]
      },
      {
        title: "Data Privacy",
        bullets: [
          "Audio recordings NOT stored by default — opt-in only",
          "Transcripts stored encrypted at rest (AES-256)",
          "GDPR-compliant: Right to access, delete, and export data",
          "No audio/transcript data shared with third-party ad networks",
          "Whisper API calls: data not used for model training (Enterprise tier)"
        ]
      },
      {
        title: "Compliance",
        rows: [
          ["GDPR", "EU users: consent banner, DPA with processors, right to erasure"],
          ["CCPA", "CA users: opt-out of data sale (N/A — data not sold)"],
          ["SOC 2 Type II", "Target: Year 2 of operations"],
          ["HTTPS / TLS 1.3", "All traffic encrypted in transit"],
          ["CSP Headers", "Strict Content-Security-Policy; no inline scripts"],
        ]
      }
    ]
  },
  {
    id: "ux",
    icon: "🎨",
    title: "UX & Accessibility",
    subsections: [
      {
        title: "User Flow",
        flow: [
          "1. Sign up / Log in",
          "2. Select visa type",
          "3. Choose interviewer persona & difficulty",
          "4. Pre-interview checklist (mic test, quiet environment)",
          "5. Live interview session (voice turns)",
          "6. Post-session feedback dashboard",
          "7. Review transcript + retry weak questions"
        ]
      },
      {
        title: "Accessibility Requirements",
        bullets: [
          "WCAG 2.1 AA compliance minimum",
          "Full keyboard navigation — no mouse required",
          "Screen-reader compatible (ARIA labels on all interactive elements)",
          "Captions/transcripts shown in real-time alongside audio",
          "Text-only mode for users who can't use microphone",
          "Minimum 4.5:1 color contrast ratio"
        ]
      },
      {
        title: "Browser Support",
        rows: [
          ["Chrome 110+", "✅ Full support", "Primary target browser"],
          ["Firefox 115+", "✅ Full support", "MediaRecorder API stable"],
          ["Safari 16+", "⚠️ Partial", "WebRTC quirks; polyfill needed"],
          ["Edge 110+", "✅ Full support", "Chromium-based"],
          ["Mobile Chrome (Android)", "✅ Full support", "Mic permissions required"],
          ["Mobile Safari (iOS 16+)", "⚠️ Partial", "Background audio limitations"],
        ],
        headers: ["Browser", "Status", "Notes"]
      }
    ]
  },
  {
    id: "milestones",
    icon: "🗓️",
    title: "Milestones & Timeline",
    subsections: [
      {
        title: "Development Phases",
        phases: [
          {
            phase: "Phase 1 — MVP",
            duration: "6 weeks",
            color: "#3B82F6",
            items: ["Basic voice capture + STT", "LLM interview simulation", "TTS playback", "3 visa types (F-1, B-2, H-1B)", "Simple session history"]
          },
          {
            phase: "Phase 2 — Beta",
            duration: "4 weeks",
            color: "#8B5CF6",
            items: ["Feedback scoring engine", "User auth + dashboard", "Question bank editor (admin)", "Persona selection", "Mobile web support"]
          },
          {
            phase: "Phase 3 — Launch",
            duration: "3 weeks",
            color: "#10B981",
            items: ["All 7 visa types", "Progress analytics", "Payments (Stripe)", "GDPR compliance", "Load testing + hardening"]
          },
          {
            phase: "Phase 4 — Growth",
            duration: "Ongoing",
            color: "#F59E0B",
            items: ["Adaptive difficulty AI", "Community question packs", "Offline mode (PWA)", "Native mobile apps", "B2B / institution licensing"]
          }
        ]
      }
    ]
  }
];

const priorityColors = { P0: "#EF4444", P1: "#F59E0B", P2: "#6366F1" };
const methodColors = {
  "POST": "#10B981", "GET": "#3B82F6", "DELETE": "#EF4444",
  "WS→": "#8B5CF6", "←WS": "#F59E0B"
};

export default function TechSpec() {
  const [active, setActive] = useState("overview");
  const [expanded, setExpanded] = useState({});

  const toggleExpand = (key) => setExpanded(e => ({ ...e, [key]: !e[key] }));
  const section = sections.find(s => s.id === active);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      background: "#0D0F14",
      minHeight: "100vh",
      color: "#E2E8F0",
      display: "flex",
    }}>
      {/* Sidebar */}
      <div style={{
        width: 220,
        background: "#080A0F",
        borderRight: "1px solid #1E2433",
        padding: "24px 0",
        flexShrink: 0,
        position: "sticky",
        top: 0,
        height: "100vh",
        overflowY: "auto"
      }}>
        <div style={{ padding: "0 20px 24px", borderBottom: "1px solid #1E2433" }}>
          <div style={{ fontSize: 11, letterSpacing: 3, color: "#475569", textTransform: "uppercase", marginBottom: 6 }}>Technical Spec</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#F1F5F9", lineHeight: 1.3 }}>AI Voice Chat</div>
          <div style={{ fontSize: 12, color: "#64748B", marginTop: 4 }}>Visa Interview Prep</div>
        </div>
        <nav style={{ padding: "12px 0" }}>
          {sections.map(s => (
            <button key={s.id} onClick={() => setActive(s.id)} style={{
              display: "flex", alignItems: "center", gap: 10, width: "100%",
              padding: "10px 20px", background: active === s.id ? "#1E2433" : "transparent",
              border: "none", cursor: "pointer", textAlign: "left",
              borderLeft: active === s.id ? "3px solid #3B82F6" : "3px solid transparent",
              color: active === s.id ? "#F1F5F9" : "#64748B", fontSize: 13,
              transition: "all 0.15s"
            }}>
              <span style={{ fontSize: 16 }}>{s.icon}</span>
              <span style={{ fontFamily: "'Georgia', serif" }}>{s.title}</span>
            </button>
          ))}
        </nav>
        <div style={{ padding: "20px", borderTop: "1px solid #1E2433", marginTop: "auto" }}>
          <div style={{ fontSize: 11, color: "#334155" }}>v1.0 · March 2026</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "40px 48px", overflowY: "auto", maxWidth: 900 }}>
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 12, color: "#475569", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
            {section.icon} {section.id}
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 700, color: "#F8FAFC", margin: 0, letterSpacing: -0.5 }}>
            {section.title}
          </h1>
          <div style={{ height: 2, width: 60, background: "#3B82F6", marginTop: 12, borderRadius: 1 }} />
        </div>

        {section.subsections.map((sub, i) => (
          <div key={i} style={{ marginBottom: 36 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 12, marginBottom: 16,
              cursor: "pointer"
            }} onClick={() => toggleExpand(`${section.id}-${i}`)}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "#CBD5E1", margin: 0, letterSpacing: 0.3 }}>
                {sub.title}
              </h2>
              {sub.priority && (
                <span style={{
                  fontSize: 10, fontWeight: 700, letterSpacing: 1, padding: "2px 8px",
                  background: priorityColors[sub.priority] + "22",
                  color: priorityColors[sub.priority], borderRadius: 4,
                  border: `1px solid ${priorityColors[sub.priority]}44`
                }}>{sub.priority}</span>
              )}
              <span style={{ marginLeft: "auto", color: "#475569", fontSize: 14 }}>
                {expanded[`${section.id}-${i}`] === false ? "▶" : "▼"}
              </span>
            </div>

            {expanded[`${section.id}-${i}`] !== false && (
              <div>
                {/* Plain text */}
                {sub.content && (
                  <p style={{ color: "#94A3B8", lineHeight: 1.8, fontSize: 14, margin: 0 }}>{sub.content}</p>
                )}

                {/* Bullets */}
                {sub.bullets && (
                  <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                    {sub.bullets.map((b, bi) => (
                      <li key={bi} style={{ display: "flex", gap: 10, padding: "6px 0", color: "#94A3B8", fontSize: 14, borderBottom: "1px solid #1E2433" }}>
                        <span style={{ color: "#3B82F6", flexShrink: 0 }}>→</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Table */}
                {sub.rows && !sub.apis && (
                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                      {sub.headers && (
                        <thead>
                          <tr>
                            {sub.headers.map((h, hi) => (
                              <th key={hi} style={{ textAlign: "left", padding: "8px 12px", color: "#475569", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", borderBottom: "1px solid #1E2433" }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                      )}
                      <tbody>
                        {sub.rows.map((row, ri) => (
                          <tr key={ri} style={{ background: ri % 2 === 0 ? "transparent" : "#0D0F14" }}>
                            {row.map((cell, ci) => (
                              <td key={ci} style={{ padding: "10px 12px", color: ci === 0 ? "#CBD5E1" : "#64748B", borderBottom: "1px solid #1E2433", fontWeight: ci === 0 ? 600 : 400 }}>
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Feature details */}
                {sub.details && (
                  <div style={{ background: "#080A0F", border: "1px solid #1E2433", borderRadius: 8, overflow: "hidden" }}>
                    {sub.details.map((d, di) => (
                      <div key={di} style={{ display: "flex", gap: 20, padding: "12px 16px", borderBottom: di < sub.details.length - 1 ? "1px solid #1E2433" : "none" }}>
                        <div style={{ width: 160, flexShrink: 0, fontSize: 12, color: "#475569", letterSpacing: 0.5, paddingTop: 1 }}>{d.label}</div>
                        <div style={{ fontSize: 13, color: "#94A3B8" }}>{d.value}</div>
                      </div>
                    ))}
                  </div>
                )}

                {/* API endpoints */}
                {sub.apis && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {sub.apis.map((api, ai) => (
                      <div key={ai} style={{ display: "flex", alignItems: "center", gap: 12, background: "#080A0F", border: "1px solid #1E2433", borderRadius: 6, padding: "10px 14px" }}>
                        <span style={{
                          fontSize: 11, fontWeight: 700, padding: "2px 8px",
                          background: (methodColors[api.method] || "#6366F1") + "22",
                          color: methodColors[api.method] || "#6366F1",
                          borderRadius: 4, flexShrink: 0, fontFamily: "monospace", letterSpacing: 0.5
                        }}>{api.method}</span>
                        <code style={{ fontSize: 13, color: "#CBD5E1", flex: 1, fontFamily: "monospace" }}>{api.path}</code>
                        <span style={{ fontSize: 12, color: "#64748B" }}>{api.desc}</span>
                        {api.auth !== undefined && (
                          <span style={{ fontSize: 10, color: api.auth ? "#10B981" : "#475569", flexShrink: 0 }}>
                            {api.auth ? "🔐" : "🌐"}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Flow */}
                {sub.flow && (
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {sub.flow.map((step, si) => (
                      <div key={si} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#1E2433", border: "1px solid #3B82F6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#3B82F6", fontWeight: 700, flexShrink: 0 }}>{si + 1}</div>
                        <div style={{ fontSize: 13, color: "#94A3B8" }}>{step.replace(/^\d+\.\s/, "")}</div>
                        {si < sub.flow.length - 1 && (
                          <div style={{ position: "absolute", display: "none" }} />
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Phases */}
                {sub.phases && (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    {sub.phases.map((ph, pi) => (
                      <div key={pi} style={{ background: "#080A0F", border: `1px solid ${ph.color}33`, borderTop: `3px solid ${ph.color}`, borderRadius: 8, padding: 16 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                          <div style={{ fontSize: 14, fontWeight: 600, color: "#CBD5E1" }}>{ph.phase}</div>
                          <div style={{ fontSize: 12, color: ph.color, background: ph.color + "22", padding: "2px 8px", borderRadius: 4 }}>{ph.duration}</div>
                        </div>
                        <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                          {ph.items.map((item, ii) => (
                            <li key={ii} style={{ fontSize: 12, color: "#64748B", padding: "3px 0", borderBottom: "1px solid #1E2433", display: "flex", gap: 8 }}>
                              <span style={{ color: ph.color }}>✓</span> {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Architecture diagram */}
                {sub.diagram && (
                  <div style={{ background: "#080A0F", border: "1px solid #1E2433", borderRadius: 8, padding: 24, overflowX: "auto" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 0, minWidth: 700 }}>
                      {sub.diagramNodes.map((node, ni) => (
                        <div key={ni} style={{ display: "flex", alignItems: "center" }}>
                          <div style={{
                            background: node.color + "22", border: `1px solid ${node.color}66`,
                            borderRadius: 8, padding: "12px 16px", textAlign: "center",
                            minWidth: 100
                          }}>
                            <div style={{ fontSize: 12, color: node.color, fontWeight: 600, whiteSpace: "pre", lineHeight: 1.4 }}>{node.label}</div>
                          </div>
                          {ni < sub.diagramNodes.length - 1 && (
                            <div style={{ padding: "0 8px", color: "#334155", fontSize: 18 }}>→</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}