import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../components/AdminHeader";
import { authApi } from "../lib/api";

export default function ChangePassword() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      // No email needed: the server uses the signed-in admin.
      const res = await authApi.changePassword(undefined, currentPassword, newPassword, confirmPassword);
      alert(res.message || "Password updated. Please sign in again.");
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10";

  return (
    <div className="min-h-screen bg-[#f8faf9] text-slate-800">
      <AdminHeader />

      <main className="mx-auto max-w-lg px-5 py-10">
        <h2 className="mb-2 text-2xl font-bold text-slate-900">Change Password</h2>
        <p className="mb-6 text-sm text-slate-500">You will be signed out and asked to sign in with the new password.</p>

        <form onSubmit={handleChangePassword} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <label className="mb-2 block text-sm font-semibold">Current Password</label>
            <input type="password" autoComplete="current-password" required value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className={inputClass} />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">New Password</label>
            <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputClass} />
            <p className="mt-1 text-xs text-slate-500">At least 8 characters. Longer is safer.</p>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Confirm New Password</label>
            <input type="password" autoComplete="new-password" minLength={8} maxLength={72} required value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Updating Password..." : "Update Password"}
          </button>
        </form>
      </main>
    </div>
  );
}
