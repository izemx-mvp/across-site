import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { PrivacyEn } from "@/components/legal/Privacy.en";
import { PrivacyFr } from "@/components/legal/Privacy.fr";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/politique-de-confidentialite")({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({
      locale,
      path: "/politique-de-confidentialite",
      ...contentIn[locale].t.legal.privacy,
    });
  },
  component: Privacy,
});

function Privacy() {
  const { locale, t } = useContent();
  return (
    <LegalPage title={t.legal.privacy.title}>
      {locale === "en" ? <PrivacyEn /> : <PrivacyFr />}
    </LegalPage>
  );
}
