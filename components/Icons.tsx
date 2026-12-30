export function StackIcon() {
  return (
    <svg className="stack" viewBox="0 0 40 44" aria-hidden="true">
      <path d="m20 1 19 10-19 10L1 11Z" fill="currentColor" />
      <path
        d="m1 21 19 10 19-10M1 31l19 10 19-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}

export function FileIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2.5h8l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-17a1 1 0 0 1 1-1zM14 3v5h5M9 12h6M9 16h6" />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </svg>
  );
}
