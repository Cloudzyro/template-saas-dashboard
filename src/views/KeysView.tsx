"use client";

import { Eye, EyeOff, Plus } from "lucide-react";
import { useState } from "react";
import { CopyButton, Dialog, Label } from "@/components/interactive";
import { btn, field } from "@/components/styles";
import { Card, PageHeader } from "@/components/ui";
import { apiKeys, keyScopes } from "@/data/app";
import { mask } from "@/lib/format";

type Key = (typeof apiKeys)[number];

// Sample keys only. A real app gets new keys from its own server and shows the secret once.
function sampleKey(env: string) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(28));
  return `prc_${env === "Live" ? "live" : "test"}_${Array.from(bytes, (b) => chars[b % chars.length]).join("")}`;
}

function KeyRow({ k, onRevoke }: { k: Key; onRevoke: () => void }) {
  const [shown, setShown] = useState(false);
  return (
    <li className="grid grid-cols-1 gap-3 border-t border-line px-5 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-center md:gap-6">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[14px] leading-5">
          {k.name}
          <span className="rounded border border-line-strong px-1.5 font-mono text-[11px] leading-4 text-fg-2">{k.env}</span>
        </p>
        <p className="mt-1 text-[13px] text-muted">
          {k.scope}, created {k.created}
        </p>
      </div>
      <div className="flex min-w-0 items-center gap-1">
        <code className="min-w-0 flex-1 truncate rounded-md bg-canvas px-3 py-1.5 font-mono text-[13px] text-fg-2">
          {shown ? k.key : mask(k.key)}
        </code>
        <button
          type="button"
          className={btn.ghost}
          aria-label={shown ? `Hide ${k.name} key` : `Reveal ${k.name} key`}
          aria-pressed={shown}
          onClick={() => setShown((s) => !s)}
        >
          {shown ? <EyeOff size={16} strokeWidth={1.5} aria-hidden="true" /> : <Eye size={16} strokeWidth={1.5} aria-hidden="true" />}
        </button>
        <CopyButton text={k.key} label={`Copy ${k.name} key`} />
      </div>
      <div className="flex items-center justify-between gap-4 md:justify-end">
        <p className="text-[13px] text-fg-2 md:w-36 md:text-right">
          {k.lastUsed === "Never" ? "Never used" : `Used ${k.lastUsed.replace("Just now", "just now")}`}
        </p>
        <button type="button" className={btn.ghost} onClick={onRevoke}>
          Revoke
        </button>
      </div>
    </li>
  );
}

export function KeysView() {
  const [keys, setKeys] = useState<Key[]>(apiKeys);
  const [createOpen, setCreateOpen] = useState(false);
  const [revoking, setRevoking] = useState<Key | null>(null);
  const [created, setCreated] = useState<Key | null>(null);
  const [name, setName] = useState("");
  const [env, setEnv] = useState("Live");
  const [scope, setScope] = useState<string>(keyScopes[0]);
  const [note, setNote] = useState("");

  function create(e: React.FormEvent) {
    e.preventDefault();
    const k: Key = {
      id: `key_${Date.now()}`,
      name: name.trim(),
      env,
      scope,
      key: sampleKey(env),
      created: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      lastUsed: "Never",
    };
    setKeys((v) => [k, ...v]);
    setCreated(k);
    setName("");
    setNote(`Key ${k.name} created`);
  }

  const live = keys.filter((k) => k.env === "Live");
  const test = keys.filter((k) => k.env === "Test");

  return (
    <div className="enter">
      <PageHeader
        title="API keys"
        sub="Keys sign every request to the Parcelry API. Keep live keys on your server"
        action={
          <button type="button" className={btn.primary} onClick={() => setCreateOpen(true)}>
            <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
            Create key
          </button>
        }
      />
      <p className="sr-only" aria-live="polite">
        {note}
      </p>

      {[
        { title: "Live keys", sub: "Create real labels and are billed", list: live },
        { title: "Test keys", sub: "Return sample labels and are never billed", list: test },
      ].map((group) => (
        <Card key={group.title} className="mb-4" flush title={group.title} sub={group.sub}>
          {group.list.length === 0 ? (
            <p className="border-t border-line px-5 py-4 text-[14px] text-muted">No keys</p>
          ) : (
            <ul>
              {group.list.map((k) => (
                <KeyRow key={k.id} k={k} onRevoke={() => setRevoking(k)} />
              ))}
            </ul>
          )}
        </Card>
      ))}

      <Dialog
        open={createOpen}
        onClose={() => {
          setCreateOpen(false);
          setCreated(null);
        }}
        title={created ? "Copy your new key" : "Create an API key"}
      >
        {created ? (
          <div className="flex flex-col gap-4">
            <p className="text-[14px] text-fg-2">
              This is the only time the full key is shown. Store it somewhere safe, like your server&apos;s environment variables.
            </p>
            <div className="flex items-center gap-1 rounded-lg border border-line bg-canvas p-1 pl-3">
              <code className="min-w-0 flex-1 break-all font-mono text-[13px]">{created.key}</code>
              <CopyButton text={created.key} label="Copy new key" />
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                className={btn.primary}
                onClick={() => {
                  setCreateOpen(false);
                  setCreated(null);
                }}
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={create} className="flex flex-col gap-4">
            <div>
              <Label htmlFor="key-name">Name</Label>
              <input
                id="key-name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Packing station 2"
                className={field}
              />
            </div>
            <fieldset>
              <legend className="mb-1.5 text-[13px] text-fg-2">Environment</legend>
              <div className="grid grid-cols-2 gap-2">
                {["Live", "Test"].map((v) => (
                  <label
                    key={v}
                    className={`flex h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 text-[14px] transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent-ink ${
                      env === v ? "border-line-strong bg-raised" : "border-line hover:bg-raised"
                    }`}
                  >
                    <input type="radio" name="env" value={v} checked={env === v} onChange={() => setEnv(v)} className="sr-only" />
                    <span aria-hidden="true" className={`size-3 rounded-full border ${env === v ? "border-4 border-fg" : "border-line-strong"}`} />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <Label htmlFor="key-scope">Permissions</Label>
              <select id="key-scope" value={scope} onChange={(e) => setScope(e.target.value)} className={field}>
                {keyScopes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <button type="button" className={btn.secondary} onClick={() => setCreateOpen(false)}>
                Cancel
              </button>
              <button type="submit" className={btn.primary}>
                Create key
              </button>
            </div>
          </form>
        )}
      </Dialog>

      <Dialog open={!!revoking} onClose={() => setRevoking(null)} title="Revoke this key?">
        <p className="text-[14px] text-fg-2">
          Requests signed with <span className="text-fg">{revoking?.name}</span> will fail straight away. This can&apos;t be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" className={btn.secondary} onClick={() => setRevoking(null)}>
            Cancel
          </button>
          <button
            type="button"
            className={btn.danger}
            onClick={() => {
              setKeys((v) => v.filter((k) => k.id !== revoking?.id));
              setNote(`Key ${revoking?.name} revoked`);
              setRevoking(null);
            }}
          >
            Revoke key
          </button>
        </div>
      </Dialog>
    </div>
  );
}
