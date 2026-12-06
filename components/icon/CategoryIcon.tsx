// Outline device icons from the Kit Desk design, sized for list rows ("sm")
// or catalog cards ("lg"). Unknown categories get a generic box.

interface CategoryIconProps {
  category: string;
  size?: "sm" | "lg";
}

export default function CategoryIcon({ category, size = "sm" }: CategoryIconProps) {
  const lg = size === "lg";
  const stroke = lg ? 2.4 : 3.6;
  const key = category.toLowerCase();

  if (key.includes("laptop")) {
    return (
      <svg width={lg ? 52 : 26} height={lg ? 40 : 20} viewBox="0 0 52 40" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" aria-hidden="true">
        <rect x="9" y="5" width="34" height="24" rx="3" />
        <path d="M3 35h46" />
      </svg>
    );
  }

  if (key.includes("monitor")) {
    return (
      <svg width={lg ? 52 : 26} height={lg ? 46 : 23} viewBox="0 0 52 46" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="3" width="46" height="30" rx="3" />
        <path d="M26 33v9M16 43h20" />
      </svg>
    );
  }

  if (key.includes("phone")) {
    return (
      <svg width={lg ? 28 : 14} height={lg ? 50 : 25} viewBox="0 0 28 50" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" aria-hidden="true">
        <rect x="3" y="3" width="22" height="44" rx="4" />
        <path d="M11 38h6" />
      </svg>
    );
  }

  return (
    <svg width={lg ? 44 : 22} height={lg ? 44 : 22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={lg ? 1.4 : 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7l9-4 9 4-9 4-9-4z" />
      <path d="M3 7v10l9 4 9-4V7" />
      <path d="M12 11v10" />
    </svg>
  );
}
