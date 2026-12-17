"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await fetch("/api/admin/login", { method: "DELETE" });
        window.location.href = "/admin";
      }}
      className="rounded-full bg-mist px-4 py-2 text-sm font-medium hover:bg-line"
    >
      Sign out
    </button>
  );
}
