import Button from "@/components/Button";
import ProjectCard from "@/components/ProjectCard";

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="bg-gradient-to-b from-navy to-navy-light py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6">
            Leveraging partnerships to reach the unreached through film
          </h1>
          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-4 max-w-3xl mx-auto">
            We help develop and produce and scale strategic film projects that
            transcend borders, bringing hope to the deepest corners of the 10/40
            Window.
          </p>
          <p className="text-white/70 text-base md:text-lg italic leading-relaxed mb-10 max-w-3xl mx-auto">
            Our Vision is to see films opening doors for millions of people
            across the Unreached world to engage with the Word of God and His
            Church.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/#projects" variant="solid">
              Explore Projects
            </Button>
            <Button href="/#" variant="outlined">
              Submit a Film Project
            </Button>
          </div>
        </div>
      </section>

      {/* ===== THREE-COLUMN CARDS ===== */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Incubator */}
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">
                Incubator
              </h3>
              <p className="text-dark-text font-semibold mb-3">
                Early ideas with clear direction.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                We walk alongside filmmakers from concept to development,
                helping shape stories that connect with unreached audiences.
                Through mentoring, strategic guidance, and creative support, we
                turn raw vision into projects ready for production.
              </p>
            </div>

            {/* Accelerator */}
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">
                Accelerator
              </h3>
              <p className="text-dark-text font-semibold mb-3">
                Projects ready to gain momentum.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                For films already in development, we help build the team,
                funding strategy, and distribution plan needed to move forward.
                Our accelerator connects projects with the right resources at
                the right time.
              </p>
            </div>

            {/* Connection Hub */}
            <div className="bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-sm font-bold tracking-widest uppercase text-accent mb-3">
                Connection Hub
              </h3>
              <p className="text-dark-text font-semibold mb-3">
                The right people around the right story.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                We connect filmmakers, churches, mission agencies, and funders
                around strategic film projects. Our network bridges the gap
                between great stories and the communities that need them most.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY CHALLENGES ===== */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-4">
            Key Challenges:
          </h2>
          <h3 className="text-2xl md:text-3xl font-bold text-dark-text mb-6 max-w-3xl mx-auto">
            Most &ldquo;Christian&rdquo; films reach primarily Christian
            Audiences.
          </h3>
          <p className="italic text-gray-500 text-base mb-14 max-w-2xl mx-auto">
            Acts 17:20 &mdash; &ldquo;You are bringing some strange ideas to
            our ears, and we would like to know what they mean.&rdquo;
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-14">
            <div>
              <p className="text-5xl md:text-6xl font-extrabold text-accent mb-2">
                43%
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                of the world population is still unreached
              </p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-extrabold text-accent mb-2">
                1%
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                of the Churches Missions budget is destined for projects
                reaching the unreached
              </p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-extrabold text-accent mb-2">
                4%
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                of cross cultural missionaries work amongst the unreached
              </p>
            </div>
          </div>

          <p className="text-dark-text font-semibold text-lg max-w-2xl mx-auto">
            Films with engaging stories that raise questions. Evangelism
            campaigns that bring the answers.
          </p>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold tracking-widest uppercase text-gray-500 mb-3">
              Film Projects
            </h2>
            <h3 className="text-2xl md:text-3xl font-bold text-dark-text">
              Featured projects reaching the Unreached
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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

      {/* ===== CTA SECTION ===== */}
      <section className="py-20 bg-accent">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            LET&apos;S BUILD WHAT MATTERS
          </h2>
          <h3 className="text-lg md:text-xl text-white/90 mb-10">
            Bring the right story to the right people in the right language.
          </h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/give" variant="white">
              Support the Mission
            </Button>
            <Button href="/#" variant="outlined">
              Become a Partner
            </Button>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="py-20 bg-navy">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Jesus Using People to Reach People
          </h3>
          <p className="text-white/80 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            We work with real people to bring the right story that opens
            people&apos;s hearts to the Gospel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href="/give" variant="solid">
              Support the Mission
            </Button>
            <Button href="/#" variant="outlined">
              Become a Partner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
