import { createFileRoute } from "@tanstack/react-router";
import SmartHireApp from "@/components/SmartHireApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartHire AI — Intelligent Recruitment & Candidate Ranking" },
      {
        name: "description",
        content:
          "SmartHire AI ranks candidates with explainable AI, verifies recruiters, and helps job seekers land better roles.",
      },
      { property: "og:title", content: "SmartHire AI — Intelligent Recruitment & Candidate Ranking" },
      {
        property: "og:description",
        content:
          "SmartHire AI ranks candidates with explainable AI, verifies recruiters, and helps job seekers land better roles.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SmartHireApp,
});
