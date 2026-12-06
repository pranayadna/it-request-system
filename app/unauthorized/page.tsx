import type { Metadata } from "next";
import Link from "next/link";
import { auth, signOut } from "@/lib/auth";

export const metadata: Metadata = {
  title: "No access",
};

const roleLabels: Record<string, string> = {
  EMPLOYEE: "Employee",
  MANAGER: "Manager",
  IT_ADMIN: "IT Admin",
};

// White tile on the dark mobile band, dark tile on the light desktop bar
function KitDeskLogo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white lg:bg-[#17181C]">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="stroke-[#17181C] lg:stroke-white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M12 16v4M8 20h8" />
        </svg>
      </div>
      <span className="text-[17px] font-bold text-white lg:text-[#17181C]">
        Kit Desk
      </span>
    </Link>
  );
}

function LockIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

const EYEBROW = "ERROR 403 · NO ACCESS";
const HEADLINE = "You don’t have access to this page.";

const secondaryButton =
  "flex h-12 flex-1 cursor-pointer items-center justify-center rounded-md border border-[#CFCFCA] bg-white text-sm font-semibold text-[#17181C] hover:bg-[#F3F3F1] lg:h-11";

export default async function UnauthorizedPage() {
  const session = await auth();
  const user = session?.user;
  const name = user?.name || user?.email || "User";

  async function switchAccount() {
    "use server";
    await signOut({ redirectTo: "/login" });
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#17181C] font-sans text-[#17181C] lg:bg-[#F3F3F1]">
      <header className="flex items-center px-6 pt-7 pb-6 lg:px-10 lg:py-6">
        <KitDeskLogo />
      </header>

      {/* Mobile only: dark intro block above the sheet */}
      <section className="flex flex-col gap-2.5 px-6 pb-[34px] text-white lg:hidden">
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-full bg-[#3A2522] text-[#F2A79C]">
          <LockIcon />
        </div>
        <div className="font-mono text-[11px] tracking-[0.12em] text-[#B4B6BD]">
          {EYEBROW}
        </div>
        <h1 className="m-0 text-[28px] leading-[1.15] font-bold">{HEADLINE}</h1>
      </section>

      {/* Mobile: light sheet with rounded top. Desktop: centered card */}
      <main className="flex flex-1 justify-center rounded-t-[22px] bg-[#F3F3F1] px-5 pt-[30px] pb-6 lg:items-center lg:rounded-none lg:px-6 lg:pt-0 lg:pb-16">
        <div className="flex w-full max-w-[440px] flex-col lg:rounded-xl lg:border lg:border-[#E2E2DD] lg:bg-white lg:px-8 lg:pt-9 lg:pb-8 lg:shadow-[0_1px_2px_rgba(23,24,28,0.04)]">
          <div className="hidden lg:block">
            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#FBE4E1] text-[#9B2C1F]">
              <LockIcon />
            </div>
            <div className="mb-2 font-mono text-[11px] tracking-[0.12em] text-[#55575E]">
              {EYEBROW}
            </div>
            <h2 className="m-0 text-[28px] leading-[1.2] font-bold tracking-[-0.01em]">
              {HEADLINE}
            </h2>
          </div>

          <p className="mt-0 mb-5 text-sm leading-[1.6] text-[#55575E] lg:mt-2.5 lg:mb-6">
            This area is limited to specific roles. If you think you should
            have access, ask the IT service desk to update your role.
          </p>

          {user && (
            <div className="mb-6 flex items-center gap-3 rounded-lg border border-[#E2E2DD] bg-white px-3.5 py-3 lg:bg-[#F7F7F5]">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#DCE5FB] text-[13px] font-semibold text-[#22367E]">
                {initials(name)}
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="truncate text-sm font-semibold">{name}</span>
                <span className="font-mono text-[11px] text-[#55575E]">
                  Signed in as{" "}
                  {roleLabels[user.role as string] ?? String(user.role)}
                </span>
              </div>
            </div>
          )}

          {/* Stacked full-width on phones, side by side from sm up */}
          <div className="flex flex-col gap-2.5 sm:flex-row-reverse">
            <Link
              href="/catalog"
              className="flex h-12 flex-1 items-center justify-center rounded-md bg-[#2B4BB9] text-sm font-semibold text-white hover:bg-[#1E3690] lg:h-11"
            >
              Back to catalog
            </Link>
            {user ? (
              <form action={switchAccount} className="flex flex-1">
                <button type="submit" className={secondaryButton}>
                  Switch account
                </button>
              </form>
            ) : (
              <Link href="/login" className={secondaryButton}>
                Sign in
              </Link>
            )}
          </div>

          <p className="mt-6 text-center text-xs text-[#55575E] lg:hidden">
            Trouble with access? Contact IT.
          </p>
        </div>
      </main>

      <footer className="hidden px-6 pb-6 text-center text-xs text-[#8A8C93] lg:block">
        Trouble with access? Contact the IT service desk.
      </footer>
    </div>
  );
}
