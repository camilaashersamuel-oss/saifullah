InvestGrow Centurion Documentation
Core Pillars of Platform

The platform guides users through three main pillars that define the system, investment flow, and network expansion:

Financial Dashboard (Real-Time Insights)
Track total balance, direct referral income, passive income, and rewards. Designed to give users clear, instant visibility into their investments.

Investment Node Activation (Self-Guided)
Create new nodes, deposit PKR with clear min/max rules, and monitor commission deductions. Fully interactive forms with automated wallet updates.

Network Tree (Visual Network Expansion)
A binary node tree that shows L1 Direct, L2 Indirect, and L3 Global members. Helps users track network growth and potential rewards.

Membership & Node Investment

The system supports tiered node investments with clear min-max values and reward percentages.

Feature	Minimum Node	Recommended	Max Investment
Investment Amount (PKR)	500	5,000	1,000,000
Commission to Admin	10%	10%	10%
Rewards	2% – 12%	5% – 12%	12%

Note: Rewards increase progressively based on investment tiers.

Platform Story
The Node Advantage

Every network expansion begins with activating the first node. Users can start small, watch their earnings, and grow their network confidently.
InvestGrow Centurion was designed to make PKR investment accessible, transparent, and rewarding—no hidden fees or confusing procedures.

Mission

“Our mission is to provide secure, profitable, and decentralized investment opportunities through a transparent PKR node system. We empower users to grow their financial network while earning stable returns.”

Brand Voice Guidelines

The platform communicates clearly and consistently:

Direct – Simple language, clear investment rules, instant alerts.

Proactive – Alerts for commissions, network updates, and new rewards.

Empowering – Encourages users to expand their network and maximize earnings.

Identity
Core Visual Direction

Modern, secure, and tech-focused interface.

Dark theme with indigo accents for highlights.

Glassmorphism cards for dashboards, wallets, and network nodes.

Color Palette

Primary: Indigo #6366F1 (CTA & highlights)

Secondary: Slate #020617 (Background)

Accent: Emerald #10B981 (Positive balances)

Neutrals: White #FFFFFF, Gray #4B5563

Typography

Headings: Bold, modern sans-serif (Montserrat Bold, Poppins)

Body: Sans-serif (Roboto, Inter) for readability

Iconography

FontAwesome icons for wallets, users, networks, and support.

Minimalist and consistent across dashboard, forms, and footer.

Website / Platform Structure

The platform is a single-page application (SPA) built for speed, accessibility, and clear navigation.

Page Inventory
Page	Purpose	Key Features
Dashboard	Monitor wallet and rewards	Glass-card balances, earning multipliers, real-time updates
Investment / Join	Activate new nodes and deposit PKR	Interactive form, min-max validation, commission calculation
Network Tree	Visualize your network hierarchy	Binary tree, L1/L2/L3 nodes, expandable nodes
Contact / Support	Ask questions, submit tickets	Contact form, email, support hours
Footer / Info	Show platform details, links, social accounts	Security icons, copyright, newsletter CTA
Layout & Navigation

Header: Sticky top navigation with logo, tabs, and user ID. Logout button prominent.

Sidebar (Desktop): Collapsible navigation with icons and hover labels.

Main Content: Dynamic tabs using Alpine.js. Sections: Dashboard, Join, Network, Contact.

Footer: Platform info, social links, and security assurances.

Technical Development Stack

HTML5: Semantic markup

Tailwind CSS: Utility-first styling, responsive layouts

Alpine.js: Reactive UI, dynamic tabs, network visualization

FontAwesome: Iconography

VS Code: IDE with Tailwind IntelliSense, Prettier, ESLint

Deployment: GitHub Pages / Netlify / Vercel

SEO & Content Strategy

Optimized meta titles, descriptions, and Open Graph tags.

Fully responsive and mobile-first.

Clear URL structure: /dashboard, /join, /network, /contact.

On-page optimization: Image alt text, semantic HTML, fast load times.

Email & Notifications

Referral link copy alerts for users.

Commission alerts on node activation.

Optional newsletter signup integrated via Mailchimp or Formspree.

Developer Notes

pkrSystem() in Alpine.js manages reactive state.

Wallet, nodes, and rewards are fully dynamic and update in real-time.

Modular components: glass cards, network nodes, tables for easy reuse.

Easy to integrate with backend API in future for dynamic data.