import { createFileRoute, Outlet, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { getCurrentOwner, signOutOwner } from "@/lib/ownerAuth";

export const Route = createFileRoute("/owner")({
  component: OwnerLayoutOrDashboard,
});

type Booking = {
  id: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string | null;
  room_id: string | null;
  check_in: string;
  check_out: string;
  guests_count: number;
  notes: string | null;
  status: "pending" | "confirmed" | "cancelled";
};

type RoomRow = {
  id: string;
  name: string;
  nightly_rate: number;
  total_units: number;
  is_available: boolean;
};

function OwnerLayoutOrDashboard() {
  const location = useLocation();
  if (location.pathname.startsWith("/owner/login")) {
    return <Outlet />;
  }
  return <OwnerDashboard />;
}

function OwnerDashboard() {
  const navigate = useNavigate();
  const [ownerEmail, setOwnerEmail] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [rooms, setRooms] = useState<RoomRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const user = await getCurrentOwner();
      if (!active) return;
      if (!user) {
        await navigate({ to: "/owner/login", replace: true });
        return;
      }
      setOwnerEmail(user.email ?? "");
      await refreshData();
      if (active) setLoading(false);
    })();
    return () => { active = false; };
  }, [navigate]);

  async function refreshData() {
    const [bRes, rRes] = await Promise.all([
      supabase.from("bookings").select("*").order("check_in", { ascending: true }),
      supabase.from("rooms").select("*").order("name", { ascending: true }),
    ]);
    if (bRes.error) setStatusMsg(bRes.error.message);
    if (rRes.error) setStatusMsg(rRes.error.message);
    if (bRes.data) setBookings(bRes.data as Booking[]);
    if (rRes.data) setRooms(rRes.data as RoomRow[]);
  }

  async function updateBookingStatus(id: string, status: Booking["status"]) {
    const { error } = await supabase.from("bookings").update({ status }).eq("id", id);
    if (error) {
      setStatusMsg(error.message);
      return;
    }
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  async function toggleRoomAvailability(room: RoomRow) {
    const next = !room.is_available;
    const { error } = await supabase
      .from("rooms")
      .update({ is_available: next, updated_at: new Date().toISOString() })
      .eq("id", room.id);
    if (error) {
      setStatusMsg(error.message);
      return;
    }
    setRooms((prev) => prev.map((r) => (r.id === room.id ? { ...r, is_available: next } : r)));
  }

  async function updateRoomRate(id: string, rate: number) {
    const { error } = await supabase
      .from("rooms")
      .update({ nightly_rate: rate, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) setStatusMsg(error.message);
  }

  async function handleSignOut() {
    await signOutOwner();
    await navigate({ to: "/owner/login" });
  }

  if (loading) {
    return <section className="mx-auto max-w-6xl px-4 py-20 text-sm">Loading dashboard...</section>;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <h1 className="font-serif text-3xl">Interzone Owner Dashboard</h1>
          <p className="mt-1 text-sm text-muted-foreground">Signed in as {ownerEmail}</p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded-full border border-border px-4 py-2 text-sm hover:border-foreground"
        >
          Sign Out
        </button>
      </div>

      {statusMsg && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700">
          {statusMsg}
        </div>
      )}

      <div>
        <h2 className="font-serif text-2xl">Room Availability &amp; Rates</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room) => (
            <div key={room.id} className="rounded-2xl border border-border p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-medium">{room.name}</h3>
                <button
                  type="button"
                  onClick={() => toggleRoomAvailability(room)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    room.is_available
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {room.is_available ? "Available" : "Sold Out / Closed"}
                </button>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <label htmlFor={`rate-${room.id}`} className="text-muted-foreground">Nightly ($):</label>
                <input
                  id={`rate-${room.id}`}
                  type="number"
                  step="1"
                  defaultValue={room.nightly_rate}
                  onBlur={(e) => updateRoomRate(room.id, Number(e.target.value))}
                  className="w-24 rounded-lg border border-border bg-background px-2.5 py-1 text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="font-serif text-2xl">Guest Bookings ({bookings.length})</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-secondary/60 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Guest</th>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Dates</th>
                <th className="px-4 py-3">Guests</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                    No bookings recorded yet.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b.id}>
                    <td className="px-4 py-3">
                      <div className="font-medium">{b.guest_name}</div>
                      <div className="text-xs text-muted-foreground">{b.guest_email}</div>
                      {b.guest_phone && <div className="text-xs text-muted-foreground">{b.guest_phone}</div>}
                    </td>
                    <td className="px-4 py-3">{b.room_id ?? "—"}</td>
                    <td className="px-4 py-3">{b.check_in} to {b.check_out}</td>
                    <td className="px-4 py-3">{b.guests_count}</td>
                    <td className="px-4 py-3 capitalize">{b.status}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, "confirmed")}
                          className="rounded-full bg-emerald-600 px-3 py-1 text-xs text-white"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          onClick={() => updateBookingStatus(b.id, "cancelled")}
                          className="rounded-full border border-border px-3 py-1 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
