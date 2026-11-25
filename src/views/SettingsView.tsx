"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { CopyButton, Label, Switch } from "@/components/interactive";
import { btn, field } from "@/components/styles";
import { PageHeader } from "@/components/ui";
import { notifications as initialNotifications, orgProfile, timezones, webhook } from "@/data/app";
import { mask } from "@/lib/format";

function Section({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-4 border-t border-line py-8 first:border-0 first:pt-0 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
      <div>
        <h2 className="text-[15px] font-medium leading-5">{title}</h2>
        <p className="mt-1 text-[13px] leading-5 text-fg-2">{sub}</p>
      </div>
      <div className="max-w-[640px] rounded-xl border border-line bg-card p-5">{children}</div>
    </section>
  );
}

function SaveRow({ saved }: { saved: boolean }) {
  return (
    <div className="mt-6 flex items-center justify-end gap-3 border-t border-line pt-5">
      <span className="text-[13px] text-muted" aria-live="polite">
        {saved ? "Saved" : ""}
      </span>
      <button type="submit" className={btn.primary}>
        Save
      </button>
    </div>
  );
}

function useSaved() {
  const [saved, setSaved] = useState(false);
  return {
    saved,
    onSubmit: (e: React.FormEvent) => {
      e.preventDefault();
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
  };
}

export function SettingsView() {
  const profile = useSaved();
  const hooks = useSaved();
  const [events, setEvents] = useState(webhook.events);
  const [secretShown, setSecretShown] = useState(false);
  const [tested, setTested] = useState("");
  const [notes, setNotes] = useState(initialNotifications);

  return (
    <div className="enter">
      <PageHeader title="Settings" sub="Organization details, webhooks and the emails we send you" />

      <Section title="Organization" sub="Shown on invoices and used as the default return address on labels">
        <form onSubmit={profile.onSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="org-name">Name</Label>
            <input id="org-name" defaultValue={orgProfile.name} className={field} required />
          </div>
          <div>
            <Label htmlFor="org-site">Website</Label>
            <input id="org-site" type="url" defaultValue={orgProfile.website} className={field} />
          </div>
          <div>
            <Label htmlFor="org-email">Support email</Label>
            <input id="org-email" type="email" defaultValue={orgProfile.supportEmail} className={field} />
          </div>
          <div className="sm:col-span-2">
            <Label htmlFor="org-from">Ship-from address</Label>
            <textarea
              id="org-from"
              rows={2}
              defaultValue={orgProfile.shipFrom}
              className={`${field} h-auto resize-y py-2 leading-5`}
            />
          </div>
          <div>
            <Label htmlFor="org-tz">Time zone</Label>
            <select id="org-tz" defaultValue={orgProfile.timezone} className={field}>
              {timezones.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <SaveRow saved={profile.saved} />
          </div>
        </form>
      </Section>

      <Section title="Webhooks" sub="We POST each event to your endpoint and retry for 24 hours if it doesn't answer with a 2xx">
        <form onSubmit={hooks.onSubmit} className="flex flex-col gap-5">
          <div>
            <Label htmlFor="hook-url">Endpoint URL</Label>
            <input id="hook-url" type="url" defaultValue={webhook.url} className={`${field} font-mono text-[13px]`} />
          </div>
          <fieldset>
            <legend className="mb-2 text-[13px] text-fg-2">Events</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {events.map((ev, i) => (
                <label key={ev.id} className="flex h-9 cursor-pointer items-center gap-3 rounded-lg px-2 hover:bg-raised">
                  <input
                    type="checkbox"
                    checked={ev.on}
                    onChange={() => setEvents((v) => v.map((x, j) => (j === i ? { ...x, on: !x.on } : x)))}
                    className="size-4 accent-[var(--fg)]"
                  />
                  <span className="font-mono text-[13px]">{ev.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <p className="mb-1.5 text-[13px] text-fg-2">Signing secret</p>
            <div className="flex items-center gap-1 rounded-lg border border-line bg-canvas p-1 pl-3">
              <code className="min-w-0 flex-1 truncate font-mono text-[13px] text-fg-2">
                {secretShown ? webhook.secret : mask(webhook.secret)}
              </code>
              <button
                type="button"
                className={btn.ghost}
                aria-pressed={secretShown}
                aria-label={secretShown ? "Hide signing secret" : "Reveal signing secret"}
                onClick={() => setSecretShown((s) => !s)}
              >
                {secretShown ? <EyeOff size={16} strokeWidth={1.5} aria-hidden="true" /> : <Eye size={16} strokeWidth={1.5} aria-hidden="true" />}
              </button>
              <CopyButton text={webhook.secret} label="Copy signing secret" />
            </div>
            <p className="mt-1.5 text-[13px] text-muted">Check the Parcelry-Signature header with this secret before trusting an event</p>
          </div>
          <div className="mt-1 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
            <span className="mr-auto text-[13px] text-muted" aria-live="polite">
              {hooks.saved ? "Saved" : tested}
            </span>
            <button type="button" className={btn.secondary} onClick={() => setTested("Test event sent, answered 200 in 184 ms")}>
              Send test event
            </button>
            <button type="submit" className={btn.primary}>
              Save
            </button>
          </div>
        </form>
      </Section>

      <Section title="Email notifications" sub="Sent to owners and admins unless noted">
        <ul className="flex flex-col">
          {notes.map((nt, i) => (
            <li key={nt.id} className="flex items-center justify-between gap-6 border-t border-line py-3 first:border-0 first:pt-0 last:pb-0">
              <div>
                <p className="text-[14px] leading-5">{nt.label}</p>
                <p className="text-[13px] leading-5 text-muted">{nt.help}</p>
              </div>
              <Switch
                checked={nt.on}
                label={nt.label}
                onChange={(v) => setNotes((x) => x.map((y, j) => (j === i ? { ...y, on: v } : y)))}
              />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
