import React, { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";

import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import Persona from "@/components/sections/Persona";
import MusicUniverse from "@/components/sections/MusicUniverse";
import MusicVideos from "@/components/sections/MusicVideos";
import Reels from "@/components/sections/Reels";
import Podcast from "@/components/sections/Podcast";
import Collaborations from "@/components/sections/Collaborations";
import Timeline from "@/components/sections/Timeline";
import SocialProof from "@/components/sections/SocialProof";
import BookingForm from "@/components/sections/BookingForm";
import FanCommunity from "@/components/sections/FanCommunity";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

const SEO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://vaibhavkundra.com/#person",
      name: "Vaibhav Kundra",
      jobTitle: "Singer, Songwriter, Performer",
      nationality: "Indian",
      url: "https://vaibhavkundra.com/",
      sameAs: [
        "https://open.spotify.com/artist/3XAdZyZkmNsijRsRF6hjRe",
        "https://music.apple.com/us/artist/vaibhav-kundra/1296553561",
        "https://www.instagram.com/vaibhavkundra/",
      ],
    },
    {
      "@type": "MusicGroup",
      "@id": "https://vaibhavkundra.com/#musicgroup",
      name: "Vaibhav Kundra",
      genre: ["Punjabi Pop", "Indian Pop", "Devotional"],
      url: "https://vaibhavkundra.com/",
      sameAs: [
        "https://open.spotify.com/artist/3XAdZyZkmNsijRsRF6hjRe",
        "https://music.apple.com/us/artist/vaibhav-kundra/1296553561",
      ],
      track: [
        { "@type": "MusicRecording", name: "Paagal" },
        { "@type": "MusicRecording", name: "Sajna Ve" },
        { "@type": "MusicRecording", name: "Bajrang Baan" },
        { "@type": "MusicRecording", name: "Tera Hua" },
        { "@type": "MusicRecording", name: "Sorry" },
      ],
    },
    {
      "@type": "LocalBusiness",
      name: "Vaibhav Kundra Bookings",
      url: "https://vaibhavkundra.com/#booking",
      areaServed: "Worldwide",
      description: "Live booking for concerts, weddings, corporate events, club shows, college fests, and brand campaigns.",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can I book Vaibhav Kundra for a concert in India?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Fill out the booking form on this page with your event details. Management responds within 24 hours.",
          },
        },
        {
          "@type": "Question",
          name: "Is Vaibhav Kundra available for brand collaborations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes — Vaibhav collaborates with lifestyle, fashion, audio, and beverage brands across India.",
          },
        },
        {
          "@type": "Question",
          name: "What are Vaibhav Kundra's popular songs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Paagal, Sajna Ve, Bajrang Baan, Tera Hua, and Sorry are among his most streamed tracks.",
          },
        },
      ],
    },
  ],
};

const SiteHead = () => {
  useEffect(() => {
    document.title = "Vaibhav Kundra — Indian Singer, Performer & Songwriter | Book Live";

    const setMeta = (selector, attr, value) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const [k, v] = selector.replace("meta[", "").replace("]", "").split("=");
        el.setAttribute(k, v.replace(/['"]/g, ""));
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta(
      'meta[name="description"]',
      "content",
      "Vaibhav Kundra — Indian singer, songwriter & performer. Book for concerts, weddings, corporate events, club shows, college fests & brand collaborations across India and worldwide."
    );
    setMeta(
      'meta[name="keywords"]',
      "content",
      "Vaibhav Kundra, indian singer booking, book singer for concert india, punjabi singer booking, indian music influencer, live performer india, brand collaboration influencer india"
    );
    setMeta('meta[property="og:title"]', "content", "Vaibhav Kundra — Singer • Performer • Songwriter");
    setMeta('meta[property="og:description"]', "content", "An Indian global artist universe. Listen, watch, and book Vaibhav for your stage.");
    setMeta('meta[property="og:type"]', "content", "music.musician");
    setMeta('meta[name="twitter:card"]', "content", "summary_large_image");
    setMeta('meta[name="theme-color"]', "content", "#030305");

    // JSON-LD
    let ld = document.head.querySelector("#vk-jsonld");
    if (!ld) {
      ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.id = "vk-jsonld";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(SEO_JSON_LD);
  }, []);
  return null;
};

const Home = () => (
  <main className="relative">
    <SiteHead />
    <div className="grain-overlay" aria-hidden="true" />
    <div className="vignette" aria-hidden="true" />
    <Navigation />
    <Hero />
    <Persona />
    <MusicUniverse />
    <MusicVideos />
    <Reels />
    <Podcast />
    <Collaborations />
    <Timeline />
    <SocialProof />
    <BookingForm />
    <FanCommunity />
    <FinalCTA />
    <Footer />
    <Toaster
      position="top-right"
      theme="dark"
      toastOptions={{
        style: {
          background: "rgba(10,10,12,0.95)",
          border: "1px solid rgba(255,94,0,0.35)",
          color: "#F3F2EE",
          backdropFilter: "blur(16px)",
        },
      }}
    />
  </main>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
