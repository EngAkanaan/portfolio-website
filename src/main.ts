import './style.css'

const year = new Date().getFullYear()

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="page-bg"></div>
  <header class="topbar">
    <a class="brand" href="#home">Adam Kanaan</a>
    <nav class="nav-links">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main>
    <section id="home" class="section hero reveal">
      <div class="hero-layout">
        <div class="hero-copy">
          <p class="eyebrow">Computer Engineering Graduate · Honors List</p>
          <h1>Full-Stack Software Engineer | AI Systems Developer | Embedded Systems & E-Commerce Engineer</h1>
          <p class="lead">
            I build scalable web applications, API-driven systems, and responsive user experiences.
            My focus is shipping software that is clean, useful, and ready for real users.
          </p>
          <div class="hero-actions">
            <a class="btn btn-solid" href="#projects">View Projects</a>
            <a class="btn btn-outline" href="./AdamKanaan_CV_Engineering.pdf" target="_blank" rel="noreferrer">Download Resume</a>
            <a class="btn btn-outline" href="#contact">Contact Me</a>
          </div>
          <ul class="quick-highlights">
            <li>Full-stack web apps with React, TypeScript & Node.js</li>
            <li>AI chatbots, RAG pipelines & NLP systems</li>
            <li>Shopify e-commerce setup, ops & automation</li>
            <li>Embedded systems: STM32, KiCad & satellite power electronics</li>
            <li>REST API design, PostgreSQL & Supabase integration</li>
          </ul>
        </div>

        <figure class="hero-portrait">
          <img src="./projects/profile-photo.png" alt="Portrait of Adam Kanaan" loading="eager" />
        </figure>
      </div>
    </section>

    <section id="about" class="section reveal">
      <h2>About Me</h2>
      <p>
        Full-Stack Software Engineer with a Computer Engineering degree and 2 years of hands-on production
        experience. I specialize in four areas: building full-stack web applications (React, TypeScript, Node.js,
        PostgreSQL), developing AI-powered systems including RAG pipelines, NLP chatbots, and Telegram bots,
        running Shopify e-commerce operations from storefront setup to inventory sync and promotional campaigns,
        and embedded systems work on a CubeSat satellite power management unit (STM32, KiCad).
      </p>
      <p>
        I don't just write code, I ship products. I've launched 4+ live applications and built and managed
        e-commerce stores, which means I understand both the engineering and the business side of every decision I make.
      </p>
      <div class="pill-row">
        <span>Software Architecture</span>
        <span>API Development</span>
        <span>Performance Optimization</span>
        <span>Entrepreneurship</span>
      </div>
    </section>

    <section id="projects" class="section reveal">
      <h2>Projects</h2>
      <div class="cards">
        <!-- PROJECT 1: Flex Fits Website -->
        <article class="card-item">
          <div class="card-head">
            <h3>Flex Fits Website</h3>
            <a class="status status-btn" href="https://flexfitsstore.vercel.app/" target="_blank" rel="noreferrer">Live Project</a>
          </div>
          <p>Online footwear showcase focused on clean product presentation and browsing.</p>
          <ul>
            <li>Product catalog and filtering features</li>
            <li>Responsive layout for desktop and mobile</li>
            <li>Minimal and clear storefront UI</li>
            <li>Reduced manual order processing time by 80% through automation</li>
          </ul>
          <p class="tech">React, TypeScript, Supabase, Vite, Node.js, Vercel</p>
          <div class="links">
            <a href="https://github.com/EngAkanaan/flexfits_website.git" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://flexfitsstore.vercel.app/" target="_blank" rel="noreferrer">Live Website</a>
          </div>
          <!-- FlexFits Website images from /public/projects/ -->
          <!-- Files used: shop-page.png, cart-checkout.png, checkout-page.png, first-customer-email.png, admin-inventory-overview.png, admin-dashboard-addproduct.png -->
          <div class="project-shots">
            <figure>
              <a class="shot-link" href="./projects/shop-page.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website shop page">
                <img src="./projects/shop-page.png" alt="Flex Fits Website shop page" loading="lazy" />
              </a>
              <figcaption>Shop page</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/cart-checkout.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website cart and checkout flow">
                <img src="./projects/cart-checkout.png" alt="Flex Fits Website cart and checkout flow" loading="lazy" />
              </a>
              <figcaption>Cart and checkout</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/checkout-page.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website checkout page">
                <img src="./projects/checkout-page.png" alt="Flex Fits Website checkout page" loading="lazy" />
              </a>
              <figcaption>Checkout page</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/first-customer-email.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website first customer email">
                <img src="./projects/first-customer-email.png" alt="Flex Fits Website first customer email" loading="lazy" />
              </a>
              <figcaption>First customer email</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/admin-inventory-overview.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website admin inventory overview">
                <img src="./projects/admin-inventory-overview.png" alt="Flex Fits Website admin inventory overview" loading="lazy" />
              </a>
              <figcaption>Admin inventory overview</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/admin-dashboard-addproduct.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits Website admin dashboard add product page">
                <img src="./projects/admin-dashboard-addproduct.png" alt="Flex Fits Website admin dashboard add product page" loading="lazy" />
              </a>
              <figcaption>Admin dashboard add product</figcaption>
            </figure>
          </div>
        </article>

        <!-- PROJECT 2: Flex Fits AI Chatbot -->
        <article class="card-item">
          <div class="card-head">
            <h3>Flex Fits AI Chatbot (Nelly)</h3>
            <a class="status status-btn" href="https://t.me/flexfitsbot" target="_blank" rel="noreferrer">Live Bot</a>
          </div>
          <p>AI assistant to recommend shoe models based on user preferences and inventory.</p>
          <ul>
            <li>Natural-language customer interaction</li>
            <li>Product recommendation logic</li>
            <li>Automated support for repetitive questions</li>
            <li>Achieved sub-second RAG query response times in production</li>
            <li>Handles 100% of customer product discovery, cart, and checkout interactions</li>
          </ul>
          <p class="tech">Python, AI APIs, Prompt Engineering, Data Processing</p>
          <div class="links">
            <a href="https://t.me/flexfitsbot" target="_blank" rel="noreferrer">Chat with Nelly on Telegram</a>
            <a href="https://github.com/EngAkanaan/FlexFits_Chatbot" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <!-- Chatbot flow: chatbot-greetings.png, chatbot-shoe-selection.png, chatbot-add-to-cart.png, chatbot-checkout.png, chatbot-order-confirmation.png -->
          <div class="project-shots">
            <figure>
              <a class="shot-link" href="./projects/chatbot-greetings.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits chatbot greeting">
                <img src="./projects/chatbot-greetings.png" alt="Flex Fits AI chatbot Nelly greeting the user" loading="lazy" />
              </a>
              <figcaption>Greeting</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/chatbot-shoe-selection.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits chatbot shoe selection">
                <img src="./projects/chatbot-shoe-selection.png" alt="Flex Fits chatbot shoe selection flow" loading="lazy" />
              </a>
              <figcaption>Shoe selection</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/chatbot-add-to-cart.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits chatbot add to cart">
                <img src="./projects/chatbot-add-to-cart.png" alt="Flex Fits chatbot adding items to cart" loading="lazy" />
              </a>
              <figcaption>Add to cart</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/chatbot-checkout.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits chatbot checkout">
                <img src="./projects/chatbot-checkout.png" alt="Flex Fits chatbot checkout step" loading="lazy" />
              </a>
              <figcaption>Checkout</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/chatbot-order-confirmation.png" target="_blank" rel="noreferrer" aria-label="Open full image: Flex Fits chatbot order confirmation">
                <img src="./projects/chatbot-order-confirmation.png" alt="Flex Fits chatbot order confirmation" loading="lazy" />
              </a>
              <figcaption>Order confirmation</figcaption>
            </figure>
          </div>
        </article>

        <!-- PROJECT 3: IntelliBudget -->
        <article class="card-item">
          <div class="card-head">
            <h3>IntelliBudget</h3>
            <span class="status">Live Project</span>
          </div>
          <p>A secure personal finance dashboard for tracking expenses, budgets, and analytics.</p>
          <ul>
            <li>React + TypeScript frontend with responsive UI</li>
            <li>Node.js and Express REST API with JWT authentication</li>
            <li>PostgreSQL and Supabase integration for data management</li>
            <li>Processed 1,000+ transactions in initial testing with zero data integrity errors</li>
            <li>Page load time under 1.5 seconds via PWA optimization</li>
          </ul>
          <p class="tech">React, TypeScript, Node.js, Express, PostgreSQL, Supabase, Tailwind CSS</p>
          <div class="links">
            <a href="https://github.com/EngAkanaan/intellibudget" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://intellibudget-dashboard.vercel.app" target="_blank" rel="noreferrer">Live Demo</a>
          </div>
          <div class="project-shots">
            <figure>
              <a class="shot-link" href="./projects/intellibudget-1.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: IntelliBudget mobile dashboard in dark theme">
                <img src="./projects/intellibudget-1.jpeg" alt="IntelliBudget mobile view dashboard with dark theme" loading="lazy" />
              </a>
              <figcaption>Mobile dashboard in dark theme</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/intellibudget-2.png" target="_blank" rel="noreferrer" aria-label="Open full image: IntelliBudget budgets and categories section">
                <img src="./projects/intellibudget-2.png" alt="IntelliBudget budgets and categories section" loading="lazy" />
              </a>
              <figcaption>Budgets and categories section</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/intellibudget-3.png" target="_blank" rel="noreferrer" aria-label="Open full image: IntelliBudget monthly details, income, expenses, and budget alerts">
                <img src="./projects/intellibudget-3.png" alt="IntelliBudget monthly details with income, expenses, and budget alerts" loading="lazy" />
              </a>
              <figcaption>Monthly details, income, expenses, and budget alerts</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/intellibudget-4.png" target="_blank" rel="noreferrer" aria-label="Open full image: IntelliBudget main dashboard overview">
                <img src="./projects/intellibudget-4.png" alt="IntelliBudget main dashboard" loading="lazy" />
              </a>
              <figcaption>Main dashboard overview</figcaption>
            </figure>
          </div>
        </article>

        <!-- PROJECT 4: Smart Farm System -->
        <article class="card-item">
          <div class="card-head">
            <h3>Smart Farm System</h3>
            <span class="status">Live Project</span>
          </div>
          <p>Full-stack agricultural platform connecting farmers, customers, delivery, and admins.</p>
          <ul>
            <li>Multi-role dashboards with secure authentication</li>
            <li>Real-time notifications and subscription workflows</li>
            <li>Performance optimized for fast response times</li>
            <li>Sub-2s API response times; 95% user satisfaction score in UAT</li>
            <li>Projected platform ROI of 89.7% based on operational cost modelling</li>
          </ul>
          <p class="tech">React, Node.js, Express, PostgreSQL, Tailwind CSS, REST APIs</p>
          <div class="links">
            <a href="https://github.com/EngAkanaan/smart-farm-system" target="_blank" rel="noreferrer">GitHub (No Live URL Yet)</a>
          </div>
          <div class="project-shots">
            <figure>
              <a class="shot-link" href="./projects/smartfarm-1.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: Smart Farm sign in and log in page">
                <img src="./projects/smartfarm-1.jpeg" alt="Smart Farm sign in and log in page" loading="lazy" />
              </a>
              <figcaption>Sign in and log in page</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/smartfarm-2.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: Smart Farm admin dashboard">
                <img src="./projects/smartfarm-2.jpeg" alt="Smart Farm admin dashboard" loading="lazy" />
              </a>
              <figcaption>Admin dashboard</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/smartfarm-3.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: Smart Farm user and farms management by admin">
                <img src="./projects/smartfarm-3.jpeg" alt="Smart Farm user and farms management by admin" loading="lazy" />
              </a>
              <figcaption>User and farms management by admin</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/smartfarm-4.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: Smart Farm farmer dashboard">
                <img src="./projects/smartfarm-4.jpeg" alt="Smart Farm farmer dashboard" loading="lazy" />
              </a>
              <figcaption>Farmer dashboard</figcaption>
            </figure>
            <figure>
              <a class="shot-link" href="./projects/smartfarm-5.jpeg" target="_blank" rel="noreferrer" aria-label="Open full image: Smart Farm email received for verification">
                <img src="./projects/smartfarm-5.jpeg" alt="Smart Farm email received for verification" loading="lazy" />
              </a>
              <figcaption>Email received for verification</figcaption>
            </figure>
          </div>
        </article>
      </div>
    </section>

    <section id="skills" class="section reveal">
      <h2>Technical Skills</h2>
      <div class="skills-grid">
        <div>
          <h3>Languages</h3>
          <p>JavaScript (ES6+), TypeScript, Python, C++, SQL</p>
        </div>
        <div>
          <h3>Frontend</h3>
          <p>React.js, HTML5, CSS3, Tailwind CSS, Responsive Design, State Management, UI Logic Design, Animation</p>
        </div>
        <div>
          <h3>Backend</h3>
          <p>Node.js, Express.js, REST APIs, JWT Authentication, bcrypt, MVC Architecture, E-commerce Workflow, Order Management, Admin Dashboard, Stock Reservation (FCFS), Automated Inventory Sync, Event-Driven Email Notifications, Financial Metrics, Analytics, Error Handling, Reliability Engineering</p>
        </div>
        <div>
          <h3>Databases</h3>
          <p>PostgreSQL, MySQL, Supabase, Sequelize ORM, Data Modeling, SQL Functions & Triggers, Supabase Integration</p>
        </div>
        <div>
          <h3>Tools</h3>
          <p>Git, GitHub, VS Code, Vite, Vercel, CI/CD, PWA, Recharts, Environment Configuration, Production Build & Deployment, Codebase Cleanup, Refactoring, Documentation</p>
        </div>
        <div>
          <h3>Python & AI</h3>
          <p>Modular Python, NLP (intent detection, entity extraction, RAG), Intent Detection, Entity Extraction, API Integration (Telegram, Supabase), Telegram Bot API, Supabase REST API Integration, Conversation Flow, Automated Testing (Pytest), Secure Credential Handling, CLI & Chatbot Development</p>
        </div>
        <div>
          <h3>Embedded Systems & Hardware</h3>
          <p>STM32, Microcontrollers, Embedded Firmware, KiCad, Schematic & PCB Design, Power Management, Solar Power Systems, Hardware & Firmware Review</p>
        </div>
        <div>
          <h3>E-Commerce & Shopify</h3>
          <p>Shopify, Storefront UI/UX, Product Catalog Management, Competitor Pricing Analysis, Promotional Campaigns, Inventory Sync, Social Media Operations (Instagram, Facebook, TikTok)</p>
        </div>
        <div>
          <h3>Soft Skills</h3>
          <p>Problem Solving, Team Collaboration, Leadership, Technical Communication, Debugging, Troubleshooting</p>
        </div>
      </div>
    </section>

    <section id="experience" class="section reveal">
      <h2>Experience</h2>
      <div class="timeline">
        <article>
          <h3>Satellite Embedded Systems Engineering Intern - AECENAR (AS-COMSAT Satellite Program)</h3>
          <p class="meta">May 2026 - Present</p>
          <ul>
            <li>Work on hardware and software for the AS-COMSAT_1 CubeSat on-board Power Management Unit (PMU), a solar-powered, STM32-controlled board that charges the battery, supplies 5 V and 12 V rails, and reports power telemetry to the on-board computer.</li>
            <li>Produced an 18-page technical guide to the PMU from project reports and schematics using AI-assisted analysis, covering the power path, sensing, protection, and telemetry link to the ground station.</li>
            <li>Reviewed the schematic against firmware logic and project documentation, identifying 13 design discrepancies and risks for the team to resolve.</li>
            <li>Set up the development environment: KiCad for schematic and PCB design, and an STM32 toolchain.</li>
          </ul>
        </article>
        <article>
          <h3>Shopify Website Manager & E-Commerce Operations Assistant - ParaMarche</h3>
          <p class="meta">January 2026 - October 2026</p>
          <ul>
            <li>Built and launched a Shopify-based para-pharmacy e-commerce store from scratch, managing 3,000+ products, responsive storefront setup, and UI/UX optimization.</li>
            <li>Ran competitor pricing analysis and supplier sourcing to maintain market-competitive pricing; executed promotional campaigns including up to 50% discounts and BOGO bundles.</li>
            <li>Coordinated Shopify ↔ pharmacy system stock synchronization, processed online orders, and managed social media operations across Instagram, Facebook, and TikTok.</li>
          </ul>
        </article>
        <article>
          <h3>Co-Founder & Full-Stack Developer - Flex Fits (Online Shop)</h3>
          <p class="meta">December 2024 - Present</p>
          <ul>
            <li>Launched a full-stack e-commerce SPA (React, TypeScript, Supabase, Vite, Node.js, Vercel) from concept to live store, featuring secure stock reservation, admin dashboard, and automated email workflows.</li>
            <li>Architected cloud PostgreSQL schema on Supabase with full CI/CD pipeline via Vercel.</li>
            <li>Reduced manual order processing time by 80% through serverless automation and real-time inventory sync.</li>
          </ul>
        </article>
        <article>
          <h3>Team Leader Cashier - Arnaoun Village</h3>
          <p class="meta">Seasonal, Sep 2022 - Oct 2026</p>
          <p>Handled high-volume financial transactions and maintained accuracy during peak periods.</p>
        </article>
        <article>
          <h3>Technical Support Specialist - Fallout Gaming Lounge</h3>
          <p class="meta">May 2023 - Dec 2024</p>
          <p>Maintained 20 computers and gaming systems, resolving technical issues for 300+ weekly visitors.</p>
        </article>
      </div>
    </section>

    <section id="education" class="section reveal">
      <h2>Education</h2>
      <div class="split">
        <article>
          <h3>M.S. in Computer Engineering (MCCE)</h3>
          <p>Lebanese International University, Tripoli Campus</p>
          <p class="meta">Sep 2026 - Present</p>
        </article>
        <article>
          <h3>B.S. in Computer Engineering - Honors List</h3>
          <p>Lebanese International University</p>
          <p class="meta">Sep 2022 - Sep 2025</p>
        </article>
      </div>
    </section>

    <section id="github" class="section reveal">
      <h2>GitHub</h2>
      <p>
        I actively publish full-stack applications and ongoing development work. Repositories show practical
        experience in frontend, backend, databases, API design, deployment, and AI-driven solutions.
        My work includes intelligent chatbots using prompt engineering and RAG (Retrieval-Augmented Generation)
        for enhanced conversational AI and automated customer support.
      </p>
      <a class="btn btn-solid" href="https://github.com/EngAkanaan" target="_blank" rel="noreferrer">Visit GitHub Profile</a>
    </section>

    <section id="contact" class="section reveal">
      <h2>Contact</h2>
      <p>If you would like to collaborate or discuss opportunities, feel free to reach out.</p>
      <div class="contact-grid">
        <a href="mailto:ajkanaan004@gmail.com" aria-label="Send email to Adam Kanaan">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6zm2 .5v.3l7 4.8 7-4.8v-.3H5zm14 2.7-6.43 4.4a1 1 0 0 1-1.14 0L5 9.2V18h14V9.2z" />
          </svg>
          <span>Email</span>
        </a>
        <a href="https://www.linkedin.com/in/adam-kanaan-engineer" target="_blank" rel="noreferrer" aria-label="Visit LinkedIn profile">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.38a1.56 1.56 0 0 1 0 3.12zM5.6 10h2.68v8.4H5.6V10zm4.28 0h2.58v1.15h.04c.36-.68 1.24-1.4 2.56-1.4 2.74 0 3.24 1.8 3.24 4.13v4.52h-2.68v-4.01c0-.96-.02-2.2-1.34-2.2-1.35 0-1.56 1.05-1.56 2.13v4.08H9.88V10z" />
          </svg>
          <span>LinkedIn</span>
        </a>
        <a href="https://github.com/EngAkanaan" target="_blank" rel="noreferrer" aria-label="Visit GitHub profile">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.49v-1.73c-2.77.6-3.35-1.18-3.35-1.18-.45-1.15-1.11-1.45-1.11-1.45-.9-.62.07-.61.07-.61 1 .07 1.52 1.02 1.52 1.02.88 1.52 2.32 1.08 2.89.83.09-.64.35-1.08.63-1.33-2.21-.25-4.54-1.11-4.54-4.94 0-1.09.39-1.98 1.02-2.68-.1-.25-.44-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.52 9.52 0 0 1 12 6.8c.85 0 1.71.11 2.5.34 1.9-1.29 2.74-1.02 2.74-1.02.54 1.38.2 2.4.1 2.65.64.7 1.02 1.59 1.02 2.68 0 3.84-2.33 4.69-4.56 4.94.36.31.68.93.68 1.87V21c0 .27.18.58.69.49A10 10 0 0 0 12 2z" />
          </svg>
          <span>GitHub</span>
        </a>
      </div>
    </section>
  </main>

  <footer class="section footer">
    <p>Batroun, Lebanon | +961 81 851 620 | ajkanaan004@gmail.com</p>
    <p>Copyright ${year} Adam Kanaan. All rights reserved.</p>
  </footer>
`

// Use threshold 0: tall sections (e.g. Projects) often have <15% of their height in
// the viewport when jumping via #projects, so a 0.15 threshold left them invisible.
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
      }
    })
  },
  { threshold: 0 }
)

function revealIfInView() {
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('is-visible')
    }
  })
}

function observeAllReveals() {
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))
}

observeAllReveals()
revealIfInView()
window.addEventListener('load', () => {
  observeAllReveals()
  revealIfInView()
})
window.addEventListener('resize', () => {
  observeAllReveals()
  revealIfInView()
})

window.addEventListener('DOMContentLoaded', revealIfInView)
