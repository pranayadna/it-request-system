// Fallback icon (a box/package) for item categories without a dedicated icon
export default function DefaultIcon() {
  return (
    <svg
      height="22"
      width="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#55575E"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
      <path d="M3 8l9 5 9-5M12 13v8" />
    </svg>
  );
}
