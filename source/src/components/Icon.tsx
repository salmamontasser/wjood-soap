const paths = {
  bag: "M5 8h14l1 13H4L5 8Zm4 1V6a3 3 0 1 1 6 0v3",
  arrow: "M19 12H5m6-6-6 6 6 6",
  down: "M12 4v15m-5-5 5 5 5-5",
  olive:
    "M5 21C7 14 11 8 19 3M9 13C4 13 4 8 5 6c5 1 6 4 4 7Zm3-4c0-5 4-7 8-7-1 4-3 7-8 7Zm-3 7c2-4 6-5 10-4-1 4-6 6-10 4Z",
  shea: "M12 21C4 21 3 15 6 10l6-8 6 8c3 5 2 11-6 11Zm-4-4c1 1 2 2 4 2",
  lavender:
    "M6 22 17 4m-4 8c-4 0-4-3-3-5 3 1 4 3 3 5Zm-3 5c-4 0-5-3-4-5 3 0 5 3 4 5Zm4-6c1-3 4-4 7-3-1 3-4 4-7 3Zm-4 6c2-3 5-3 8-2-2 3-5 4-8 2Zm6-11c-2-2-1-4 2-5 2 2 0 4-2 5Z",
  truck:
    "M2 5h13v12H2zM15 9h4l3 4v4h-7M7 17a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm11 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
  shield: "M12 22s8-3 8-10V5l-8-3-8 3v7c0 7 8 10 8 10Zm-4-10 3 3 5-5",
  return: "M4 11a8 8 0 1 1 2 7M4 5v6h6",
  close: "m6 6 12 12M18 6 6 18",
  plus: "M12 5v14M5 12h14",
  minus: "M5 12h14",
  spark: "M12 1c0 7 4 11 11 11-7 0-11 4-11 11 0-7-4-11-11-11 7 0 11-4 11-11Z",
};

export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
