"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  useEffect(() => {
    const appIds = process.env.NEXT_PUBLIC_PRIVY_APP_IDS?.split(',') || [];
    if (appIds.length > 0) {
      const randomIndex = Math.floor(Math.random() * appIds.length);
      setSelectedAppId(appIds[randomIndex].trim());
    } else {
      // Fallback or error handling if no App IDs are found
      console.error("No Privy App IDs found in environment variables.");
    }
  }, []);

  if (!selectedAppId) {
    // Render a loading state or null while waiting for the App ID to be selected on the client
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <PrivyProvider
      appId={selectedAppId}
      onSuccess={() => router.push('/dashboard')}
      config={{
        loginMethods: ["email", "wallet"],
        appearance: {
          theme: "dark",
          accentColor: "#676FFF",
        },
      }}
    >
      {children}
    </PrivyProvider>
  );
}
