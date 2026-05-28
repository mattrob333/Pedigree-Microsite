"use client";

export function LogoutButton() {
  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    window.location.href = "/access";
  }

  return (
    <button
      onClick={logout}
      className="rounded-panel border border-line bg-white px-3 py-2 text-xs font-semibold text-slateText transition duration-300 hover:border-steel hover:text-ink active:scale-[0.98]"
    >
      Log out
    </button>
  );
}
