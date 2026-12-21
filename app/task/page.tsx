import type { Metadata } from "next";
import TaskBoard from "./TaskBoard";

export const metadata: Metadata = {
  title: "Task Board (Internal)",
  description:
    "Internal website sprint board for Ayush, Rishab, and Anirudh — Rebellion project management.",
  robots: { index: false, follow: false },
  alternates: {
    canonical: "https://rebellionllp.com/task",
  },
};

export default function TaskPage() {
  return <TaskBoard />;
}
