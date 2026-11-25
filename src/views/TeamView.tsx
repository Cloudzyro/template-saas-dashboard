"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Dialog, Label } from "@/components/interactive";
import { btn, field } from "@/components/styles";
import { Card, PageHeader } from "@/components/ui";
import { invites as initialInvites, members as initialMembers, roleHelp, roles, type Role } from "@/data/app";

export function TeamView() {
  const [members, setMembers] = useState(initialMembers);
  const [invites, setInvites] = useState(initialInvites);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Developer");
  const [note, setNote] = useState("");

  function setMemberRole(i: number, r: Role) {
    setMembers((m) => m.map((x, j) => (j === i ? { ...x, role: r } : x)));
    setNote(`${members[i].name} is now ${r === "Admin" ? "an" : "a"} ${r}`);
  }

  function invite(e: React.FormEvent) {
    e.preventDefault();
    setInvites((v) => [{ email: email.trim(), role, sent: "Just now" }, ...v]);
    setNote(`Invitation sent to ${email.trim()}`);
    setEmail("");
    setOpen(false);
  }

  return (
    <div className="enter">
      <PageHeader
        title="Team"
        sub={`${members.length} members. Every plan includes unlimited members`}
        action={
          <button type="button" className={btn.primary} onClick={() => setOpen(true)}>
            <Plus size={16} strokeWidth={1.5} aria-hidden="true" />
            Invite member
          </button>
        }
      />
      <p className="sr-only" aria-live="polite">
        {note}
      </p>

      <Card flush title="Members" sub="Roles decide what each person can change">
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[680px] text-[14px]">
            <thead>
              <tr className="border-b border-line text-left text-[12px] text-muted">
                <th scope="col" className="h-9 px-5 font-normal">Name</th>
                <th scope="col" className="h-9 px-3 font-normal">Role</th>
                <th scope="col" className="h-9 px-3 font-normal">Last active</th>
                <th scope="col" className="h-9 px-5 text-right font-normal"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {members.map((m, i) => (
                <tr key={m.email} className="border-b border-line last:border-0">
                  <td className="h-14 px-5">
                    <div className="flex items-center gap-3">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-raised font-mono text-[12px] text-fg-2">
                        {m.initials}
                      </span>
                      <span className="min-w-0">
                        <span className="block leading-5">{m.name}</span>
                        <span className="block text-[13px] leading-5 text-muted">{m.email}</span>
                      </span>
                    </div>
                  </td>
                  <td className="h-14 px-3">
                    {m.role === "Owner" ? (
                      <span className="px-3 text-fg-2">Owner</span>
                    ) : (
                      <select
                        aria-label={`Role for ${m.name}`}
                        value={m.role}
                        onChange={(e) => setMemberRole(i, e.target.value as Role)}
                        className={`${field} w-[140px] bg-card`}
                      >
                        {roles.filter((r) => r !== "Owner").map((r) => (
                          <option key={r}>{r}</option>
                        ))}
                      </select>
                    )}
                  </td>
                  <td className="h-14 px-3 text-fg-2">{m.lastActive}</td>
                  <td className="h-14 px-5 text-right">
                    {m.role !== "Owner" && (
                      <button
                        type="button"
                        className={btn.ghost}
                        onClick={() => {
                          setMembers((v) => v.filter((_, j) => j !== i));
                          setNote(`${m.name} removed`);
                        }}
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2" flush title="Pending invitations" sub="Invitations expire after 7 days">
          {invites.length === 0 ? (
            <p className="px-5 pb-5 text-[14px] text-muted">No pending invitations</p>
          ) : (
            <ul>
              {invites.map((inv) => (
                <li key={inv.email} className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line px-5 py-3 text-[14px]">
                  <span className="min-w-0 flex-1 truncate">{inv.email}</span>
                  <span className="w-20 text-fg-2">{inv.role}</span>
                  <span className="w-20 font-mono text-[12px] text-muted">{inv.sent}</span>
                  <span className="flex gap-1">
                    <button type="button" className={btn.ghost} onClick={() => setNote(`Invitation sent again to ${inv.email}`)}>
                      Resend
                    </button>
                    <button
                      type="button"
                      className={btn.ghost}
                      onClick={() => {
                        setInvites((v) => v.filter((x) => x.email !== inv.email));
                        setNote(`Invitation to ${inv.email} revoked`);
                      }}
                    >
                      Revoke
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Roles">
          <dl className="flex flex-col gap-3 text-[13px]">
            {roles.map((r) => (
              <div key={r}>
                <dt className="text-fg">{r}</dt>
                <dd className="text-fg-2">{roleHelp[r]}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>

      <Dialog open={open} onClose={() => setOpen(false)} title="Invite a member">
        <form onSubmit={invite} className="flex flex-col gap-4">
          <div>
            <Label htmlFor="invite-email">Email</Label>
            <input
              id="invite-email"
              type="email"
              required
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className={field}
            />
          </div>
          <div>
            <Label htmlFor="invite-role">Role</Label>
            <select id="invite-role" value={role} onChange={(e) => setRole(e.target.value as Role)} className={field}>
              {roles.filter((r) => r !== "Owner").map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
            <p className="mt-1.5 text-[13px] text-muted">{roleHelp[role]}</p>
          </div>
          <div className="mt-2 flex justify-end gap-2">
            <button type="button" className={btn.secondary} onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button type="submit" className={btn.primary}>
              Send invitation
            </button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
