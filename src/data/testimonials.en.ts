import type { Testimonial, TestimonialId } from "./testimonials";

/* Faithful translations of the client's texts. Nothing added, nothing removed. */
export const testimonialsEn: Record<TestimonialId, Testimonial> = {
  haddad: {
    id: "haddad",
    name: "Ahmed Haddad",
    role: "Chairman and CEO, Mr Clim",
    quote:
      "Through the support of Across Services, I discovered a unique approach to mentoring and consulting. Every discussion is rich and inspiring: innovation, collective performance, financial management and leadership. Thanks to their modern and pragmatic methods, I found concrete solutions to my challenges.",
  },
  aserrar: {
    id: "aserrar",
    name: "Abdelatif Aserrar",
    role: "HR Director",
    quote:
      "Across Services successfully delivered a training course for our teams on the subject of Sales and Negotiation Techniques. The quality of the teaching and the effectiveness of the methods enabled our staff to acquire practical tools they could apply immediately. A real success.",
  },
  essebbar: {
    id: "essebbar",
    name: "Aïcha Essebbar",
    role: "Co-founder, Aile Services",
    quote: "I was impressed by their commitment to young people’s future.",
  },
};

export const founderMessageEn = [
  "At ACROSS SERVICES, our recruitment service is founded on a genuine partnership of trust, built around a personalised and strategic approach. When you entrust us with recruiting for your key positions, we apply a rigorous consulting approach in order to ensure reliable and secure recruitment, while providing you with expert support in your final choices.",
  "Because every context is unique, we adapt our method to meet your specific needs. Through a recruitment approach that combines psychological analysis with HR and technical expertise, we offer you tailored solutions, from the in-depth study of your needs to the successful integration of the selected candidate into your team.",
  "Our ambition is clear: to help you attract the best talent and to contribute actively to the development and lasting growth of your company.",
];
