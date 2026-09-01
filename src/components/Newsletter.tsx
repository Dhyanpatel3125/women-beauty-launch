import { useState } from "react";
import { toast } from "sonner";

export function Newsletter() {
  const [email, setEmail] = useState("");

  return (
    <div>
      <p className="font-display text-2xl leading-snug">Join the Women Beauty world.</p>
      <p className="mt-3 text-sm text-muted-foreground">
        New collections, styling notes and early access — a few times a season.
      </p>
      <form
        className="mt-6 flex flex-col gap-3 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!email.includes("@")) {
            toast.error("Please enter a valid email address");
            return;
          }
          toast.success("Welcome to Women Beauty", { description: "Check your inbox for a hello." });
          setEmail("");
        }}
      >
        <label className="sr-only" htmlFor="newsletter-email">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="min-w-0 flex-1 border-b border-foreground/25 bg-transparent px-1 py-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground"
        />
        <button
          type="submit"
          className="shrink-0 bg-foreground px-7 py-3 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}
