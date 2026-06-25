import React from "react";
import { Instagram, Music, Music2 } from "lucide-react";
import { FOOTER } from "@/constants/testIds";
import { ARTIST } from "@/lib/data";

const Footer = () => {
  return (
    <footer
      data-testid={FOOTER.root}
      className="relative border-t border-white/8 py-12 px-6 md:px-12"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-display text-2xl tracking-tighter">
            VAIBHAV<span className="text-[#FF5E00]">.</span> KUNDRA
          </div>
          <p className="mt-2 font-sans-display uppercase tracking-[0.2em] text-[10px] text-[#F3F2EE]/45">
            © {new Date().getFullYear()} — All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            data-testid={FOOTER.instagram}
            href={ARTIST.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-11 h-11 rounded-full glass grid place-items-center hover:border-[#FF5E00]/40 transition-colors"
          >
            <Instagram size={16} />
          </a>
          <a
            data-testid={FOOTER.spotify}
            href={ARTIST.spotifyArtistUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Spotify"
            className="w-11 h-11 rounded-full glass grid place-items-center hover:border-[#1DB954]/40 transition-colors"
          >
            <Music size={16} />
          </a>
          <a
            data-testid={FOOTER.apple}
            href={ARTIST.appleMusicUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Apple Music"
            className="w-11 h-11 rounded-full glass grid place-items-center hover:border-white/30 transition-colors"
          >
            <Music2 size={16} />
          </a>
        </div>

        <div className="font-sans-display uppercase tracking-[0.2em] text-[10px] text-[#F3F2EE]/50">
          Designed for the global stage.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
