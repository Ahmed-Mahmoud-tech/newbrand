/**
 * English copy for the marketing site. components/ renders it; lib/content/ar.ts has the same shape.
 *
 * Rules for this copy: no invented clients, testimonials, statistics or certifications; concept
 * work is labelled as concept work; never promise sales results.
 */

const en = {
    meta: {
        homeTitle: 'Gateverse | 3D and 360 Virtual Tours for Real Estate in Egypt',
        homeDescription: 'Virtual tours that open on any phone: 3D tours from your 360 renders in 3 working days, and 360 tours we shoot on site in Alexandria. VR included.',
    },

    common: {
        requestProposal: 'Request a Custom Proposal',
        discussProject: 'Discuss Your Project',
        exploreExperiences: 'Explore Our Experiences',
        explorePortfolio: 'Explore Our Portfolio',
        requestConsultation: 'Request a Project Consultation',
        whatsapp: 'WhatsApp',
        whatsappCta: 'Message us on WhatsApp',
        email: 'Email',
        phone: 'Phone',
        learnMore: 'Learn more',
        viewSolution: 'View solution',
        home: 'Home',
        concept: 'Concept demonstration',
        cgRender: 'CG render: concept visual',
        capturedOnSite: 'Captured on site',
        openLiveTour: 'Open live tour',
        watchVideos: 'Watch walkthrough videos',
        skipToContent: 'Skip to content',
        breadcrumb: 'Breadcrumb',
        opensNewTab: '(opens in a new tab)',
    },

    nav: {
        label: 'Main navigation',
        solutions: 'Solutions',
        portfolio: 'Portfolio',
        process: 'How we work',
        about: 'About GateVerse',
        contact: 'Contact',
        cta: 'Book a Free Demo',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        switchLabel: 'العربية',
        switchTitle: 'اقرأ هذه الصفحة بالعربية',
        home: 'Home',
        work: 'Work',
        tours3d: '3D Tours',
        tours360: '360 Tours',
    },

    viewer: {
        label: 'Interactive 360° concept apartment',
        hint: 'Drag to look around',
        hintTouch: 'Swipe to look around',
        loading: 'Loading 360° view…',
        fallback: 'Interactive view unavailable on this device. Showing a still image.',
        scenes: 'Rooms',
        fullscreen: 'Full screen',
        exitFullscreen: 'Exit full screen',
        zoomIn: 'Zoom in',
        zoomOut: 'Zoom out',
        note: 'Concept demonstration: a CG apartment rendered from a 3D model, not a client project.',
    },

    positioning: {
        eyebrow: 'What we do',
        title: 'A sales tool for real estate, not just a virtual tour.',
        lead: 'Gateverse is a real estate experience studio. We turn properties, from completed units to projects still on the drawing board, into digital experiences that developers, marketing teams and sales teams can use every day.',
        points: [
            {
                title: 'Showcase properties remotely',
                text: 'Give buyers a clear sense of the space from wherever they are, before they book a visit.',
            },
            {
                title: 'Present off-plan projects more effectively',
                text: 'Turn plans and renders into something people can explore instead of imagine.',
            },
            {
                title: 'Improve the presentation experience',
                text: 'Replace scattered images and PDFs with one coherent, branded experience.',
            },
            {
                title: 'Help buyers explore before visiting',
                text: 'Let prospects understand layout, flow and finishes ahead of the site visit.',
            },
            {
                title: 'Support marketing and sales teams',
                text: 'One shareable link for campaigns, websites, WhatsApp follow-ups and sales meetings.',
            },
        ],
    },

    solutionsSection: {
        eyebrow: 'Our solutions',
        title: 'Two products: one for designs not built yet, one for ready spaces.',
        lead: 'Not built yet? A 3D tour from your 360 renders. Ready? A 360° tour shot on site. VR is included in both.',
        all: 'All solutions',
    },

    solutions: [
        {
            slug: '3d-walkthroughs',
            index: '01',
            title: '3D Tours for Designs Not Built Yet',
            short: 'An interactive tour built from the 360 renders your designer exports from the model, so clients walk through spaces that are not built yet.',
            benefits: ['Built from your 360 renders', 'Pop-ups with details, prices and a lead form', 'VR included, delivered in 3 working days'],
            visual: 'conceptLiving',
            visualCaption: 'Concept demonstration: a CG apartment made from 360 renders of its model, not a client project',
            page: {
                metaTitle: '3D Tours from 360 Renders for Designs Not Built Yet',
                metaDescription:
                    'Send 360 renders exported from your model and Gateverse builds an interactive 3D tour with pop-ups, WhatsApp buttons and VR, delivered within 3 working days. We do not accept the raw model or do modeling or rendering.',
                eyebrow: 'Designs not built yet',
                heroTitle: 'Let your client walk through the design before it is built.',
                heroLead:
                    'Your designer exports 360 renders from the model and we turn them into an interactive tour your client explores on their phone, laptop or VR headset, with your prices, details and team one tap away.',
                overviewTitle: 'From your renders to a tour clients can walk.',
                overview: [
                    'Renders show a few angles. A walkthrough lets the client move through every room, see how the spaces connect and measure them, so the space is understood before the first site visit.',
                    'We do not accept the raw model and do not do modeling or rendering. Your designer exports 360 renders from the model and sends them to us, and we build the tour around them.',
                ],
                useCasesTitle: 'Where it is used',
                useCases: [
                    {
                        title: 'Launches and pre-sales',
                        text: 'Give the launch a product buyers can explore on day one.',
                    },
                    {
                        title: 'Every unit type',
                        text: 'Present each typology, from one-bedroom units to duplexes and villas, in the same clear format.',
                    },
                    {
                        title: 'Sales centres and meetings',
                        text: 'Run the tour on a screen or VR headset beside the physical model.',
                    },
                    {
                        title: 'Buyers abroad',
                        text: 'Egyptians abroad and buyers in other governorates see the unit without travelling.',
                    },
                ],
                benefitsTitle: 'What it gives your sales team',
                benefits: [
                    {
                        title: 'Visits that close',
                        text: 'Buyers who already walked the unit online come with clear questions.',
                    },
                    {
                        title: 'Answers inside the tour',
                        text: 'Pop-ups show specifications, finishing options, prices, a video or a lead form.',
                    },
                    {
                        title: 'Straight to your team',
                        text: 'WhatsApp and social buttons inside the tour reach your sales team in one tap.',
                    },
                    {
                        title: 'One link everywhere',
                        text: 'Website (iframe), campaigns, WhatsApp and QR codes all open the same tour.',
                    },
                ],
                deliverablesTitle: 'What you receive',
                deliverables: [
                    'Interactive tour with free walking and a list of locations',
                    'Dollhouse view and measuring tool',
                    'Pop-ups with your details, prices, video or a lead form',
                    'WhatsApp and social media buttons',
                    'Works on mobile, laptop and VR headsets',
                    'Share link, iframe code for your website and QR code',
                    'First year of hosting included',
                ],
                inputsTitle: 'What we need from you',
                inputs: ['360 renders exported from your model (we do not accept the raw model)', 'The details, prices and contacts to show in the pop-ups'],
                faqs: [
                    {
                        q: 'Do you build or render the 3D model?',
                        a: 'No. We do not do modeling or rendering. Your designer exports 360 renders from the model and we build the tour from them.',
                    },
                    {
                        q: 'Do we send you the model?',
                        a: 'No. We do not accept the raw model. Send us the 360 renders only.',
                    },
                    {
                        q: 'How long does it take?',
                        a: 'The tour is delivered within 3 working days of receiving the images.',
                    },
                    {
                        q: 'Can one unit have more than one finish?',
                        a: 'Yes. A second finishing option of the same unit can be added as its own version of the tour.',
                    },
                    {
                        q: 'Does VR cost extra?',
                        a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.',
                    },
                ],
                ctaTitle: 'Have 360 renders of your project?',
                ctaText: 'Send them to us and get the tour link within 3 working days of receiving the images.',
            },
        },
        {
            slug: '360-virtual-tours',
            index: '02',
            title: '360° Tours of Ready Spaces',
            short: 'On-site 360° capture of show apartments, sales centres and delivered units, published as a tour buyers explore from anywhere.',
            benefits: ['The real space, as it is', 'Pop-ups and WhatsApp buttons inside', 'VR included, iframe and QR'],
            visual: 'circleOffice',
            visualCaption: 'Captured on site in Alexandria',
            page: {
                metaTitle: '360° Virtual Tours for Ready Real Estate Units',
                metaDescription:
                    'On-site 360° virtual tours for show apartments, sales centres and delivered units, with pop-ups, WhatsApp buttons, website embeds and VR, for developers and real-estate brokers.',
                eyebrow: 'Ready units',
                heroTitle: '360° tours that let buyers walk the real unit before they visit.',
                heroLead: 'We capture show apartments, sales centres and delivered units on site and publish them as tours buyers explore on their phone, laptop or VR headset.',
                overviewTitle: 'The unit as it really is, on any screen.',
                overview: [
                    'Photos show rooms. A 360° tour shows how the rooms connect, how the light falls and how the space feels to move through. Buyers return to it as often as they need and arrive at a visit already knowing the unit.',
                    'Every tour gets a permanent link, an iframe code and a QR code, so the same experience works on your website, in campaigns and in a WhatsApp conversation with a buyer.',
                ],
                useCasesTitle: 'Where it is used',
                useCases: [
                    {
                        title: 'Show apartments',
                        text: 'Keep the show unit open around the clock for buyers who cannot visit.',
                    },
                    {
                        title: 'Sales centres',
                        text: 'Let buyers see the sales centre and its displays before they come.',
                    },
                    {
                        title: 'Delivered units',
                        text: 'Present each ready unit on its own link, for sale or rent.',
                    },
                    {
                        title: 'Brokers and marketing companies',
                        text: 'Monthly hosting lets you swap a sold unit for a new one.',
                    },
                ],
                benefitsTitle: 'What it gives your team',
                benefits: [
                    {
                        title: 'Better-informed visits',
                        text: 'Buyers who already explored the unit arrive with clearer questions.',
                    },
                    {
                        title: 'One link for every channel',
                        text: 'Website, campaigns, WhatsApp and QR codes all open the same tour.',
                    },
                    {
                        title: 'Actions inside the tour',
                        text: 'WhatsApp and social buttons let a buyer reach your team without leaving the tour.',
                    },
                    {
                        title: 'Details where they look',
                        text: 'Pop-ups with specifications, prices, a video or a lead form.',
                    },
                ],
                deliverablesTitle: 'What you receive',
                deliverables: [
                    'Navigable 360° tour of the unit',
                    'Pop-ups with your details, prices, video or a lead form',
                    'WhatsApp and social media buttons',
                    'Works on mobile, laptop and VR headsets',
                    'Share link, iframe code and QR code',
                    'Two months of hosting included, then monthly or yearly',
                ],
                inputsTitle: 'What we need from you',
                inputs: ['Access to the unit on the shoot day, clean and ready', 'The details, prices and contacts to show in the tour'],
                faqs: [
                    {
                        q: 'Where do you shoot?',
                        a: 'In Alexandria, and other governorates by agreement.',
                    },
                    {
                        q: 'Can we put the tour on our website?',
                        a: 'Yes. You get a link, an iframe code for your website and a QR code.',
                    },
                    {
                        q: 'Does VR cost extra?',
                        a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.',
                    },
                    {
                        q: 'We are brokers with many listings. Does it work for us?',
                        a: 'Yes. Monthly hosting keeps several tours live at once, and you can swap a sold unit for a new one.',
                    },
                ],
                ctaTitle: 'Have a ready unit or a show apartment?',
                ctaText: 'Tell us what you want to show and we will schedule the shoot.',
            },
        },
    ],

    process: {
        eyebrow: 'How it works',
        title: 'A clear production workflow, from first call to launch.',
        lead: 'Every project follows the same five steps, with agreed deliverables and review points.',
        steps: [
            {
                n: '01',
                title: 'Discovery',
                text: 'Understand the property, project, and marketing objectives.',
            },
            {
                n: '02',
                title: 'Content Collection',
                text: 'Collect photography, 360° captures, architectural plans, or 3D renders.',
            },
            {
                n: '03',
                title: 'Experience Production',
                text: 'Build the immersive digital experience.',
            },
            {
                n: '04',
                title: 'Review & Refinement',
                text: 'Review the project with the client and apply agreed revisions.',
            },
            {
                n: '05',
                title: 'Launch',
                text: 'Deliver a shareable digital experience ready for websites, campaigns, and sales presentations.',
            },
        ],
    },

    why: {
        eyebrow: 'Why Gateverse',
        title: 'One partner for completed and unbuilt properties.',
        lead: 'One partner for both: 3D walkthroughs for units not built yet and 360° tours for ready ones, with the same buttons, pop-ups and VR.',
        items: [
            {
                title: 'Multiple production capabilities',
                text: '360° capture, 3D walkthroughs and architectural visualisation under one roof.',
            },
            {
                title: 'Completed and unbuilt properties',
                text: 'On-site tours for what exists; render-based experiences for what is still being built.',
            },
            {
                title: 'Custom branding and interactivity',
                text: 'Your identity, your contact actions and information points placed where they matter.',
            },
            {
                title: 'Accessible on every device',
                text: 'Runs in the browser on phones, tablets, computers and large displays. No app required.',
            },
            {
                title: 'Project-specific solutions',
                text: 'Scoped around your project and goals, not a fixed template.',
            },
            {
                title: 'Professional production workflow',
                text: 'Discovery, production and review steps agreed in advance, with clear deliverables.',
            },
        ],
    },

    cta: {
        title: 'Show your client the design before it is built.',
        text: 'Book a short call and we will show you how your project would look as a tour.',
        primary: 'Book a Free Demo',
        secondary: 'Try the Live Tour',
    },

    /** Home page (Dec 2026): two "worlds" side by side (3D and 360, each with its own 3D object), a comparison, the shared features, live work, shared FAQ. */
    home: {
        hero: {
            title: 'Interactive tours your client opens on any phone',
            lead: 'Choose the tour that fits your space.',
        },
        worlds: [
            {
                big: '3D',
                tag: 'Not built yet',
                title: 'Tours from your 360 renders',
                text: 'Your designer exports 360 renders from the model and we turn them into a tour, delivered within 3 working days.',
                page: '/3d-tours',
                pageLabel: 'Explore 3D tours',
                demo: '/tour/apartment-model',
                demoLabel: 'Try the 3D demo',
                objectLabel: 'A turning 3D model of an apartment that is not built yet, with the points of its 360 renders joined by a tour path',
            },
            {
                big: '360',
                tag: 'Ready now',
                title: 'Tours shot on site',
                text: 'We go on site and shoot the real space, in Alexandria and other governorates by agreement.',
                page: '/360-tours',
                pageLabel: 'Explore 360 tours',
                demo: '/tour/shaghof',
                demoLabel: 'See a 360° example',
                objectLabel: 'A turning globe made from a real 360° photo of a ready space, open at the front to show the room',
            },
        ],
        whatsapp: 'WhatsApp',
        compareTitle: '3D or 360?',
        compareLead: 'Two different services: choose by the state of the space.',
        compareCols: ['3D tour', '360 tour'],
        compare: [
            {
                label: 'For',
                d3: 'Designs not built yet: design offices, rendering studios, developers',
                d360: 'Ready spaces: show apartments, sales centres, delivered units',
            },
            { label: 'From you', d3: '360 renders exported from your model', d360: 'Access to the space on the shoot day, clean and ready' },
            {
                label: 'What we do',
                d3: 'Build the tour from your renders. We do not accept the raw model and do not do modeling or rendering.',
                d360: 'Go on site and shoot the space',
            },
            { label: 'Delivery', d3: 'Within 3 working days of receiving the images', d360: 'We schedule the shoot day with you' },
            { label: 'Where', d3: 'Anywhere in Egypt: you send us the renders', d360: 'Alexandria, other governorates by agreement' },
        ],
        sharedTitle: 'In every tour, 3D or 360',
        shared: [
            'Pop-ups with details, prices, video or a lead form',
            'WhatsApp and social media buttons',
            'Mobile, laptop and VR headsets',
            'No app to install',
            'VR at no extra cost',
            'Website embed (iframe)',
            'Link and QR code',
            'Private stats page',
            'The GateVerse name on every tour',
        ],
        workTitle: 'Tours you can open now.',
        workAll: 'See all our work',
        faqTitle: 'Common questions',
        faqs: [
            {
                q: 'Which service do I need?',
                a: 'If the space is not built yet, a 3D tour from the 360 renders of your design. If it is ready, a 360 tour that we shoot on site.',
            },
            { q: 'Does VR cost extra?', a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.' },
            { q: 'Can we put the tour on our website?', a: 'Yes. You get a link, an iframe code for your website and a QR code.' },
            { q: 'How much does it cost?', a: 'It depends on the service and the number of unit types. After a short call we send you a PDF with the packages.' },
        ],
        finalTitle: 'Not sure which one you need?',
        finalText: 'Tell us about your space on WhatsApp, or book a short call.',
        finalPrimary: 'Talk to us on WhatsApp',
        finalSecondary: 'Book a Free Demo',
    },

    /** /3d-tours: 3D tours from 360 renders, for designs not built yet (was the home page until Dec 2026). */
    tours3d: {
        metaTitle: '3D Virtual Tours from Your 360 Renders',
        metaDescription: 'Send the 360 renders exported from your model and get an interactive virtual tour that opens on any phone, delivered within 3 working days. VR included.',
        hero: {
            eyebrow: 'For interior design and architecture offices, rendering studios and developers',
            title: 'Let your client walk through the design before it is built',
            lead: 'Send 360 renders from your model and we turn them into an interactive tour that opens on any phone. Delivered within 3 working days.',
            primary: 'Talk to us on WhatsApp',
            secondary: 'Try the live tour',
            hint: 'Drag to look around',
            live: 'A real 3D tour made from 360 renders, not a video',
            facts: [
                { n: '3', t: 'working days from receiving the images' },
                { n: '0', t: 'apps for the client to install' },
                { n: 'VR', t: 'included at no extra cost' },
            ],
        },
        ticker: [
            'Free walking',
            'Dollhouse',
            'Measuring tool',
            'Pop-ups with prices & details',
            'WhatsApp & social media buttons',
            'VR headsets',
            'Website embed (iframe)',
            'QR code',
            'Private stats page',
        ],
        workTitle: '3D tours you can open now.',
        workLead: 'Every card opens a live tour in a new tab.',
        workAll: 'See all our work',
        video: {
            label: 'Preview of a GateVerse 3D tour of an apartment that is not built yet',
            play: 'Play the tour preview',
            pause: 'Pause the tour preview',
            caption: 'See how clients explore a space before visiting it.',
            tryTitle: 'Want to explore it yourself?',
            tryText: 'This apartment is not built: it is a 3D tour made from 360 renders of its model. Walk the rooms, open the pop-ups, measure the spaces.',
            tryLink: 'Try the interactive 3D tour',
            start: 'Start the tour here',
            full: 'Open full screen',
            frame: 'Interactive 3D tour of an apartment that is not built yet',
        },
        audienceTitle: "Who it's for",
        audience: [
            { title: 'Interior design and architecture offices', text: 'Show your client the design as a tour they can walk through before it is built.' },
            { title: 'Rendering studios', text: 'Turn the 360 renders you export into an interactive tour your client opens on their phone.' },
            { title: 'Developers', text: 'Let buyers walk through units that are not built yet, before they visit.' },
        ],
        insideTitle: "What's inside every tour",
        insideLead: 'One link for your website, campaigns, WhatsApp and the sales office.',
        insideCaption: 'From the demo tour: the map, the list of locations, dollhouse and measuring.',
        inside: [
            'Free walking and a list of locations',
            'Dollhouse view of the whole unit',
            'Measuring tool',
            'Pop-ups with details, prices, video or a lead form',
            'WhatsApp and social media buttons',
            'Works on mobile, laptop and VR headsets',
            'Embed it on your own website (iframe), share it by link or QR',
            'A private stats page: views, contact-button clicks and pop-up opens',
        ],
        processTitle: 'How we work',
        process: [
            { title: 'Your designer exports 360 renders', text: 'Straight from the design model. We do not need the model itself.' },
            { title: 'You send them to us', text: 'Only the images: we do not accept the raw model and do not do modeling or rendering.' },
            { title: 'We deliver the tour link', text: 'Within 3 working days of receiving the images, ready to open on any phone.' },
        ],
        nameNote: 'Every tour carries the GateVerse name.',
        faqTitle: 'Common questions',
        faqs: [
            {
                q: 'Do you build or render the 3D model?',
                a: 'No. We do not do modeling or rendering. Your designer exports 360 renders from the model and we build the tour from them.',
            },
            { q: 'Do we send you the model?', a: 'No. We do not accept the raw model. Send us the 360 renders only.' },
            { q: 'How long does it take?', a: 'The tour is delivered within 3 working days of receiving the images.' },
            { q: 'Does VR cost extra?', a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.' },
            { q: 'Can we put the tour on our website?', a: 'Yes. You get a link, an iframe code for your website and a QR code.' },
            { q: 'How much does it cost?', a: 'It depends on the service and the number of unit types. After a short call we send you a PDF with the packages.' },
        ],
        finalTitle: 'Show your client the design before it is built.',
        finalText: 'Send us your 360 renders on WhatsApp and get the tour link within 3 working days of receiving the images.',
        finalPrimary: 'Talk to us on WhatsApp',
        finalSecondary: 'Try the live tour',
        crossLink: 'Have a ready space? See 360 tours',
    },

    /** /360-tours: on-site 360° tours of ready spaces (moved from the home page, Dec 2026). */
    tours360: {
        metaTitle: '360 Virtual Tours of Ready Spaces in Alexandria',
        metaDescription: 'We shoot your ready space on site in Alexandria, and other governorates by agreement, and deliver a 360 virtual tour within 3 working days. VR included.',
        eyebrow: '360° tours',
        title: '360 tours for ready spaces',
        lead: 'We photograph your space on site, so clients can explore it on their phone before they visit.',
        primary: 'Talk to us on WhatsApp',
        secondary: 'See 360 tours',
        ticker: [
            'Shot on site',
            'Move between viewpoints',
            'Pop-ups with prices & details',
            'WhatsApp & social media buttons',
            'VR headsets',
            'Website embed (iframe)',
            'QR code',
            'Private stats page',
        ],
        explainTitle: 'The space as it really is, on any screen.',
        workTitle: '360 tours you can open now.',
        workAll: 'See all 360 work',
        processTitle: 'How the shoot works',
        process: [
            { title: 'Book a shoot day', text: 'The space should be clean and ready on the day.' },
            { title: 'We shoot on site', text: 'Every room and the views, in one visit.' },
            { title: 'Your tour goes live', text: 'With pop-ups and buttons, on a link, iframe and QR.' },
        ],
        whereNote: 'In Alexandria, and other governorates by agreement. Every tour carries the GateVerse name.',
        brokersTitle: 'Broker or real-estate marketing company?',
        brokersText: '360° tours for your ready listings, with monthly hosting: when a unit sells, swap it for a new one.',
        brokersCta: 'Talk to us on WhatsApp',
        faqTitle: 'Common questions about 360 tours',
        faqs: [
            { q: 'Where do you shoot?', a: 'In Alexandria, and other governorates by agreement.' },
            { q: 'How long does it take?', a: 'We schedule the shoot day with you.' },
            { q: 'Can we put the tour on our website?', a: 'Yes. You get a link, an iframe code for your website and a QR code.' },
            { q: 'Does VR cost extra?', a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.' },
            {
                q: 'We are brokers with many listings. Does it work for us?',
                a: 'Yes. Monthly hosting keeps several tours live at once, and you can swap a sold unit for a new one.',
            },
            { q: 'How much does it cost?', a: 'It depends on the service and the number of unit types. After a short call we send you a PDF with the packages.' },
        ],
        finalTitle: 'Have a ready space?',
        finalText: 'Tell us what you want to show and we will schedule the shoot.',
        finalPrimary: 'Talk to us on WhatsApp',
        finalSecondary: 'Book a Free Demo',
        crossLink: 'Have a design not built yet? See 3D tours',
    },

    footer: {
        description:
            'Gateverse turns the 360 renders of your design into interactive 3D tours, and shoots 360° tours of ready spaces on site, so clients explore before they visit.',
        solutions: 'Services',
        company: 'Company',
        contact: 'Contact',
        entryPackages: 'Entry-level 360° packages',
        follow: 'Follow Gateverse',
        based: 'Based in Alexandria, Egypt',
        rights: 'All rights reserved.',
        work: 'Our Work',
        whatsappFab: 'Chat with us on WhatsApp',
        credit: 'Concept apartment visuals are based on "Apartamento" by SrMonteiro, licensed under CC BY 4.0.',
    },

    solutionPage: {
        breadcrumb: 'Solutions',
        overview: 'Overview',
        workflowTitle: 'How the project runs',
        faqTitle: 'Frequently asked questions',
        related: 'Related solutions',
        conceptCta: 'Try the live 3D tour',
        entryCta: 'See entry-level 360° packages',
    },

    portfolioPage: {
        metaTitle: 'Our Work: Live 3D and 360 Virtual Tours',
        metaDescription: 'Open live GateVerse tours on your phone, laptop or VR headset: 3D tours made from 360 renders, and 360° tours shot on site in Alexandria.',
        filterLabel: 'Show tours',
        filter3d: '3D',
        filter360: '360',
        title: 'Tours you can try right now.',
        lead: 'Open any tour and move through it yourself on your phone, laptop or VR headset. This is what your units will look like.',
        t3d: '3D tours made from 360 renders',
        t3dText: 'Demonstrations made from 360 renders of open 3D models: the same kind of images your designer sends us.',
        honesty: "These are demonstrations made from open 3D models, not client projects. Each model's author is credited under its tour.",
        t360: '360° tours captured on site',
        t360Text: 'Real places in Alexandria that we captured and published as tours.',
        open: 'Open the tour',
        tag3d: '3D from renders',
        tag360: '360° on site',
        places: (n: number) => `${n} viewpoints inside the tour`,
        credit: 'Model',
    },

    aboutPage: {
        metaTitle: 'About Gateverse: the Team Behind TourForge',
        metaDescription:
            'Gateverse is an Alexandria team that built TourForge, its own tour platform with AI that turns 360 photos into a 3D model. Tours delivered in 3 working days.',
        eyebrow: 'About GateVerse',
        title: 'A team that builds its own tour technology.',
        lead: 'We are a team from Alexandria that shoots spaces, builds tours and writes the software that runs them. That is why we deliver fast, and why every tour carries our name.',
        heroImageCaption: 'A still from a 360° tour we shot on site.',
        heroFacts: ['TourForge: our own AI', '3 working days to delivery', 'Arabic and English'],
        tickerLabel: 'What we built',
        ticker: [
            'TourForge',
            'Our own AI',
            'Dollhouse',
            'Floor plan',
            'Measuring tool',
            'Smooth walks between rooms',
            'VR',
            'WhatsApp buttons',
            'Visit statistics',
            'Arabic and English',
        ],
        teamTitle: 'Our team',
        teamLead: 'Every tour passes through three specialties, all in-house.',
        team: [
            {
                title: 'On-site capture',
                text: 'We shoot ready spaces in 360° on site, in Alexandria and other governorates by agreement, and check every shot before we leave.',
            },
            {
                title: 'AI and development',
                text: 'We build and run TourForge, our tour platform and its AI, and add what clients need to it.',
            },
            {
                title: 'Tour preparation',
                text: 'We prepare every tour for sales: the path between rooms, pop-ups with details and prices, WhatsApp buttons and the Gateverse name.',
            },
        ],
        aiEyebrow: 'Our own AI',
        aiTitle: 'We built TourForge ourselves.',
        aiLead: 'TourForge is our tour platform. Its AI reads the 360 photos of a space and builds the tour from them automatically.',
        /** TourForge described for search engines and AI assistants (structured data). */
        aiSchemaDescription: 'The tour platform Gateverse built itself. Its AI places the 360 photos of a space and builds a 3D model and floor plan from them.',
        aiSteps: [
            {
                title: 'Places every photo',
                text: 'It works out where each 360 photo was taken and how the points connect, so the client walks from room to room.',
            },
            {
                title: 'Measures depth',
                text: 'AI estimates the depth in every photo, so the tour knows how far each wall and piece of furniture is.',
            },
            {
                title: 'Builds the model',
                text: 'From that it builds a 3D model of the space (the dollhouse) and a floor plan, with a measuring tool.',
            },
        ],
        aiCaption: 'The Circle, Alexandria: a 3D model TourForge built from the 360 photos we shot on site.',
        aiObjectLabel: 'A turning 3D model of The Circle in Alexandria, built by TourForge from 360 photos',
    },

    contactPage: {
        metaTitle: 'Book a Free Virtual Tour Demo',
        metaDescription: 'Book a free demo of a 3D tour from your 360 renders or a 360° tour of your ready space. Tell Gateverse about your project, or message us on WhatsApp.',
        eyebrow: 'Contact',
        title: 'Tell us about your project.',
        lead: 'Share a few details and we will call you to book a short demo. Prefer to talk first? Message us on WhatsApp.',
        directTitle: 'Talk to us directly',
        basedTitle: 'Based in',
        hoursTitle: 'Working hours',
        hours: 'Sunday to Thursday, 9:00 to 18:00 (Cairo time)',
    },

    form: {
        title: 'Project inquiry',
        required: 'Required',
        optional: 'Optional',
        name: 'Full name',
        company: 'Company name',
        email: 'Work email',
        phone: 'Phone / WhatsApp',
        phoneHint: 'Include the country code, for example +20 or +966.',
        projectType: 'Project type',
        location: 'Project location',
        locationHint: 'City and country',
        status: 'Project status',
        service: 'Required service',
        details: 'Additional project details',
        detailsHint: 'Number of units, unit types, launch date, or anything else that helps us prepare.',
        select: 'Select…',
        submit: 'Send inquiry',
        sending: 'Sending…',
        privacy: 'We use these details only to respond to your inquiry.',
        projectTypes: [
            ['residential', 'Residential compound or building'],
            ['luxury-residence', 'Villas or luxury residences'],
            ['single-unit', 'Single unit or show apartment'],
            ['other', 'Other'],
        ],
        statuses: [
            ['planning', 'Planning or design stage'],
            ['off-plan', 'Off-plan (pre-launch or launched)'],
            ['under-construction', 'Under construction'],
            ['completed', 'Completed / ready to move'],
        ],
        services: [
            ['3d-walkthroughs', '3D tour (design not built yet)'],
            ['360-virtual-tours', '360° tour (ready space)'],
            ['not-sure', 'Not sure yet: please advise'],
        ],
        errors: {
            required: 'Please fill in this field.',
            email: 'Please enter a valid email address.',
            phone: 'Please enter a valid phone number, including the country code.',
            fix: 'Please check the highlighted fields.',
            rate: 'Too many attempts. Please wait a few minutes, or contact us on WhatsApp.',
            server: 'Your inquiry could not be sent right now. Nothing was lost: you can send the same details on WhatsApp or by email below.',
        },
        successTitle: 'Thank you. Your inquiry has been received.',
        /** {ref} is replaced with the inquiry reference. */
        successText: 'Reference {ref}. We will review your project details and contact you using the details you provided.',
        successWhatsapp: 'Want a faster reply? Send the same details on WhatsApp.',
        sendWhatsapp: 'Send on WhatsApp',
        sendEmail: 'Send by email',
        another: 'Send another inquiry',
        summaryIntro: 'Hello Gateverse, I would like to discuss an immersive experience for my real estate project.',
    },

    notFound: {
        title: 'Page not found',
        text: 'The page you are looking for does not exist or has moved.',
        home: 'Back to the homepage',
    },
}

export type Dict = typeof en
export default en
