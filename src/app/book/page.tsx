"use client";

import Link from "next/link";
import PublicNavbar from "@/components/PublicNavbar";
import PublicFooter from "@/components/PublicFooter";
import Accordion, { AccordionItem } from "@/components/Accordion";

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: "booking",
    question: "Bagaimana cara melakukan reservasi saat ini?",
    answer:
      "Sistem reservasi online sedang dalam tahap pengembangan akhir. Untuk cek ketersediaan tanggal, harga, dan pemesanan langsung, Anda dapat menghubungi tim kami melalui tombol Chat WhatsApp di atas.",
  },
  {
    id: "stay-type",
    question: "Apakah bisa memesan satu unit saja atau seluruh mansion?",
    answer:
      "Bisa keduanya. Anda dapat memilih satu unit (Villa Zain atau Villa Nina) untuk suasana yang lebih intim, atau memesan keseluruhan mansion (2 unit) untuk privasi penuh bersama keluarga besar atau rombongan.",
  },
  {
    id: "facilities",
    question: "Fasilitas apa saja yang sudah termasuk dalam harga menginap?",
    answer:
      "Setiap pemesanan sudah termasuk akses kolam renang outdoor, dapur bersih modern lengkap, kamar suite ber-AC, Wi-Fi fiber optik berkecepatan tinggi, serta layanan keamanan dan bantuan butler.",
  },
  {
    id: "addons",
    question: "Apakah tersedia layanan tambahan seperti BBQ atau dekorasi ulang tahun?",
    answer:
      "Ya, kami menyediakan layanan add-on seperti dekorasi romantis/ulang tahun, perlengkapan BBQ, sarapan pilihan, private chef, shuttle, hingga spa in-villa. Silakan konfirmasi kebutuhan Anda saat menghubungi kami.",
  },
];

export default function BookPage() {
  const whatsappUrl =
    "https://wa.me/6281375190508?text=Halo%20d%20Zain%20al%20Mansion%2C%20saya%20ingin%20mengetahui%20detail%20booking%20dan%20ketersediaan.";

  return (
    <div className="font-body text-on-surface antialiased bg-[#FAF9F9] min-h-screen flex flex-col justify-between">
      <PublicNavbar activeSection="reservasi" />

      <main className="pt-28 md:pt-[140px] pb-20 px-5 sm:px-6 md:px-16 max-w-5xl mx-auto w-full space-y-12 md:space-y-16">
        <div className="bg-white border border-outline/10 rounded-3xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 sm:p-8 md:p-12 lg:p-16">
              <span className="font-label text-xs uppercase tracking-[0.22em] text-tertiary font-semibold block mb-5">
                Reservasi
              </span>

              <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl text-primary leading-tight">
                Booking akan segera dibuka.
              </h1>

              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-on-surface-variant">
                Saat ini proses reservasi online masih dalam tahap pengembangan. Untuk informasi
                ketersediaan, harga, dan pemesanan langsung, silakan hubungi tim kami melalui
                WhatsApp.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center bg-primary text-on-primary px-7 py-3.5 rounded-lg font-label text-xs tracking-[0.18em] uppercase hover:bg-tertiary transition-all font-semibold active:scale-95"
                >
                  Chat WhatsApp
                </a>

                <Link
                  href="/"
                  className="inline-flex items-center justify-center border border-outline/30 text-primary px-7 py-3.5 rounded-lg font-label text-xs tracking-[0.18em] uppercase hover:border-primary transition-all font-semibold active:scale-95"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </div>

            <div className="bg-[#F6F1EA] p-6 sm:p-8 md:p-12 border-t md:border-t-0 md:border-l border-outline/10 flex flex-col justify-center">
              <div className="rounded-2xl bg-white border border-outline/10 p-6 shadow-sm">
                <p className="font-label text-[11px] uppercase tracking-[0.2em] text-tertiary font-semibold">
                  Kontak Langsung
                </p>
                <h2 className="mt-4 font-headline text-2xl text-primary">d Zain al Mansion</h2>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  Medan, Sumatera Utara
                </p>

                <div className="mt-6 space-y-4 text-sm text-on-surface-variant">
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-on-surface-variant block mb-1">
                      WhatsApp
                    </span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary font-semibold hover:text-tertiary transition-colors"
                    >
                      +62 813-7519-0508 (Mirza)
                    </a>
                  </div>

                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.18em] text-on-surface-variant block mb-1">
                      Email
                    </span>
                    <a
                      href="mailto:qu2mirza@gmail.com"
                      className="text-primary font-semibold hover:text-tertiary transition-colors break-all"
                    >
                      qu2mirza@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Accordion with smooth glide */}
        <section id="faq" className="space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="font-label text-xs uppercase tracking-[0.2em] text-tertiary font-semibold block">
              INFORMASI TAMU
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl text-primary font-semibold">
              Pertanyaan yang Sering Diajukan
            </h2>
          </div>

          <Accordion items={FAQ_ITEMS} defaultOpenId="booking" />
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
