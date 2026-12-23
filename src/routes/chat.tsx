import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Shell } from "@/components/shell";
import { intakeContent, listClients } from "@/lib/grow/api";
import { listChat, newChat, sendChat } from "@/lib/grow/chat";

export const Route = createFileRoute("/chat")({
  validateSearch: (search: Record<string, unknown>): { prompt?: string } => {
    if (typeof search.prompt !== "string" || search.prompt.length === 0) return {};
    return { prompt: search.prompt.slice(0, 800) };
  },
  loader: async () => {
    const [chat, clients] = await Promise.all([listChat(), listClients()]);
    return { chat, clients };
  },
  component: ChatPage,
});

const LANES = [
  { id: "website", label: "Website", hint: "Pages that convert" },
  { id: "seo", label: "SEO", hint: "Local + AI search" },
  { id: "listings", label: "Listings", hint: "GBP and directories" },
  { id: "leads", label: "Leads", hint: "Magnets and follow-ups" },
  { id: "care", label: "Care", hint: "Booking and recovery" },
  { id: "ads", label: "Ads", hint: "Google to YouTube" },
  { id: "meta", label: "Meta", hint: "FB and Instagram" },
  { id: "research", label: "Research", hint: "Market and rivals" },
  { id: "design", label: "Design", hint: "Briefs and layouts" },
  { id: "outreach", label: "Outreach", hint: "Email you send" },
] as const;

type LaneId = (typeof LANES)[number]["id"];

const PROMPTS: Record<LaneId, { label: string; text: string }[]> = {
  website: [
    { label: "Create a page", text: "Create a homepage: title with the service and the place, a hero, who it is for, three services, one proof line, and a single next step. Do not invent prices, hours, or reviews." },
    { label: "Review a page", text: "Review this page in four groups: Clarity, Local search, Trust, Phone and speed. Do not invent rankings or speed scores. Page copy:\n" },
    { label: "Fix the copy", text: "Fix the weak lines. Keep the offer. Mark anything you cannot verify. Copy:\n" },
  ],
  seo: [
    { label: "Local keywords", text: "List ten local commercial search phrases a customer would type or speak for this studio. Put service and place first. Do not invent volume or rankings." },
    { label: "GEO article", text: "Outline one short article that could earn a citation in AI search: title, three section headings, and a FAQ of five questions. Prefer long-tail local commercial intent. Do not invent rankings or traffic." },
    { label: "Technical checklist", text: "Write a technical SEO checklist for this site: title, H1, NAP consistency, image alt, internal links, sitemap entry. Only checks I can run. Do not invent scores." },
    { label: "Analyze GSC", text: "Analyze only the Search Console or ranking numbers I paste. If a number is missing, say so. Do not invent clicks or positions. Numbers:\n" },
  ],
  listings: [
    { label: "GBP pack", text: "Draft Google Business Profile copy: primary category, services list, description under 750 characters, and three Q and A pairs. Flag missing hours, phone, or address. Do not invent NAP. Do not claim the listing was updated." },
    { label: "Apple and Bing", text: "Draft Apple Business Connect and Bing Places descriptions that match the same NAP and category language. Flag anything missing. Do not invent hours or phone." },
    { label: "Directory pack", text: "Draft one industry directory profile: name, category, services, and three tags. Use only facts from the studio. Mark gaps." },
    { label: "NAP audit", text: "Compare these listing snippets for name, address, and phone consistency. List mismatches only. Snippets:\n" },
  ],
  leads: [
    { label: "Lead magnet", text: "Outline one lead magnet for this studio: title, who it helps, three sections, and the next step after download. Do not invent conversion rates." },
    { label: "Landing section", text: "Write one landing section: headline, three bullets, proof line, and one form question. Do not invent results." },
    { label: "Follow-ups", text: "Draft three follow-up messages with {{first_name}}: day 0, day 2, day 5. One clear next step each. Do not say they were sent." },
    { label: "Qualify", text: "Write five short qualification questions a care agent can ask before booking. No invented policy." },
  ],
  care: [
    { label: "Booking", text: "Draft a calm booking reply: confirm interest, ask for name, phone, preferred time, and location. Do not invent availability or confirm a booking." },
    { label: "Price question", text: "Draft a reply to a price question that does not invent prices. Offer a call or form next step." },
    { label: "Delay or complaint", text: "Draft a short apology and recovery reply for a delay or complaint. Do not invent refunds or policy. Comment:\n" },
    { label: "After hours", text: "Draft an after-hours message: what we can take now, when a human will reply, and what details to leave." },
    { label: "Script pack", text: "Write a five-line care operator script for this studio: greeting, clarify need, collect details, next step, close. No invented offers." },
  ],
  ads: [
    { label: "Google", text: "Create two Google Ads search variants with local intent. Hook, offer, proof, one call to action. Do not invent prices or results. Offer:\n" },
    { label: "X", text: "Create two X Ads variants. Hook, offer, proof, one call to action. Do not invent results. Offer:\n" },
    { label: "Apple", text: "Create two Apple Ads variants. Hook, offer, proof, one call to action. Do not invent results. Offer:\n" },
    { label: "Microsoft", text: "Create two Microsoft Advertising variants. Hook, offer, proof, one call to action. Do not invent results. Offer:\n" },
    { label: "Yahoo", text: "Create two Yahoo Ads variants. Hook, offer, proof, one call to action. Do not invent results. Offer:\n" },
    { label: "YouTube", text: "Create a YouTube ad: a spoken line, on-screen text, and one call to action. Do not invent results. Offer:\n" },
    { label: "Optimize", text: "Optimize this ad for waste and clarity. Name the weak line and rewrite it. Do not invent results. Ad:\n" },
    { label: "Test", text: "Write a test plan: one change, the metric to watch, and how long to wait. Do not invent results. Ad:\n" },
    { label: "Analyze", text: "Analyze only the numbers I paste. If a number is missing, say so. Do not invent spend, clicks, or conversions. Numbers:\n" },
  ],
  meta: [
    { label: "Write", text: "Create two Meta posts, one for Facebook and one for Instagram. Do not claim they are published. Offer:\n" },
    { label: "Optimize", text: "Optimize this Meta post. Name the weak line and rewrite it. Post:\n" },
    { label: "Review", text: "Review this Meta post: claim, offer, and whether the next step is obvious. Do not invent results. Post:\n" },
    { label: "Test", text: "Write a Meta test plan: one change, the metric to watch, and how long to wait. Do not invent results." },
    { label: "Analyze", text: "Analyze only the Meta numbers I paste. If a number is missing, say so. Numbers:\n" },
  ],
  research: [
    { label: "Competitors", text: "Research competitors for this studio. Separate what you know from what needs a live source. Do not invent rankings, traffic, or revenue." },
    { label: "Places", text: "Research the places this studio serves. Name what a local customer would search. Do not invent rankings." },
    { label: "Audience", text: "Describe the audience in plain terms: who books, what they worry about, and the one proof they need. Do not invent demographics." },
    { label: "Market", text: "Sketch the market around this offer. Mark every figure that needs a live source. Do not invent market size." },
    { label: "Trends", text: "Name three current shifts that matter to this business. Mark what needs a live source. Do not invent statistics." },
    { label: "Launches", text: "Suggest one new offer to test. Say how we would know it worked. Do not invent demand or prices." },
  ],
  design: [
    { label: "Social still", text: "Write a social still brief: size, headline, one photo direction, and text that must not sit in the picture. Do not claim a file was exported." },
    { label: "Email", text: "Design one email: subject, preheader, short body, and one call to action. Use {{first_name}}. Do not say it was sent." },
    { label: "Pitch deck", text: "Outline a short pitch: slide titles and one line each. No invented metrics. Do not claim a file was exported." },
    { label: "Review", text: "Review this design note. Say what is unclear and what a customer would miss. Note:\n" },
    { label: "Test", text: "Write a checklist to test this design before it goes out: readability, one next step, and a wrong claim to remove." },
  ],
  outreach: [
    { label: "One email", text: "Draft one follow-up email I will send myself. Use {{first_name}}. Do not ask for a contact list. Do not say it was sent. Offer:\n" },
    { label: "Honest review", text: "Draft a short honest review ask I will send myself. Do not demand five stars. Do not offer a discount, gift, or entry. Do not say a review was posted." },
    { label: "Reply", text: "Draft three replies: warm, direct, and a question. Do not promise a refund. Comment:\n" },
    { label: "Steps I take", text: "Write the exact caption and the steps I should take myself in the account. Do not claim you logged in, posted, liked, or messaged anyone." },
  ],
};

const STARTERS: { lane: LaneId; label: string; text: string }[] = [
  { lane: "website", label: "Draft a homepage", text: PROMPTS.website[0].text },
  { lane: "listings", label: "GBP description pack", text: PROMPTS.listings[0].text },
  { lane: "ads", label: "Two Google Ads", text: PROMPTS.ads[0].text },
  { lane: "care", label: "Care booking script", text: PROMPTS.care[4].text },
  { lane: "seo", label: "GEO article outline", text: PROMPTS.seo[1].text },
  { lane: "leads", label: "Lead magnet outline", text: PROMPTS.leads[0].text },
];

function ChatPage() {
  const data = Route.useLoaderData();
  const prompt = Route.useSearch().prompt ?? "";
  const router = useRouter();
  const send = useServerFn(sendChat);
  const start = useServerFn(newChat);
  const intake = useServerFn(intakeContent);
  const [clientId, setClientId] = useState(data.clients[0]?.id ?? 0);
  const [lane, setLane] = useState<LaneId>("website");
  const [draft, setDraft] = useState(prompt);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (prompt) setDraft(prompt);
  }, [prompt]);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [data.chat.messages.length, busy]);

  const empty = data.chat.messages.length === 0;
  const studioName = data.clients.find((c) => c.id === clientId)?.business_name ?? "this studio";

  function applyPrompt(text: string, nextLane?: LaneId) {
    if (nextLane) setLane(nextLane);
    setDraft((current) => (current.trim() ? `${current.trim()}\n${text}` : text));
    textareaRef.current?.focus();
  }

  async function onSend() {
    if (busy || !draft.trim()) return;
    setBusy(true);
    setNote("");
    try {
      const result = await send({ data: { threadId: data.chat.thread?.id ?? "", clientId, text: draft } });
      setDraft("");
      setNote(result.model === "grok-4.5" ? "" : "Saved a checklist because Grok is not available.");
      await router.invalidate();
    } catch (err: unknown) {
      setNote(err instanceof Error ? err.message : "Could not send");
    } finally {
      setBusy(false);
    }
  }

  async function saveToPipeline(content: string, messageId: number) {
    if (!clientId) {
      setNote("Pick a studio first.");
      return;
    }
    setSavingId(messageId);
    setNote("");
    try {
      const topic = content.replace(/\s+/g, " ").trim().slice(0, 80) || "Chat draft";
      await intake({
        data: {
          clientId,
          topic,
          raw: content.slice(0, 8000),
          platform: "linkedin",
          contentType: "chat",
          campaign: lane,
        },
      });
      setNote("Saved to Pipeline. Approve it there, then queue the week.");
      await router.invalidate();
    } catch (err: unknown) {
      setNote(err instanceof Error ? err.message : "Could not save to Pipeline");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <Shell>
      <div className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-sage">Desk</p>
            <h2 className="font-display text-3xl leading-none">Chat</h2>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-muted">
              <span className="sr-only">Studio</span>
              <select
                value={clientId}
                onChange={(event) => setClientId(Number(event.target.value))}
                className="min-h-11 rounded-lg border border-line bg-surface px-3 text-fg"
              >
                {data.clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.business_name}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className="min-h-11 rounded-full border border-line px-4 text-sm text-fg"
              onClick={() => {
                void start({ data: {} })
                  .then(() => router.invalidate())
                  .catch((err: unknown) => setNote(err instanceof Error ? err.message : "Could not start a chat"));
              }}
            >
              New chat
            </button>
          </div>
        </div>

        <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
          {empty && (
            <div className="space-y-4 rounded-[var(--radius)] border border-line bg-surface p-5">
              <div>
                <p className="font-display text-2xl text-fg">What do you need for {studioName}?</p>
                <p className="mt-1 text-sm text-muted">
                  Pick a starter. The desk drafts. You copy, or save to Pipeline and approve before the week queues it.
                </p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {STARTERS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="rounded-xl border border-line bg-bg px-4 py-3 text-left transition hover:border-brass"
                    onClick={() => applyPrompt(item.text, item.lane)}
                  >
                    <span className="block text-sm font-medium text-fg">{item.label}</span>
                    <span className="mt-0.5 block text-xs text-muted">{LANES.find((l) => l.id === item.lane)?.hint}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted">Nothing is posted, mailed, or spent from this page.</p>
            </div>
          )}

          {data.chat.messages.map((message) => (
            <div key={message.id} className={message.role === "user" ? "flex justify-end" : "flex justify-start"}>
              <div
                className={`max-w-[40rem] rounded-[var(--radius)] px-4 py-3 text-sm ${
                  message.role === "user" ? "bg-surface-2 text-fg" : "border border-line bg-surface text-fg"
                }`}
              >
                <p className="mb-1 text-xs uppercase tracking-wide text-muted">{message.role === "user" ? "You" : "Desk"}</p>
                <p className="whitespace-pre-wrap">{message.content.replace(/\*\*/g, "").replace(/^#{1,3} /gm, "")}</p>
                {message.role === "assistant" && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="min-h-10 rounded-full border border-line px-3 text-sm text-fg"
                      onClick={() => {
                        void navigator.clipboard.writeText(message.content).then(() => setNote("Copied."));
                      }}
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      disabled={savingId === message.id}
                      className="min-h-10 rounded-full bg-brass px-3 text-sm font-medium text-ink disabled:opacity-60"
                      onClick={() => void saveToPipeline(message.content, message.id)}
                    >
                      {savingId === message.id ? "Saving…" : "Save to Pipeline"}
                    </button>
                    <Link to="/pipeline" className="inline-flex min-h-10 items-center rounded-full border border-line px-3 text-sm text-muted">
                      Open Pipeline
                    </Link>
                  </div>
                )}
              </div>
            </div>
          ))}

          {busy && (
            <div className="flex justify-start">
              <div className="rounded-[var(--radius)] border border-line bg-surface px-4 py-3 text-sm text-muted">
                Desk is drafting…
              </div>
            </div>
          )}
        </div>

        <form
          className="mt-3 border-t border-line pt-3"
          onSubmit={(event) => {
            event.preventDefault();
            void onSend();
          }}
        >
          <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
            {LANES.map((item) => (
              <button
                key={item.id}
                type="button"
                title={item.hint}
                className={`min-h-11 shrink-0 rounded-full px-4 text-sm ${
                  lane === item.id ? "bg-brass font-medium text-ink" : "border border-line text-fg"
                }`}
                onClick={() => setLane(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mb-2 flex gap-2 overflow-x-auto pb-1">
            {PROMPTS[lane].map((item) => (
              <button
                key={item.label}
                type="button"
                className="min-h-11 shrink-0 rounded-full border border-line px-4 text-sm text-fg hover:border-brass"
                onClick={() => applyPrompt(item.text)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="flex items-end gap-2">
            <label className="grid flex-1 gap-1 text-sm text-muted">
              Message
              <textarea
                ref={textareaRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
                    event.preventDefault();
                    void onSend();
                  }
                }}
                rows={3}
                className="min-h-11 rounded-lg border border-line bg-surface px-3 py-2 text-fg"
                placeholder="Paste a page, an ad, or numbers — or pick a prompt above."
              />
            </label>
            <button
              type="submit"
              disabled={busy || !draft.trim()}
              className="min-h-11 rounded-full bg-brass px-5 text-sm font-medium text-ink disabled:opacity-60"
            >
              {busy ? "Sending" : "Send"}
            </button>
          </div>
          {note && (
            <p className="mt-2 text-sm text-sage" role="status">
              {note}
            </p>
          )}
          <p className="mt-2 text-xs text-muted">
            ⌘/Ctrl + Enter to send. This desk does not sign into accounts or send mail. Copy the reply, or save it to Pipeline to approve and queue.
          </p>
        </form>
      </div>
    </Shell>
  );
}
