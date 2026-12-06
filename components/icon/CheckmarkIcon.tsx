export default function CheckmarkIcon({ fill }: { fill?: string }) {
  return (
    <svg
      height="18"
      width="18"
      viewBox="1038.838 415.7 18 18"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        height="18"
        width="18"
        // fill="#2B4BB9"
        fill={fill}
        rx="9"
        ry="9"
        x="1038.838"
        y="415.7"
      />
      <g mask="url(#a)">
        <mask id="a">
          <path d="M1042.838 419.7h10v10h-10z" fill="#fff" />
        </mask>
        <path
          d="M1044.923 424.7l2.084 2.083 3.75-4.166"
          fill="none"
          stroke="#FFF"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.458345"
        />
      </g>
    </svg>
  );
}
