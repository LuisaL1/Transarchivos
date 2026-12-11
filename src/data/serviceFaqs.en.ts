// English version of the service FAQs (serviceFaqs.ts is the source of truth;
// same order and same number of questions per service). Paragraphs starting
// with "1. ", "2. "… are shown as a numbered list. Pending review by Transarchivos.
import type { ServiceFaq } from "@/data/serviceFaqs";

export const SERVICE_FAQS_EN: Record<string, ServiceFaq[]> = {
  "levantamiento-de-inventario": [
    { q: "What is the real financial impact and return on investment for my company when hiring a Document Inventory?",
      a: [
        "An archive without an inventory is an invisible cost centre and a multiplier of inefficiencies. At Transarchivos we demonstrate the return on investment through three immediate pillars:",
        "1. Space optimisation: The inventory lets us identify with technical precision which documents are duplicated or have already completed their legal life cycle, freeing up expensive square metres of office space.",
        "2. Less dead time: An executive or employee loses on average up to 20% of the working day looking for disorganised information. We guarantee that all your information is within reach, quickly and without complications.",
        "3. Prevention of legal contingencies: It avoids costly fines or the loss of legal and commercial disputes for not finding a critical document when it is required. The inventory helps protect your operations and resources.",
      ] },
    { q: "How does Transarchivos guarantee that the document inventory complies with the legal regulations in force in Colombia (such as Law 594 of 2000)?",
      a: [
        "In Colombia, records management is governed by Law 594 of 2000 and the guidelines of the General Archive of the Nation (AGN). Transarchivos structures and identifies information under applicable archival standards.",
        "We classify records and identify their volume, condition and document type. This information feeds tools such as the Standard Records Inventory Form (FUID) and helps prepare for audits by oversight bodies or ISO certification bodies and for requests from supervisory authorities.",
      ] },
    { q: "What security and confidentiality protocols does Transarchivos implement when handling highly sensitive corporate information during the process?",
      a: [
        "Our staff sign contractual security and confidentiality clauses. Production controls limit handling and viewing of records to what is needed for the process.",
        "Records are separated and identified upon handover by the client so they can be classified later.",
      ] },
    { q: "Is the document inventory an essential requirement if my organisation's final goal is the full digitisation of its archives?",
      a: [
        "Definitely yes. Scanning a disorganised archive simply moves the physical chaos into the digital environment, which doubles costs and reduces efficiency. The document inventory is the fundamental pillar and the first mandatory step towards a successful digital transformation. By identifying, classifying and weeding the documents with Transarchivos, we define exactly which information is critical to be indexed and scanned intelligently. This optimises the scanning budget, ensuring your company invests only in the information that generates strategic value, and lets search engines find the files instantly in the company's future digital ecosystem.",
      ] },
  ],
  "programa-de-gestion-documental": [
    { q: "How does the Records Management Program (PGD) designed by Transarchivos improve administration across the company?",
      a: [
        "1. Makes better use of space.",
        "2. Improves information traceability.",
        "3. Identifies records for review and disposal.",
      ] },
    { q: "How does the Records Management Program (PGD) reduce operating costs over time?",
      a: [
        "The program helps control archive growth through clear policies for the safe and timely disposal of records whose legal retention period has ended.",
        "This saves money on supplies and physical storage. The program incorporates sustainability principles to optimise resource use and reduce the company’s carbon footprint by using paper more efficiently.",
      ] },
  ],
  "custodia-de-medios-magneticos": [
    { q: "If we already have cloud backups, what strategic and business continuity benefits does physical storage of technical media at Transarchivos offer?",
      a: [
        "Technical media storage supports information backup as part of the client’s business continuity plan.",
      ] },
    { q: "How does Transarchivos protect our technical media during transport and storage?",
      a: [
        "1. Scheduled collection of technical media.",
        "2. Transport in secure portable containers.",
        "3. Direct transport in Transarchivos vehicles.",
        "4. Storage in isolated rooms.",
        "5. Tracking of technical media entering and leaving storage.",
      ] },
    { q: "How does Transarchivos manage periodic rotation of technical media, and how is it scheduled?",
      a: [
        "Transarchivos adapts to your company’s requirements. The client schedules the rotation of its technical media.",
      ] },
  ],
  "custodia-de-archivos": [
    { q: "What is the real economic benefit of outsourcing the storage of our physical records to Transarchivos instead of keeping them at our own premises?",
      a: [
        "Keeping an inactive archive in commercial offices is one of the most inefficient hidden costs for a company. Transarchivos lets you free up valuable square metres of high-cost infrastructure for your core business (workstations, meeting rooms or sales areas).",
        "By outsourcing storage to us, you turn a fixed cost of rent and space administration into a variable, scalable cost: you only pay for the exact volume of boxes you have in storage. You also eliminate the expenses associated with dedicated archive staff, security systems and the upkeep of physical infrastructure.",
      ] },
    { q: "What security, infrastructure and risk prevention measures does Transarchivos provide for physical records?",
      a: [
        "Transarchivos protects your records with the following measures at its facilities:",
        "1. Fire prevention and control systems.",
        "2. 24/7 monitoring and security.",
      ] },
    { q: "How do you guarantee the fast location of a specific document when I need it, and under what service conditions is it delivered?",
      a: [
        "Each box and file received by Transarchivos is coded and tracked in our management software.",
        "You can request the physical record with delivery to your offices in our own vehicles or use the Rapid Retrieval Service to have the record scanned and sent securely in digital form.",
      ] },
    { q: "How does Transarchivos help us control the growth of the archive and manage the legal disposal of documents that have expired?",
      a: [
        "Once your archive has been inventoried, we can make decisions about retention and final disposition.",
      ] },
  ],
  "digitalizacion-de-documentos": [
    { q: "Do digitised documents have legal validity in Colombia?",
      a: [
        "Yes. Article 60 of the Colombian Commercial Code and Article 28 of Law 962 of 2005 allow business books and records to be kept on technical media that ensure exact reproduction. Other documents are subject to the applicable rules.",
      ] },
    { q: "How does document scanning optimise operational response times and access to information within the company?",
      a: [
        "By turning your physical documents into structured digital assets, we eliminate dead search time and the dependence on physical space. Transarchivos delivers the information organised by the key criteria your business needs (e.g. ID number, date, contract type, customer name). This lets your staff locate documents quickly through your records management system or the software provided.",
      ] },
    { q: "Should we scan 100% of the company's archives? How does Transarchivos help us optimise the budget for this project?",
      a: [
        "Transarchivos advises clients using archival tools that help determine what to digitise based on the appraisal of each record.",
      ] },
    { q: "How is the security of the documents guaranteed during the scanning process, and what alternatives do you offer so our daily operation is not interrupted?",
      a: [
        "1. We follow defined, controlled internal processes.",
        "2. We transfer records to the teams responsible for scanning.",
        "3. We schedule collection with the client.",
      ] },
  ],
  "destruccion-de-documentos": [
    { q: "How does Transarchivos ensure compliance in the records destruction process?",
      a: [
        "Through a destruction record that traces each document sent for final disposal and a written approval signed by the client’s legal representative or delegate.",
      ] },
    { q: "What legal support does Transarchivos provide to certify in future audits that a document was legitimately destroyed?",
      a: [
        "1. Formal record of lawful destruction.",
        "2. Inventory of the destroyed records.",
      ] },
    { q: "How does Transarchivos' destruction service align with our company's sustainability and circular-economy policies?",
      a: [
        "Once the records have been selected and destroyed, the material is recycled and turned into raw material. Transarchivos gives the client a letter confirming how the recycled material was used.",
      ] },
    { q: "What are the collection logistics for destruction, and what control do we have over the material before it leaves our sites?",
      a: [
        "Before destruction, an inventory of the records for final disposal and written approval from the client’s legal representative or delegate are required. Collection is then scheduled.",
      ] },
  ],
  "microfilmacion-de-archivos": [
    { q: "What is the strategic value and technical rationale for converting microfilm to digital formats?",
      a: [
        "Conversion makes the information easier to access and consult in digital environments.",
      ] },
    { q: "What support does Transarchivos provide for microfilm rolls converted to digital formats?",
      a: [
        "We assess the physical condition and state of preservation of the microfilm rolls or microfiche. We then adapt the process and apply the appropriate preservation method.",
      ] },
    { q: "How do digital microfilm files fit into daily operations and help avoid delays when retrieving records?",
      a: [
        "We agree on a conversion schedule with the client to minimise disruption and delays when accessing records.",
      ] },
    { q: "What transport protocol does Transarchivos follow when collecting microfilm rolls for processing?",
      a: [
        "The rolls are transported in secure portable containers designed for technical media.",
      ] },
  ],
  "servicio-inhouse": [
    { q: "How does Transarchivos protect information during the in-house service?",
      a: [
        "We apply confidentiality, information security and quality policies, with defined processes for control and traceability.",
      ] },
    { q: "What added value does Transarchivos' on-site staff bring compared with having an archive team hired directly by us?",
      a: [
        "1. Information security.",
        "2. Confidentiality.",
        "3. A contract with Transarchivos.",
        "4. Effective information handling.",
      ] },
    { q: "How does Transarchivos guarantee the continuity of the on-site service when staff are absent, and under what supervision schemes do you operate?",
      a: [
        "If assigned staff are absent, we provide backup staff and arrange a handover to keep operations running.",
        "1. Supervision arrangements.",
        "2. Project schedules.",
        "3. Daily progress reviews.",
      ] },
  ],
  "servicio-inmediato": [
    { q: "How does the Rapid Retrieval Service support an audit or legal request?",
      a: [
        "The client schedules the records it needs in advance. Transarchivos locates and retrieves them from storage and makes them available for the audit.",
      ] },
    { q: "What options does the Rapid Retrieval Service offer to speed up delivery of requested records?",
      a: [
        "We offer three Rapid Retrieval Service options:",
        "1. Scheduled 24-hour service: search, retrieval, delivery, receipt and return of the record or box within 24 hours.",
        "2. Standard service: search, retrieval, delivery, receipt and return of the record or box.",
        "3. Urgent service: search, retrieval, delivery, receipt and return of the record or box, plus the transport charge.",
      ] },
    { q: "How are Rapid Retrieval Service requests and deliveries scheduled?",
      a: [
        "Morning requests are scheduled for that afternoon, and afternoon requests for the following morning. Timing depends on the volume of records and the complexity of the service. Please schedule your records request in advance.",
      ] },
  ],
};
