import { ArrowLeft, ArrowRight, Check, Clock, Zap, Shield, Star, MessageCircle, Calendar, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import tilLogo from "@/assets/til-logo.png";

const CAL = "https://cal.com/threxa/threxa-free-audit";
const WA = "https://wa.me/917483992418?text=Hi%20Sachin%2C%20can%20we%20review%20one%20workflow%3F";

const workflows = [
  { name: "Sales vouchers", desc: "Follow an approved invoice into TallyPrime and check how retries should be handled.", time: "Tally" },
  { name: "Paper availability", desc: "Check how much paper a sample box order needs before releasing a work order.", time: "ERP" },
  { name: "Dispatch quantities", desc: "See how quality checks change the quantity available for dispatch.", time: "ERP" },
  { name: "Sales handovers", desc: "Assign a new enquiry to a rep and agree on the next action.", time: "CRM" },
  { name: "Follow-ups", desc: "Review overdue tasks and upcoming deadlines by owner.", time: "CRM" },
  { name: "Other integrations", desc: "Identify the systems, access and testing a custom connection would require.", time: "Custom" },
];
const steps = [
  { n: "01", title: "Book a free 20-minute call", body: "Choose one task and tell us how you handle it today." },
  { n: "02", title: "Review the handover", body: "Use a fictional example to show where work changes hands. Keep private records out of the call." },
  { n: "03", title: "Review a written quote", body: "If there is a fit, we separate setup, recurring service, taxes and any additional work." },
  { n: "04", title: "Decide whether to proceed", body: "Paid work starts only after you approve the scope, payment milestones and acceptance criteria." },
];
const faqs = [
  { q: "What is free?", a: "The initial review is free. Implementation, pilots and ongoing service are paid and quoted separately." },
  { q: "What does implementation cost?", a: "Setup depends on the product and scope. See the product pages for current pricing in rupees before GST." },
  { q: "When do we pay?", a: "Your written quote sets the payment milestones and when recurring service begins. Booking this call creates no payment obligation." },
  { q: "Is there a fixed launch date?", a: "We agree on timing after reviewing data, access, integrations and testing." },
];

const FreeAudit = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-background px-6 py-5 lg:px-10">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <a href="/" className="group flex items-center gap-2">
            <ArrowLeft className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
            <span className="text-sm font-medium">Back</span>
          </a>
          <a href="/"><img src={tilLogo} alt="The Ingredient List" className="h-10 w-auto object-contain mix-blend-multiply" /></a>
          <a href="https://threxa.theingredientlist.co" target="_blank" rel="noreferrer" className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors">Threxa Platform →</a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 py-20 lg:px-10 lg:py-28 text-center bg-gradient-warm relative overflow-hidden">
        <div className="absolute inset-0 til-grid opacity-50" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-xs font-medium text-muted-foreground mb-8 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            Free 20-minute consultation
          </div>
          <h1 className="font-brand text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            One workflow,{" "}
            <span className="bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">reviewed together.</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-8 max-w-2xl mx-auto mb-10">
            Bring one task you want to improve. The call is free. You decide whether to proceed with a paid pilot after reviewing the quote.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="brand" size="lg" className="rounded-full px-8">
              <a href={CAL} target="_blank" rel="noreferrer">Book your free 20-minute call <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <a href={WA} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-primary/40">
              <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp Sachin directly
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> No credit card</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> No contract</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> No automatic enrolment</span>
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="px-6 py-20 lg:px-10 border-t border-border">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">What we can review</p>
            <h2 className="font-brand text-3xl sm:text-4xl font-extrabold">Choose a starting point.</h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">Compare product pricing before you book. <a className="underline" href="https://threxa.theingredientlist.co/erp#pricing">ERP</a> · <a className="underline" href="https://threxa.theingredientlist.co/#pricing">Tally</a> · <a className="underline" href="https://threxa.theingredientlist.co/crm#pricing">CRM</a></p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workflows.map((w) => (
              <div key={w.name} className="rounded-2xl border border-border/50 bg-card/50 p-6 hover:border-primary/40 hover:bg-card transition-all duration-300">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-brand text-sm font-extrabold text-foreground">{w.name}</h3>
                  <span className="flex items-center gap-1 text-[10px] font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                    <Zap className="h-3 w-3" /> {w.time}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-6">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20 lg:px-10 border-t border-border bg-gradient-warm">
        <div className="mx-auto max-w-4xl">
          <div className="mb-16 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">The process</p>
            <h2 className="font-brand text-3xl sm:text-4xl font-extrabold">From review to quote</h2>
          </div>
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={s.n} className="flex gap-6 items-start group">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl border border-border/50 bg-card flex items-center justify-center font-brand text-sm font-extrabold text-primary group-hover:border-primary/40 transition-colors">
                  {s.n}
                </div>
                <div className="pt-2">
                  <h3 className="font-brand text-lg font-extrabold text-foreground mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-7">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="px-6 py-20 lg:px-10 border-t border-border">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { icon: Clock, title: "Timing", body: "Agree on a rollout schedule before starting." },
              { icon: Shield, title: "Acceptance", body: "Define what the pilot must demonstrate." },
              { icon: Star, title: "Support", body: "Confirm support hours and recurring fees in writing." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-border/50 bg-card/50 p-8 text-center hover:border-primary/40 transition-all">
                <div className="mx-auto mb-4 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center"><Icon className="h-5 w-5 text-primary" /></div>
                <h3 className="font-brand text-base font-extrabold mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-6">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20 lg:px-10 border-t border-border bg-gradient-warm">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">Questions</p>
            <h2 className="font-brand text-3xl sm:text-4xl font-extrabold">Everything you want to know.</h2>
          </div>
          <div className="divide-y divide-border/50">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left">
                  <span className="font-brand text-base font-extrabold text-foreground">{faq.q}</span>
                  {openFaq === i ? <ChevronUp className="h-4 w-4 flex-shrink-0 text-primary" /> : <ChevronDown className="h-4 w-4 flex-shrink-0 text-muted-foreground" />}
                </button>
                {openFaq === i && <p className="pb-5 text-sm leading-7 text-muted-foreground pr-10">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-24 lg:px-10 border-t border-border text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-brand text-3xl sm:text-4xl font-extrabold mb-6">Which task takes the most time?</h2>
          <p className="text-muted-foreground mb-10 text-lg">Start with a free review. Any implementation is quoted separately.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button asChild variant="brand" size="lg" className="rounded-full px-8">
              <a href={CAL} target="_blank" rel="noreferrer">Book the free call <ArrowRight className="ml-2 h-4 w-4" /></a>
            </Button>
            <a href={WA} target="_blank" rel="noreferrer"
              className="flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-primary/40">
              <MessageCircle className="h-4 w-4 text-[#25D366]" /> WhatsApp instead
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 lg:px-10">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} The Ingredient List. Bengaluru, India.</p>
          <div className="flex gap-6">
            <a href="/terms" className="hover:text-foreground transition-colors">Terms</a>
            <a href="/privacy" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="mailto:sachin@theingredientlist.co" className="hover:text-foreground transition-colors">sachin@theingredientlist.co</a>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default FreeAudit;
