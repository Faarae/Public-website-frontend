"use client";

import { useState } from "react";
import Link from "next/link";

type LegalModalType = "privacy" | "terms" | null;

export default function PublicFooter() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  const googleMapsUrl = "https://maps.google.com/?q=3.5984507683274427,98.61450517411738";
  const whatsappUrl = "https://wa.me/6282179366767";
  const emailUrl = "mailto:g4aproject@gmail.com";
  const instagramUrl = "https://instagram.com/ghiffar.64";

  return (
    <footer className="bg-surface-container-lowest border-t border-outline/10 w-full pt-16 pb-12" id="kontak">
      <div className="px-5 sm:px-6 md:px-16 max-w-container-max-width mx-auto space-y-12">
        {/* Google Maps Section Card */}
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block mb-2">
                LOKASI MANSION
              </span>
              <h3 className="font-headline text-2xl md:text-3xl text-primary font-semibold">
                Temukan Keheningan di d Zain al Mansion
              </h3>
            </div>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-on-primary border border-primary shadow-sm px-6 py-3 rounded-lg text-xs font-label uppercase tracking-widest font-semibold hover:bg-tertiary hover:border-tertiary active:scale-95 transition-all duration-300"
            >
              <span>Buka di Maps</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>
          </div>

          {/* Map Frame Card Container with Skeleton Handoff */}
          <div className="relative w-full h-[300px] sm:h-[340px] md:h-[420px] rounded-2xl md:rounded-3xl overflow-hidden border border-outline/15 shadow-sm group bg-surface-container">
            {/* Skeleton placeholder until iframe loads */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 skeleton-shimmer transition-opacity duration-500 pointer-events-none flex items-center justify-center ${
                mapLoaded ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant/70">
                Memuat peta lokasi...
              </span>
            </div>

            {/* Top-left Floating Button inside Map */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 bg-white/95 backdrop-blur-md shadow-md px-3.5 sm:px-4 py-2.5 rounded-lg text-xs font-label text-primary font-semibold flex items-center gap-2 hover:bg-tertiary hover:text-white active:scale-95 transition-all duration-300"
            >
              <span>Buka di Google Maps</span>
              <span className="material-symbols-outlined text-sm">open_in_new</span>
            </a>

            {/* Embedded Google Maps iFrame */}
            <iframe
              title="Google Maps Location - d Zain al Mansion"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d449.6156300270276!2d98.61450517411738!3d3.5984507683274427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30312f003b0ac2ef%3A0x4be0294f6928ac66!2sGrosir%20Vivi!5e1!3m2!1sen!2sid!4v1786871444796!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setMapLoaded(true)}
              className={`w-full h-full grayscale-[0.15] contrast-[1.05] group-hover:grayscale-0 transition-all duration-500 ${
                mapLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </div>
        </div>

        {/* Footer Navigation & Brand Section (Aligned 4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 pt-8 border-t border-outline/10">
          {/* Col 1: Brand Info */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <h2 className="font-headline text-2xl md:text-3xl text-primary font-semibold tracking-tight">
              d Zain al Mansion
            </h2>
            <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
              Pengalaman menginap mewah dan privat di jantung Kota Medan yang memadukan kenyamanan modern dengan ketenangan.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-outline/20 flex items-center justify-center text-primary hover:bg-tertiary hover:text-white hover:border-tertiary active:scale-95 transition-all duration-300"
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @ghiffar.64"
                title="Instagram @ghiffar.64"
              >
                <span className="material-symbols-outlined text-base md:text-sm">share</span>
              </a>
              <a
                className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-outline/20 flex items-center justify-center text-primary hover:bg-tertiary hover:text-white hover:border-tertiary active:scale-95 transition-all duration-300"
                href={emailUrl}
                aria-label="Email g4aproject@gmail.com"
                title="Email: g4aproject@gmail.com"
              >
                <span className="material-symbols-outlined text-base md:text-sm">mail</span>
              </a>
              <a
                className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-outline/20 flex items-center justify-center text-primary hover:bg-tertiary hover:text-white hover:border-tertiary active:scale-95 transition-all duration-300"
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp 082179366767"
                title="WhatsApp 082179366767"
              >
                <span className="material-symbols-outlined text-base md:text-sm">chat</span>
              </a>
              <a
                className="w-11 h-11 md:w-9 md:h-9 rounded-full border border-outline/20 flex items-center justify-center text-primary hover:bg-tertiary hover:text-white hover:border-tertiary active:scale-95 transition-all duration-300"
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Google Maps lokasi d Zain al Mansion"
                title="Google Maps"
              >
                <span className="material-symbols-outlined text-base md:text-sm">location_on</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigasi */}
          <div className="md:col-span-2 space-y-4">
            <h6 className="font-label text-xs uppercase tracking-widest text-primary font-semibold">
              NAVIGASI
            </h6>
            <ul className="space-y-2.5">
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/#home">
                  Beranda
                </Link>
              </li>
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/#tentang">
                  Tentang
                </Link>
              </li>
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/#villa">
                  Villa
                </Link>
              </li>
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/#fasilitas">
                  Fasilitas
                </Link>
              </li>
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/#galeri">
                  Galeri
                </Link>
              </li>
              <li>
                <Link className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href="/book">
                  Reservasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Kontak & Sosial */}
          <div className="md:col-span-3 space-y-4">
            <h6 className="font-label text-xs uppercase tracking-widest text-primary font-semibold">
              KONTAK &amp; SOSIAL
            </h6>
            <ul className="space-y-2.5">
              <li>
                <a className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href={instagramUrl} target="_blank" rel="noreferrer">
                  Instagram: @ghiffar.64
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href={whatsappUrl} target="_blank" rel="noreferrer">
                  WA: 082179366767 (Ghiffar)
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors break-all" href={emailUrl}>
                  Email: g4aproject@gmail.com
                </a>
              </li>
              <li>
                <a className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors" href={googleMapsUrl} target="_blank" rel="noreferrer">
                  Google Maps Location
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div className="md:col-span-3 space-y-4">
            <h6 className="font-label text-xs uppercase tracking-widest text-primary font-semibold">
              LEGAL
            </h6>
            <ul className="space-y-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal("privacy")}
                  className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors text-left"
                >
                  Kebijakan Privasi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal("terms")}
                  className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors text-left"
                >
                  Syarat &amp; Ketentuan
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Clean Bottom Copyright & Created By Strip */}
        <div className="pt-8 border-t border-outline/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-on-surface-variant text-center md:text-left">
          <p className="font-body opacity-80">
            © 2026 d Zain al Mansion. All rights reserved.
          </p>
          <div className="font-label tracking-wider opacity-80">
            <span>Created by G4A Project</span>
          </div>
        </div>
      </div>

      {/* Legal Info Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-outline/10 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 id="legal-modal-title" className="font-headline text-2xl text-primary font-semibold">
                {legalModal === "privacy" ? "Kebijakan Privasi" : "Syarat & Ketentuan"}
              </h3>
              <button
                type="button"
                aria-label="Tutup dialog"
                onClick={() => setLegalModal(null)}
                className="min-w-[40px] min-h-[40px] -mr-2 -mt-2 flex items-center justify-center rounded-lg text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              {legalModal === "privacy"
                ? "d Zain al Mansion menghargai privasi setiap tamu. Informasi kontak yang Anda kirimkan melalui WhatsApp atau email hanya digunakan untuk keperluan komunikasi reservasi dan pelayanan selama masa menginap. Kami tidak membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan Anda."
                : "Pemesanan unit dikonfirmasi setelah pembayaran uang muka (DP) diterima dan diverifikasi oleh tim kami. Waktu check-in dan check-out mengikuti kesepakatan pada konfirmasi reservasi. Tamu diharapkan menjaga kebersihan, ketertiban, serta fasilitas mansion selama masa menginap."}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="bg-primary text-on-primary font-label text-xs uppercase tracking-widest px-6 py-2.5 rounded-lg hover:bg-tertiary transition-colors font-semibold"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
