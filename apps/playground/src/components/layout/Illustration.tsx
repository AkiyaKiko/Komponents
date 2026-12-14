export function Illustration() {
  return (
    <svg
      aria-hidden="true"
      className="blueprint"
      viewBox="0 0 216 158"
      fill="none"
      stroke="currentColor"
      strokeLinejoin="round"
    >
      <defs>
        <path
          id="plane"
          d="M48 47Q42 44 48 41L101 13Q108 9.5 115 13L168 41Q174 44 168 47L115 75Q108 78.5 101 75Z"
        />
        <path id="rim" d="M45 44v5q0 1.5 3 3l53 28q7 3.5 14 0l53-28q3-1.5 3-3v-5" />
        <pattern id="fine-dots" patternUnits="userSpaceOnUse" width="4" height="4">
          <circle cx="1" cy="1" r=".65" stroke="none" fill="currentColor" />
        </pattern>
        <path id="star" d="M0-6Q0 0 5 0Q0 0 0 6Q0 0-5 0Q0 0 0-6Z" />
      </defs>
      <g strokeDasharray="3 4" opacity=".64">
        <path d="m13 82 110 59q5 3 11 0l70-37M4 102l108 57M24 131 207 34M23 33l169 90M46 15l163 86M45 32v84m126-84v84M108 0v153" />
      </g>
      <g transform="translate(0 57)">
        <use href="#plane" fill="url(#fine-dots)" stroke="none" opacity=".6" />
      </g>
      {[46, 23, 0].map((offset, i) => (
        <g key={offset} transform={'translate(0 ' + offset + ')'}>
          <use href="#rim" fill="var(--rim)" />
          <use href="#plane" fill={i === 2 ? 'var(--tile)' : 'var(--komponents-card)'} />
          {i === 0 && <use href="#plane" fill="url(#fine-dots)" opacity=".6" />}
          <path d="M108 77v5" />
        </g>
      ))}
      <g transform="matrix(1 .53 -1 .53 108 23)" fill="currentColor" stroke="none">
        <path d="M4 5h9v31H4zM16 18 25 5h11L24 20l12 16H25l-9-13z" />
      </g>
      <g strokeDasharray="2 3" opacity=".85">
        <path d="M45 49v41m126-41v41m-63-8v40" />
      </g>
      <use href="#star" x="27" y="59" />
      <use href="#star" x="160" y="16" />
      <use href="#star" x="184" y="107" />
      <path d="M35 99h6m-3-3v6m148-46h7m-3.5-3.5v7M72 12h6m-3-3v6" />
    </svg>
  )
}
