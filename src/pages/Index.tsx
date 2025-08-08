import { useEffect } from "react";
import Hero from "@/components/Hero";
import SignatureGlow from "@/components/SignatureGlow";
import CreateRoomCard from "@/components/CreateRoomCard";
import UploadStudentsCard from "@/components/UploadStudentsCard";
import JoinRoomCard from "@/components/JoinRoomCard";

const Index = () => {
  useEffect(() => {
    document.title = "Room Snap Attend | College Attendance App";
  }, []);

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: "How do I create a room?", acceptedAnswer: { "@type": "Answer", text: "Enter course name and duration, then create to get a Room ID." } },
      { "@type": "Question", name: "How do students check in?", acceptedAnswer: { "@type": "Answer", text: "They open the app on mobile, enter Room ID, and verify fingerprint." } }
    ]
  } as const;

  return (
    <div className="relative min-h-screen">
      <SignatureGlow />
      <header className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
        <nav className="container flex h-16 items-center justify-between">
          <a href="/" className="font-semibold">Room Snap Attend</a>
          <a href="#how-it-works" className="text-sm underline underline-offset-4">How it works</a>
        </nav>
      </header>

      <main className="relative z-10">
        <Hero />

        <section id="how-it-works" className="container pb-20">
          <h2 className="mb-6 text-center text-2xl font-bold">Get started in 3 steps</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <CreateRoomCard />
            <UploadStudentsCard />
            <JoinRoomCard />
          </div>
        </section>

        <section className="container pb-16">
          <article className="mx-auto max-w-3xl rounded-xl border bg-card p-6 text-center shadow-elegant">
            <h3 className="mb-2 text-xl font-semibold">Backend & Fingerprint setup</h3>
            <p className="text-muted-foreground">
              Connect Supabase to store rooms and student rolls. For mobile fingerprint, set up the app with Capacitor (iOS/Android) and enable a biometric plugin.
            </p>
          </article>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      </main>

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Room Snap Attend
      </footer>
    </div>
  );
};

export default Index;
