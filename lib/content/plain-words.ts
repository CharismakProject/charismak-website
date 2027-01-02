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
  // Projects: one-line introductions are dropped where the description already says it
  "Renovation and completion of a multi-use commercial facility in Gwarimpa, Abuja.": "",
  "Specialist construction delivery for a residential development in Jahi, Abuja.": "",
  "Interior renovation and finishing for a contemporary wellness environment.": "",
  "International quantity surveying and construction delivery experience in Djibouti.": "",
  "Quantity surveying and project coordination experience across structural steel fabrication and installation.": "",
  "Office renovation and completion supported by cost management and site coordination.": "",
  "Residential cost management and construction coordination experience.": "",
  "Residential project experience covering cost planning, measurement and construction monitoring.": "",
  "Cost management and project coordination experience on building developments in Maitama.": "",
  "Institutional building experience supported by quantity surveying and cost control.": "",
  "Residential quantity surveying and cost management experience.": "",
  "Residential quantity surveying and project coordination in Asokoro, Abuja.": "",
  // Projects: names and descriptions
  "2 Bedroom Residential Apartment": "Two-bedroom home, Mpape",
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

/** "Professional Project Reference" and similar say nothing to a visitor; keep only a real status. */
const plainStatus = (status: string) =>
  /reference/i.test(status) ? (/complet/i.test(status) ? "Completed" : "") : status.trim();

export const plainProject = <T extends Project>(project: T): T => ({
  ...project,
  title: plain(project.title).trim(),
  heroTitle: project.heroTitle ? plain(project.heroTitle) || undefined : undefined,
  summary: plain(project.summary),
  status: plainStatus(project.status),
});

export const plainPerson = <T extends Person>(person: T): T => ({ ...person, bio: plain(person.bio) });

/** "Gwarimpa, Abuja. Completed, main contractor." */
export function jobLine(project: Project): string {
  const place = project.location.replace(/,\s*Nigeria$/, "");
  const detail = [project.status, project.role].filter(Boolean).join(", ");
  return detail ? `${place}. ${detail.charAt(0)}${detail.slice(1).toLowerCase()}.` : place;
}

/** Site photo captions: phone file numbers and repeated project names are replaced by the saved note. */
export function plainCaption(title: string, note: string, projectTitle: string): string {
  const clean = title.replace(/[.,\s]+$/, "").trim();
  const nameOnly = clean.replace(/\s*\(\d+\)$/, "").toLowerCase();
  const useless = !clean || /^\d{5,}$/.test(clean) || /progress update/i.test(clean) || projectTitle.toLowerCase().startsWith(nameOnly);
  // "Marking Levels" reads as "Marking levels". Capitals such as POP and words from the job's own name stay as typed.
  if (!useless) {
    const names = new Set([...projectTitle.split(/\W+/), "Abuja", "Nigeria"]);
    return clean.replace(/ ([A-Z][a-z]+)/g, (all, word: string) => (names.has(word) ? all : ` ${word.toLowerCase()}`));
  }
  return note && note.length <= 60 ? note : "Site photo";
}
