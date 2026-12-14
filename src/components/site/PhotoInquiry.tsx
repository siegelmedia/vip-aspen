import { useEffect, useMemo, useState, type FormEvent } from "react";
import { COMPANY, WHATSAPP_NUMBER } from "@/data/constants";
import { trackEvent } from "@/lib/analytics";

export interface PhotoPackageOption {
  id: string;
  name: string;
  detail: string;
}

/** Aspen's date today as YYYY-MM-DD (the shoot calendar runs on Aspen time). */
const aspenToday = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver", year: "numeric", month: "2-digit", day: "2-digit" }).format(
    new Date(),
  );
const pad = (n: number) => String(n).padStart(2, "0");
const key = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/**
 * Month calendar for the requested day. Past days and the days blocked on
 * Tatiana's shared calendar (from /api/photo-availability) can't be picked.
 */
const DatePicker = ({
  value,
  onChange,
  blocked,
}: {
  value: string;
  onChange: (d: string) => void;
  blocked: Set<string>;
}) => {
  // Rendered after hydration only: the build-time page would otherwise carry the build day's month.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const today = aspenToday();
  const [ty, tm] = today.split("-").map(Number);
  const [view, setView] = useState({ y: ty, m: tm - 1 });
  const first = new Date(Date.UTC(view.y, view.m, 1));
  const days = new Date(Date.UTC(view.y, view.m + 1, 0)).getUTCDate();
  const lead = first.getUTCDay();
  const atStart = view.y === ty && view.m === tm - 1;
  const atEnd = (view.y - ty) * 12 + view.m - (tm - 1) >= 12;
  const move = (n: number) =>
    setView((v) => {
      const d = new Date(Date.UTC(v.y, v.m + n, 1));
      return { y: d.getUTCFullYear(), m: d.getUTCMonth() };
    });

  if (!mounted) return <div className="pcal pcal--wait" aria-hidden="true" />;

  return (
    <div className="pcal">
      <div className="pcal__head">
        <button type="button" onClick={() => move(-1)} disabled={atStart} aria-label="Previous month">
          ‹
        </button>
        <p aria-live="polite">{first.toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" })}</p>
        <button type="button" onClick={() => move(1)} disabled={atEnd} aria-label="Next month">
          ›
        </button>
      </div>
      <div className="pcal__grid" role="grid">
        {WEEKDAYS.map((w) => (
          <span key={w} className="pcal__dow" aria-hidden="true">
            {w}
          </span>
        ))}
        {Array.from({ length: lead }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const d = key(view.y, view.m, i + 1);
          const past = d < today;
          const taken = blocked.has(d);
          const label = `${longDate(d)}${taken ? ", unavailable" : past ? "" : ", available"}`;
          return (
            <button
              key={d}
              type="button"
              className={`pcal__day${taken ? " is-blocked" : ""}${d === value ? " is-on" : ""}${d === today ? " is-today" : ""}`}
              disabled={past || taken}
              aria-pressed={d === value}
              aria-label={label}
              onClick={() => onChange(d)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="pcal__key">
        <span className="pcal__sw" /> Unavailable
      </p>
    </div>
  );
};

/**
 * The photoshoot inquiry form: requested day (live blackout dates), package,
 * name and contact details. Sends through /api/photo-inquiry (email to the
 * team); if that is not available it offers WhatsApp with everything filled in.
 */
const PhotoInquiry = ({ packages }: { packages: PhotoPackageOption[] }) => {
  const [blocked, setBlocked] = useState<Set<string>>(new Set());
  const [date, setDate] = useState("");
  const [flexible, setFlexible] = useState(false);
  const [pkg, setPkg] = useState(packages.find((p) => p.id === "editorial")?.id || packages[0]?.id || "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [problem, setProblem] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/api/photo-availability")
      .then((r) => (r.ok ? r.json() : { dates: [] }))
      .then((j: { dates?: string[] }) => live && setBlocked(new Set(j.dates || [])))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  // A day that becomes blocked after it was picked is cleared.
  useEffect(() => {
    if (date && blocked.has(date)) setDate("");
  }, [blocked, date]);

  const pkgName = packages.find((p) => p.id === pkg)?.name || "Not sure yet";
  const summary = useMemo(
    () =>
      [
        "Hello, I'd like to book an Aspen photoshoot with Tatiana Berting.",
        `Date: ${date ? longDate(date) : "Flexible"}`,
        `Package: ${pkgName}`,
        `Name: ${name}`,
        email && `Email: ${email}`,
        phone && `Phone: ${phone}`,
        notes && `Notes: ${notes}`,
      ]
        .filter(Boolean)
        .join("\n"),
    [date, pkgName, name, email, phone, notes],
  );

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!date && !flexible) return setProblem("Please choose a day, or tick \"My dates are flexible\".");
    if (!name.trim()) return setProblem("Please add your name.");
    if (!email.trim() && !phone.trim()) return setProblem("Please add an email or a phone number so we can reply.");
    setProblem("");
    setState("sending");
    try {
      const res = await fetch("/api/photo-inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date: flexible ? "" : date, package: pkg, name, email, phone, notes, company: trap }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      trackEvent("generate_lead", { form: "photo_inquiry", package: pkg });
    } catch {
      setState("failed");
      trackEvent("form_error", { form: "photo_inquiry" });
    }
  };

  if (state === "sent") {
    return (
      <div className="pinq pinq--done" role="status">
        <p className="eyebrow">Request received</p>
        <h3 className="h3">Thank you, {name.split(" ")[0]}.</h3>
        <p>
          We have your request for {date && !flexible ? longDate(date) : "flexible dates"} ({pkgName}). Our team will
          confirm availability and the details with you shortly. A 50% deposit secures your date.
        </p>
      </div>
    );
  }

  return (
    <form className="pinq" onSubmit={submit} noValidate>
      <fieldset className="pinq__set">
        <legend>Requested day</legend>
        <DatePicker
          value={flexible ? "" : date}
          onChange={(d) => {
            setDate(d);
            setFlexible(false);
          }}
          blocked={blocked}
        />
        <p className="pinq__chosen" aria-live="polite">
          {flexible ? "Dates flexible" : date ? longDate(date) : "No day chosen yet"}
        </p>
        <label className="pinq__check">
          <input type="checkbox" checked={flexible} onChange={(e) => setFlexible(e.target.checked)} /> My dates are
          flexible
        </label>
      </fieldset>

      <fieldset className="pinq__set">
        <legend>Package</legend>
        <div className="pinq__pkgs">
          {packages.map((p) => (
            <label key={p.id} className={`pinq__pkg${pkg === p.id ? " is-on" : ""}`}>
              <input type="radio" name="package" value={p.id} checked={pkg === p.id} onChange={() => setPkg(p.id)} />
              <b>{p.name}</b>
              <span>{p.detail}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="pinq__set">
        <legend>Your details</legend>
        <div className="pinq__fields">
          <label className="pinq__f pinq__f--wide">
            <span>Name</span>
            <input type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label className="pinq__f">
            <span>Email</span>
            <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="pinq__f">
            <span>Phone / WhatsApp</span>
            <input type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </label>
          <label className="pinq__f pinq__f--wide">
            <span>Anything else? (optional)</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Number of people, the occasion, preferred time of day"
            />
          </label>
          <label className="pinq__trap" aria-hidden="true">
            Company
            <input type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
          </label>
        </div>
      </fieldset>

      {problem && (
        <p className="pinq__err" role="alert">
          {problem}
        </p>
      )}

      {state === "failed" ? (
        <div className="pinq__fail" role="alert">
          <p>Your request couldn't be sent from the page. Send it to us on WhatsApp or by email instead, with every detail already filled in:</p>
          <div className="pinq__alt">
            <a
              className="btn btn--brass"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Send on WhatsApp</span>
            </a>
            <a
              className="btn btn--dark"
              href={`mailto:${COMPANY.email}?subject=${encodeURIComponent("Aspen photoshoot inquiry")}&body=${encodeURIComponent(summary)}`}
            >
              <span>Send by Email</span>
            </a>
          </div>
        </div>
      ) : (
        <button className="btn btn--brass pinq__go" type="submit" disabled={state === "sending"}>
          <span>{state === "sending" ? "Sending…" : "Request This Date"}</span>
        </button>
      )}
      <p className="pinq__fine">No payment now. We confirm availability first; a 50% deposit then secures your date.</p>
    </form>
  );
};

export default PhotoInquiry;
