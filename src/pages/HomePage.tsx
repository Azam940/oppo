import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  cn,
  Reveal,
  Stagger,
  Item,
  HoverCard,
  Float,
  CountUp,
  Progress,
  EASE,
} from "../components/motion/MotionKit";

type Persona = { title: string; lines: string[] };
type ProductCard = { title: string; subtitle: string; cta: string; href: string };
type Stat = { n: number; suffix?: string; label: string };
type Brand = { title: string; desc: string };

function Section({
  id,
  title,
  desc,
  children,
}: {
  id: string;
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-14 md:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        <Reveal>
          <div className="mb-8 md:mb-10">
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight text-white">
              {title}
            </h2>
            {desc ? (
              <p className="mt-3 max-w-3xl text-sm md:text-base text-white/70 leading-relaxed">
                {desc}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function GlassCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-3xl border border-white/10 bg-white/[0.06] backdrop-blur-xl",
        "shadow-[0_10px_40px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export default function AboutOppo() {
  const personas: Persona[] = useMemo(
    () => [
      {
        title: "Asosiy foydalanuvchi",
        lines: [
          "Ijod qilish va o‘zligini ifodalashni sevadiganlar uchun.",
          "Ular hozirgi lahza bilan yashaydi va hayotni maqsad bilan boyitadi.",
          "Ular ehtirosni yorqinlikka aylantirib, kelajakni shakllantiradi.",
          "Ular hozirgi lahzaning kuchiga ishonadi.",
        ],
      },
      {
        title: "Cheklovlarsiz erkinlik",
        lines: [
          "Cheklovlarsiz erkinlikka intiling.",
          "O‘z yo‘lingizni – borish manzili, mavqe va kelajagingizni belgilang.",
        ],
      },
      {
        title: "Oddiylik va tanlov",
        lines: [
          "Oddiylik insonga xos, lekin o‘rtamiyonalik – tanlovdir.",
          "Har bir oddiy odam noodatiy hayot kechirish imkoniyatiga ega.",
        ],
      },
      {
        title: "Sevgiga ergashing",
        lines: ["Sevgiga ergashing va mukofotlar kuttirmaydi.", "Sevgi o‘zingizni kashf etish yo‘lidir."],
      },
      {
        title: "Ichki ovoz",
        lines: [
          "Ichki ovozingizga ishoning, shovqinga quloq solmang.",
          "Kontent yarating va o‘zligingizni aks ettiradigan fikrlarni ifodalang.",
        ],
      },
    ],
    []
  );

  const productCards: ProductCard[] = useMemo(
    () => [
      { title: "OPPO smartfonlari", subtitle: "To‘laqonli hayot kechiring. Make Your Moment.", cta: "Batafsil", href: "/uz/smartphones/" },
      { title: "OPPO planshetlari", subtitle: "Faoliyatingizni kengaytiring va Make Your Moment.", cta: "Batafsil", href: "/uz/tablets/" },
      { title: "OPPO garnituralari", subtitle: "Ritmni his qiling. Make Your Moment.", cta: "Batafsil", href: "/uz/audio/" },
      { title: "OPPO taqiladigan qurilmalari", subtitle: "Qulaylikdan zavqlaning. Maromni oshiring. Make Your Moment.", cta: "Batafsil", href: "/uz/wearables/" },
      { title: "ColorOS", subtitle: "Ijodkorlikka erk bering. Make Your Moment.", cta: "Batafsil", href: "/uz/coloros/" },
    ],
    []
  );

  const stats: Stat[] = useMemo(
    () => [
      { n: 9, label: "Dunyo bo‘ylab ishlab chiqarish markazlari" },
      { n: 70, suffix: "+", label: "Mamlakat va mintaqalar" },
      { n: 40000, suffix: "+", label: "Xodimlar" },
      { n: 740, suffix: " million", label: "ColorOS global foydalanuvchi" },
    ],
    []
  );

  const brands: Brand[] = useMemo(
    () => [
      {
        title: "OPPO | UEFA chempionlar ligasi",
        desc:
          "OPPO UEFA asosiy turniri bilan hamkorlik qilib, yetakchi texnologiyalari bilan maydondagi ilhombaxsh lahzalarni suratga oladi va ulashadi.",
      },
      {
        title: "OPPO | League of Legends",
        desc:
          "Global hamkor sifatida OPPO yosh avlod bilan birga kibersport lahzalarini nishonlaydi va o‘yinchilar imkoniyatlarini kengaytiradi.",
      },
      {
        title: "OPPO | Hasselblad",
        desc: "OPPO Hasselblad bilan hamkorlikda mobil tasvirlash tizimini yaratdi.",
      },
    ],
    []
  );

  return (
    <main className="min-h-screen bg-[#070A12] text-white">
      {/* Background glows (slow float) */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <Float className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[#7BBCFE]/25 blur-[80px]" />
        <Float className="absolute top-10 -right-28 h-[560px] w-[560px] rounded-full bg-[#B8A9FE]/20 blur-[90px]" amp={18} dur={8} />
        <Float className="absolute bottom-0 left-1/2 h-[620px] w-[620px] -translate-x-1/2 rounded-full bg-white/5 blur-[110px]" amp={10} dur={9} />
      </div>

      {/* HERO intro animation */}
      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6 pt-10 md:pt-16 pb-12 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="flex flex-col gap-8 md:gap-10"
          >
            <div className="inline-flex items-center gap-2 text-xs text-white/70">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              OPPO kompaniyasi — Texnologiya bu san’atning bir ko‘rinishi
            </div>

            <div className="grid md:grid-cols-[1.2fr_.8fr] gap-7 md:gap-10 items-start">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.05 }}
                  className="text-3xl md:text-5xl font-semibold tracking-tight"
                >
                  Make Your Moment
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.12 }}
                  className="mt-4 text-sm md:text-base text-white/75 leading-relaxed max-w-2xl"
                >
                  Biz OPPO kompaniyasida kelajakka nisbatan haqiqiy saxiylik – bor kuchingizni bugungi kunga berish,
                  deb hisoblaymiz. Haqiqiy bo‘ling, o‘zingizdek bo‘ling, hoziroq.{" "}
                  <span className="text-white/60">
                    “Make Your Moment” shunchaki shior emas, harakatga chaqiriqdir.
                  </span>
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: EASE, delay: 0.2 }}
                  className="mt-6 flex flex-wrap gap-3"
                >
                  <a
                    href="#about"
                    className="rounded-2xl bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition"
                  >
                    Biz haqimizda
                  </a>
                  <a
                    href="#products"
                    className="rounded-2xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition"
                  >
                    Mahsulotlar
                  </a>
                </motion.div>
              </div>

              <HoverCard>
                <GlassCard className="p-5 md:p-6">
                  <div className="text-sm font-semibold">Qisqa g‘oya</div>
                  <p className="mt-2 text-sm text-white/70 leading-relaxed">
                    OPPO hammaga yetakchi texnologiyalar yordamida yaratish va hayot go‘zalligini his etish imkonini berib,
                    erkinlik va maqsadlarni amalga oshirish uchun yo‘l ochadi.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                      <div className="text-xs text-white/60">Shior</div>
                      <div className="mt-1 text-sm font-semibold">Make Your Moment</div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/20 p-3">
                      <div className="text-xs text-white/60">Qadriyat</div>
                      <div className="mt-1 text-sm font-semibold">Benfen</div>
                    </div>
                  </div>
                </GlassCard>
              </HoverCard>
            </div>

            {/* Personas (stagger like OPPO) */}
            <Stagger className="grid md:grid-cols-2 gap-4">
              {personas.map((p, idx) => (
                <Item key={idx}>
                  <HoverCard>
                    <GlassCard className="p-5 md:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <div className="text-sm md:text-base font-semibold">{p.title}</div>
                        <div className="text-xs text-white/50">0{idx + 1}</div>
                      </div>
                      <ul className="mt-3 space-y-2 text-sm text-white/70 leading-relaxed">
                        {p.lines.map((x, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/35" />
                            <span>{x}</span>
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </HoverCard>
                </Item>
              ))}
            </Stagger>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}
      <Section
        id="about"
        title="Biz haqimizda"
        desc="OPPO organik minimalizm hamda intellektual va ravon taassurot bilan shaxsiy intellektual texnologiya mahsulotlari va xizmatlarini taqdim etishga intiladigan global brend."
      >
        <Stagger className="grid md:grid-cols-2 gap-5">
          <Item>
            <HoverCard>
              <GlassCard className="p-6">
                <div className="text-sm font-semibold">Bizning tamoyillar</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  “Benfen” asosiy qadriyatimiz va qat’iy ishonchimiz, foydalanuvchiga qaratilganlik – mustahkam tamoyilimiz,
                  yaratishga ishtiyoq esa doimiy harakatlantiruvchi kuchimizdir.
                </p>
                <p className="mt-3 text-xs text-white/55 leading-relaxed">
                  “Benfen” — to‘g‘ri ish tutish va haqiqatga intilishda ochiq fikrlilikni saqlashni o‘zida mujassamlashtiradi.
                </p>
              </GlassCard>
            </HoverCard>
          </Item>

          <Item>
            <HoverCard>
              <GlassCard className="p-6">
                <div className="text-sm font-semibold">Cha qiriq</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  Har bir onni noodatiy lahzaga aylantirish uchun OPPO va butun dunyodagi foydalanuvchilarimizga qo‘shiling.
                </p>
                <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
                  <div className="text-xs text-white/60">Tagline</div>
                  <div className="mt-1 text-base font-semibold">Be real. Be you. Make Your Moment.</div>
                </div>
              </GlassCard>
            </HoverCard>
          </Item>
        </Stagger>
      </Section>

      {/* PRODUCTS */}
      <Section id="products" title="Mahsulot va xizmatlar" desc="Ijod qiling va Make Your Moment.">
        <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {productCards.map((c) => (
            <Item key={c.title}>
              <HoverCard>
                <GlassCard className="p-5">
                  <motion.div
                    className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.25, ease: EASE }}
                  />
                  <div className="mt-4">
                    <div className="text-sm font-semibold">{c.title}</div>
                    <div className="mt-2 text-sm text-white/70 leading-relaxed">{c.subtitle}</div>
                    <a
                      href={c.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-white/80 transition"
                    >
                      {c.cta} <span className="opacity-60">→</span>
                    </a>
                  </div>
                </GlassCard>
              </HoverCard>
            </Item>
          ))}
        </Stagger>
      </Section>

      {/* TECH */}
      <Section
        id="tech"
        title="Texnologiyaning kuchli tomonlari"
        desc="OPPO yetakchi texnologiyalar chegaralarini kengaytirish uchun global innovatsion tizim yaratmoqda."
      >
        <div className="grid lg:grid-cols-[1fr_1fr] gap-5">
          <Reveal>
            <HoverCard>
              <GlassCard className="p-6">
                <div className="text-sm font-semibold">Global ko‘lam</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  OPPO intellektual mulkka ustuvorlik berib, patentlar va litsenziyalar sohasida dunyo miqyosida yetakchi
                  yo‘nalishlarda ishlaydi.
                </p>

                <Stagger className="mt-6 grid grid-cols-2 gap-3" staggerChildren={0.08}>
                  {stats.map((s) => (
                    <Item key={s.label}>
                      <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                        <div className="text-2xl font-semibold tracking-tight">
                          <CountUp to={s.n} suffix={s.suffix || ""} />
                        </div>
                        <div className="mt-2 text-xs text-white/60 leading-relaxed">{s.label}</div>
                      </div>
                    </Item>
                  ))}
                </Stagger>
              </GlassCard>
            </HoverCard>
          </Reveal>

          <Reveal delay={0.05}>
            <HoverCard>
              <GlassCard className="p-6">
                <div className="text-sm font-semibold">Ishlab chiqarish sifati</div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">
                  OPPO yetakchi xalqaro operatorlarning qat’iy standartlariga javob beradi va ularning ishonchini qozongan.
                </p>

                <div className="mt-6 space-y-3">
                  <Progress label="Avtomatlashtirilgan ishlab chiqarish" pct={86} />
                  <Progress label="Avtomatlashtirilgan kuzatuv" pct={92} />
                </div>
              </GlassCard>
            </HoverCard>
          </Reveal>
        </div>
      </Section>

      {/* BRANDS */}
      <Section id="brands" title="Brend hamkorliklari" desc="Yangi texnologiya taassurotlari bilan birgalikda tanishing.">
        <Stagger className="grid md:grid-cols-3 gap-4">
          {brands.map((b) => (
            <Item key={b.title}>
              <HoverCard>
                <GlassCard className="p-5">
                  <div className="aspect-[16/10] rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10" />
                  <div className="mt-4 text-sm font-semibold">{b.title}</div>
                  <div className="mt-2 text-sm text-white/70 leading-relaxed">{b.desc}</div>
                </GlassCard>
              </HoverCard>
            </Item>
          ))}
        </Stagger>
      </Section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-6 text-xs text-white/55">
          © 2004–2026 OPPO. About page UI clone with OPPO-style animations.
        </div>
      </footer>
    </main>
  );
}