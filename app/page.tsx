"use client";

import { useState } from "react";
import Hero from "@/components/Hero";

export default function Home() {
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    setLoading(true);
    try {
      // ՓՈԽԻՐ ԱՅՍ ՏԵՔՍՏԸ — սա այն հարցն է, որը ուղարկվում է AI-ին
      const prompt = "Ասա ինձ մեկ հետաքրքիր փաստ տիեզերքի մասին։";
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      setResponse(data.text ?? data.error ?? "Սխալ տեղի ունեցավ։");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1rem" }}>
      <Hero />
      {/* ՓՈԽԻՐ ԱՅՍ ՏԵՔՍՏԸ — կոճակի տեքստը */}
      <button onClick={handleAsk} disabled={loading}>
        {loading ? "Հարցնում եմ..." : "Հարցրու AI-ին"}
      </button>
      {response && <p>{response}</p>}
    </main>
  );
}
