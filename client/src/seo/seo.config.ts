
export type SeoLanguage = "fr" | "en";

export type SeoPage =
  | "home"
  | "gite"
  | "grounds"
  | "thingsToDo"
  | "reviews"
  | "prices"
  | "booking"
  | "contact";

interface SeoContent {
  title: string;
  description: string;
}

export const seoConfig: Record<
  SeoPage,
  Record<SeoLanguage, SeoContent>
> = {
  home: {
    fr: {
      title: "Villa Platane | Gîte avec piscine près d'Eymet",
      description:
        "Découvrez Villa Platane, maison de vacances avec 3 chambres, parc et piscine près d'Eymet en Dordogne.",
    },
    en: {
      title: "Villa Platane | Holiday Home with Pool near Eymet",
      description:
        "Discover Villa Platane, a three-bedroom holiday home with swimming pool and spacious grounds near Eymet in Dordogne, France.",
    },
  },
  gite: {
    fr: {
      title: "Le gîte | Villa Platane en Dordogne",
      description:
        "Découvrez le gîte Villa Platane près d'Eymet : 3 chambres, 3 salles de bain, grande cuisine et espaces confortables pour vos vacances.",
    },
    en: {
      title: "The Holiday Home | Villa Platane, Dordogne",
      description:
        "Explore Villa Platane near Eymet: three bedrooms, three bathrooms, a spacious kitchen and comfortable living areas for your holiday.",
    },
  },
  grounds: {
    fr: {
      title: "Parc et piscine | Villa Platane près d'Eymet",
      description:
        "Profitez du parc de 10 000 m² de Villa Platane, de sa piscine, de sa cuisine d'été et de son platane tricentenaire.",
    },
    en: {
      title: "Gardens & Pool | Villa Platane near Eymet",
      description:
        "Enjoy Villa Platane's 10,000 m² grounds, swimming pool, summer kitchen and magnificent 300-year-old plane tree.",
    },
  },
  thingsToDo: {
    fr: {
      title: "Activités et découvertes | Villa Platane Dordogne",
      description:
        "Découvrez les activités autour d'Eymet : vignobles, bastides, canoë, golf, randonnées et visites en Dordogne.",
    },
    en: {
      title: "Things to Do near Eymet | Villa Platane",
      description:
        "Explore the Dordogne countryside near Eymet, with vineyards, medieval villages, canoeing, golf and outdoor activities.",
    },
  },
  reviews: {
    fr: {
      title: "Avis des voyageurs | Villa Platane",
      description:
        "Découvrez les avis et témoignages des voyageurs ayant séjourné à Villa Platane, maison de vacances près d'Eymet.",
    },
    en: {
      title: "Guest Reviews | Villa Platane Dordogne",
      description:
        "Read guest reviews and experiences from visitors who have stayed at Villa Platane, a holiday home near Eymet.",
    },
  },
  prices: {
    fr: {
      title: "Tarifs du gîte | Villa Platane Dordogne",
      description:
        "Consultez les tarifs de location de Villa Platane près d'Eymet et préparez votre séjour en Dordogne.",
    },
    en: {
      title: "Holiday Rental Prices | Villa Platane",
      description:
        "View Villa Platane's holiday rental prices and plan your stay near Eymet in the Dordogne countryside.",
    },
  },
  booking: {
    fr: {
      title: "Disponibilités et réservation | Villa Platane",
      description:
        "Consultez le calendrier des disponibilités de Villa Platane et envoyez votre demande de réservation pour vos vacances près d'Eymet.",
    },
    en: {
      title: "Availability & Booking | Villa Platane",
      description:
        "Check availability and send a booking enquiry for your stay at Villa Platane near Eymet in Dordogne, France.",
    },
  },
  contact: {
    fr: {
      title: "Contactez Villa Platane | Gîte près d'Eymet",
      description:
        "Contactez Villa Platane pour toute question sur votre séjour, les équipements et la location du gîte près d'Eymet.",
    },
    en: {
      title: "Contact Villa Platane | Holiday Home near Eymet",
      description:
        "Contact Villa Platane for questions about your stay, facilities and holiday rental near Eymet in Dordogne.",
    },
  },
};
