import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SlackTrack – Extract & Track Action Items from Slack",
  description: "Automatically scan Slack conversations for commitments and deadlines. Get a tracking dashboard with automated follow-up reminders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="b239625d-eae3-46cc-a0b3-874846aa0c5c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
