import Link from "next/link";
import { cn } from "cn";
import { Button, buttonVariants } from "../ui/button";

interface PageTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  buttonLabel?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
}

export default function PageTitle({
  eyebrow,
  title,
  description,
  buttonLabel,
  buttonHref,
  onButtonClick,
}: PageTitleProps) {
  return (
    <div className="flex justify-between mx-6 mt-8 mb-6">
      <div>
        <p className="font-medium text-xs tracking-wider uppercase text-gray-600 mb-2">
          {eyebrow}
        </p>

        <h1 className="font-bold text-3xl tracking-tight text-gray-900">
          {title}
        </h1>
      </div>

      {description && (
        <p className="text-sm text-gray-600 max-w-105 self-end">
          {description}
        </p>
      )}

      {buttonLabel && buttonHref && (
        <Link
          href={buttonHref}
          className={cn(buttonVariants({ size: "lg" }), "bg-[#2B4BB9]")}
        >
          {buttonLabel}
        </Link>
      )}

      {buttonLabel && !buttonHref && (
        <Button className="bg-[#2B4BB9]" size="lg" onClick={onButtonClick}>
          {buttonLabel}
        </Button>
      )}
    </div>
  );
}
