/**
 * English copy for the marketing site. components/ renders it; lib/content/ar.ts has the same shape.
 *
 * Rules for this copy: no invented clients, testimonials, statistics or certifications; concept
 * work is labelled as concept work; never promise sales results.
 */

const en = {
    meta: {
        homeTitle: 'Gateverse | 3D Walkthroughs and 360° Tours for Real Estate Developers in Egypt',
        homeDescription:
            "Gateverse turns developers' existing 3D models into walkable tours of off-plan units and captures ready units in 360°, with pop-ups, WhatsApp buttons and VR, so buyers explore before they visit.",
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
        process: 'Process',
        about: 'About',
        contact: 'Contact',
        cta: 'Book a Free Demo',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        switchLabel: 'العربية',
        switchTitle: 'اقرأ هذه الصفحة بالعربية',
        demo: 'Live Demo ↗',
        services: 'Services',
        work: 'Our Work',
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
        title: 'Two products: one for units not built yet, one for ready units.',
        lead: 'Not built yet? A 3D walkthrough from your model. Ready? A 360° tour on site. VR is included in both.',
        all: 'All solutions',
    },

    solutions: [
        {
            slug: '3d-walkthroughs',
            index: '01',
            title: '3D Walkthroughs for Off-Plan Units',
            short: 'An interactive tour built from the 3D model your architects already have, so buyers walk through units that are not built yet.',
            benefits: ['Built from your existing 3D model', 'Pop-ups with details, prices and a lead form', 'VR included, delivered in 3 working days'],
            visual: 'conceptLiving',
            visualCaption: 'Concept demonstration: a CG apartment made from its 3D model, not a client project',
            page: {
                metaTitle: '3D Walkthroughs for Off-Plan Real Estate Units',
                metaDescription:
                    "Interactive 3D walkthroughs for off-plan apartments and villas, built from the developer's existing 3D model: free walking, dollhouse, measuring, pop-ups with prices and details, WhatsApp buttons and VR.",
                eyebrow: 'Off-plan units',
                heroTitle: 'Let buyers walk through units that are not built yet.',
                heroLead:
                    'We turn the 3D model your architects already have into an interactive tour buyers explore on their phone, laptop or VR headset, with your prices, details and sales team one tap away.',
                overviewTitle: 'From your model to a tour buyers can walk.',
                overview: [
                    'Renders show a few angles. A walkthrough lets the buyer move through every room, see how the spaces connect and measure them, so the unit is understood before the first site visit.',
                    'We do not build or edit models: we work from your existing model with its materials and furniture. Your 3D person exports the images with a script we provide, and we build the tour around them.',
                ],
                useCasesTitle: 'Where developers use it',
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
                inputs: [
                    'Your existing 3D model with its materials and furniture (we do not build models)',
                    'A short online meeting with your 3D person to agree the tour points',
                    'The details, prices and contacts to show in the pop-ups',
                ],
                faqs: [
                    {
                        q: 'Do you build the 3D model?',
                        a: 'No. We work from the model your architects already have. It needs its materials and furniture; we do not create or edit models.',
                    },
                    {
                        q: 'How do you get the images from our model?',
                        a: 'We agree the tour points with your 3D person in a short online meeting and send a script that exports the images from the model.',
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
                ctaTitle: 'Have a 3D model of your project?',
                ctaText: 'Book a short call and we will show you how your units would look as a walkthrough.',
            },
        },
        {
            slug: '360-virtual-tours',
            index: '02',
            title: '360° Tours of Ready Units',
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
                        a: 'In Alexandria. Other cities are possible at the same price plus travel costs.',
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
        title: 'Show your next unit before it is built.',
        text: 'Book a short call and we will show you how your units would look as a tour.',
        primary: 'Book a Free Demo',
        secondary: 'Try the Live Tour',
    },

    /** Home page (Nov 2026 direction: the tour first, then the two products). */
    home: {
        hero: {
            eyebrow: 'Interactive tours for real-estate developers',
            title: 'Sell properties before site visits.',
            lead: 'Let buyers walk through your units online: 3D walkthroughs from your existing model for off-plan units, 360° tours for ready ones. VR included.',
            primary: 'Book a Free Demo',
            secondary: 'Try the Live Tour',
            hint: 'Drag to look around',
            live: 'A real 3D tour made from a model, not a video',
            facts: [
                { n: '3', t: 'working days to deliver a 3D tour' },
                { n: '0', t: 'apps for the buyer to install' },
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
        workTitle: 'Tours you can open now.',
        workLead: 'Every card opens a live tour in a new tab.',
        workAll: 'See all our work',
        video: {
            label: 'Preview of a GateVerse 3D tour of an apartment that is not built yet',
            play: 'Play the tour preview',
            pause: 'Pause the tour preview',
            caption: 'See how buyers explore a unit before visiting it.',
            tryTitle: 'Want to explore it yourself?',
            tryText: 'This apartment is not built: it is a 3D walkthrough made from its model. Walk the rooms, open the pop-ups, measure the spaces.',
            tryLink: 'Try the interactive 3D tour',
            start: 'Start the tour here',
            full: 'Open full screen',
            frame: 'Interactive 3D tour of an apartment that is not built yet',
        },
        productsTitle: 'Two products, one goal.',
        productsLead: 'Buyers who understand the unit before they visit.',
        products: [
            {
                tag: 'For off-plan units',
                title: '3D walkthrough from your model',
                text: 'We turn the 3D model your architects already have into a tour buyers can walk through. We do not build models: the model needs its materials and furniture.',
                points: ['Walk freely between the rooms', 'Dollhouse view and measuring tool', 'Delivered within 3 working days of receiving the images'],
                link: 'Try the 3D demo',
                path: '/tour/apartment-model',
            },
            {
                tag: 'For ready units, show apartments and sales centres',
                title: '360° tour on site',
                text: 'We capture the real space and turn it into a tour buyers explore from their phone, laptop or VR headset.',
                points: ['Show apartments and sales centres', 'Delivered units for resale or rent', 'Alexandria, other cities by arrangement'],
                link: 'See a 360° example',
                path: '/tour/shaghof',
            },
        ],
        vrNote: 'VR is included free in both: the same tour works on a VR headset.',
        benefitsTitle: 'Why sales teams use it',
        benefits: [
            { title: 'Visits that close', text: 'Buyers who already walked the unit online come to the site with clear questions.' },
            { title: 'Buyers in other cities', text: 'Egyptians abroad and buyers in other governorates see the unit without travelling.' },
            { title: 'Answers inside the tour', text: 'Pop-ups show unit details, prices, a video or a lead form where the buyer is looking.' },
            { title: 'Straight to your team', text: 'WhatsApp and social buttons inside the tour reach your sales team in one tap.' },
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
        processTitle: 'How it works',
        process3dTitle: '3D walkthrough',
        process3d: [
            { title: 'Short online meeting', text: 'We agree the tour points with the person who owns your 3D model.' },
            { title: 'We send a ready script', text: 'Your 3D person uses it to export the images from the model.' },
            { title: 'We build the tour', text: 'Pop-ups, WhatsApp buttons and your branding.' },
            { title: 'Delivery in 3 working days', text: 'You review it, then get the final link, iframe code and QR.' },
        ],
        process360Title: '360° tour',
        process360: [
            { title: 'Book a shoot day', text: 'The unit should be clean and ready on the day.' },
            { title: 'We capture on site', text: 'Every room and the views, in one visit.' },
            { title: 'Your tour goes live', text: 'With pop-ups and buttons, on a link, iframe and QR.' },
        ],
        brokersTitle: 'Broker or real-estate marketing company?',
        brokersText: '360° tours for your ready listings, with monthly hosting: when a unit sells, swap it for a new one.',
        brokersCta: 'Talk to us on WhatsApp',
        faqTitle: 'Common questions',
        faqs: [
            {
                q: 'Do you build the 3D model?',
                a: "No. We work from the model your architects already have. It needs its materials and furniture; we don't create or edit models.",
            },
            {
                q: 'What do you need from us?',
                a: 'A short online meeting with your 3D person. We agree the points together and send a script that exports the images from the model.',
            },
            { q: 'How long does it take?', a: 'A 3D tour is delivered within 3 working days of receiving the images. A 360° shoot is scheduled with you.' },
            { q: 'Does VR cost extra?', a: 'No. Every tour works on VR headsets, phones and laptops at no extra cost.' },
            { q: 'Can we put the tour on our website?', a: 'Yes. You get a link, an iframe code for your website and a QR code.' },
            { q: 'How much does it cost?', a: 'It depends on the service and the number of unit types. After a short call we send you a PDF with the packages.' },
        ],
        finalTitle: 'Show your next unit before it is built.',
        finalText: 'Book a short call and we will walk you through the tour with your project in mind.',
        finalPrimary: 'Book a Free Demo',
        finalWhatsapp: 'WhatsApp us',
        whatsappText: "Hi GateVerse, I'm interested in interactive tours for my development.",
    },

    footer: {
        description: "Gateverse makes 3D walkthroughs from developers' models and 360° tours of ready units, so buyers explore before they visit.",
        solutions: 'Solutions',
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
        metaTitle: 'Portfolio: Live 3D and 360° Tours',
        title: 'Tours you can try right now.',
        lead: 'Open any tour and move through it yourself on your phone, laptop or VR headset. This is what your units will look like.',
        t3d: '3D tours made from models',
        t3dText: 'Made from ready 3D models, the same way we work with developers: no shoot and no model building.',
        honesty: "These are demonstrations made from open 3D models, not client projects. Each model's author is credited under its tour.",
        t360: '360° tours captured on site',
        t360Text: 'Real places in Alexandria that we captured and published as tours.',
        open: 'Open the tour',
        tag3d: '3D from a model',
        tag360: '360° on site',
        places: (n: number) => `${n} viewpoints inside the tour`,
        credit: 'Model',
    },

    aboutPage: {
        metaTitle: 'About Gateverse',
        metaDescription:
            "Gateverse is based in Alexandria, Egypt. We turn developers' existing 3D models into walkable tours of off-plan units and capture ready units in 360°, with VR included.",
        eyebrow: 'About',
        title: 'We help developers show units before buyers visit.',
        intro: [
            "Gateverse makes interactive tours for real estate: 3D walkthroughs from the developer's existing model for units not built yet, and 360° tours captured on site for ready units.",
            'We started by capturing 360° tours in Alexandria on our own tour platform, with WhatsApp buttons inside the tour and visit statistics. Today we focus only on real estate: helping developers and brokers sell with fewer wasted visits.',
        ],
        principlesTitle: 'How we work',
        principles: [
            {
                title: 'Honest presentation',
                text: 'We show only work we produced. Demonstrations are labelled as demonstrations.',
            },
            {
                title: 'Made for sales',
                text: 'Every tour is built to be shared on WhatsApp, embedded on your website and used in the sales office.',
            },
            {
                title: 'Clear scope',
                text: 'We work from your existing 3D model or on site. We do not build models, and we say so up front.',
            },
            {
                title: 'Works everywhere',
                text: 'In the browser on phones, laptops and VR headsets. No app to install.',
            },
        ],
        whereTitle: 'Where we work',
        whereText:
            'We are based in Alexandria, Egypt, where we shoot 360° tours; other cities are possible with travel costs. 3D walkthroughs are made from your model, so we serve developers anywhere in Egypt.',
    },

    contactPage: {
        metaTitle: 'Book a Free Demo',
        metaDescription: 'Book a free demo of a 3D walkthrough or a 360° tour for your real estate project. Tell Gateverse about your units.',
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
            ['3d-walkthroughs', '3D walkthrough (unit not built yet)'],
            ['360-virtual-tours', '360° tour (ready unit)'],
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
