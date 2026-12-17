/**
 * Win Win Agency - single source of truth for site content.
 *
 * Rules for this file:
 *  - Nothing here may be invented. Copy, services and process steps come from
 *    the brief the agency owner wrote; anything the agency has not confirmed
 *    (email, phone, WhatsApp, real project files, testimonials) stays empty.
 *  - Empty values are handled by the components: a missing detail is hidden
 *    instead of being faked. See README "What is still a placeholder".
 */

export const site = {
  name: 'Win Win Agency',
  tagline: 'Creative digital marketing agency',
  description:
    'Win Win Agency is a creative digital marketing agency in Egypt. We help ambitious brands build their identity, strengthen their digital presence and reach their marketing goals.',
  // Set this once the site has a domain, e.g. 'https://winwinagency.com'. Used for canonical + Open Graph URLs.
  baseUrl: '',

  contact: {
    email: 'abanoubrezk@gmail.com',
    phone: '01016028786',
    // International format, digits only, e.g. '201234567890'.
    whatsapp: '201016028786',
    whatsappDisplay: '01016028786',
    // Leave empty until the form has a real destination (Formspree, Basin, an API route...).
    formEndpoint: '',
    social: {
      facebook: 'https://www.facebook.com/winwinagency98',
      instagram: '',
      linkedin: '',
      tiktok: '',
      behance: 'https://www.behance.net/abanoubrezk',
    },
  },

  nav: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Why us', href: '#why' },
    { label: 'Process', href: '#process' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    eyebrow: 'Creative digital marketing agency - Egypt',
    // The headline is kept as three lines so each one can animate on its own.
    headline: ['Your Vision.', 'Our Creativity.', 'Real Results.'],
    support:
      'We help ambitious brands grow through creative strategies, powerful digital experiences, and marketing that makes an impact.',
    primaryCta: { label: "Let's Work Together", href: '#contact' },
    secondaryCta: { label: 'Explore Our Work', href: '#work' },
    chips: ['Strategy', 'Identity', 'Content', 'Growth'],
    taglineTop: 'Together',
    taglineBottom: 'We Make It',
  },

  marquee: [
    'Social Media Management',
    'Digital Marketing Strategy',
    'Paid Advertising',
    'Branding & Visual Identity',
    'Graphic Design',
    'Content Creation',
  ],

  about: {
    label: '01 - The studio',
    title: ['A creative partner,', 'not just a supplier.'],
    lead:
      'Win Win Agency is a creative digital marketing agency based in Egypt. We help businesses establish their identity, strengthen their digital presence, and reach their marketing goals.',
    body: [
      'Every brand arrives at a different starting point: a new business that needs a name people remember, a growing company whose channels should work harder, a product that needs the right audience to finally see it. We start from that reality instead of from a template.',
      'Our work sits where strategy meets craft. We agree the direction, design the pieces that carry it, and keep adjusting both as the market answers back.',
    ],
    approach: [
      {
        title: 'Identity first',
        text: 'Before a single post, we work out what the brand stands for and how it should look and sound.',
      },
      {
        title: 'Built on strategy',
        text: 'Content, ads and design decisions follow a plan tied to the goals we set with you.',
      },
      {
        title: 'Made to keep going',
        text: 'We review what the work actually does and refine it, instead of repeating the same month again.',
      },
    ],
  },

  services: {
    label: '02 - Services',
    title: ['Six services,', 'one system.'],
    intro:
      'Take one, or let them work together as a single system for the brand. Every service is scoped around what the business needs next.',
    items: [
      {
        id: 'social-media-management',
        title: 'Social Media Management',
        icon: 'share',
        text: 'We run your channels day to day: the plan, the publishing, the community and the reporting.',
        detail: [
          'Content calendar and posting schedule',
          'Copywriting in the brand voice',
          'Community management and replies',
          'Monthly performance review',
        ],
      },
      {
        id: 'digital-marketing-strategy',
        title: 'Digital Marketing Strategy',
        icon: 'compass',
        text: 'A clear direction for how the brand reaches its audience, and what success looks like when it does.',
        detail: [
          'Audience and competitor research',
          'Channel plan and core messaging',
          'Goal setting and the numbers we track',
          'Roadmap and budget outline',
        ],
      },
      {
        id: 'paid-advertising',
        title: 'Paid Advertising Campaigns',
        icon: 'target',
        text: 'Media buying on the platforms where your audience already spends its time.',
        detail: [
          'Campaign setup and audience targeting',
          'Creative built for each placement',
          'Testing on copy, visuals and offers',
          'Budget pacing and performance reports',
        ],
      },
      {
        id: 'branding-identity',
        title: 'Branding & Visual Identity',
        icon: 'diamond',
        text: 'The mark, the colours and the rules that make a brand recognisable at a glance.',
        detail: [
          'Logo and mark design',
          'Colour, type and layout system',
          'Brand guidelines',
          'Applications: stationery, packaging, templates',
        ],
      },
      {
        id: 'graphic-design',
        title: 'Graphic Design & Creative Content',
        icon: 'pen',
        text: 'The everyday design work that keeps a brand looking sharp everywhere it appears.',
        detail: [
          'Social post and story design',
          'Campaign key visuals',
          'Print and digital collateral',
          'Ad creatives in every format',
        ],
      },
      {
        id: 'content-creation',
        title: 'Content Creation',
        icon: 'camera',
        text: 'Shooting and writing the content that fills the calendar and holds attention.',
        detail: [
          'Photo and video production',
          'Copywriting and captions',
          'Short-form video edits',
          'Content planning and shot lists',
        ],
      },
    ],
  },

  work: {
    label: '03 - Selected work',
    title: ['Work that earns', 'the second look.'],
    intro:
      'A selection from the studio\u2019s published portfolio: social media sets for clinics and real estate, logo work, and a photo manipulation piece. Each tile is a real project from the studio\u2019s Behance profile.',
    filters: [
      { label: 'All', value: 'all' },
      { label: 'Social media', value: 'social' },
      { label: 'Logos & identity', value: 'branding' },
      { label: 'Photo manipulation', value: 'retouch' },
    ],
    projects: {
      'beauty-clinic': { title: 'Beauty Clinic Social Media Ads', kind: 'Graphic Design - Advertising' },
      'dental-zone-logo': { title: 'Dental Zone Logo', kind: 'Illustration' },
      'gynecology': { title: 'Gynecology Social Media Ads', kind: 'Graphic Design - Advertising' },
      'saint-mary-logo': { title: 'Saint Mary Dental Logo', kind: 'Illustration' },
      'real-estate': { title: 'Real Estate Social Media Ads', kind: 'Graphic Design' },
      'ophthalmology': { title: 'Ophthalmology Social Media Ads', kind: '' },
      'medical-designs': { title: 'Medical Social Media Designs', kind: 'Graphic Design - Advertising' },
      'sports-manipulation': { title: 'Sports Photo Manipulation', kind: '' },
    },
    items: [
      { image: 'beauty-clinic', category: 'social', span: 'tall', gallery: ['beauty-clinic-d1', 'beauty-clinic-d2', 'beauty-clinic-d3'] },
      { image: 'dental-zone-logo', category: 'branding', span: 'short', gallery: ['dental-zone-logo-d1', 'dental-zone-logo-d2'] },
      { image: 'gynecology', category: 'social', span: 'short', gallery: ['gynecology-d1', 'gynecology-d2', 'gynecology-d3'] },
      { image: 'saint-mary-logo', category: 'branding', span: 'short', gallery: ['saint-mary-logo-d1', 'saint-mary-logo-d2'] },
      { image: 'real-estate', category: 'social', span: 'short', gallery: ['real-estate-d1', 'real-estate-d2', 'real-estate-d3'] },
      { image: 'ophthalmology', category: 'social', span: 'short', gallery: ['ophthalmology-d1', 'ophthalmology-d2', 'ophthalmology-d3'] },
      { image: 'medical-designs', category: 'social', span: 'short', gallery: ['medical-designs-d1', 'medical-designs-d2', 'medical-designs-d3'] },
      { image: 'sports-manipulation', category: 'retouch', span: 'wide', gallery: ['sports-manipulation-d1', 'sports-manipulation-d2'] },
    ],
    flag: 'Placeholder',
    credit: 'Work from the studio\u2019s Behance portfolio',
    note: 'Titles and images come from the studio\u2019s Behance profile. No client names, results or campaign figures are claimed here.',
  },

  why: {
    label: '04 - Why Win Win',
    title: ['What you get', 'when we work together.'],
    items: [
      {
        title: 'Creative thinking',
        text: 'Ideas that come from the brand’s own story, not from the last campaign we happened to see.',
      },
      {
        title: 'Strategic marketing',
        text: 'Every creative decision answers a question about the audience, the offer or the goal behind it.',
      },
      {
        title: 'Customized solutions',
        text: 'No recycled packages. The plan is written for your market, your budget and the stage you are at.',
      },
      {
        title: 'Attention to detail',
        text: 'The crop of an image and the wording of a caption get the same care as the big idea.',
      },
      {
        title: 'Results-oriented approach',
        text: 'We agree what we are measuring before we start, then report on it honestly.',
      },
      {
        title: 'Understanding of your business',
        text: 'We learn how the business actually makes money before proposing how to market it.',
      },
    ],
  },

  process: {
    label: '05 - Process',
    title: ['A simple way', 'of working.'],
    steps: [
      {
        title: 'Discover',
        text: 'We understand the client’s business and goals before we design anything.',
      },
      {
        title: 'Strategize',
        text: 'We develop the right marketing strategy for that business, audience and budget.',
      },
      {
        title: 'Create',
        text: 'We produce the creative content and execute the campaigns that carry the strategy.',
      },
      {
        title: 'Grow',
        text: 'We analyse performance and keep improving what the work does.',
      },
    ],
  },

  // Genuine client feedback only. While this array is empty the section is not
  // rendered at all - there is no invented quote or made-up name anywhere.
  testimonials: [],

  contactSection: {
    label: '06 - Contact',
    title: 'Ready to Make Your Brand Stand Out?',
    support:
      'Tell us about the brand and what you want it to achieve. We will come back with a direction, not a sales pitch.',
    servicesLabel: 'Required service',
    descriptionLabel: 'Project description',
    descriptionPlaceholder: 'Where the brand is now, what you want it to do next, timing and budget range if you have them.',
    submit: 'Send message',
    pendingNote: 'The agency’s email, phone and WhatsApp number are not connected yet.',
  },

  footer: {
    description:
      'A creative digital marketing agency in Egypt, working on brand identity, content and campaigns that move a business forward.',
    legal: 'All rights reserved.',
  },
};

export default site;

/* English UI strings: every label a component prints lives on the locale object
   it renders with, so src/content.ar.js supplies its own set. */
Object.assign(site, {
  ui: {
    skip: 'Skip to content', menu: 'Menu', menuClose: 'Close menu',
    startProject: 'Start a project', workTogether: "Let's Work Together",
    learnMore: 'Learn more', showLess: 'Show less', closePreview: 'Close preview',
    lightboxTitle: 'Sample visual',
    lightboxText: 'This is a licensed stock visual standing in for the agency\u2019s real work. Nothing here is presented as a client project.',
    filterAria: 'Filter work by category',
    langSwitch: '\u0627\u0644\u0639\u0631\u0628\u064a\u0629',
    langSwitchAria: 'View the site in Arabic',
    sampleAlt: 'Sample placeholder visual: ',
  },
  form: {
    nameRequired: 'Please tell us your name.',
    emailInvalid: 'Please use a valid email address.',
    checkFields: 'Please check the highlighted fields.',
    notConnected: 'This form is not connected to an inbox yet, so nothing was sent. The agency\u2019s email and WhatsApp go live as soon as they are added.',
    sending: 'Sending...', sent: 'Thank you, {name}. Your message is with the agency.',
    failed: 'That did not go through. Please try again, or reach the agency on Facebook.',
    whatsappPending: 'The WhatsApp number is not connected yet. Once the agency adds it, this button opens a direct chat.',
  },
});
Object.assign(site.work, { flag: 'Placeholder', note: 'Every tile is a sample visual, clearly marked as a placeholder. Real campaign work replaces them as soon as the agency supplies the files.' });
Object.assign(site.about, { link: 'What we do', imageAlt: 'A designer working at a desk in a creative studio', imageCaption: 'Studio work, in progress.' });
Object.assign(site.process, { hint: 'Scroll to follow the four steps' });
Object.assign(site.contactSection, {
  fields: { name: 'Name', email: 'Email', phone: 'Phone number', company: 'Company name', service: 'Required service', brief: 'Project description', notSure: 'Not sure yet' },
  aside: { direct: 'Direct', whatsapp: 'WhatsApp', whatsappMissing: 'Number not connected yet', whatsappOpen: 'Message the agency', email: 'Email', studio: 'Studio', country: 'Egypt', hours: 'Working hours', hoursValue: 'Sunday - Thursday', messageAria: 'Message the agency on WhatsApp' },
});
Object.assign(site.footer, { explore: 'Explore', services: 'Services', contact: 'Contact', backToTop: 'Back to top' });
