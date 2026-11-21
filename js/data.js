/*
  ============================================================================
  YOUR PORTFOLIO CONTENT
  ============================================================================
  This is the main file you edit. Every project card, project page, and
  illustration on the site is built from the lists below.

  Image paths are relative to the images/ folder,
  e.g. "design/sierra-tjx/si-email-mockup.jpg".

  ADD A DESIGN PROJECT
    1. Put its pictures in a new folder in CURRENT IMAGES/DESIGN, then run
       python3 scripts/export_images.py
    2. Copy one of the project blocks in PROJECTS below and edit it
       (the comment above PROJECTS explains every field).

  A project with no images yet is hidden from the site automatically.
  ============================================================================
*/

window.SITE = {
  email: "yiru.zhou.7@gmail.com",
  linkedin: "https://www.linkedin.com/in/yiru-zhou7",
  linkedinLabel: "linkedin.com/in/yiru-zhou7",
};

/*
  FEATURED WORK (home page strip, right under the signature)
  - project: the slug of a project below; clicking the image opens that project
  - image:   the picture to show (it is cropped to fill its box)
  - ratio:   the box's width / height. All boxes share one height, so a bigger
             ratio means a wider box. These match the Figma frame.
*/
window.FEATURED = [
  {
    project: "sierra-tjx",
    image: "design/sierra-tjx/si-gift-card-mockup.jpg",
    label: "Sierra @ TJX · Brand & Marketing",
    ratio: 511 / 361,
  },
  {
    project: "design-speaker-event",
    image: "design/design-culture-now/dcn-poster-mockup.jpg",
    label: "Design Speaker Event · Typography",
    ratio: 271 / 361,
  },
  {
    project: "wikibook",
    image: "design/wikibook/wikibook-mockup.jpg",
    label: "WikiBook · Editorial Design",
    ratio: 492 / 361,
  },
];

/*
  DESIGN PROJECTS
  Each project becomes a card on the design page and its own page
  (project.html?p=<slug>). The order here is the order on the site.

  A project page is laid out like the Figma "Design Project" frame:
    title  ->  hero image on the left + intro on the right
           ->  sections, each with a heading, text and a 2-column grid of items

  Project fields
    slug      short id used in the page address
    title     big page title          year / tools   small line above the intro
    tagline   text under the card on the design page
    cover     image for the design-page card (defaults to the hero image)
    intro     list of paragraphs
    hero      { image, title, caption }   (title/caption optional)
    sections  list of sections (below)

  Section fields
    label     makes a divider heading only, e.g. { label: "Additional Projects" }
    title, text (list of paragraphs), role, items

  Item fields (one cell in the 2-column grid)
    image     one picture             images   several pictures shown in a row
    title, caption                    (both optional)
    wide      true = spans both columns
    spread    true = pictures sit edge to edge at the same height (e.g. menus)

  Anything without a picture is skipped, and a project with no pictures at all
  is hidden. That's why Jingdezhen won't show until its images are added.
*/
const SIERRA = "design/sierra-tjx/";
const SIERRA_ROLE = "Role: Lead designer. Copy by Sierra’s copywriting team.";

window.PROJECTS = [
  {
    slug: "sierra-tjx",
    title: "Sierra at The TJX Companies",
    year: "2026",
    tools: "Graphic design co-op",
    tagline: "Graphic design co-op",
    cover: SIERRA + "si-comp-phone-mockup.jpg",
    intro: [
      "During my six-month co-op at The TJX Companies, I worked as a Graphic Designer on Sierra’s Creative team, owning the weekly email and website asset process, leading the Senior Leadership Conference asset refresh, and supporting a variety of ad hoc design projects.",
      "One of the most exciting aspects of my co-op was launching Sierra's new visual identity. Working closely with the Creative and Brand teams, I translated the agency-developed brand guidelines into cohesive marketing assets across email, web, and in-store channels, helping define how the refreshed brand came to life across customer touchpoints.",
    ],
    hero: { image: SIERRA + "si-comp-phone-mockup.jpg" },
    sections: [
      {
        title: "Weekly Email and Website Design",
        text: [
          "Each week, I owned the design and execution of 3–10 digital marketing assets for Sierra's email campaigns and website. The process began with a creative brief from the brand team, followed by iterative reviews with the creative team, before presenting final designs to cross-functional stakeholders across Brand, Creative, and Web Store Operations. Once approved, the assets were deployed to approximately 2 million email subscribers and published on the Sierra homepage.",
        ],
        role: SIERRA_ROLE,
        items: [
          { image: SIERRA + "si-email-mockup.jpg" },
          { image: SIERRA + "sierrawebsitemock.jpg" },
          { images: [SIERRA + "email.jpg", SIERRA + "email-1.jpg", SIERRA + "email-2.jpg", SIERRA + "email-3.jpg"], wide: true },
          { image: SIERRA + "footwear-site-2-0-2892275-1600.jpg", wide: true },
          { image: SIERRA + "active-outside-site-1-0-value-1600.jpg", wide: true },
        ],
      },
      {
        title: "Senior Leadership Conference",
        text: [
          "Following Sierra's new visual identity launch, I led a complete design refresh of 15+ digital, print, and physical assets for the annual Senior Leadership Conference, an internal event attended by 200+ associates and TJX stakeholders.",
        ],
        role: SIERRA_ROLE,
        items: [
          { image: SIERRA + "slc/podium2.jpg" },
          { image: SIERRA + "slc/final-featherflag.jpg" },
          { image: SIERRA + "slc/final-si-fy27-feather-flags.png" },
          { image: SIERRA + "slc/fy27-slc-digital-screen.jpg" },
          { image: SIERRA + "slc/tshirt.jpg" },
          { image: SIERRA + "slc/final-slc-shirt.jpg" },
          { image: SIERRA + "slc/badge.jpg" },
          { image: SIERRA + "slc/final-si-fy27-slccertificate.jpg" },
        ],
      },
      { label: "Additional Projects" },
      {
        title: "Evergreen Gift Cards",
        text: [
          "I explored three categories of physical gift cards (Sierra-branded, “Thank You,” and “Happy Birthday”), designing for year-round use, a projected lifespan of at least three years, and consistency with Sierra’s new visual identity.",
        ],
        role: "Role: Co-designer responsible for concept development and refinement. Collaborated with the Sierra Creative team through review and feedback cycles. Project was in development at the conclusion of my co-op.",
        items: [{ image: SIERRA + "si-gift-card-mockup.jpg", wide: true }],
      },
      {
        title: "Jacksonville Grand Opening Billboard",
        text: [
          "I designed a digital billboard to promote the grand opening of a new Sierra location in Jacksonville, Florida. The design focused on creating a clear and engaging message for Florida customers while prioritizing readability in a large-scale, outdoor format.",
        ],
        role: SIERRA_ROLE,
        items: [
          { image: SIERRA + "jacksonvillebillboardmock.jpg", wide: true },
          { image: SIERRA + "final-grp-mcc-sierra-fy27-si-fy27-jacksonville-go-digital-billboard-3007951-1.jpg", wide: true },
        ],
      },
      {
        title: "Iterations",
        items: [
          { image: SIERRA + "iterations/option-2.jpg" },
          { image: SIERRA + "iterations/option-3.jpg" },
          { image: SIERRA + "iterations/option-4.jpg" },
        ],
      },
      {
        title: "Blackhawk Print Ad",
        text: ["I designed a magazine print ad in Sierra's new visual identity to promote the upcoming summer selection."],
        role: SIERRA_ROLE,
        items: [{ image: SIERRA + "si-blackhawk-mockup.jpg", wide: true }],
      },
    ],
  },

  {
    slug: "jingdezhen",
    title: "Jingdezhen Identity System",
    year: "2026",
    tagline: "Visual identity",
    intro: [
      "For this semester-long project, I created a visual identity for the Jingdezhen Handicraft Porcelain Industry Sites, a UNESCO World Heritage Site. I carried the identity across more than 10 pieces, from mock ads for The New Yorker to a three-dimensional visitor sign. I wanted the work to feel connected across print, digital, and physical spaces, so I drew on Jingdezhen’s porcelain craft and architecture throughout the project.",
      "I worked the silhouettes of Chinese vases into the logotype and used them as recurring graphic elements. One of my favorite parts was bringing details from my own culture into the design, including a Chinese seal stamp and a shade of blue inspired by traditional blue-and-white porcelain.",
    ],
    // Add file names once the images are exported to images/design/jingdezhen/
    hero: { image: null, title: "Identity System Summary" },
    sections: [
      {
        items: [
          { image: null, title: "Letterhead" },
          { image: null, title: "The New Yorker Magazine Set of Ads" },
          { image: null, title: "Website Homepage" },
          { image: null, title: "Information Page" },
          { image: null, title: "Three-Dimensional Site Sign" },
          { image: null, title: "Tourist Bus" },
          { image: null, title: "Booklet" },
          { image: null, title: "Visual Summary" },
        ],
      },
    ],
  },

  {
    slug: "baps-birthday",
    title: "Bap’s Birthday Party",
    year: "2025",
    tools: "InDesign, Procreate",
    tagline: "Invitation, menus & photo strip",
    intro: [
      "Even cats need birthday parties! This playful project celebrates my friend’s cat’s birthday. Here, I focused on my exploration of color in visual identity and my approach to unifying multiple pieces through cohesive, harmonious design.",
    ],
    hero: {
      image: "design/baps-birthday/bap-bday-invite-final.jpg",
      title: "Party Invitation",
      caption: "I designed a playful invitation for guests to celebrate Bap’s birthday.",
    },
    sections: [
      {
        items: [
          {
            images: ["design/baps-birthday/bap-menu.jpg", "design/baps-birthday/bap-menu2.jpg"],
            spread: true,
            wide: true,
            title: "Lunch Menu",
            caption: "I designed two coordinating menus, one for humans and one for cats. My favorite detail is the strand of yarn that runs from one page to the other when you set them side by side.",
          },
          {
            images: ["design/baps-birthday/bap-photostrip-no-pics.jpg", "design/baps-birthday/bap-photostrip-w-pics.jpg"],
            wide: true,
            title: "Photo Strip Frame",
            caption: "I designed a photostrip frame, mocked up with photos of Bap!",
          },
        ],
      },
    ],
  },

  {
    slug: "invisible-string",
    title: "Invisible String",
    year: "2023",
    tools: "Photoshop",
    tagline: "Illustrated poster",
    cover: "design/invisible-string/invisible-string-mockup.jpg",
    intro: [
      "Inspired by Taylor Swift’s “invisible string,” I hand-drew the illustration for this poster to capture the quiet warmth of feeling connected to someone before you’ve even met.",
    ],
    hero: { image: "design/invisible-string/invisible-string-mockup.jpg" },
    sections: [
      {
        items: [{ image: "design/invisible-string/insivible-string.jpg", title: "Invisible String Poster Design" }],
      },
    ],
  },

  {
    slug: "design-speaker-event",
    title: "Design Speaker Event",
    year: "2024",
    tools: "InDesign & Illustrator",
    tagline: "Poster, wayfinding & stage",
    intro: [
      "I created a collection of designs for a multi-day event featuring design speakers. Working within a brief that ruled out images and illustrations, I used typographic hierarchy, abstract shapes, color, and line to give the event a cohesive look.",
    ],
    hero: { image: "design/design-culture-now/dcn-poster-mockup.jpg", title: "Event Poster" },
    sections: [
      {
        items: [
          { image: "design/design-culture-now/dcn-sign-mockup.jpg", title: "Wayfinding Signage" },
          { image: "design/design-culture-now/dcn-stage-mockup.jpg", title: "Stage Design" },
        ],
      },
    ],
  },

  {
    slug: "wikibook",
    title: "Wiki Book Project",
    year: "2024",
    tools: "Photoshop & InDesign",
    tagline: "Editorial design",
    intro: [
      "I turned a Wikipedia article on Impressionism into a monochromatic booklet, cutting and tearing the paper to add texture before binding it together with a sewing machine. My favorite part was adding little Easter eggs that played with the theme, like cutouts that cast hidden shapes when you take the booklet outside—a nod to painting en plein air.",
    ],
    hero: { image: "design/wikibook/wikibook-mockup.jpg" },
    sections: [
      {
        items: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ image: `design/wikibook/scan-zhou-yiru-2025-09-18-11-04-09-${n}.jpg` })),
      },
    ],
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
    text: "I wanted to capture that moment when Christmas lights feel bright enough to warm up the whole room.",
  },
  {
    image: "illustration/aself-imposedcage.jpg",
    title: "A Self-Imposed Cage",
    details: "Acrylic on canvas · 16″ × 12″ · 2022",
    text: "For my AP Drawing portfolio, I explored the barriers we can create for ourselves. In this painting, I used a muted palette to get at what it feels like to be stuck in a pattern of self-sabotage.",
  },
  {
    image: "illustration/diningtablefractures.jpg",
    title: "Dining Table Fractures",
    details: "Watercolor, pen, and ink on paper · 12″ × 9″ · 2021",
    text: "I made this piece for my AP Drawing portfolio on barriers. I wanted to show how family disagreements can split a room, so I mirrored the composition to let you look at the same scene from either side of the table.",
  },
  {
    image: "illustration/downthereadingrabbithole.jpg",
    title: "Down the Reading Rabbit Hole",
    details: "Photoshop · 2022",
    text: "This was the first digital illustration I finished, and it grew out of my love of reading. I changed the light outside the window to show time slipping by while the reader is still deep in the book.",
  },
  {
    image: "illustration/viewfromdesk.jpg",
    title: "View from Desk",
    details: "Acrylic on canvas · 20″ × 16″ · 2022",
    text: "I wanted this desk to feel like a place you’d want to sit for a while. I used color and light to give the scene a quiet, comfortable feel.",
  },
  {
    image: "illustration/motheranddaughter.jpg",
    title: "Mother and Daughter",
    details: "Acrylic on canvas · 20″ × 16″ · 2020",
    text: "I painted a mother’s and daughter’s blue shoes facing each other against warm orange tones. I liked using something as ordinary as a pair of shoes to think about what it means to step into womanhood.",
  },
  {
    image: "illustration/phonesconnectorsorbarriers.jpg",
    title: "Phones: Connectors or Barriers?",
    details: "Watercolor, acrylic, and salt on paper · 20″ × 17″ · 2022",
    text: "I was drawn to the feeling of being surrounded by people and still feeling alone. For this piece in my AP Drawing portfolio on barriers, I painted a crowded street where everyone’s attention is on their phones. I sprinkled salt onto the wet watercolor to give the background a rough texture.",
  },
  {
    image: "illustration/familynight.jpg",
    title: "Family Night",
    details: "Pen and ink on paper · 12″ × 4″ · 2021",
    text: "I drew a few of the silly things that happen during a family game night and let the family dog make appearances throughout the piece.",
  },
];

/*
  PHOTOGRAPHY
  Each group shows every photo in its folder, under its own heading.
  Folders come from CURRENT IMAGES/PHOTOGRAPHY/<Group>; run scripts/export_images.py
  after adding photos. A group with no photos yet is hidden.
*/
window.PHOTOGRAPHY = {
  intro:
    "I'm a self-taught photographer who loves capturing people, food, and landscapes. Through freelance work at " +
    "Northeastern University I've shot professional headshots, graduation portraits, and club portraits for student organizations.",
  groups: [
    { title: "Headshots", folder: "photography/headshots" },
    { title: "Graduation", folder: "photography/graduation" },
    { title: "Dragon & Lion Dance Troupe", folder: "photography/dragon-and-lion-dance-troupe" },
    { title: "Personal", folder: "photography/personal" },
  ],
};
