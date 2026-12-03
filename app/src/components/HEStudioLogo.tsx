// SPDX-FileCopyrightText: karthikwho
// SPDX-License-Identifier: GPL-3.0-or-later
export default function HEStudioLogo({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="HE Studio"
      role="img"
    >
      <rect
        x="5"
        y="5"
        width="54"
        height="54"
        rx="13"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        d="M18 20 V44 M18 32 H30 M30 20 V44"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M49 20 H37 V44 H49 M37 32 H46"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
