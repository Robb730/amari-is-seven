// pages/GuestGatePage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../utils/supabaseClient";

export default function GuestGatePage() {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!firstName.trim() || !lastName.trim()) return;

    setLoading(true);
    const { data, error: queryError } = await supabase
      .from("guests")
      .select("id, first_name, last_name")
      .ilike("first_name", firstName.trim())
      .ilike("last_name", lastName.trim())
      .maybeSingle();
    setLoading(false);

    if (queryError || !data) {
      setError("We couldn't find your name on the guest list. Please check the spelling.");
      return;
    }

    // Mark this guest as verified for this browser session.
    sessionStorage.setItem("guestId", data.id);
    sessionStorage.setItem("guestVerified", "true");
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-gradient-to-b from-[#C9622E] to-[#7A2E17] px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl bg-[#FFF4E8] p-6 shadow-xl"
      >
        <h1 className="mb-1 text-center font-display text-xl font-bold text-[#7A2E17]">
          Who's coming to the pawty?
        </h1>
        <p className="mb-5 text-center text-sm text-[#7A2E17]/70">
          Enter your name exactly as it appears on your invite.
        </p>

        <div className="mb-3">
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="First name"
            className="w-full rounded-xl border-2 border-[#B84F27]/30 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B84F27]"
          />
        </div>
        <div className="mb-4">
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Last name"
            className="w-full rounded-xl border-2 border-[#B84F27]/30 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#B84F27]"
          />
        </div>

        {error && <p className="mb-4 text-sm font-medium text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#B84F27] py-3 font-display font-bold text-white transition active:scale-95 disabled:opacity-50"
        >
          {loading ? "Checking..." : "View invitation"}
        </button>
      </form>
    </div>
  );
}