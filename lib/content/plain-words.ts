/**
 * Plain-English replacements for wording already saved in Admin.
 * A replacement is used only while the saved text is exactly the old wording,
 * so anything edited in Admin always wins.
 */
import type { Person, Project } from "@/app/site-data";

const TEXT: Record<string, string> = {
  // Company
  "Charismak Project Nigeria Limited is a registered Nigerian construction company providing building construction, civil engineering, renovation, steel fabrication, project management, technical consultancy, facility maintenance and architectural finishing services.":
    "We are a registered Nigerian construction company based in Maitama, Abuja. We put up new buildings, renovate and finish existing ones, do civil and steel work, and manage projects and building maintenance for owners.",
  "We bring construction, cost management, site supervision and project coordination together so clients have one clear view of the work from planning to handover.":
    "The building work, the costs and the site supervision sit with one team, from planning to handover.",
  // Services
  "Residential, commercial and institutional buildings planned, coordinated and supervised from mobilisation through completion.":
    "Houses, flats, offices and institutional buildings, from mobilisation to completion.",
  "Concrete works, drainage, external works and other civil infrastructure carried out to the required drawings and site conditions.":
    "Concrete, drainage and external works, built to the drawings and to suit the site.",
  "Interior and exterior renovation including ceilings, wall finishes, lighting coordination, fittings and complete space upgrades.":
    "Ceilings, walls, lighting and fittings, inside and out. One room or the whole building.",
  "Planning, procurement coordination, progress reporting, contractor supervision and day-to-day project coordination.":
    "We plan the job, organise the buying, supervise the contractors and report progress to you.",
  "Fabrication and installation of gates, structural frames, railings, roofing supports and custom steel work.":
    "Gates, railings, structural frames and roof supports, made and installed.",
  "Building inspections, repairs, preventive maintenance and practical improvements that keep facilities working well.":
    "Inspections, repairs and planned maintenance for buildings already in use.",
  "Tiling, screeding, painting, ceilings, facade details, fittings and other finishing works.":
    "Screeding, tiling, painting, ceilings, facade details and fittings.",
  "Residential projects planned and built around practical layouts, durable materials, good workmanship and long-term use.":
    "Homes with practical layouts and durable materials, planned and built by one team.",
  // Projects: one-line introductions
  "Renovation and completion of a multi-use commercial facility in Gwarimpa, Abuja.":
    "A showroom, an office and a workshop in Gwarimpa, Abuja.",
  "Specialist construction delivery for a residential development in Jahi, Abuja.":
    "A residential development in Jahi, Abuja. We are on site now.",
  "Interior renovation and finishing for a contemporary wellness environment.":
    "The inside of a spa in Abuja, renovated and finished.",
  "International quantity surveying and construction delivery experience in Djibouti.":
    "A housing estate in Djibouti, East Africa.",
  "Quantity surveying and project coordination experience across structural steel fabrication and installation.":
    "Steelwork measured, made and installed.",
  "Office renovation and completion supported by cost management and site coordination.":
    "An office renovated and completed in Abuja.",
  "Residential cost management and construction coordination experience.":
    "Measurement and cost control on a block of flats.",
  "Residential project experience covering cost planning, measurement and construction monitoring.":
    "Large private homes in Abuja.",
  "Cost management and project coordination experience on building developments in Maitama.":
    "Two developments in Maitama, Abuja.",
  "Institutional building experience supported by quantity surveying and cost control.":
    "A teaching building, measured and costed.",
  "Residential quantity surveying and cost management experience.":
    "A private residence, measured and costed.",
  "Residential quantity surveying and project coordination in Asokoro, Abuja.":
    "A block of flats in Asokoro, Abuja.",
  // Projects: descriptions
  "Renovation and completion works for a combined showroom, office and workshop facility in Gwarimpa. Charismak coordinated the remaining building works, finishes, services interfaces and close-out activities required to bring the facility into operational use.":
    "A showroom, an office and a workshop on one site in Gwarimpa. As main contractor we renovated and completed it: the remaining building work, the finishes, coordination with building services, and the last items needed before it could open.",
  "Specialist construction works within an ongoing residential development in Jahi, including masonry, temporary works, ceiling and tiling activities, plumbing coordination, finishing works and quality monitoring.":
    "We are on site now, doing masonry, temporary works, ceilings, tiling and finishing under a subcontract. We also coordinate the plumbing and check the quality of the work as it goes on.",
  "Specialist renovation and finishing works for a premium wellness space in Abuja, covering interior finishes, ceiling and wall treatments, lighting coordination, fittings and detailed close-out.":
    "We did the interior of this Abuja spa as specialist subcontractor: wall panels, wall and ceiling finishes, lighting coordination and fittings, through to close-out.",
  "2 bedroom Residential Apartment, converted from Existing One bedroom. ":
    "We are turning an existing one-bedroom home into a two-bedroom. By December 2026 the demolition, foundation, blockwork and roof timbers were done and plastering was under way.",
  "Residential estate experience with ERSA Construction SARL covering measurement, valuation, cost control, quantity surveying, construction supervision and multidisciplinary project coordination.":
    "A residential estate in Djibouti, built by ERSA Construction SARL. Our managing director was the Project Quantity Surveyor: measuring and valuing the work, controlling cost and helping to supervise the site.",
  "Structural steel and fabrication experience with KM Steel & Structure, including measurement, cost review, production monitoring, valuation, installation coordination and site delivery support.":
    "Structural steelwork by KM Steel & Structure. Our managing director measured the steel, reviewed costs, followed production in the workshop and coordinated installation on site.",
  "Office renovation and completion experience with Cannon Projects covering measurement, cost monitoring, procurement coordination, interior finishes, ceiling works, fittings and progress reporting.":
    "An office renovated and completed by Cannon Projects. Our managing director handled measurement, cost, procurement and progress reports, including the ceilings, finishes and fittings.",
  "Block-of-flats experience with Cannon Projects covering measurement, bill preparation, procurement review, valuation, cost monitoring and construction coordination.":
    "A block of flats by Cannon Projects. Our managing director measured the work, prepared the bills, valued progress and kept track of cost.",
  "Residential mansion development experience with Cannon Projects covering cost planning, measurement, valuation, procurement review, technical coordination and construction monitoring.":
    "Large private homes by Cannon Projects. Our managing director planned the costs, measured and valued the work, and reviewed procurement.",
  "Building development experience with Cannon Projects covering quantity surveying, cost reporting, contractor valuation, procurement coordination and construction monitoring.":
    "Two developments in Maitama by Cannon Projects. Our managing director reported on cost, valued the contractors’ work and coordinated procurement.",
  "Institutional construction experience with Three O's Nigeria Limited covering measurement, bill preparation, valuation, materials assessment, cost control and construction coordination.":
    "A teaching building by Three O’s Nigeria Limited. Our managing director measured the work, prepared the bills, assessed materials and controlled cost.",
  "Private residential development experience with Three O's Nigeria Limited covering quantity take-off, cost planning, valuation, procurement support and construction monitoring.":
    "A private residence by Three O’s Nigeria Limited. Our managing director took off quantities, planned the cost and valued the work.",
  "Block-of-flats experience with Cannon Projects covering measurement, cost control, contractor valuation, procurement review and construction coordination.":
    "A block of flats in Asokoro by Cannon Projects. Our managing director measured the work, controlled cost and valued the contractors’ work.",
  // Team
  "Provides executive leadership, commercial oversight, project strategy and technical direction across company operations. www.charismakproject.com/md-profile":
    "Quantity surveyor. Runs the company and has the final say on cost and technical decisions.",
  "Leads business development, client relationships and growth strategy for the company.": "Looks after clients and new business.",
  "Supports corporate documentation, communication, records and company secretarial responsibilities.": "Keeps the company’s records, letters and documents.",
  "Leads day-to-day site supervision, quality monitoring, technical inspections and coordinated field execution.": "Runs the site day to day and inspects the work.",
  "Supports site supervision, workforce coordination, logistics and daily construction operations.": "Helps run the site: workers, deliveries and daily activities.",
  "Provides project leadership, operational coordination and construction delivery oversight across southern operations.": "Oversees projects in the south.",
  "Provides construction management, technical supervision and project coordination support.": "Helps manage and supervise construction.",
  "Supports site engineering, quality inspections, construction monitoring and process control.": "Inspects quality and monitors work on site.",
  "Supports project engineering, design coordination, documentation and technical records.": "Coordinates design information and technical records.",
  "Supports architectural design, technical coordination, reporting and project administration.": "Works on architectural design and technical coordination.",
  "Supports construction supervision, site monitoring and field coordination.": "Helps supervise and monitor work on site.",
};

export const plain = (text: string) => TEXT[text] ?? TEXT[text.trim()] ?? text;

export const plainProject = <T extends Project>(project: T): T => ({
  ...project,
  heroTitle: project.heroTitle ? plain(project.heroTitle) : undefined,
  summary: plain(project.summary),
});

export const plainPerson = <T extends Person>(person: T): T => ({ ...person, bio: plain(person.bio) });

/** Site photo captions that are only a phone file number are replaced by the saved note. */
export const plainCaption = (title: string, note: string) =>
  /^\d{5,}$/.test(title.trim()) ? (note && note.length <= 60 ? note : "Site photo") : title;
