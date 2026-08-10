import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { NAV_PARTS, ROUTES } from "../lib/routes";

/** Shared header with a parts dropdown, replacing the copy-pasted nav menu on every old EJS page. */
export default function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="flex flex-col gap-3 bg-brand-navy px-4 py-3 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <Link
        to={ROUTES.landing}
        className="rounded text-lg font-bold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        Core Competency Test
      </Link>

      <div className="relative w-full sm:w-auto" ref={menuRef}>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="true"
          aria-expanded={open}
          className="flex w-full items-center justify-between gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto sm:justify-center"
        >
          Jump to part
          <span aria-hidden="true" className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>
            ▾
          </span>
        </button>

        {open && (
          <ul className="absolute left-0 right-0 z-10 mt-2 overflow-hidden rounded-xl bg-white text-brand-navy shadow-lg ring-1 ring-black/5 sm:left-auto sm:right-0 sm:w-64">
            {NAV_PARTS.map((part) => (
              <li key={part.path}>
                <Link
                  to={part.path}
                  className="block px-4 py-2 text-sm outline-none transition hover:bg-brand-bg focus-visible:bg-brand-bg"
                  onClick={() => setOpen(false)}
                >
                  {part.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
