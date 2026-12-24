import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/common/LegalPage";
import { NoticeEn } from "@/components/legal/Notice.en";
import { NoticeFr } from "@/components/legal/Notice.fr";
import { contentIn, localeFromParam, useContent } from "@/i18n";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/{-$locale}/mentions-legales")({
  head: ({ params }) => {
    const locale = localeFromParam(params.locale);
    return pageHead({ locale, path: "/mentions-legales", ...contentIn[locale].t.legal.notice });
  },
  component: Notice,
});

function Notice() {
  const { locale, t } = useContent();
  return (
    <LegalPage title={t.legal.notice.title}>
      {locale === "en" ? <NoticeEn /> : <NoticeFr />}
    </LegalPage>
  );
}
