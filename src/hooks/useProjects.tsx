const useProjects = () => {
  const projects = [
    {
      id: 1,
      image: "/projects/vantagecrm/performance_dashboard_bde.png",
      title: "Vantage Africa CRM/ERP",
      slug: "vantage-crm-erp",
      description:
        "A CRM that handles internal processes and client engagement, from enquiries and payments to team performance",
      fullDescription:
        "Vantage CRM is the internal system Vantage Africa uses to manage client engagement and daily operations. Staff use it to follow up on enquiries, track payments, invoices and receipts, manage website content and monitor team performance. It's built with PHP, Laravel and MySQL/MariaDB. I contributed across performance dashboards, finance and HR tools, lead management, content management, bug fixes and general maintenance.",
      tools: ["PHP", "Laravel", "MySQL"],
      deliverables: [
        "Developed a dashboard for sales representatives (BDEs) to track revenue, clients, conversions, commission and follow-ups against targets",
        "Developed dashboards for department heads (BDOs) and the Business Development Manager (BDM) to track team and department performance",
        "Developed a CEO dashboard showing revenue, targets, department performance and staff attendance, with drill-down to individuals",
        "Replaced downloading and emailing reports with one-click submission on the dashboards, from BDE to BDO, BDM and CEO",
        "Added payslips linked to payment records, so the accountant can send them to one employee or everyone instead of preparing and sending each manually",
        "Created a searchable employee bank details page with one-click Excel export, eliminating manual data re-entry from individual onboarding files",
        "Added hot, warm and cold lead tags to prioritise follow-ups, and a contact export for sales staff",
        "Added an option to mark sponsored clients with a reason, so they aren't counted as revenue",
        "Maintained the CRM: onboarded employees, fixed data and template errors, and added CMS and course tracking features",
      ],
      images: [
        "/projects/vantagecrm/enquiry_dashbaord.png",
        "/projects/vantagecrm/performance_dashboard_bdo.png",
        "/projects/vantagecrm/performance_dashboard_ceo.png",
        "/projects/vantagecrm/performance_dashboard_bdm.png",
      ],
    },
    {
      id: 2,
      image: "/projects/fullhouse/Fullhouse-UI.png",
      title: "Fullhouse",
      slug: "fullhouse",
      description:
        "A full-stack event ticketing platform with payment integration, automated PDF tickets and QR code check-in",
      fullDescription:
        "Fullhouse is a full-stack event ticketing platform built with React, TypeScript, Flask and PostgreSQL. It features event discovery with filtering, sorting, search and pagination, cart and checkout with guest and user support, JWT authentication, and payment processing via PesaPal. Confirmed bookings trigger an automated email with a branded PDF ticket and a unique QR code for event check-in.",
      tools: [
        "React",
        "TypeScript",
        "Flask",
        "PostgreSQL",
        "Tailwind CSS",
        "Zustand",
        "PesaPal",
        "Brevo",
        "Cloudinary",
        "WeasyPrint",
      ],
      githubLink: "https://github.com/Mariam-Senzia/Fullhouse",
      liveLink: "https://fullhouse-beryl.vercel.app/",
      deliverables: [
        "Built event listing with filtering, sorting, live search and server-side pagination",
        "Implemented cart and checkout with guest and logged-in user support and autofill",
        "Integrated PesaPal for payments with webhook handling for booking confirmation",
        "Automated confirmation emails with branded PDF tickets via Brevo and WeasyPrint",
        "Generated unique QR codes per booking stored on Cloudinary for event check-in",
        "Deployed backend on Render and frontend on Vercel",
      ],
      images: [
        "/projects/fullhouse/Fullhouse-Eventlisting.png",
        "/projects/fullhouse/Fullhouse-Checkout.png",
        "/projects/fullhouse/Fullhouse-Pesapal.png",
        "/projects/fullhouse/Fullhouse-Confirmation-Email.png",
      ],
    },
    {
      id: 3,
      image: "/projects/vantagewebsite/international-main.png",
      title: "Vantage Africa Website",
      slug: "vantage-africa-website",
      description:
        "A training and consultancy website for exploring programmes and registering for general or personalised training",
      fullDescription:
        "A training and consultancy website for Vantage Africa. Visitors can browse virtual, international and academic programmes, request corporate training and explore digital solutions. I contributed by integrating it with the learning platform, linking course access to payments, revamping the Corporate and International pages and generally maintaining the site.",
      tools: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
      liveLink: "https://vantageafricaleaders.com/",
      deliverables: [
        "Integrated the website with the Academic department's Learning Management System (LMS), so users register on the website and are signed in to their dashboard automatically, with their selected units and pricing",
        "Linked course access to payment status, so content unlocks as users pay (limited, partial or full), with instalment plans, in-dashboard payment and due-date reminders from 10 days before",
        "Revamped the Corporate and International pages, implementing the new design and functionality, including working forms and buttons",
        "Connected the corporate proposal form to the CRM, so submissions reach the corporate team directly",
        "Fixed the academic programmes page's content, layout and pricing pop-up, and ensured clients receive the correct invoices and admission letters by email",
        "Fixed homepage pagination and the registration page header, and added form validation to the registration form",
        "Audited the website's layout, responsiveness, navigation, content and functionality, then identified and fixed issues",
      ],
      images: [
        "/projects/vantagewebsite/vantage_homepage.png",
        "/projects/vantagewebsite/vantage_corpoarte_page.png",
        "/projects/vantagewebsite/vantage_academic_page.png",

        "/projects/vantagewebsite/international_me.png",
      ],
    },
    {
      id: 4,
      image: "/projects/vantagestudygenius/portal-1.png",
      title: "StudyGenius Website & Partner Portal",
      slug: "studygenius",
      description:
        "An AI-powered study platform that helps students and working professionals prepare for professional examinations",
      fullDescription:
        "StudyGenius is Vantage Africa's exam preparation platform, where learners choose a programme, such as CPA(K) or CHRP, register and follow a personalised study plan. I built a referral and commission portal for sales representatives who sell the courses, and added a course detail page. I also maintain the website by adding and updating features on request.",

      tools: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
      liveLink: "https://www.studygenius.tech/",
      deliverables: [
        "Built a portal for sales representatives who sell the courses, where each gets a unique referral code and tracks the commission earned from their students' payments",
        "Added the referral code to registration, so the sales representative is automatically credited when a student signs up with it",
        "Built an admin view to track each representative's performance, approve payouts and mark them as paid once the money is sent",
        "Built the sponsorship application feature end to end, where students apply online and the academic team reviews applications in the CRM",
        "Added course selection and pricing to the registration form and tested the full flow",
        "Built a new course detail page",
        "Maintained the website, including homepage updates and other features on request",
      ],
      images: [
        "/projects/vantagestudygenius/portal-3.png",
        "/projects/vantagestudygenius/portal-2.png",
        "/projects/vantagestudygenius/studygenius-home.png",
        "/projects/vantagestudygenius/studygenius-1.png",
      ],
    },
    {
      id: 5,
      image: "/projects/dukanext/Dukanext-UI.png",
      title: "DukaNext",
      slug: "dukanext",
      description:
        "An eCommerce platform that enables shop owners to create, customize and manage their own online stores",
      fullDescription:
        "DukaNext is an eCommerce platform that enables shop owners to create, customize and manage their own online stores. Built using the MERN stack, I contributed by developing new features, enhancing existing functionality, and improving the overall user experience.",
      tools: [
        "React",
        "Next.js",
        "TypeScript",
        "Express.js",
        "Node.js",
        "MongoDB",
        "BootStrap",
        "Puck",
      ],
      liveLink: "https://dukanext.co.ke/",
      // storeFrontOne: "https://shop.ngemihomecoming.ke/",
      storeFrontTwo: "https://blaqfiti.co.ke/",
      deliverables: [
        "Built responsive storefront and admin interfaces using React and Next.js, ensuring consistent user experience across desktop and mobile devices",
        "Implemented an AI-powered product description generator, saving merchants 5 to 10 minutes per product through reusable AI suggestions and custom prompts",
        "Integrated Puck theme builder, enabling merchants to create personalized storefront themes instead of relying on a single default layout, reducing setup time and increasing design flexibility",
        "Developed drag-and-drop image reordering feature using DND Kit, reducing product setup time by 40% and giving merchants intuitive control over product image presentation",
        "Implemented cart, wishlist, product listing and search functionality, improving shopping flow and user engagement across diverse product types",
        "Built order preview modals and enhanced admin dashboard with billing invoices and receipts, integrating frontend and backend APIs to ensure accurate records and reduce order processing errors",
        "Improved platform reliability with error handling, alerts, and 404 pages, reducing support requests by implementing user-friendly fallback states",
      ],
    },
    {
      id: 6,
      image: "/projects/reqdesk/Reqdesk-UI.png",
      title: "Reqdesk",
      slug: "reqdesk",
      description:
        "A request tracking app where users can submit requests and admins can view, filter, and manage them from a dashboard",
      fullDescription:
        "Reqdesk is a full-stack request tracking app built with React, TypeScript, Flask and PostgreSQL. Users submit requests through a public form covering bugs, feature requests, feedback, partnerships and more. Admins access a protected dashboard where they can view all incoming requests, filter by status or priority, and update request statuses through a detail drawer. The admin view is PIN protected - use PIN 1234 to access the dashboard.",
      tools: [
        "React",
        "TypeScript",
        "Flask",
        "PostgreSQL",
        "Chakra UI",
        "Vite",
      ],
      githubLink: "https://github.com/Mariam-Senzia/reqdesk",
      liveLink: "https://reqdesk.vercel.app/",
      deliverables: [
        "Built a public request submission form with required fields, validation and success feedback",
        "Developed an admin dashboard with a paginated request list sorted by most recent",
        "Implemented dual filtering by status and priority with instant client-side results",
        "Built a detail drawer for viewing full request information and updating request status",
        "Added PIN-based admin access protection with localStorage persistence",
        "Deployed frontend on Vercel and backend on Render with Neon PostgreSQL",
      ],
      images: [
        "/projects/reqdesk/Reqdesk-list.png",
        "/projects/reqdesk/Reqdesk-drawer.png",
      ],
    },
    {
      id: 7,
      image: "/projects/blognest/BlogNest-UI.png",
      title: "BlogNest",
      slug: "blognest",
      description:
        "A blog platform where users can view blogs, filter them by category, and publish their own after signing in",
      fullDescription:
        "BlogNest is a blog platform where users can view blogs, filter them by category, and publish their own after signing in. Built with the MERN stack (MongoDB, Express, React, Node.js), it demonstrates my skills in full-stack development.",
      tools: [
        "React",
        "JavaScript",
        "Express.js",
        "Node.js",
        "MongoDB",
        "Zustand",
        "ChakraUI",
      ],
      githubLink: "https://github.com/Mariam-Senzia/BlogNest",
      liveLink: "https://blog-nest-xi.vercel.app/",
      deliverables: [
        "Built full-featured blog platform with user authentication and JWT-based session handling",
        "Developed category-based blog filtering and dynamic rendering using React + Express APIs",
        "Designed and implemented MongoDB schemas for blogs, users, and categories",
        "Created protected routes for publishing posts",
        "Built responsive UI with React",
      ],
    },
    {
      id: 8,
      image: "/projects/brightstar/Bright-Star-UI.png",
      title: "Bright Star",
      slug: "bright-star",
      description:
        "A professional cleaning and pest control service offering reliable, affordable, and eco-friendly solutions for homes and offices.",
      fullDescription:
        "Bright Star is a professional cleaning and pest control company based in Busia that provides reliable, affordable, and eco-friendly cleaning solutions for homes and offices. The platform highlights the company’s services, showcasing their commitment to professionalism, trained staff, and sustainable cleaning practices. Built with a clean, modern UI, the project focuses on effectively presenting their brand, services, and values to potential clients.",
      tools: ["Next.js", "TypeScript", "ChakraUI"],
      githubLink: "https://github.com/Mariam-Senzia/bright-star",
      liveLink: "https://bright-star-eta.vercel.app/",
      deliverables: [
        "Developed a responsive and professional cleaning & pest control platform using Next.js and TypeScript",
        "Designed a clean and accessible user interface with Chakra UI for consistent styling and layout",
        "Implemented custom React hooks to manage reusable logic across service and contact sections",
        "Utilized Next.js Server-Side Rendering (SSR) for optimized performance and faster page loading",
      ],
    },
    {
      id: 9,
      image: "/projects/omnifood/Omnifood-UI.png",
      title: "Omnifood",
      slug: "omnifood",
      description:
        "An AI-powered landing page promoting healthy eating through personalized meal plans.",
      fullDescription:
        "Omnifood is an AI-driven food service platform that helps busy people eat healthy. Users select their dietary preferences, and our algorithm generates personalized weekly meal plans. Partner restaurants then prepare and deliver the meals through a convenient monthly subscription model.",
      tools: ["HTML", "CSS"],
      githubLink: "https://github.com/Mariam-Senzia/omnifood",
      liveLink: "https://omnifoodly.netlify.app/",
      deliverables: [
        "Designed and developed a responsive landing page for Omnifood, an AI-powered food delivery concept",
        "Implemented modern UI layouts using HTML5, CSS3, Flexbox and Grid for cross-device responsiveness",
        "Created smooth scroll-based animations and transitions for an engaging user experience",
        "Structured clear content sections such as hero, features, testimonials, and pricing for strong visual hierarchy",
        "Optimized page performance and accessibility following best frontend practices",
        "Delivered a clean, professional and conversion-focused design showcasing the Omnifood brand vision",
      ],
    },
    {
      id: 10,
      image: "/projects/safiriafrica/Safiri-Africa-UI.png",
      title: "Safiri Africa",
      slug: "safiri-africa",
      description:
        "A centralized platform where travelers can access comprehensive and unlimited information about African travel destinations",
      fullDescription:
        "Safiri Africa provides a centralized platform where travelers can access comprehensive and unlimited information about African travel destinations.It provides details about various African countries, including photos, maps, and currency information. This makes travel planning more accessible and engaging, particularly for those who may not be familiar with the continent.",
      tools: [
        "React",
        "JavaScript",
        "Flask",
        "Python",
        "PostgreSQL",
        "Zustand",
        "ChakraUI",
      ],
      githubLink: "https://github.com/Mariam-Senzia/Safiri-Africa",
      liveLink: "https://safiri-africa-beta.vercel.app/",
      deliverables: [
        "Developed a full-stack travel platform showcasing African destinations with photos, maps and currency data",
        "Built a RESTful API with Flask & PostgreSQL to manage countries, content and user interactions",
        "Built the frontend using React, JavaScript, Chakra UI, and Zustand for responsive and intuitive UX",
        "Integrated external APIs for geographic and currency data",
        "Implemented interactive features: like, comment, and share, improving user engagement",
        "Implemented dynamic features like country filtering and detailed destination pages",
      ],
    },
  ];
  return projects;
};

export default useProjects;
