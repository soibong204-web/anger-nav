"use client";
import dynamic from "next/dynamic";

// Load App client-side only (uses localStorage via zustand persist)
const App = dynamic(() => import("@/components/App"), { ssr: false });

export default function Page() {
  return <App />;
}
