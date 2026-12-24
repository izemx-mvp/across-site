import { useContent } from "@/i18n";

import { AppLink } from "./AppLink";
import { buttonClass } from "./button-class";

export function Spontaneous() {
  const { spontaneous } = useContent().t;
  return (
    <section className="wrap section-y" aria-labelledby="spontanee">
      <div className="grid items-end gap-x-16 gap-y-8 rounded-xl bg-gold px-6 py-12 md:grid-cols-[1.4fr_auto] md:px-14 md:py-16">
        <div>
          <h2 id="spontanee" className="title-lg">
            {spontaneous.title}
          </h2>
          <p className="lede mt-5">{spontaneous.text}</p>
        </div>
        <AppLink href="/contact?profil=candidat" className={buttonClass()}>
          {spontaneous.action}
        </AppLink>
      </div>
    </section>
  );
}
