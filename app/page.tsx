import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <>
      <ScrollRevealProvider />

      {/* ===== HERO ===== */}
      <section className="hero">
        <video autoPlay muted loop playsInline>
          <source src="/images/hero_bg.webm" type="video/webm" />
        </video>
        <div className="hero-overlay" />
        <div className="hero-content">
          <h1 className="reveal">
            Leveraging partnerships to reach the unreached through film
          </h1>
          <p className="lead reveal" style={{ "--reveal-delay": "120ms" } as React.CSSProperties}>
            We help develop and produce and scale strategic film projects that
            transcend borders, bringing hope to the deepest corners of the 10/40
            Window.
          </p>
          <div className="hero-buttons reveal" style={{ "--reveal-delay": "240ms" } as React.CSSProperties}>
            <Button href="/#projects" variant="primary">
              Explore Projects
            </Button>
            <Button href="/#" variant="secondary-light">
              Submit a Film Project
            </Button>
          </div>
        </div>
      </section>

      {/* ===== VISION & APPROACH ===== */}
      <section className="vision-section">
        <div className="vision-text reveal">
          <span className="label">Our Vision </span>
          <span className="main-line">
            is to see films opening doors for millions of people across{" "}
            <span className="bold">the Unreached world</span>{" "}
            <span className="italic-line">
              to engage with the Word of God and His Church.
            </span>
          </span>
        </div>

        <div className="vision-cards">
          {/* Incubator */}
          <div
            className="vision-card reveal"
            style={{
              backgroundImage: "url(/images/home/incubator.webp)",
              "--reveal-delay": "0ms",
            } as React.CSSProperties}
          >
            <div className="vision-card-content">
              <div className="card-label">Incubator</div>
              <h3>Early ideas with clear direction.</h3>
              <p>
                We shape concept, audience, feasibility, theological clarity, and
                ministry strategy so a promising idea can become a strong film
                project ready to move forward.
              </p>
            </div>
          </div>

          {/* Accelerator */}
          <div
            className="vision-card reveal"
            style={{
              backgroundImage: "url(/images/home/accelerator.webp)",
              "--reveal-delay": "140ms",
            } as React.CSSProperties}
          >
            <div className="vision-card-content">
              <div className="card-label">Accelerator</div>
              <h3>Projects ready to gain momentum.</h3>
              <p>
                We connect teams to the right next steps in structure,
                mentorship, partnerships, funding, and distribution planning so
                strategic projects can advance without losing focus.
              </p>
            </div>
          </div>

          {/* Connection Hub */}
          <div
            className="vision-card reveal"
            style={{
              backgroundImage: "url(/images/home/connection-hub.webp)",
              "--reveal-delay": "280ms",
            } as React.CSSProperties}
          >
            <div className="vision-card-content">
              <div className="card-label">Connection Hub</div>
              <h3>The right people around the right story.</h3>
              <p>
                We build bridges between filmmakers, ministries, campaigns,
                translators, churches, and field partners so each film can travel
                farther and lead people toward meaningful next steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY CHALLENGES / STATS ===== */}
      <section className="challenges-section">
        <div className="challenges-left reveal">
          <div className="label">Key Challenges:</div>
          <h2>
            Most &ldquo;Christian&rdquo; films reach primarily Christian
            Audiences.
          </h2>
          <p className="verse">
            Acts 17:20 &mdash; &ldquo;You are bringing some strange ideas to our
            ears, and we would like to know what they mean.&rdquo;
          </p>
        </div>

        <div className="challenges-right">
          <div className="stat-grid">
            <div className="stat-card reveal" style={{ "--reveal-delay": "0ms" } as React.CSSProperties}>
              <strong>43%</strong>
              <span>of the world population is still unreached</span>
            </div>
            <div className="stat-card reveal" style={{ "--reveal-delay": "100ms" } as React.CSSProperties}>
              <strong>1%</strong>
              <span>
                of the Churches Missions budget is destined for projects
                reaching the unreached
              </span>
            </div>
            <div className="stat-card reveal" style={{ "--reveal-delay": "200ms" } as React.CSSProperties}>
              <strong>4%</strong>
              <span>
                of cross cultural missionaries work amongst the unreached
              </span>
            </div>
            <div className="stat-card reveal" style={{ "--reveal-delay": "300ms" } as React.CSSProperties}>
              <strong>What We Do</strong>
              <span>
                We produce films with engaging stories that raise questions.
                Evangelism campaigns that bring the answers.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="projects-section" id="projects">
        <div className="reveal">
          <div className="section-label">Film Projects</div>
          <h2>Featured projects reaching the Unreached</h2>
        </div>

        <div className="projects-grid">
          <div className="reveal" style={{ "--reveal-delay": "0ms" } as React.CSSProperties}>
            <ProjectCard
              image="/uploads/projects/india-soccer.png"
              status="In Development"
              title="India Soccer Film Evangelism Campaign"
              tags={["football", "soccer", "sports", "youth"]}
              goalAmount="USD 50,000"
              raisedPercent={8}
              raisedAmount="USD 4,000"
              buttonText="Give Now"
              buttonHref="/give"
            />
          </div>
          <div className="reveal" style={{ "--reveal-delay": "140ms" } as React.CSSProperties}>
            <ProjectCard
              image="/uploads/projects/tetelestai-libras.webp"
              status="In Development"
              title="Tetelestai in Brazilian Sign Language"
              tags={["Discipleship", "Bible Study", "Brazil"]}
              goalAmount="BRL 300,000"
              raisedPercent={7}
              raisedAmount="BRL 20,000"
              buttonText="Give Now"
              buttonHref="/give"
            />
          </div>
          <div className="reveal" style={{ "--reveal-delay": "280ms" } as React.CSSProperties}>
            <ProjectCard
              image="/uploads/projects/first-day.webp"
              status="Pre-Launch"
              title="First Day"
              tags={["Short Film", "Refugees", "Brazil", "Youth"]}
              buttonText="Support this project"
              buttonHref="/give"
            />
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section">
        <div className="cta-inner reveal">
          <div>
            <div className="label">LET&apos;S BUILD WHAT MATTERS</div>
            <h2>
              Bring the right story to the right people in the right language.
            </h2>
          </div>
          <div className="cta-buttons">
            <Button href="/give" variant="primary">
              Support the Mission
            </Button>
            <Button href="/#" variant="secondary-dark">
              Become a Partner
            </Button>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="bottom-cta">
        <div className="reveal">
          <h3>Jesus Using People to Reach People</h3>
          <p>
            We work with real people to bring the right story that opens
            people&apos;s hearts to the Gospel.
          </p>
          <div className="bottom-cta-buttons">
            <Button href="/give" variant="primary">
              Support the Mission
            </Button>
            <Button href="/#" variant="secondary-light">
              Become a Partner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
