"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../../../lib/actions/login";

function KitDeskLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#17181C"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M12 16v4M8 20h8" />
        </svg>
      </div>
      <span className="text-[17px] font-bold">Kit Desk</span>
    </div>
  );
}

function SampleRequestCard() {
  return (
    <div className="mt-4 flex flex-col gap-3.5 rounded-xl border border-[#34363D] bg-[#23252B] px-[18px] pt-5 pb-[18px]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-semibold">Dell UltraSharp 27 4K</span>
          <span className="font-mono text-[11px] text-[#A3A6AE]">
            REQ-1042 · Oct 3
          </span>
        </div>
        <span className="rounded-full bg-[#DCE5FB] px-[9px] py-[3px] text-[11px] font-semibold text-[#22367E]">
          Approved
        </span>
      </div>
      <div className="flex items-center gap-2 text-[11px]">
        <span className="h-2 w-2 rounded-full bg-[#8FA6EE]" />
        <span className="font-medium">Submitted</span>
        <span className="h-px flex-1 bg-[#8FA6EE]" />
        <span className="h-2 w-2 rounded-full bg-[#8FA6EE]" />
        <span className="font-medium">Approved</span>
        <span className="h-px flex-1 bg-[#44464E]" />
        <span className="h-[7px] w-[7px] rounded-full border border-[#8A8C93]" />
        <span className="text-[#A3A6AE]">Fulfilled</span>
      </div>
    </div>
  );
}

const inputClass =
  "h-[46px] w-full rounded-md border border-[#CFCFCA] bg-white px-3.5 text-[15px] text-[#17181C] placeholder:text-[#8A8C93] focus:border-[#2B4BB9] focus:outline-none focus:ring-2 focus:ring-[#2B4BB9]/20 lg:h-[42px]";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    setIsLoading(true);
    setError("");

    try {
      const formData = new FormData(form);
      const result = await login(formData);

      if (result?.error) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/catalog");
      // Root layout (Header) isn't re-rendered on client navigation; refresh so it picks up the new session
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#17181C] font-sans text-[#17181C] lg:flex-row lg:bg-[#F3F3F1]">
      {/* Brand panel */}
      <section className="flex flex-col gap-[22px] px-6 pt-7 pb-[34px] text-white lg:flex-1 lg:justify-between lg:gap-12 lg:bg-[#17181C] lg:px-[60px] lg:pt-11 lg:pb-10">
        <KitDeskLogo />

        <div className="flex max-w-[460px] flex-col gap-2.5 lg:gap-5">
          <div className="hidden font-mono text-[11px] tracking-[0.12em] text-[#B4B6BD] lg:block">
            IT EQUIPMENT REQUESTS
          </div>
          <h1 className="m-0 text-[28px] leading-[1.15] font-bold lg:text-[42px] lg:leading-[1.1] lg:tracking-[-0.01em]">
            Get the right kit, without the email chain.
          </h1>
          <p className="m-0 text-sm leading-normal text-[#C9CBD1] lg:text-[15px] lg:leading-[1.6]">
            Browse what&apos;s in stock, request it in a minute, and follow it
            from approval to pickup.
          </p>
          <div className="hidden lg:block">
            <SampleRequestCard />
          </div>
        </div>

        <p className="hidden text-xs text-[#A3A6AE] lg:block">
          Trouble signing in? Contact the IT service desk.
        </p>
      </section>

      {/* Sign-in form */}
      <main className="flex flex-1 justify-center rounded-t-[22px] bg-[#F3F3F1] px-5 pt-[30px] pb-6 lg:items-center lg:rounded-none lg:px-6 lg:py-12">
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-[374px] flex-col"
        >
          <h2 className="m-0 text-2xl font-bold lg:text-[28px]">Sign in</h2>
          <p className="mt-1 mb-5 text-[13px] text-[#55575E] lg:mt-1.5 lg:mb-[26px] lg:text-sm">
            Use your company account.
          </p>

          {error && (
            <p
              role="alert"
              className="mb-4 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <label
            htmlFor="email"
            className="mb-1.5 text-xs font-semibold lg:text-[13px]"
          >
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={`${inputClass} mb-3.5 lg:mb-4`}
          />

          <label
            htmlFor="password"
            className="mb-1.5 text-xs font-semibold lg:text-[13px]"
          >
            Password
          </label>
          <div className="relative mb-[22px] lg:mb-[26px]">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={`${inputClass} pr-16`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute top-1/2 right-1.5 h-[30px] -translate-y-1/2 cursor-pointer rounded px-2 text-[13px] font-semibold text-[#2B4BB9] hover:text-[#1E3690]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 cursor-pointer items-center justify-center gap-2 rounded-md bg-[#2B4BB9] text-sm font-semibold text-white hover:bg-[#1E3690] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-[#2B4BB9] lg:h-11"
          >
            {isLoading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
            {isLoading ? "Signing in..." : "Sign in"}
          </button>

          <p className="mt-6 text-center text-xs text-[#55575E] lg:hidden">
            Trouble signing in? Contact IT.
          </p>
        </form>
      </main>
    </div>
  );
}
