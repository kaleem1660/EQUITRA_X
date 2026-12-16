
"use client";

import { useState } from "react";
import {
  Users,
  UserPlus,
  ShieldCheck,
  BriefcaseBusiness,
  Search,
  Trash2,
  X,
} from "lucide-react";

type Role = "Admin" | "Portfolio Manager" | "Analyst" | "Viewer";

type Member = {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: "Active" | "Pending";
};

const initialMembers: Member[] = [
  { id: 1, name: "Muhammad Ahmed", email: "admin@institution.com", role: "Admin", status: "Active" },
  { id: 2, name: "Sarah Khan", email: "sarah@institution.com", role: "Portfolio Manager", status: "Active" },
  { id: 3, name: "Ali Hassan", email: "ali@institution.com", role: "Analyst", status: "Active" },
  { id: 4, name: "Usman Malik", email: "usman@institution.com", role: "Viewer", status: "Pending" },
];

const permissions: Record<Role, string[]> = {
  Admin: ["Manage users and roles", "Manage funds", "Review approvals", "View all reports"],
  "Portfolio Manager": ["Manage assigned portfolios", "Submit investment proposals", "Review performance"],
  Analyst: ["Analyze companies", "Prepare research reports", "Submit recommendations"],
  Viewer: ["View permitted dashboards", "Read approved reports"],
};

export default function TeamPage() {
  const [members, setMembers] = useState(initialMembers);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("Analyst");

  const filtered = members.filter((member) =>
    `${member.name} ${member.email} ${member.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function addMember(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    setMembers([
      ...members,
      {
        id: Date.now(),
        name: name.trim(),
        email: email.trim(),
        role,
        status: "Pending",
      },
    ]);

    setName("");
    setEmail("");
    setRole("Analyst");
    setShowForm(false);
  }

  function removeMember(id: number) {
    const confirmed = window.confirm("Remove this team member?");
    if (confirmed) {
      setMembers(members.filter((member) => member.id !== id));
    }
  }

  return (
    <main className="min-h-screen bg-[#07111f] p-5 text-white md:p-9">
      <div className="mx-auto max-w-7xl space-y-8">

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-3 text-sm text-cyan-400">EQUITRA X / ORGANIZATION</p>
            <h1 className="text-3xl font-bold md:text-4xl">Team & Access Management</h1>
            <p className="mt-2 text-sm text-slate-400">
              Manage institutional team members and their responsibilities.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-400"
          >
            <UserPlus size={18} /> Add Team Member
          </button>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <Users className="mb-3 text-cyan-400" />
            <p className="text-sm text-slate-400">Total Members</p>
            <h2 className="mt-2 text-3xl font-bold">{members.length}</h2>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <ShieldCheck className="mb-3 text-emerald-400" />
            <p className="text-sm text-slate-400">Active Members</p>
            <h2 className="mt-2 text-3xl font-bold">
              {members.filter((m) => m.status === "Active").length}
            </h2>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-[#101e30] p-5">
            <BriefcaseBusiness className="mb-3 text-amber-400" />
            <p className="text-sm text-slate-400">Pending Invitations</p>
            <h2 className="mt-2 text-3xl font-bold">
              {members.filter((m) => m.status === "Pending").length}
            </h2>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={addMember}
            className="space-y-4 rounded-2xl border border-cyan-900 bg-[#101e30] p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Add Team Member</h2>
              <button type="button" onClick={() => setShowForm(false)}>
                <X />
              </button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                className="rounded-xl border border-slate-700 bg-[#07111f] p-3"
              >
                <option>Analyst</option>
                <option>Portfolio Manager</option>
                <option>Viewer</option>
                <option>Admin</option>
              </select>
            </div>

            <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-slate-950">
              Add Member
            </button>
          </form>
        )}

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold">Organization Members</h2>
            <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#07111f] px-3">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search members..."
                className="w-44 bg-transparent py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filtered.map((member) => (
              <div
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b1727] p-4"
              >
                <div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{member.email}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-lg bg-slate-800 px-3 py-2 text-xs text-cyan-300">
                    {member.role}
                  </span>
                  <span className={`rounded-full px-3 py-1 text-xs ${
                    member.status === "Active"
                      ? "bg-emerald-950 text-emerald-400"
                      : "bg-amber-950 text-amber-400"
                  }`}>
                    {member.status}
                  </span>
                  <button
                    onClick={() => removeMember(member.id)}
                    aria-label={`Remove ${member.name}`}
                    className="rounded-lg p-2 text-red-400 hover:bg-red-950"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            ))}

            {filtered.length === 0 && (
              <p className="py-8 text-center text-slate-400">No members found.</p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-800 bg-[#101e30] p-6">
          <h2 className="mb-5 text-xl font-bold">Role Permissions Overview</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.entries(permissions) as [Role, string[]][]).map(([roleName, items]) => (
              <div key={roleName} className="rounded-xl border border-slate-800 bg-[#0b1727] p-5">
                <h3 className="mb-3 font-semibold text-cyan-300">{roleName}</h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-slate-400">
                      <ShieldCheck size={16} className="shrink-0 text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="rounded-xl border border-amber-900/60 bg-amber-950/20 p-4 text-sm text-amber-200">
          Demo mode: Members are stored in page state only. Real invitations,
          authentication, organization-level permissions and audit logging
          require backend and database integration. Displayed members are examples.
        </div>
      </div>
    </main>
  );
}
