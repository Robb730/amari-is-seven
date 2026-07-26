// pages/AdminDashboardPage.jsx
import { useState, useEffect, useMemo, useRef } from "react";
import { supabase } from "../utils/supabaseClient";

const PAGE_SIZE = 20;

export default function AdminDashboardPage() {
  const [guests, setGuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [editingId, setEditingId] = useState(null);
  const [editFirst, setEditFirst] = useState("");
  const [editLast, setEditLast] = useState("");
  const [openMenuId, setOpenMenuId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const menuRef = useRef(null);

  const loadGuests = async () => {
    setLoading(true);
    const { data } = await supabase.from("guests").select("*").order("created_at");
    setGuests(data || []);
    setLoading(false);
  };

  useEffect(() => {
    loadGuests();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpenMenuId(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reset pagination whenever the visible set changes shape
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [filter, search]);

  const addGuest = async (e) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) return;
    await supabase.from("guests").insert({ first_name: firstName.trim(), last_name: lastName.trim() });
    setFirstName("");
    setLastName("");
    loadGuests();
  };

  const startEditing = (guest) => {
    setEditingId(guest.id);
    setEditFirst(guest.first_name);
    setEditLast(guest.last_name);
    setOpenMenuId(null);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditFirst("");
    setEditLast("");
  };

  const saveEdit = async (id) => {
    if (!editFirst.trim() || !editLast.trim()) return;
    await supabase
      .from("guests")
      .update({ first_name: editFirst.trim(), last_name: editLast.trim() })
      .eq("id", id);
    cancelEditing();
    loadGuests();
  };

  const deleteGuest = async (id, name) => {
    setOpenMenuId(null);
    if (!window.confirm(`Remove ${name} from the guest list? This can't be undone.`)) return;
    await supabase.from("guests").delete().eq("id", id);
    loadGuests();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/admin-login";
  };

  const stats = useMemo(() => {
    const total = guests.length;
    const yes = guests.filter((g) => g.rsvp_status === "yes").length;
    const no = guests.filter((g) => g.rsvp_status === "no").length;
    const pending = guests.filter((g) => g.rsvp_status === "pending" || !g.rsvp_status).length;
    return { total, yes, no, pending };
  }, [guests]);

  const filteredGuests = useMemo(() => {
    let list = guests;
    if (filter !== "all") {
      list =
        filter === "pending"
          ? list.filter((g) => g.rsvp_status === "pending" || !g.rsvp_status)
          : list.filter((g) => g.rsvp_status === filter);
    }
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((g) => `${g.first_name} ${g.last_name}`.toLowerCase().includes(q));
    }
    return list;
  }, [guests, filter, search]);

  const visibleGuests = filteredGuests.slice(0, visibleCount);
  const hasMore = filteredGuests.length > visibleCount;

  return (
    <div className="min-h-dvh bg-[#F4F1EA] pb-24 sm:pb-8">
      {/* Sticky header */}
      <div className="sticky top-0 z-20 bg-[#F4F1EA]/95 px-4 pb-3 pt-5 backdrop-blur-sm sm:px-6 sm:pt-6">
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h1 className="font-display text-lg font-bold text-[#7A2E17] sm:text-2xl">Guest list</h1>
              <p className="text-xs text-slate-500 sm:text-sm">{stats.total} guests invited</p>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:bg-slate-50 sm:text-sm"
            >
              Log out
            </button>
          </div>

          {/* Stat cards */}
          <div className="mb-4 grid grid-cols-4 gap-2 sm:gap-3">
            <StatCard label="Total" value={stats.total} color="slate" />
            <StatCard label="Yes" value={stats.yes} color="green" />
            <StatCard label="No" value={stats.no} color="red" />
            <StatCard label="Pending" value={stats.pending} color="amber" />
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guests..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm outline-none transition focus:border-[#B84F27] focus:ring-2 focus:ring-[#B84F27]/15"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-100"
              >
                <XIcon className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Filter tabs */}
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <FilterTab label="All" count={stats.total} active={filter === "all"} onClick={() => setFilter("all")} />
            <FilterTab label="Attending" count={stats.yes} active={filter === "yes"} onClick={() => setFilter("yes")} />
            <FilterTab label="Not attending" count={stats.no} active={filter === "no"} onClick={() => setFilter("no")} />
            <FilterTab label="Pending" count={stats.pending} active={filter === "pending"} onClick={() => setFilter("pending")} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* Add guest — collapsible on mobile to save vertical space */}
        <div className="mb-4 rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          <button
            onClick={() => setShowAddForm((v) => !v)}
            className="flex w-full items-center justify-between px-4 py-3.5 text-sm font-semibold text-slate-700 sm:hidden"
          >
            Add a guest
            <ChevronIcon className={`h-4 w-4 transition-transform ${showAddForm ? "rotate-180" : ""}`} />
          </button>
          <form
            onSubmit={addGuest}
            className={`${showAddForm ? "block" : "hidden"} p-4 pt-0 sm:block sm:p-5`}
          >
            <p className="mb-3 hidden text-sm font-semibold text-slate-700 sm:block">Add a guest</p>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First name"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B84F27] focus:ring-2 focus:ring-[#B84F27]/15"
              />
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Last name"
                className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none transition focus:border-[#B84F27] focus:ring-2 focus:ring-[#B84F27]/15"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#B84F27] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9A3F1F] active:scale-[0.98]"
              >
                Add guest
              </button>
            </div>
          </form>
        </div>

        {/* Guest list */}
        <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
          {loading ? (
            <div className="space-y-2 p-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          ) : filteredGuests.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-sm text-slate-400">
                {search ? `No guests match "${search}"` : "No guests in this view yet."}
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-slate-100">
                {visibleGuests.map((g) => {
                  const isEditing = editingId === g.id;
                  const menuOpen = openMenuId === g.id;
                  return (
                    <li key={g.id} className="relative p-3.5 sm:p-4">
                      {isEditing ? (
                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                          <div className="flex flex-1 gap-2">
                            <input
                              value={editFirst}
                              onChange={(e) => setEditFirst(e.target.value)}
                              className="min-w-0 flex-1 rounded-lg border border-slate-200 px-2.5 py-2 text-sm outline-none focus:border-[#B84F27]"
                              autoFocus
                            />
                            <input
                              value={editLast}
                              onChange={(e) => setEditLast(e.target.value)}
                              className="min-w-0 flex-1 rounded-lg border border-slate-200 px-2.5 py-2 text-sm outline-none focus:border-[#B84F27]"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => saveEdit(g.id)}
                              className="flex-1 rounded-lg bg-[#B84F27] px-3 py-2 text-xs font-semibold text-white sm:flex-none"
                            >
                              Save
                            </button>
                            <button
                              onClick={cancelEditing}
                              className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-500 sm:flex-none"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-800">
                              {g.first_name} {g.last_name}
                            </p>
                            <StatusBadge status={g.rsvp_status} />
                          </div>

                          {/* Desktop: inline icon buttons. Mobile: kebab menu. */}
                          <div className="hidden shrink-0 gap-1.5 sm:flex">
                            <button
                              onClick={() => startEditing(g)}
                              aria-label={`Edit ${g.first_name} ${g.last_name}`}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-50 hover:text-slate-600"
                            >
                              <EditIcon className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => deleteGuest(g.id, `${g.first_name} ${g.last_name}`)}
                              aria-label={`Delete ${g.first_name} ${g.last_name}`}
                              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="relative shrink-0 sm:hidden">
                            <button
                              onClick={() => setOpenMenuId(menuOpen ? null : g.id)}
                              aria-label="More options"
                              className="rounded-lg p-2 text-slate-400 active:bg-slate-100"
                            >
                              <KebabIcon className="h-5 w-5" />
                            </button>
                            {menuOpen && (
                              <div
                                ref={menuRef}
                                className="absolute right-0 top-full z-10 mt-1 w-36 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-200"
                              >
                                <button
                                  onClick={() => startEditing(g)}
                                  className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm text-slate-600 active:bg-slate-50"
                                >
                                  <EditIcon className="h-4 w-4" /> Edit
                                </button>
                                <button
                                  onClick={() => deleteGuest(g.id, `${g.first_name} ${g.last_name}`)}
                                  className="flex w-full items-center gap-2 px-3.5 py-2.5 text-left text-sm text-red-500 active:bg-red-50"
                                >
                                  <TrashIcon className="h-4 w-4" /> Delete
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              {hasMore && (
                <div className="p-3.5">
                  <button
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 active:scale-[0.99]"
                  >
                    Load {Math.min(PAGE_SIZE, filteredGuests.length - visibleCount)} more
                    <span className="text-slate-400"> ({filteredGuests.length - visibleCount} remaining)</span>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }) {
  const colorMap = {
    slate: "bg-slate-50 text-slate-700",
    green: "bg-green-50 text-green-700",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <div className={`rounded-xl p-2.5 sm:rounded-2xl sm:p-4 ${colorMap[color]}`}>
      <p className="text-lg font-bold sm:text-3xl">{value}</p>
      <p className="mt-0.5 truncate text-[10px] font-medium opacity-80 sm:text-xs">{label}</p>
    </div>
  );
}

function FilterTab({ label, count, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
        active ? "bg-[#B84F27] text-white" : "bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {label} <span className="opacity-70">({count})</span>
    </button>
  );
}

function StatusBadge({ status }) {
  const config = {
    yes: { label: "Attending", cls: "bg-green-50 text-green-700" },
    no: { label: "Not attending", cls: "bg-red-50 text-red-600" },
    pending: { label: "Pending", cls: "bg-amber-50 text-amber-700" },
  };
  const { label, cls } = config[status] || config.pending;
  return (
    <span className={`mt-0.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium ${cls}`}>
      {label}
    </span>
  );
}

function EditIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M11 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-5M18.5 2.5a2.12 2.12 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrashIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SearchIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M21 21l-4.35-4.35M19 11a8 8 0 11-16 0 8 8 0 0116 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function KebabIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="12" cy="5" r="1.8" />
      <circle cx="12" cy="12" r="1.8" />
      <circle cx="12" cy="19" r="1.8" />
    </svg>
  );
}