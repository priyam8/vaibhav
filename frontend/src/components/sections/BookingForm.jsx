import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Send, MessageCircle, Loader2 } from "lucide-react";
import { format } from "date-fns";
import axios from "axios";
import { toast } from "sonner";

import { BOOKING } from "@/constants/testIds";
import { ARTIST, EVENT_TYPES, BUDGET_RANGES } from "@/lib/data";
import { MagneticButton, Reveal } from "@/components/motion/MotionPrimitives";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initial = {
  name: "", email: "", phone: "", company: "",
  event_type: "", budget: "", event_date: "",
  location: "", audience_size: "", message: "",
};

const BookingForm = () => {
  const [form, setForm] = useState(initial);
  const [date, setDate] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setField = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.event_type) {
      toast.error("Please fill name, email and event type.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = { ...form, event_date: date ? date.toISOString() : "" };
      await axios.post(`${API}/bookings`, payload);
      toast.success("Booking request sent. Management will reach out within 24 hours.");
      setForm(initial);
      setDate(null);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Could not send booking. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Could not send booking.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `https://wa.me/${ARTIST.whatsappNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
    `Hi! I'd like to book Vaibhav Kundra for an event.`
  )}`;

  const inputCls =
    "bg-transparent border-0 border-b border-white/15 rounded-none px-0 h-12 text-[#F3F2EE] placeholder:text-[#F3F2EE]/35 focus-visible:ring-0 focus-visible:border-[#FF5E00] transition-colors font-body";

  return (
    <section
      data-testid={BOOKING.root}
      id="booking"
      className="section-light relative py-28 md:py-36 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <Reveal><span className="overline">10 — Live Booking Engine</span></Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-5xl md:text-7xl tracking-tighter leading-[0.95] mt-4">
                Bring Vaibhav<br />
                <span className="italic font-normal text-[#FF5E00]">To Your Stage.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-[#F3F2EE]/65 leading-relaxed">
                Concerts. Weddings. Corporate. Brand campaigns. Tell us about the moment you&apos;re planning &mdash;
                our team responds within 24 hours.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <a
                data-testid={BOOKING.whatsappButton}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-8 px-6 py-3.5 rounded-full glass-strong hover:border-[#25D366]/40 transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#25D366] grid place-items-center">
                  <MessageCircle size={16} className="text-black" />
                </span>
                <span className="font-sans-display uppercase tracking-[0.22em] text-[11px]">
                  Or DM on WhatsApp
                </span>
              </a>
            </Reveal>

            <Reveal delay={0.4}>
              <div className="mt-10 grid grid-cols-2 gap-3 max-w-md">
                {EVENT_TYPES.map((t) => (
                  <div
                    key={t}
                    className="px-4 py-3 rounded-2xl border border-white/8 text-[#F3F2EE]/75 font-sans-display uppercase tracking-[0.18em] text-[10px]"
                  >
                    {t}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right form */}
          <Reveal delay={0.2} className="lg:col-span-7">
            <motion.form
              data-testid={BOOKING.form}
              onSubmit={submit}
              noValidate
              className="glass-strong rounded-[28px] p-7 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
                <Field label="Full Name *">
                  <Input
                    data-testid={BOOKING.nameInput}
                    value={form.name}
                    onChange={onChange("name")}
                    placeholder="Your name"
                    className={inputCls}
                    required
                  />
                </Field>
                <Field label="Email *">
                  <Input
                    data-testid={BOOKING.emailInput}
                    type="email"
                    value={form.email}
                    onChange={onChange("email")}
                    placeholder="you@brand.com"
                    className={inputCls}
                    required
                  />
                </Field>
                <Field label="Phone">
                  <Input
                    data-testid={BOOKING.phoneInput}
                    value={form.phone}
                    onChange={onChange("phone")}
                    placeholder="+91 …"
                    className={inputCls}
                  />
                </Field>
                <Field label="Company / Org">
                  <Input
                    data-testid={BOOKING.companyInput}
                    value={form.company}
                    onChange={onChange("company")}
                    placeholder="Brand or agency"
                    className={inputCls}
                  />
                </Field>

                <Field label="Event Type *">
                  <Select value={form.event_type} onValueChange={(v) => setField("event_type", v)}>
                    <SelectTrigger
                      data-testid={BOOKING.eventTypeSelect}
                      className="bg-transparent border-0 border-b border-white/15 rounded-none px-0 h-12 text-[#F3F2EE] focus:ring-0 focus:border-[#FF5E00]"
                    >
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0A0C] border-white/10 text-[#F3F2EE]">
                      {EVENT_TYPES.map((t) => (
                        <SelectItem
                          key={t}
                          data-testid={BOOKING.eventTypeItem(t.toLowerCase().replace(/\s+/g, "-"))}
                          value={t}
                          className="focus:bg-[#FF5E00]/15 focus:text-[#F3F2EE]"
                        >
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Budget Range">
                  <Select value={form.budget} onValueChange={(v) => setField("budget", v)}>
                    <SelectTrigger
                      data-testid={BOOKING.budgetSelect}
                      className="bg-transparent border-0 border-b border-white/15 rounded-none px-0 h-12 text-[#F3F2EE] focus:ring-0 focus:border-[#FF5E00]"
                    >
                      <SelectValue placeholder="Select budget" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0A0A0C] border-white/10 text-[#F3F2EE]">
                      {BUDGET_RANGES.map((b) => (
                        <SelectItem
                          key={b}
                          data-testid={BOOKING.budgetItem(b.toLowerCase().replace(/[^a-z0-9]+/g, "-"))}
                          value={b}
                          className="focus:bg-[#FF5E00]/15 focus:text-[#F3F2EE]"
                        >
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>

                <Field label="Event Date">
                  <Popover>
                    <PopoverTrigger asChild>
                      <button
                        type="button"
                        data-testid={BOOKING.dateButton}
                        className="flex items-center justify-between w-full bg-transparent border-0 border-b border-white/15 rounded-none px-0 h-12 text-[#F3F2EE] focus:outline-none focus:border-[#FF5E00] transition-colors"
                      >
                        <span className={date ? "" : "text-[#F3F2EE]/35"}>
                          {date ? format(date, "PPP") : "Pick a date"}
                        </span>
                        <CalendarIcon size={16} className="text-[#F3F2EE]/55" />
                      </button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 bg-[#0A0A0C] border-white/10 text-[#F3F2EE]" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                        disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                      />
                    </PopoverContent>
                  </Popover>
                </Field>

                <Field label="Audience Size">
                  <Input
                    data-testid={BOOKING.audienceInput}
                    value={form.audience_size}
                    onChange={onChange("audience_size")}
                    placeholder="e.g. 500 — 5,000"
                    className={inputCls}
                  />
                </Field>

                <div className="sm:col-span-2">
                  <Field label="Location">
                    <Input
                      data-testid={BOOKING.locationInput}
                      value={form.location}
                      onChange={onChange("location")}
                      placeholder="City, Country"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <div className="sm:col-span-2">
                  <Field label="Tell us about the event">
                    <Textarea
                      data-testid={BOOKING.messageInput}
                      value={form.message}
                      onChange={onChange("message")}
                      placeholder="Date is flexible? Production support? Special requests?"
                      className="bg-transparent border border-white/12 rounded-2xl px-4 py-3 min-h-[120px] text-[#F3F2EE] placeholder:text-[#F3F2EE]/35 focus-visible:ring-0 focus-visible:border-[#FF5E00] transition-colors font-body resize-none"
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <p className="font-sans-display uppercase tracking-[0.2em] text-[10px] text-[#F3F2EE]/45">
                  We respond within 24 hours.
                </p>
                <MagneticButton strength={12}>
                  <button
                    data-testid={BOOKING.submitButton}
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-3 bg-[#FF5E00] text-black font-sans-display uppercase tracking-[0.22em] text-[12px] px-8 py-4 rounded-full hover:bg-[#FF7A26] disabled:opacity-60 transition-colors ember-glow"
                  >
                    {submitting ? <Loader2 className="animate-spin" size={16} /> : <Send size={16} />}
                    {submitting ? "Sending…" : "Send Booking Request"}
                  </button>
                </MagneticButton>
              </div>
            </motion.form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, children }) => (
  <label className="block">
    <span className="overline block mb-2 text-[#F3F2EE]/55">{label}</span>
    {children}
  </label>
);

export default BookingForm;
