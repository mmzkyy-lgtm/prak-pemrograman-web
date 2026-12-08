import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { HeroReveal } from "@/components/aceternity/HeroReveal";
import { Clock, Coffee, Cookie, CupSoda, Egg, Flame, MapPin, MessageCircle, Utensils } from "lucide-react";

// Ganti nomor WhatsApp dan alamat sesuai kondisi sebenarnya.
const WA_NUMBER = "6281234567890";
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Angkringan Zaki, saya mau pesan...")}`;

const menu = [
  { name: "Nasi Kucing Teri", desc: "Nasi sekepal dibungkus daun pisang dan kertas nasi, dengan sambal teri pedas manis.", price: "Rp3.000", tag: "Nasi", icon: Utensils },
  { name: "Nasi Kucing Oseng Tempe", desc: "Oseng tempe kecap yang gurih, cocok untuk yang tidak terlalu suka pedas.", price: "Rp3.000", tag: "Nasi", icon: Utensils },
  { name: "Sate Usus", desc: "Usus ayam dibumbu manis, dibakar di atas arang sampai tepinya garing.", price: "Rp2.000", tag: "Bakar", icon: Flame },
  { name: "Sate Telur Puyuh", desc: "Telur puyuh bumbu kecap yang dibakar sebentar. Pesan beberapa tusuk sekaligus.", price: "Rp3.000", tag: "Bakar", icon: Egg },
  { name: "Tahu & Tempe Bacem", desc: "Direbus lama dengan gula jawa dan ketumbar, lalu dibakar sebelum disajikan.", price: "Rp2.000", tag: "Bakar", icon: Flame },
  { name: "Gorengan", desc: "Tempe mendoan, bakwan, dan pisang goreng. Digoreng ulang tiap beberapa jam supaya tetap renyah.", price: "Rp1.000", tag: "Camilan", icon: Cookie },
  { name: "Kopi Joss", desc: "Kopi hitam dengan sepotong arang membara yang dicelupkan ke dalam gelas.", price: "Rp6.000", tag: "Minuman", icon: Coffee },
  { name: "Wedang Jahe", desc: "Jahe bakar, gula batu, dan sedikit serai. Hangat untuk malam yang dingin.", price: "Rp5.000", tag: "Minuman", icon: CupSoda },
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden selection:bg-primary/30">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#f2b134" />

      <header className="relative z-10 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <span className="font-display text-lg font-extrabold tracking-tight">
            Angkringan Zaki
          </span>
          <nav className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <a href="#menu" className="hover:text-foreground">Menu</a>
            <a href="#info" className="hover:text-foreground">Jam & lokasi</a>
          </nav>
          <Button asChild size="sm" className="gap-2">
            <a href={WA_LINK} target="_blank" rel="noreferrer">
              <MessageCircle /> Pesan lewat WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl space-y-24 px-6 py-20">
        {/* Hero */}
        <section className="mx-auto max-w-2xl text-center">
          <HeroReveal>
            {[
              <h1 key="h" className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl">
                Angkringan Zaki
              </h1>,
              <p key="p" className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Nasi kucing, sate bakar, dan kopi joss yang disajikan di bawah lampu temaram. Duduk lesehan, ngobrol lama, bayarnya murah.
              </p>,
              <div key="b" className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg"><a href="#menu">Lihat menu</a></Button>
                <Button asChild size="lg" variant="outline"><a href="#info">Cek jam buka</a></Button>
              </div>,
            ]}
          </HeroReveal>
        </section>

        {/* Menu */}
        <section id="menu" className="scroll-mt-20 space-y-8">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Menu andalan</h2>
            <p className="mt-2 text-muted-foreground">Harga per porsi atau per tusuk. Semua dibuat segar tiap sore.</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((item, idx) => {
              const Icon = item.icon;
              return (
                <AnimatedCard key={item.name} delay={(idx % 4) * 0.08}>
                  <Card className="flex h-full flex-col justify-between hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="mb-2 flex size-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10">
                        <Icon className="size-5 text-primary" aria-hidden="true" />
                      </div>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription className="leading-relaxed">{item.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Badge variant="outline" className="border-leaf/50 text-leaf">{item.tag}</Badge>
                    </CardContent>
                    <CardFooter>
                      <span className="font-display text-xl font-extrabold text-primary">{item.price}</span>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Info */}
        <section id="info" className="scroll-mt-20 grid gap-5 md:grid-cols-3">
          <Card>
            <CardHeader>
              <Clock className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="pt-2">Jam buka</CardTitle>
              <CardDescription>Setiap hari, 17.00 sampai 02.00. Paling ramai sehabis isya.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <MapPin className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="pt-2">Lokasi</CardTitle>
              <CardDescription>Jl. Contoh No. 12, depan gang kampus. Ganti dengan alamat sebenarnya.</CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <MessageCircle className="size-5 text-primary" aria-hidden="true" />
              <CardTitle className="pt-2">Pesan untuk dibawa pulang</CardTitle>
              <CardDescription>Kirim daftar pesanan lewat WhatsApp, kami siapkan sebelum Anda sampai.</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button asChild variant="outline" size="sm">
                <a href={WA_LINK} target="_blank" rel="noreferrer">Kirim pesanan</a>
              </Button>
            </CardFooter>
          </Card>
        </section>
      </main>

      <footer className="relative z-10 border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Angkringan Zaki. Dibuat dengan Next.js, shadcn/ui, Motion, dan Lucide.
      </footer>
    </div>
  );
}
