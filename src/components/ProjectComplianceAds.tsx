import Image from "next/image";

const blockAdvertisements = [
  {
    block: "A",
    permitNumber: "1281/HMDA/SWBP/2025",
    registrationNumber: "P01100010592",
    image: "/gallery1.jpeg",
    imageAlt: "Prajwalaa Ankura entrance and residential exterior",
  },
  {
    block: "B",
    permitNumber: "1168/HMDA/SWBP/2025",
    registrationNumber: "P01100010719",
    image: "/gallery3.jpeg",
    imageAlt: "Prajwalaa Ankura residential building exterior",
  },
];

export default function ProjectComplianceAds() {
  return (
    <section
      id="project-compliance"
      aria-labelledby="project-compliance-heading"
      className="w-full bg-[#F5F0EB] px-4 pt-6 pb-5 font-sans sm:px-6 sm:pt-8 sm:pb-6 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-4 text-center sm:mb-5">
          <p
            id="project-compliance-heading"
            className="text-base font-semibold uppercase tracking-[0.2em] text-[#a64f17] sm:text-lg"
          >
            Project compliance
          </p>
        </div>

        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 justify-items-center gap-5 lg:grid-cols-2 lg:gap-6">
          {blockAdvertisements.map((advertisement) => (
            <article
              key={advertisement.block}
              aria-labelledby={`block-${advertisement.block.toLowerCase()}-heading`}
              className="group relative isolate min-h-[520px] w-full max-w-[624px] overflow-hidden rounded-xl bg-[#2b2118] shadow-lg"
            >
              <Image
                src={advertisement.image}
                alt={advertisement.imageAlt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

              <div className="absolute left-1/2 top-[calc(38%_-_35px)] z-10 w-[calc(100%-2rem)] max-w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-[#d39443]/60 bg-[#F5F0EB] p-3 text-black shadow-md sm:p-4">
                <h3 className="mb-2 border-b border-black/15 pb-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#8a4c13]">
                  Block {advertisement.block} Compliance
                </h3>

                <dl className="space-y-2">
                  <div>
                    <dt className="text-sm font-semibold leading-5">
                      HMDA Project Permit Number
                    </dt>
                    <dd className="break-words text-sm leading-5">
                      {advertisement.permitNumber}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-semibold leading-5">
                      TG-RERA Registration Number
                    </dt>
                    <dd className="break-words text-sm leading-5">
                      {advertisement.registrationNumber}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-sm font-semibold leading-5">
                      TG-RERA Website
                    </dt>
                    <dd className="break-words text-sm leading-5">
                      <a
                        href="https://rera.telangana.gov.in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#8a4c13] underline decoration-[#d39443] underline-offset-2 transition-colors hover:text-black"
                      >
                        https://rera.telangana.gov.in/
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="absolute bottom-8 left-6 z-10 text-white sm:bottom-10 sm:left-8">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#f3c987]">
                  Prajwalaa Ankura
                </p>
                <h3
                  id={`block-${advertisement.block.toLowerCase()}-heading`}
                  className="font-serif text-3xl font-semibold tracking-wide sm:text-4xl"
                >
                  Block {advertisement.block}
                </h3>
                <div className="mt-4 h-[2px] w-16 bg-[#d39443]" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
