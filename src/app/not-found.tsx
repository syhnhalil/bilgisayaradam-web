import { ArrowLeft, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[75vh] flex-col items-center justify-center pt-28 pb-16 text-center">
      <Eyebrow>HATA KODU · 404</Eyebrow>
      <p className="text-gradient mt-6 font-display text-7xl font-bold tracking-tighter sm:text-9xl">
        404
      </p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-white sm:text-4xl">
        Aradığınız Koordinatta Bir Sayfa Bulunamadı
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
        Bağlantı taşınmış, kaldırılmış veya yanlış yazılmış olabilir. Ana sayfaya dönebilir ya da
        ücretsiz araçlarımızı keşfedebilirsiniz.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3.5">
        <ButtonLink href="/" variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Ana Sayfaya Dön
        </ButtonLink>
        <ButtonLink href="/araclar" variant="ghost">
          <Compass className="h-4 w-4 text-cyan" />
          Ücretsiz Araçlar
        </ButtonLink>
      </div>
    </div>
  );
}
