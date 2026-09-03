import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Reveal } from "@/components/Reveal";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Help — Women Beauty" },
      {
        name: "description",
        content:
          "Reach the Women Beauty care team for orders, sizing, shipping, returns and exchanges across India.",
      },
      { property: "og:title", content: "Contact & Help — Women Beauty" },
      { property: "og:description", content: "Orders, sizing, shipping and returns — we're here to help." },
    ],
  }),
  component: ContactPage,
});

const HELP = [
  { title: "Shipping", body: "Free shipping on orders above ₹2,999. Dispatch within 24 hours; delivery in 2–6 days across India." },
  { title: "Returns & Exchanges", body: "Easy 7-day returns with free pickup. Size exchanges are complimentary once per order." },
  { title: "Sizing", body: "Our pieces are cut with a comfortable 2-inch ease. Between two sizes? Choose the larger." },
  { title: "Payments", body: "UPI, cards, netbanking and cash on delivery. All payments are secured end to end." },
];

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 lg:px-10 lg:py-20">
      <Reveal>
        <p className="eyebrow">Help centre</p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl">We're here to help.</h1>
        <p className="mt-4 max-w-lg text-sm text-muted-foreground">
          Write to care@womenbeauty.in or call +91 98200 00000, Monday to Saturday, 10am–7pm IST.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-8">
          {HELP.map((h) => (
            <div key={h.title} className="border-b border-border pb-6">
              <h2 className="font-display text-xl">{h.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{h.body}</p>
            </div>
          ))}
        </div>

        <form
          className="h-fit border border-border p-7"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            toast.success("Message sent", { description: "We'll reply within one working day." });
          }}
        >
          <h2 className="eyebrow">Write to us</h2>
          {sent ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Thank you — your message is with our care team.
            </p>
          ) : (
            <div className="mt-6 space-y-5">
              <div>
                <label htmlFor="c-name" className="eyebrow">
                  Name
                </label>
                <input
                  id="c-name"
                  required
                  className="mt-2 w-full border-b border-foreground/25 bg-transparent py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
              <div>
                <label htmlFor="c-email" className="eyebrow">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  className="mt-2 w-full border-b border-foreground/25 bg-transparent py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
              <div>
                <label htmlFor="c-msg" className="eyebrow">
                  Message
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  className="mt-2 w-full resize-none border-b border-foreground/25 bg-transparent py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-foreground py-3.5 text-[0.65rem] tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-accent"
              >
                Send message
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
