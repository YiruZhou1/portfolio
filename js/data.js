/*
  ============================================================================
  YOUR PORTFOLIO CONTENT
  ============================================================================
  This is the main file you edit. Every project card, project page, and
  illustration on the site is built from the lists below.

  Image paths are relative to the images/ folder,
  e.g. "design/sierra-tjx/si-email-mockup.jpg".

  ADD A DESIGN PROJECT
    1. Put its pictures in a new folder in CURRENT IMAGES, then run
       python3 scripts/export_images.py
    2. Copy one of the project blocks below, paste it into the list and edit it.
       The order in the list is the order on the site.
    3. To show every picture in the folder, set `folder` and leave out `groups`.
       To control the order or add captions, use `groups` (see Sierra).

  A project with no images yet is hidden from the site automatically.
  ============================================================================
*/

window.SITE = {
  email: "yiru.zhou.7@gmail.com",
  linkedin: "https://www.linkedin.com/in/yiru-zhou7",
  linkedinLabel: "linkedin.com/in/yiru-zhou7",
};

window.PROJECTS = [
  {
    slug: "sierra-tjx", // used in the page address: project.html?p=sierra-tjx
    title: "Sierra @ TJX",
    tagline: "Graphic design co-op",
    cover: "design/sierra-tjx/si-comp-phone-mockup.jpg",
    intro:
      "During my six-month co-op at The TJX Companies, I was a Graphic Designer on the Sierra Creative team. " +
      "I owned the weekly email and website asset process, led the Senior Leadership Conference asset refresh, " +
      "and helped bring Sierra's new visual identity to life across email, web, and in-store channels.",
    groups: [
      {
        title: "Weekly Digital Assets",
        text:
          "Each week I designed 3–10 email and website assets, from creative brief through review with Brand, " +
          "Creative, and Web Store Operations. Final assets reached about 2 million email subscribers and the Sierra homepage.",
        role: "Lead designer for digital assets. Copy by Sierra copywriters.",
        images: [
          "design/sierra-tjx/si-comp-phone-mockup.jpg",
          "design/sierra-tjx/si-email-mockup.jpg",
          "design/sierra-tjx/sierrawebsitemock.jpg",
          "design/sierra-tjx/email.jpg",
          "design/sierra-tjx/email-1.jpg",
          "design/sierra-tjx/email-2.jpg",
          "design/sierra-tjx/email-3.jpg",
          "design/sierra-tjx/footwear-site-2-0-2892275-1600.jpg",
          "design/sierra-tjx/active-outside-site-1-0-value-1600.jpg",
        ],
      },
      {
        title: "Evergreen Physical Gift Cards",
        text:
          "Design directions for Sierra-branded, \"Thank You,\" and \"Happy Birthday\" gift cards in the refreshed " +
          "brand system, built to stay relevant for three or more years.",
        role: "Co-designer: concept development and refinement.",
        images: ["design/sierra-tjx/si-gift-card-mockup.jpg"],
      },
      {
        title: "Jacksonville Grand Opening Billboard",
        text:
          "A digital billboard announcing a new Sierra store in Jacksonville, Florida, designed for readability at outdoor scale.",
        role: "Lead designer: visual design and layout. Copy by Sierra copywriters.",
        images: [
          "design/sierra-tjx/jacksonvillebillboardmock.jpg",
          "design/sierra-tjx/final-grp-mcc-sierra-fy27-si-fy27-jacksonville-go-digital-billboard-3007951-1.jpg",
        ],
      },
      {
        title: "Blackhawk Print Ad",
        text: "A full-page magazine ad in Sierra's new visual identity promoting the summer selection.",
        role: "Lead designer: visual layout. Copy by Sierra copywriters.",
        images: ["design/sierra-tjx/si-blackhawk-mockup.jpg"],
      },
      {
        title: "Senior Leadership Conference",
        text:
          "A full refresh of 15+ digital, print, and physical assets for an internal event attended by 200+ associates, " +
          "translating the new visual system into a cohesive event experience.",
        role: "Lead designer for all assets, from concept through final delivery.",
        images: [], // add SLC images here when they're exported
      },
    ],
  },

  {
    slug: "design-culture-now",
    title: "Design Culture Now",
    tagline: "Event poster, signage & stage",
    tools: "InDesign & Illustrator · 2024",
    intro:
      "Focusing on typographic hierarchy, I designed a poster for a hypothetical design event using only type, " +
      "abstract shapes, color, and lines. No images or illustrations were allowed.",
    folder: "design/design-culture-now", // shows every image in this folder
  },

  {
    slug: "wikibook",
    title: "WikiBook",
    tagline: "Typographic booklet",
    tools: "Photoshop & InDesign · 2024",
    cover: "design/wikibook/wikibook-mockup.jpg",
    intro:
      "A booklet designed with a typographic system from a Wikipedia page, limited to one color plus black and white. " +
      "Cut and ripped paper adds texture, and the booklet is hand-sewn to bind it.",
    folder: "design/wikibook",
  },

  {
    slug: "invisible-string",
    title: "Invisible String",
    tagline: "Illustrated poster",
    tools: "Photoshop · 2023",
    cover: "design/invisible-string/invisible-string-mockup.jpg",
    intro: "A digitally illustrated poster inspired by Taylor Swift's song \"invisible string.\"",
    folder: "design/invisible-string",
  },

  {
    slug: "baps-birthday",
    title: "Bap's Birthday Party",
    tagline: "Invite, menu & photo strip",
    tools: "InDesign & Procreate · 2025",
    intro:
      "A playful personal project celebrating my friend's cat's birthday, exploring color and how to unify " +
      "multiple pieces through cohesive, harmonious design.",
    folder: "design/baps-birthday", // hidden until images are added
  },

  {
    slug: "jingdezhen",
    title: "Jingdezhen",
    tagline: "Branding",
    intro: "Write a 3-sentence overview here: the context, your role, and the outcome.",
    folder: "design/jingdezhen", // hidden until images are added
  },
];

/*
  ILLUSTRATION
  Each artwork shows in the illustration grid; click one to see it larger.
*/
window.ARTWORKS = [
  {
    image: "illustration/christmas-lights.jpg",
    title: "Christmas Lights",
    details: "Acrylic on canvas · 20″ × 16″ · 2024",
    text: "Created with a focus on extreme, warm lighting.",
  },
  {
    image: "illustration/aself-imposedcage.jpg",
    title: "A Self-Imposed Cage",
    details: "Acrylic on canvas · 16″ × 12″ · 2022",
    text: "A representation of an internal struggle with self-sabotage.",
  },
  {
    image: "illustration/diningtablefractures.jpg",
    title: "Dining Table Fractures",
    details: "Watercolor, pen & ink on paper · 12″ × 9″ · 2021",
    text: "Fractures felt within a family due to differing opinions. The mirroring lets the piece be viewed from both sides.",
  },
  {
    image: "illustration/downthereadingrabbithole.jpg",
    title: "Down the Reading Rabbit Hole",
    details: "Photoshop · 2022",
    text: "Reading while the scene outside changes as time passes.",
  },
  {
    image: "illustration/viewfromdesk.jpg",
    title: "View from Desk",
    details: "Acrylic on canvas · 20″ × 16″ · 2022",
    text: "An idyllic, peaceful view from a desk that evokes comfort and motivation.",
  },
  {
    image: "illustration/motheranddaughter.jpg",
    title: "Mother and Daughter",
    details: "Acrylic on canvas · 20″ × 16″ · 2020",
    text: "Two opposing blue shoes comment on the significant step into womanhood required of all girls.",
  },
  {
    image: "illustration/phonesconnectorsorbarriers.jpg",
    title: "Phones: Connectors or Barriers?",
    details: "Watercolor, acrylic & salt on paper · 20″ × 17″ · 2022",
    text: "A crowded street that still feels isolated because of phones. Salt on wet watercolor adds texture.",
  },
  {
    image: "illustration/familynight.jpg",
    title: "Family Night",
    details: "Pen & ink on paper · 12″ × 4″ · 2021",
    text: "The silly events of a family game night, with the family dog taking a role.",
  },
];

/*
  PHOTOGRAPHY
  Shows every image in the listed folders. To fill it, uncomment the Photography
  lines in scripts/export_images.py and run the script.
*/
window.PHOTOGRAPHY = {
  intro:
    "I'm a self-taught photographer who loves capturing people, food, and landscapes. Through freelance work at " +
    "Northeastern University I've shot professional headshots, graduation portraits, and club portraits for student organizations.",
  folders: ["photography/headshots", "photography/graduation"],
};
