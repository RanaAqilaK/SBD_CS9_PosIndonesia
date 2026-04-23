import Image from "next/image";

export default function Home() {
  const layanan = [
    {
      judul: "Kirim Paket Domestik",
      deskripsi: "Pengiriman ke seluruh Indonesia dengan opsi reguler dan ekspres.",
    },
    {
      judul: "Layanan UMKM",
      deskripsi: "Solusi ongkir dan distribusi untuk toko online dan penjual lokal.",
    },
    {
      judul: "Lacak Kiriman",
      deskripsi: "Cek status paket kapan saja dengan nomor resi secara real-time.",
    },
  ];

  return (
    <div className="relative overflow-hidden bg-[#fff8ee]">
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#ffb547]/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-20 h-96 w-96 rounded-full bg-[#1f4d9a]/20 blur-3xl" />

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-10 pt-8 md:px-10">
        <header className="mb-14 flex items-center justify-between">
          <div className="flex items-center gap-3 md:gap-4">
            <Image
              src="/logo.webp"
              alt="Logo Pos Indonesia"
              width={130}
              height={56}
              priority
              className="h-auto w-[96px] md:w-[130px]"
            />
            <div className="leading-tight">
              <p className="text-lg font-black tracking-wide text-[#1f4d9a] md:text-2xl">
                POS INDONESIA
              </p>
              <p className="mt-1 inline-block rounded-full bg-[#ffd484] px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#613a00] md:text-xs">
                Melayani sejak 1746
              </p>
            </div>
          </div>
          <a
            href="#layanan"
            className="rounded-full border border-[#1f4d9a] px-4 py-2 text-sm font-semibold text-[#1f4d9a] transition hover:bg-[#1f4d9a] hover:text-white"
          >
            Lihat Layanan
          </a>
        </header>

        <section className="mb-16 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="space-y-6">
            <h1 className="text-4xl font-black leading-tight text-[#1c2955] md:text-6xl">
              Pengiriman Cepat, Terpercaaya, dan Melayani Seluruh Indonesia
            </h1>
            <p className="max-w-xl text-base leading-7 text-[#3f4f74] md:text-lg">
              Pos Indonesia membantu pengiriman pribadi dan bisnis dengan jaringan luas,
              pelacakan mudah, dan layanan yang terus berkembang.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#cek-resi"
                className="rounded-full bg-[#1f4d9a] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#1f4d9a]/20 transition hover:-translate-y-0.5"
              >
                Cek Resi Sekarang
              </a>
              <a
                href="#kontak"
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1f4d9a] ring-1 ring-[#1f4d9a]/30 transition hover:bg-[#f4f8ff]"
              >
                Hubungi Kami
              </a>
            </div>
          </div>

          <div className="flex h-full flex-col">
            <div className="w-full rounded-3xl border border-white/60 bg-[#e9e3c4] p-7 shadow-xl backdrop-blur-sm">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#a3540b]">
                Statistik Pengiriman
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#fff4de] p-4">
                  <p className="text-3xl font-black text-[#9f5a00]">100+</p>
                  <p className="text-sm text-[#9f5a00]">Negara Tercakup</p>
                </div>
                <div className="rounded-2xl bg-[#e8f0ff] p-4">
                  <p className="text-3xl font-black text-[#1f4d9a]">100K+</p>
                  <p className="text-sm text-[#1f4d9a]">Ton Terkirim Tiap Tahun</p>
                </div>
                <div className="col-span-2 rounded-2xl bg-[#1f4d9a] p-4 text-white">
                  <p className="text-3xl font-black">Jutaan paket per bulan</p>
                  <p className="text-sm text-white/80">
                    Dari kebutuhan personal sampai logistik bisnis.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex w-full justify-center">
              <Image
                src="/Mail.png"
                alt="Mail Icon"
                width={1000}
                height={1000}
                className="h-auto w-66 md:w-96"
              />
            </div>
          </div>
        </section>

        <section id="layanan" className="mb-16">
          <h2 className="mb-6 text-2xl font-black text-[#1c2955] md:text-3xl">
            Layanan Unggulan
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {layanan.map((item) => (
              <article
                key={item.judul}
                className="rounded-2xl border border-[#1f4d9a]/15 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <h3 className="mb-2 text-lg font-extrabold text-[#1f4d9a]">{item.judul}</h3>
                <p className="text-sm leading-6 text-[#4e5f85]">{item.deskripsi}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="cek-resi"
          className="mb-16 rounded-3xl bg-[#1c2955] p-6 text-white md:p-8"
        >
          <h2 className="mb-3 text-2xl font-black md:text-3xl">Cek Resi Kiriman</h2>
          <p className="mb-6 max-w-2xl text-sm leading-6 text-white/80 md:text-base">
            Masukkan nomor resi untuk melihat status pengiriman. Form ini masih contoh
            tampilan frontend.
          </p>
          <form className="flex flex-col gap-3 md:flex-row">
            <input
              type="text"
              placeholder="Contoh: POS123456789ID"
              className="w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm outline-none placeholder:text-white/60 focus:border-[#ffd484]"
            />
            <button
              type="button"
              className="rounded-xl bg-[#ffd484] px-6 py-3 text-sm font-bold text-[#4f2f00] transition hover:bg-[#ffca60]"
            >
              Lacak Sekarang
            </button>
          </form>
        </section>

        <section
          id="kontak"
          className="rounded-3xl border border-[#1f4d9a]/20 bg-white p-6 md:flex md:items-center md:justify-between md:p-8"
        >
          <div>
            <h2 className="text-2xl font-black text-[#1c2955]">Siap Bantu Pengiriman Anda</h2>
            <p className="mt-2 text-sm text-[#4e5f85] md:text-base">
              Tim kami siap membantu kebutuhan pengiriman pribadi maupun bisnis.
            </p>
          </div>
          <a
            href="#"
            className="mt-4 inline-block rounded-full bg-[#1f4d9a] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:mt-0"
          >
            Chat Customer Service
          </a>
        </section>

        <footer className="mt-10 text-center text-sm text-[#5f6f91]">
          Rana Aqila Karim 2406406194. All rights reserved.
          DO NOT SUE ME
        </footer>
      </main>
    </div>
  );
}
