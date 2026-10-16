
import {
  seoConfig,
  type SeoLanguage,
  type SeoPage,
} from "./seo.config";

import { getSeoUrl, SITE_URL } from "./seo.urls";
import { PROPERTY } from "./property.config";
const breadcrumbNames: Record<
  SeoPage,
  Record<SeoLanguage, string>
> = {
  home: {
    fr: "Accueil",
    en: "Home",
  },
  gite: {
    fr: "Le gîte",
    en: "The Holiday Home",
  },
  grounds: {
    fr: "Parc et piscine",
    en: "Gardens & Pool",
  },
  thingsToDo: {
    fr: "Activités et découvertes",
    en: "Things to Do",
  },
  reviews: {
    fr: "Avis des voyageurs",
    en: "Guest Reviews",
  },
  prices: {
    fr: "Tarifs",
    en: "Prices",
  },
  booking: {
    fr: "Réservation",
    en: "Booking",
  },
  contact: {
    fr: "Contact",
    en: "Contact",
  },
};

function buildBreadcrumbSchema(
  page: SeoPage,
  language: SeoLanguage,
) {
  if (page === "home") {
    return null;
  }

  const url = getSeoUrl(page, language);

  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: breadcrumbNames.home[language],
        item: getSeoUrl("home", language),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: breadcrumbNames[page][language],
        item: url,
      },
    ],
  };
}

export function buildSeoSchema(
  page: SeoPage,
  language: SeoLanguage,
) {
  const url = getSeoUrl(page, language);
  const { title, description } = seoConfig[page][language];

  const websiteId = `${SITE_URL}/#website`;
  const rentalId = `${SITE_URL}/#vacation-rental`;

  const website = {
    "@type": "WebSite",
    "@id": websiteId,
    url: SITE_URL,
    name: "Villa Platane",
    inLanguage: ["fr", "en"],
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: {
      "@id": websiteId,
    },
    about: {
      "@id": rentalId,
    },
    ...(page !== "home" && {
      breadcrumb: {
        "@id": `${url}#breadcrumb`,
      },
    }),
  };

 

const amenities = [
  {
    "@type": "LocationFeatureSpecification",
    name: "pool",
    value: PROPERTY.amenities.pool,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "poolType",
    value: PROPERTY.amenities.poolType,
  },
  {
    "@type": "LocationFeatureSpecification",
    name: "ovenStove",
    value: PROPERTY.amenities.ovenStove,
  },
];

const vacationRental = {
  "@type": "VacationRental",
  "@id": rentalId,

  identifier: PROPERTY.identifier,
  name: PROPERTY.name,

  url: getSeoUrl("home", language),

  description: seoConfig.home[language].description,

  additionalType: "Gite",

  address: {
    "@type": "PostalAddress",
    ...PROPERTY.address,
  },

  geo: {
    "@type": "GeoCoordinates",
    latitude: PROPERTY.geo.latitude,
    longitude: PROPERTY.geo.longitude,
  },

  containsPlace: {
  "@type": "Accommodation",

  additionalType: "EntirePlace",

  numberOfBedrooms: PROPERTY.accommodation.bedrooms,
  numberOfBathroomsTotal: PROPERTY.accommodation.bathrooms,

  ...(PROPERTY.accommodation.maxGuests !== null && {
    occupancy: {
      "@type": "QuantitativeValue",
      value: PROPERTY.accommodation.maxGuests,
    },
  }),

  amenityFeature: amenities,
},

...(PROPERTY.images.length > 0 && {
  image: PROPERTY.images.map((image) => image.url),
}),
};


  const breadcrumb = buildBreadcrumbSchema(page, language);
  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      webPage,
      vacationRental,
      ...(breadcrumb ? [breadcrumb] : []),
    ],
  };
}
