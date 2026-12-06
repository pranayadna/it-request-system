import Link from "next/link";
import { cn } from "cn";
import { Plus } from "lucide-react";
import { Button, buttonVariants } from "../ui/button";

interface PageTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
  // Hide the button on phones, e.g. when the bottom tab bar already covers it
  hideButtonOnMobile?: boolean;
}

export default function PageTitle({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref,
  onButtonClick,
  hideButtonOnMobile = false,
}: PageTitleProps) {
  const buttonClass = cn(
    buttonVariants({ size: "lg" }),
    "h-11 w-full gap-2 rounded-md bg-[#2B4BB9] px-4 text-[13px] font-semibold text-white hover:bg-[#1E3690] sm:w-fit lg:h-10",
    hideButtonOnMobile && "hidden lg:inline-flex",
  );

  return (
    // Mobile: stacked. lg and up: title left, description / button right.
    <div className="mx-4 mt-5.5 mb-4 flex flex-col gap-2 lg:mx-6 lg:mt-8 lg:mb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <div>
        <p className="mb-1.5 font-mono text-[10px] tracking-[0.1em] text-[#55575E] uppercase lg:mb-2">
          {eyebrow}
        </p>

        <h1 className="text-[22px] font-bold tracking-tight text-[#17181C] lg:text-[28px]">
          {title}
        </h1>
      </div>

      {description && (
        <p className="text-xs leading-normal text-[#55575E] lg:max-w-90">
          {description}
        </p>
      )}

      {buttonLabel && buttonHref && (
        <Link href={buttonHref} className={buttonClass}>
          <Plus className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
          {buttonLabel}
        </Link>
      )}

      {buttonLabel && !buttonHref && (
        <Button className={buttonClass} size="lg" onClick={onButtonClick}>
          {buttonLabel}
        </Button>
      )}
    </div>
  );
}
