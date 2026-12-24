import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/common/Closing";
import { Testimonials } from "@/components/common/Testimonials";
import { Chapters } from "@/components/home/Chapters";
import { Founder } from "@/components/home/Founder";
import { Latest } from "@/components/home/Latest";
import { NeedSentence } from "@/components/home/NeedSentence";
import { Opening } from "@/components/home/Opening";
import { Proof } from "@/components/home/Proof";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/")({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/", ...contentIn[locale].t.home.seo });
  },
  component: Home,
});

function Home() {
  const { testimonials } = useContent();
  return (
    <>
      <Opening />
      <NeedSentence />
      <Founder />
      <Chapters />
      <Proof />
      <Testimonials items={[testimonials.haddad, testimonials.aserrar, testimonials.essebbar]} />
      <Latest />
      <Closing />
    </>
  );
}
