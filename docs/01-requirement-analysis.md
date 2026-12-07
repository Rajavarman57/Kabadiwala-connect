# Software Requirements Specification (SRS)
## Kabadiwala Connect

---

## 0. Document Control

| Field | Value |
| :--- | :--- |
| **Document Title** | Software Requirements Specification (SRS) |
| **Project Name** | Kabadiwala Connect |
| **Version** | 1.0 |
| **Date** | 2026-12-07 |
| **Status** | Draft for review |
| **Authors** | 1. RAJAVARMAN R A (922524205128)<br>2. THIRUVASAGAM V (922524205173) |
| **Guide** | [GUIDE NAME] |

### Revision History

| Version | Date | Author | Description |
| :--- | :--- | :--- | :--- |
| 1.0 | 2026-12-07 | RAJAVARMAN R A, THIRUVASAGAM V | Initial complete draft of the Software Requirements Specification for academic review. |

---

## 1. Introduction

### 1.1 Purpose of This Document
This Software Requirements Specification (SRS) defines the functional, non-functional, data, and interface requirements for **Kabadiwala Connect**, a web-based academic prototype developed as a B.Tech IT (3rd year) project. The document establishes a single baseline of system behavior, constraints, and acceptance criteria for design, implementation, testing, and academic evaluation.

### 1.2 Scope of the System
Kabadiwala Connect is a web application prototype designed to digitize and formalize the dry recyclable collection workflow carried out by informal waste collectors (kabadiwalas) in Indian urban wards. The prototype retains the kabadiwala as the trusted household collector while introducing:
- A unique system-generated kabadiwala identifier.
- A transparent recycler price board with best-price discovery.
- Server-side rate lookup and digital transaction recording.
- A three-stage, tamper-evident chain-of-custody trail from household to recycler.
- Monthly earnings summaries for collectors.
- An administrative dashboard with ward-level coverage analytics.

The prototype operates exclusively on dry recyclables (newspaper, cardboard, PET plastic, HDPE plastic, metal, and glass) using seeded demonstration data. Native mobile applications, voice user interfaces, WhatsApp/IVR channels, UPI payment gateways, insurance workflows, IoT weighing scales, and live Extended Producer Responsibility (EPR) portal integrations are excluded from this release.

### 1.3 Intended Audience
- **Academic Evaluators / Examiners:** Assess problem framing, engineering rigor, traceability from objectives to tests, and viva readiness.
- **Developers (Students):** Use the specification as the authoritative blueprint for database schema design, API implementation, and user interface construction.
- **Testers / Reviewers:** Derive test cases, boundary checks, and acceptance criteria directly from the numbered requirements and use cases.

### 1.4 Definitions, Acronyms, and Abbreviations

| Term / Acronym | Definition |
| :--- | :--- |
| **API** | Application Programming Interface; structured HTTP endpoints for client-server communication. |
| **CPCB** | Central Pollution Control Board of India. |
| **DPDP** | Digital Personal Data Protection Act, 2023 (India). |
| **EPR** | Extended Producer Responsibility; regulatory obligation requiring producers to manage post-consumer plastic packaging waste. |
| **HDPE** | High-Density Polyethylene; a rigid recyclable plastic category (resin code 2). |
| **Kabadiwala** | An informal doorstep waste collector in India who purchases or collects dry recyclables from households. |
| **KYC** | Know Your Customer; identity verification process. |
| **MVP** | Minimum Viable Product. |
| **OTP** | One-Time Password. |
| **PCB** | Pollution Control Board (State-level SPCB or Central CPCB). |
| **PET** | Polyethylene Terephthalate; a common recyclable plastic used in bottles and containers (resin code 1). |
| **SRS** | Software Requirements Specification. |
| **SWM** | Solid Waste Management. |
| **ULB** | Urban Local Body (Municipal Corporation or Municipality). |
| **UPI** | Unified Payments Interface. |

### 1.5 References
1. Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India, *Solid Waste Management Rules, 2016* [VERIFY].
2. Ministry of Environment, Forest and Climate Change (MoEFCC), Government of India, *Plastic Waste Management Rules, 2016* and subsequent amendments concerning Extended Producer Responsibility (EPR) [VERIFY].
3. Government of India, *The Digital Personal Data Protection Act, 2023* [VERIFY].
4. IEEE Std 830-1998, *IEEE Recommended Practice for Software Requirements Specifications* (used as a structural reference) [VERIFY].

### 1.6 Overview of the Document
Sections 2 and 3 present the domain problem statement and SMART project objectives. Section 4 describes the overall product perspective, user classes, operating environment, and constraints. Section 5 provides a stakeholder analysis. Sections 6 through 11 specify detailed functional requirements, use cases, business rules, data models, non-functional requirements, and interfaces. Sections 12 through 19 define project scope, the 21-day release plan, traceability matrix, acceptance criteria, risks, open questions, glossary, and formal sign-off.

---

## 2. Problem Statement

Informal waste collectors in India, known as kabadiwalas, perform the majority of household dry recyclable collection [VERIFY]—recovering newspaper, cardboard, PET and HDPE plastic, metal, and glass—yet operate entirely outside formal digital, financial, and regulatory systems. Because pricing is opaque and controlled by downstream middlemen [VERIFY], collectors face economic exploitation, lack verifiable income records, and remain excluded from municipal recognition, welfare schemes, and Extended Producer Responsibility (EPR) compliance chains under the Plastic Waste Management Rules [VERIFY]. Simultaneously, recyclers receive irregular or contaminated material batches, and the diverted tonnage reported to regulatory bodies lacks verifiable household-to-recycler traceability [VERIFY].

Specific underlying problems addressed by this project are:
1. **Economic Exploitation:** Kabadiwalas lack visibility into prevailing recycler buying rates and lose income to opaque middleman margins [VERIFY].
2. **Social and Institutional Exclusion:** Without a recognized occupational identity or recorded work history, collectors are excluded from formal municipal programs and social welfare schemes [VERIFY].
3. **Compliance and Traceability Gaps:** Regulators and EPR-obligated producers cannot verify whether reported recycled tonnage originated from genuine post-consumer household collection [VERIFY].
4. **Data Opacity and Inaccuracy:** Informal paper receipts or verbal agreements leave no auditable record of material weights, categories, or ward-level diversion metrics [VERIFY].
5. **Digital Exclusion:** Existing waste-tech platforms target affluent consumers or large aggregators, offering interfaces unsuited to low-literacy collectors operating basic Android browsers [VERIFY].

---

## 3. Project Objectives

The following six SMART objectives govern the 3-week Kabadiwala Connect prototype:

| Objective ID | Objective Statement |
| :--- | :--- |
| **OBJ-01** | **Transparent Pricing:** Deliver a live web-based price board by Day 9 that displays current recycler buying rates per kilogram for all 6 dry recyclable categories and automatically highlights the highest rate for each material. |
| **OBJ-02** | **Verifiable Transaction Records:** Implement server-side rate lookup and payout calculation for 100% of recorded pickups by Day 12, enforcing weight bounds (> 0 kg and <= 500 kg) and storing immutable digital records with monthly earnings summaries. |
| **OBJ-03** | **Kabadiwala Identity:** Enable Admin registration of kabadiwalas with unique system-generated IDs and unique phone numbers by Day 7, without storing real Aadhaar numbers, achieving role-restricted access across all endpoints. |
| **OBJ-04** | **Traceability for Compliance:** Implement a 3-stage chain-of-custody log (`COLLECTED_FROM_HOUSEHOLD`, `HANDED_TO_HUB`, `DELIVERED_TO_RECYCLER`) backed by a cryptographic hash chain by Day 14 that detects 100% of simulated record tampering during verification. |
| **OBJ-05** | **Accessibility for Low-Literacy Users:** Design mobile-friendly pickup and price-board views with large tap targets (>= 44 px), plain language labels, and a maximum of 3 core input steps per pickup by Day 12. |
| **OBJ-06** | **Municipal Analytics:** Provide an Admin dashboard by Day 16 displaying summary KPIs, material mix, custody status counts, monthly trends, and ward-level coverage analytics across seeded demonstration wards. |

---

## 4. Overall Description

### 4.1 Product Perspective
Kabadiwala Connect functions as a standalone web prototype bridging informal doorstep collection and formal recycling compliance. Rather than replacing kabadiwalas with corporate fleets, it augments their existing household relationships with lightweight digital recordkeeping.

| Existing System / Mechanism | What It Does | Its Gap | How Kabadiwala Connect Addresses That Gap |
| :--- | :--- | :--- | :--- |
| **Municipal Door-to-Door Collection** | ULB vehicles collect mixed or segregated household waste under municipal contracts [VERIFY]. | Focuses on general waste disposal rather than incentivized dry recyclable recovery; rarely integrates informal kabadiwalas [VERIFY]. | Assigns unique IDs to kabadiwalas and aggregates ward-level diversion metrics visible to municipal admins. |
| **Private B2C Recycling Apps** | Commercial apps schedule doorstep pickups directly from urban households using company-hired riders [VERIFY]. | Disintermediates traditional kabadiwalas and targets only high-income neighborhoods [VERIFY]. | Keeps the neighborhood kabadiwala as the primary collector while giving them price transparency and digital records. |
| **Waste-Picker Cooperatives** | Organized collectives negotiate bulk rates and advocate for worker rights [VERIFY]. | Often rely on manual registers and lack standardized digital chain-of-custody verification for external buyers [VERIFY]. | Provides digital transaction logs, monthly earnings tracking, and hash-chained custody proofs. |
| **EPR Portals** | Centralized regulatory portals where producers and recyclers submit annual plastic waste recycling certificates [VERIFY]. | Relies on self-reported aggregator summaries without verifiable household-to-recycler audit trails [VERIFY]. | Generates a tamper-evident 3-stage custody trail linking household pickups to final recycler delivery. |
| **Government Welfare Schemes** | Social security, health, and livelihood programs for unorganized workers [VERIFY]. | Informal collectors lack documented identity or earnings history to prove eligibility [VERIFY]. | Produces a unique kabadiwala ID and exportable/viewable monthly earnings history (demo scope). |

### 4.2 Product Functions
System capabilities are grouped into eight modules corresponding to the build plan:
- **M1 (Requirement Analysis and Planning):** Formal SRS documentation, module plan, and traceability baseline.
- **M2 (Authentication and Role-Based Access):** Secure login, logout, HTTP-only session cookies, bcrypt/scrypt password hashing, login rate limiting, and endpoint-level role enforcement.
- **M3 (Registration and Master Data):** Admin management of kabadiwalas, households, recyclers, and the six supported dry recyclable materials, enforcing unique kabadiwala phone numbers and excluding real Aadhaar data.
- **M4 (Price Board and Best-Price Discovery):** Recycler rate entry per material, shared market price board, and automated best-price highlighting.
- **M5 (Transactions and Earnings):** Pickup recording by kabadiwalas, server-side rate lookup, payout calculation, weight boundary validation, and monthly earnings summaries.
- **M6 (Chain of Custody and Verification):** Three-stage sequential custody logging, SHA-256 hash chaining, verification endpoint, and tamper detection alerts.
- **M7 (Admin Dashboard and Coverage Analytics):** Summary KPI cards, monthly collection trends, material mix breakdown, custody status counts, and ward-level coverage tables.
- **M8 (Testing, Security, and Documentation):** Automated test suite, privacy controls, README setup guide, and 5-minute viva demonstration readiness.

### 4.3 User Classes and Characteristics

| User Class | Typical User | Technical Skill | Primary Device | Literacy Considerations | Primary Goals |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Admin** | ULB coordinator, project evaluator, or student operator. | Moderate to high; comfortable with web dashboards and tables. | Desktop or laptop web browser. | Standard English proficiency. | Register actors, monitor ward coverage, verify custody chains, and inspect analytics. |
| **Kabadiwala** | Informal neighborhood waste collector. | Low to basic; familiar with basic smartphone touch actions. | Entry-level Android smartphone browser. | Low formal literacy; requires short labels, clear numbers, icons/badges, and minimal form fields. | Check best material prices, record pickups quickly, and view monthly earnings. |
| **Household** | Urban resident selling dry recyclables. | Basic to moderate; familiar with mobile web browsing. | Android smartphone or desktop browser. | Moderate literacy; prefers clear rate tables. | View transparent prevailing recyclable rates before selling to a collector. |
| **Recycler** | Authorized recycling facility operator or aggregator. | Moderate; accustomed to inventory and rate sheets. | Desktop or tablet web browser. | Functional English and numeric literacy. | Publish competitive material buying rates, confirm incoming deliveries, and verify batch provenance. |

### 4.4 Operating Environment
- **Client Environment:** Modern web browsers on Android smartphones (Chrome for Android) and desktop operating systems (Chrome, Edge, or Firefox on Windows, macOS, or Linux).
- **Server Environment:** Node.js 22.5 or later running an Express HTTP application server on localhost or a free-tier hosting environment.
- **Database Environment:** Embedded SQLite relational database accessed via Node.js built-in `node:sqlite` (`DatabaseSync`), stored locally as a single file with zero external database server installation.

### 4.5 Design and Implementation Constraints
1. **Timeline:** Complete design, implementation, testing, and documentation must fit within a strict 3-week (21-day) academic build cycle.
2. **Team Size:** Two B.Tech IT students acting as analysts, developers, and testers.
3. **Cost Constraint:** Only free-tier, open-source tools and local runtimes may be used; paid cloud APIs or commercial licenses are prohibited.
4. **Data Privacy Constraint:** No real personal identifiable information (PII), real phone numbers, or real Aadhaar numbers may be stored; all evaluation runs must use synthetic seeded data.
5. **DPDP Alignment:** Data collection must follow data minimization and purpose limitation principles aligned with the DPDP Act, 2023 [VERIFY].

### 4.6 Assumptions and Dependencies
- Active internet or local network connectivity is available on the user's device when submitting a pickup or checking the price board.
- Kabadiwalas have access to a smartphone equipped with a modern web browser.
- All demonstration and testing scenarios rely on seeded synthetic records representing a sample municipal ward.
- System clocks on the Node.js host machine remain accurate enough to generate chronological ISO-8601 timestamps for custody logs.
- No external SMS/OTP gateway is available; authentication relies on seeded or admin-created username/password credentials.

---

## 5. Stakeholder Analysis

| Stakeholder | Interest | Influence | How the System Serves Them |
| :--- | :--- | :--- | :--- |
| **Kabadiwala** | Fair material pricing, recognition of work, and simple recordkeeping. | Medium | Provides a unique ID, live best-price discovery, and an automatic monthly earnings log. |
| **Household** | Fair compensation for dry waste and trustworthy doorstep service. | Low | Offers transparent reference rates on the public/authenticated price board. |
| **Recycler** | Consistent supply of sorted dry recyclables with verifiable provenance. | High | Allows direct rate publishing and provides a verified 3-stage custody record for incoming batches. |
| **Aggregator / Hub Operator** | Accurate tracking of material handoffs between collectors and recyclers. | Medium | Records the intermediate `HANDED_TO_HUB` custody stage with timestamp and actor attribution. |
| **Municipal Corporation (ULB)** | Increasing dry waste diversion, ward coverage visibility, and informal sector inclusion. | High | Delivers ward-level coverage analytics, material mix charts, and registered collector counts on the Admin dashboard. |
| **State Pollution Control Board (SPCB/PCB)** | Auditability of plastic and dry waste recycling claims under SWM/PWM rules. | High | Demonstrates a tamper-evident hash chain proving material movement from household to recycler. |
| **EPR-Obligated Producer** | Verifiable proof of post-consumer plastic packaging recovery. | Medium | Provides structured, verifiable transaction and custody records suitable for future EPR compliance reporting. |
| **Project Guide** | Requirement completeness, 3-week feasibility, and academic rigor. | High | Provides an IEEE-aligned SRS, 21-day module plan, and full traceability from objectives to tests. |
| **Academic Evaluators** | Clear requirements, sound engineering, working prototype, and thorough testing. | High | Supplies an IEEE-aligned SRS, traceable requirements, automated tests, and a reproducible 5-minute demo. |

---

## 6. Functional Requirements

### Module M1: Requirement Analysis and Planning

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M1-01** | The project team shall produce a formal Software Requirements Specification document covering functional, non-functional, data, and interface requirements. | Student / Analyst | Must | OBJ-01, OBJ-02, OBJ-03, OBJ-04, OBJ-05, OBJ-06 |
| **FR-M1-02** | The project team shall define a 21-day module-wise release plan with measurable exit criteria and a complete requirements traceability matrix. | Student / Analyst | Must | OBJ-01, OBJ-06 |
| **FR-M1-03** | The project team shall document domain assumptions, regulatory references, and open questions requiring confirmation prior to build execution. | Student / Analyst | Should | OBJ-04 |

### Module M2: Authentication and Role-Based Access

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M2-01** | The system shall authenticate users via username and password on a login page before granting access to protected application routes. | All Users | Must | OBJ-03 |
| **FR-M2-02** | The system shall store all user passwords using a strong one-way cryptographic hashing algorithm rather than plaintext. | System | Must | OBJ-03 |
| **FR-M2-03** | The system shall issue authenticated session cookies configured with `httpOnly` and `sameSite` attributes and provide a logout action that destroys the active session. | All Users | Must | OBJ-03 |
| **FR-M2-04** | The system shall enforce role-based access control on every API endpoint so that Admin, Kabadiwala, and Recycler roles execute only authorized operations. | System | Must | OBJ-02, OBJ-03 |
| **FR-M2-05** | The system shall enforce rate limiting on the login endpoint to block excessive consecutive failed authentication attempts. | System | Should | OBJ-03 |

### Module M3: Registration and Master Data

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M3-01** | The system shall allow an Admin to register a kabadiwala with a full name, unique phone number, assigned ward, and system-generated unique kabadiwala ID. | Admin | Must | OBJ-03 |
| **FR-M3-02** | The system shall allow an Admin to register a household with a name, ward, address summary, and contact phone number without collecting or storing real Aadhaar numbers. | Admin | Must | OBJ-03 |
| **FR-M3-03** | The system shall allow an Admin to register a recycler facility with facility name, ward/zone, contact details, and active status. | Admin | Must | OBJ-01, OBJ-04 |
| **FR-M3-04** | The system shall maintain a master list of supported dry recyclable materials (newspaper, cardboard, PET plastic, HDPE plastic, metal, and glass) measured in kilograms. | Admin | Must | OBJ-01, OBJ-02 |
| **FR-M3-05** | The system shall reject kabadiwala registration with a validation error if the provided phone number already exists for another kabadiwala. | System | Must | OBJ-03 |

### Module M4: Price Board and Best-Price Discovery

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M4-01** | The system shall allow an authenticated Recycler to create or update buying rates in INR per kilogram for each supported dry recyclable material. | Recycler | Must | OBJ-01 |
| **FR-M4-02** | The system shall display a market price board listing current recycler rates per material to authenticated kabadiwalas, households, and admins. | Kabadiwala, Household, Admin | Must | OBJ-01, OBJ-05 |
| **FR-M4-03** | The system shall automatically compute and visually flag the highest available buying rate (best price) for each material category on the price board. | System | Must | OBJ-01, OBJ-05 |

### Module M5: Transactions and Earnings

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M5-01** | The system shall allow an authenticated Kabadiwala to record a pickup transaction by selecting a registered household, material category, and weight in kilograms. | Kabadiwala | Must | OBJ-02, OBJ-05 |
| **FR-M5-02** | The system shall retrieve the highest active recycler buying rate (best price) on the Price Board for the selected material on the server and calculate the total transaction amount (`weight_kg * rate_per_kg`), ignoring any client-submitted rate or total. | System | Must | OBJ-01, OBJ-02 |
| **FR-M5-03** | The system shall validate that the submitted pickup weight is strictly greater than 0 kg and at most 500 kg before persisting a transaction. | System | Must | OBJ-02 |
| **FR-M5-04** | The system shall provide an earnings summary displaying a kabadiwala's transaction count, total collected weight, and total earnings grouped by calendar month. | Kabadiwala, Admin | Must | OBJ-02, OBJ-03 |
| **FR-M5-05** | The system shall render a streamlined pickup form requiring at most three core user inputs (household, material, weight) with large tap targets for mobile browser usability. | Kabadiwala | Should | OBJ-05 |

### Module M6: Chain of Custody and Verification

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M6-01** | The system shall track every transaction across three sequential custody stages: `COLLECTED_FROM_HOUSEHOLD`, `HANDED_TO_HUB`, and `DELIVERED_TO_RECYCLER`. | System | Must | OBJ-04 |
| **FR-M6-02** | The system shall enforce strict stage progression so that a transaction cannot skip an intermediate stage or revert to an earlier stage. | System | Must | OBJ-04 |
| **FR-M6-03** | The system shall generate and store a cryptographic hash for each custody log entry computed over the stage payload and the preceding entry's hash. | System | Must | OBJ-04 |
| **FR-M6-04** | The system shall provide a custody verification endpoint and UI view that recomputes the entire hash chain for a transaction and reports valid or tampered status. | Admin, Recycler, System | Must | OBJ-04 |

### Module M7: Admin Dashboard and Coverage Analytics

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M7-01** | The system shall display summary KPI cards on the Admin dashboard showing total registered kabadiwalas, total transactions, total diverted weight (kg), and total transaction value (INR). | Admin | Must | OBJ-06 |
| **FR-M7-02** | The system shall display monthly collection weight and transaction count trends on the Admin dashboard. | Admin | Should | OBJ-06 |
| **FR-M7-03** | The system shall display material mix totals (weight per material category) and transaction counts grouped by current custody status. | Admin | Must | OBJ-06 |
| **FR-M7-04** | The system shall display ward-level coverage analytics showing active kabadiwala counts and total diverted tonnage per municipal ward. | Admin | Must | OBJ-06 |

### Module M8: Testing, Security, and Documentation

| ID | Requirement Description | Actor | Priority | Linked Objective |
| :--- | :--- | :--- | :--- | :--- |
| **FR-M8-01** | The system shall include an automated test suite verifying authentication, role enforcement, server-side rate calculation, weight limits, custody stage order, and tamper detection. | Developer / Tester | Must | OBJ-02, OBJ-04 |
| **FR-M8-02** | The system shall restrict household contact details to the Admin role and operate exclusively on synthetic seeded data with no real personal data. | System | Must | OBJ-03 |
| **FR-M8-03** | The project repository shall provide a README containing setup instructions from a fresh clone, seeded demo credentials, and a 5-minute viva demonstration script. | Student / Developer | Must | OBJ-01, OBJ-06 |

---

## 7. Use Cases

### UC-01: User Login
- **Primary Actor:** Any registered user (Admin, Kabadiwala, Recycler, or Household viewer).
- **Preconditions:** User account exists in the `User` table with an active status and hashed password.
- **Postconditions:** User receives an `httpOnly` session cookie and is redirected to their role-specific landing page.
- **Main Success Scenario:**
  1. User navigates to the login page.
  2. User enters their username and password and submits the form.
  3. System checks login rate limits for the client/username.
  4. System verifies the password against the stored cryptographic hash.
  5. System creates an authenticated session, sets the session cookie, and redirects the user to their role workspace.
- **Alternative Flows:**
  - *A1 (Invalid Credentials):* If the username does not exist or the password fails verification, the system returns HTTP 401 with a generic error message without revealing which field was incorrect.
  - *A2 (Rate Limit Exceeded):* If repeated failed attempts exceed the configured threshold, the system returns HTTP 429 and temporarily blocks further login attempts.

### UC-02: Kabadiwala Registration by Admin
- **Primary Actor:** Admin.
- **Preconditions:** Admin is authenticated; target ward identifier is known.
- **Postconditions:** A new `Kabadiwala` record with a unique system-generated ID (e.g., `KBD-001`) and linked user account is persisted.
- **Main Success Scenario:**
  1. Admin opens the Kabadiwala Management page.
  2. Admin enters the collector's name, synthetic phone number, and assigned ward.
  3. Admin submits the registration form.
  4. System validates that the phone number is unique across all kabadiwalas.
  5. System generates a unique kabadiwala ID, saves the record, and displays confirmation.
- **Alternative Flows:**
  - *A1 (Duplicate Phone Number):* If the phone number already exists in the `Kabadiwala` table, the system rejects the submission with HTTP 409 and prompts the Admin to enter a unique number.
  - *A2 (Invalid Input):* If required fields are missing or malformed, the system rejects the submission with HTTP 400.
  - *A3 (Unauthorized Access):* If the caller is unauthenticated, the system returns HTTP 401; if the caller does not hold the Admin role, the system returns HTTP 403.

### UC-03: Recycler Price Update
- **Primary Actor:** Recycler.
- **Preconditions:** Recycler is authenticated and associated with an active facility; supported materials exist in master data.
- **Postconditions:** Updated rate per kilogram is saved in `PriceBoard`, and best-price flags are recalculated on read.
- **Main Success Scenario:**
  1. Recycler navigates to the Price Board Management page.
  2. Recycler selects a material category (e.g., PET Plastic) and enters a new rate in INR/kg.
  3. Recycler submits the update.
  4. System validates that the rate is a positive numeric value.
  5. System saves the updated rate with a timestamp and refreshes the market price board.
- **Alternative Flows:**
  - *A1 (Invalid Rate):* If the rate is zero, negative, or non-numeric, the system rejects the update and displays a validation message.

### UC-04: Kabadiwala Records Pickup
- **Primary Actor:** Kabadiwala.
- **Preconditions:** Kabadiwala is authenticated; at least one household and one material rate exist.
- **Postconditions:** A new `Transaction` record is created with server-computed payout and an initial `CustodyLog` entry at stage `COLLECTED_FROM_HOUSEHOLD`.
- **Main Success Scenario:**
  1. Kabadiwala opens the Record Pickup page on a mobile browser.
  2. Kabadiwala selects the household and material category, then enters the weight in kilograms.
  3. Kabadiwala submits the pickup form.
  4. System validates weight (`0 < weight <= 500`), looks up the highest active recycler buying rate (best price) on the Price Board for the selected material on the server, and computes the total amount.
  5. System writes both the `Transaction` and the initial `CustodyLog` entry (with genesis hash) inside a database transaction.
- **Alternative Flows:**
  - *A1 (Invalid Weight):* If weight is `<= 0` or `> 500`, the system rejects the request with HTTP 400 and prompts for a valid weight.
  - *A2 (Missing Rate):* If no active rate exists for the selected material, the system blocks submission and informs the user.

### UC-05: Hand-to-Hub Custody Transfer
- **Primary Actor:** Kabadiwala or Admin (acting on behalf of hub intake).
- **Preconditions:** Transaction exists and its latest custody stage is `COLLECTED_FROM_HOUSEHOLD`.
- **Postconditions:** A new `CustodyLog` entry for `HANDED_TO_HUB` is appended with a hash chained to the first stage.
- **Main Success Scenario:**
  1. Actor opens the transaction custody view and selects "Mark Handed to Hub".
  2. System verifies the current stage is `COLLECTED_FROM_HOUSEHOLD`.
  3. System computes the new SHA-256 hash using the previous log's hash, transaction ID, stage name, actor ID, and timestamp.
  4. System appends the `HANDED_TO_HUB` log entry and updates the transaction `current_stage` to `HANDED_TO_HUB`.
- **Alternative Flows:**
  - *A1 (Out-of-Order Stage):* If the transaction is already at `HANDED_TO_HUB` or `DELIVERED_TO_RECYCLER`, the system rejects the transition with HTTP 409.
  - *A2 (Unauthorized Access):* If the caller is unauthenticated, the system returns HTTP 401; if the caller is not an authorized Kabadiwala or Admin, the system returns HTTP 403.

### UC-06: Recycler Confirms Delivery
- **Primary Actor:** Recycler.
- **Preconditions:** Recycler is authenticated; transaction exists and its current custody stage is `HANDED_TO_HUB`.
- **Postconditions:** A final `CustodyLog` entry for `DELIVERED_TO_RECYCLER` is appended, completing the custody chain.
- **Main Success Scenario:**
  1. Recycler opens the incoming batches / custody view.
  2. Recycler selects a transaction at stage `HANDED_TO_HUB` and clicks "Confirm Delivery".
  3. System validates that the prior stage is `HANDED_TO_HUB`.
  4. System computes the chained hash, appends `DELIVERED_TO_RECYCLER`, and updates the transaction `current_stage` to `DELIVERED_TO_RECYCLER`.
- **Alternative Flows:**
  - *A1 (Skipped Stage):* If a recycler attempts to mark a `COLLECTED_FROM_HOUSEHOLD` transaction as `DELIVERED_TO_RECYCLER` directly, the system blocks the action and reports that hub handoff is required first.

### UC-07: Custody Verification
- **Primary Actor:** Admin or Recycler.
- **Preconditions:** Transaction exists with at least one `CustodyLog` entry.
- **Postconditions:** System returns a verification report indicating chain integrity (`VALID` or `TAMPERED`).
- **Main Success Scenario:**
  1. Actor opens the Custody View for a specific transaction and triggers verification.
  2. System retrieves all `CustodyLog` entries for the transaction ordered by stage sequence.
  3. System recomputes the expected SHA-256 hash for each entry starting from the initial record.
  4. System compares each recomputed hash against the stored hash and `previous_hash` pointer.
  5. System displays `VALID` with the full timestamped audit trail.
- **Alternative Flows:**
  - *A1 (Tampering Detected):* If any stored weight, stage, actor, or hash has been altered directly in the database, the recomputed hash mismatches and the system displays a `TAMPERED` warning highlighting the broken link.

### UC-08: Admin Views Dashboard
- **Primary Actor:** Admin.
- **Preconditions:** Admin is authenticated; seeded or recorded transactions exist in SQLite.
- **Postconditions:** Dashboard displays current aggregated metrics without modifying stored data.
- **Main Success Scenario:**
  1. Admin navigates to the Admin Dashboard.
  2. System queries SQLite for KPI totals, monthly trends, material mix, custody status counts, and ward-level coverage.
  3. System renders summary cards, trend views, and ward coverage tables.
- **Alternative Flows:**
  - *A1 (Empty Dataset):* If no transactions exist for a selected ward or month, the system renders zero values and an empty-state message rather than crashing.

---

## 8. Business Rules

| Rule ID | Business Rule Statement |
| :--- | :--- |
| **BR-01** | **Server-Side Rate Authority:** The server shall always determine the applicable material rate—specifically the highest active recycler buying rate (best price) on the Price Board for the selected material—and compute the transaction total; any rate or total sent by the client must be ignored. |
| **BR-02** | **Pickup Weight Bounds:** Every recorded pickup weight must be strictly greater than `0` kg and less than or equal to `500` kg. |
| **BR-03** | **Strict Custody Order & Statuses:** A transaction must progress strictly through `COLLECTED_FROM_HOUSEHOLD` → `HANDED_TO_HUB` → `DELIVERED_TO_RECYCLER` without skipping or reversing stages, and these three stage names are the sole valid transaction statuses (`current_stage`). |
| **BR-04** | **Unique Kabadiwala Phone:** Each registered kabadiwala must have a unique phone number across the `Kabadiwala` table. |
| **BR-05** | **Unique System Identity:** Every registered kabadiwala shall receive a unique, immutable system-generated identifier (e.g., `KBD-XXX`). |
| **BR-06** | **Household Privacy Restriction:** Household contact phone numbers and detailed address fields shall be visible only to the Admin role and hidden from other users. |
| **BR-07** | **No Real Government IDs:** The system shall never collect, store, or process real Aadhaar numbers or official government KYC documents. |
| **BR-08** | **Best-Price Flagging:** For each material on the Price Board, the highest active recycler buying rate (best price) shall be flagged as the best price and used by the server when calculating pickup payouts; ties may highlight all matching top-rate recyclers. |
| **BR-09** | **Atomic Transaction Creation:** Creating a pickup transaction and its initial `COLLECTED_FROM_HOUSEHOLD` custody log must succeed or fail together as a single atomic database operation. |
| **BR-10** | **Immutable Custody Chain:** Existing `CustodyLog` rows shall never be updated or deleted through normal application workflows; verification must fail if any row is altered out-of-band. |

---

## 9. Data Requirements

### 9.1 Data Entities

| Entity | Description | Key Attributes |
| :--- | :--- | :--- |
| **User** | System authentication account mapped to an application role. | `id`, `username`, `password_hash`, `role` (`admin`, `kabadiwala`, `recycler`, `household`), `linked_entity_id`, `created_at` |
| **Kabadiwala** | Registered informal dry-waste collector. | `id`, `kabadiwala_code` (unique), `name`, `phone` (unique), `ward`, `status`, `created_at` |
| **Household** | Registered residential waste generator. | `id`, `name`, `ward`, `address_summary`, `phone`, `consent_flag`, `created_at` |
| **Recycler** | Registered recycling facility or buyer. | `id`, `facility_name`, `ward_zone`, `contact_name`, `contact_phone`, `status`, `created_at` |
| **Material** | Master reference for supported dry recyclables. | `id`, `code`, `name` (Newspaper, Cardboard, PET, HDPE, Metal, Glass), `unit` (`kg`) |
| **PriceBoard** | Current buying rate offered by a recycler for a specific material. | `id`, `recycler_id` (FK), `material_id` (FK), `rate_per_kg`, `updated_at` |
| **Transaction** | Digital record of a household recyclable pickup. | `id`, `kabadiwala_id` (FK), `household_id` (FK), `material_id` (FK), `recycler_id` (FK, optional/assigned), `weight_kg`, `applied_rate_per_kg`, `total_amount`, `current_stage`, `created_at` |
| **CustodyLog** | Append-only, hash-chained audit record for each custody stage. | `id`, `transaction_id` (FK), `stage`, `actor_user_id` (FK), `previous_hash`, `entry_hash`, `recorded_at` |

### 9.2 Data Retention and Deletion Principles
In alignment with the **Digital Personal Data Protection (DPDP) Act, 2023** [VERIFY]:
- **Data Minimization:** Only fields strictly necessary for waste collection, pricing, and ward analytics are stored; government IDs such as Aadhaar are excluded.
- **Purpose Limitation:** Synthetic household and collector records are used solely for prototype demonstration and evaluation.
- **Retention and Erasure:** Operational transaction and custody records are retained for auditability during the evaluation window; upon formal request or end of academic evaluation, personal identifiers can be anonymized or purged while preserving aggregated ward-level tonnage statistics [VERIFY].

### 9.3 Data Classification

| Classification | Definition | Example Fields |
| :--- | :--- | :--- |
| **Personal Data** | Information that identifies an individual in a real deployment. | `Kabadiwala.name`, `Kabadiwala.phone`, `Household.name`, `Household.phone`, `Household.address_summary`, `User.username` |
| **Sensitive / Security Data** | Credentials and cryptographic values protecting access and integrity. | `User.password_hash`, session cookie tokens, `CustodyLog.entry_hash` |
| **Operational / Analytical Data** | Non-personal master data, rates, weights, and aggregated metrics. | `Material.name`, `PriceBoard.rate_per_kg`, `Transaction.weight_kg`, `Transaction.total_amount`, `Transaction.current_stage`, ward identifiers |

---

## 10. Non-Functional Requirements

| ID | Category | Requirement Description |
| :--- | :--- | :--- |
| **NFR-01** | **Performance** | Typical web pages and API endpoints shall respond within 2 seconds on a local network under seeded demonstration data (up to 1,000 transactions). |
| **NFR-02** | **Security** | All user passwords shall be hashed using `bcryptjs` with per-user salts. |
| **NFR-03** | **Security** | Session cookies shall be configured with `httpOnly: true` and `sameSite: 'lax'` flags to mitigate XSS and CSRF risks. |
| **NFR-04** | **Security** | All SQLite database queries shall use parameterized statements to prevent SQL injection, and all user-supplied output shall be escaped before rendering. |
| **NFR-05** | **Security** | Every protected API route shall enforce authentication and role authorization on the server regardless of client-side UI visibility. |
| **NFR-06** | **Privacy** | The system shall collect only minimal fields, include a consent placeholder flag on registration, and restrict household contact details to Admins. |
| **NFR-07** | **Usability & Accessibility** | Mobile-facing views for kabadiwalas shall use tap targets of at least 44×44 px, readable font sizes (>= 16 px body text), plain English labels, and at most 3 core inputs for pickup entry. |
| **NFR-08** | **Reliability & Integrity** | Pickup creation and initial custody logging shall execute within an atomic SQLite transaction so partial writes cannot occur. |
| **NFR-09** | **Reliability & Integrity** | The custody verification logic shall deterministically detect any modification to transaction weights, stages, or log entries via SHA-256 hash-chain validation. |
| **NFR-10** | **Maintainability** | Source code shall be organized into modular route, service, and database layers with concise function docstrings/comments and an automated test suite. |
| **NFR-11** | **Portability** | The application shall run cleanly on Windows, macOS, and Linux using Node.js LTS without platform-specific native build dependencies where avoidable. |
| **NFR-12** | **Auditability** | Every custody state transition shall record an immutable UTC/ISO-8601 timestamp and the authenticated `actor_user_id`. |

---

## 11. Interface Requirements

### 11.1 User Interface
The web application shall provide the following role-oriented pages:
- **Login Page (`/login`):** Allows any user to authenticate with username and password and displays validation or rate-limit feedback.
- **Admin Management Page (`/admin`):** Enables Admins to register kabadiwalas, households, and recyclers, and view master data lists.
- **Admin Dashboard (`/dashboard`):** Displays KPI summary cards, monthly trends, material mix breakdown, custody status counts, and ward coverage analytics.
- **Kabadiwala Workspace (`/kabadiwala`):** Provides a simplified mobile-friendly pickup entry form, access to the price board, and monthly earnings summary.
- **Recycler Workspace (`/recycler`):** Enables Recyclers to publish or update material buying rates, inspect incoming batches at `HANDED_TO_HUB`, and confirm final delivery (`DELIVERED_TO_RECYCLER`).
- **Price Board View (`/prices`):** Displays current recycler rates per material with best prices highlighted; allows Recyclers to update their rates.
- **Custody & Verification View (`/custody`):** Displays transaction custody stages, allows authorized stage transitions (`HANDED_TO_HUB`, `DELIVERED_TO_RECYCLER`), and triggers hash-chain verification.

### 11.2 API Interface
The Node.js backend shall expose RESTful JSON endpoints grouped by resource:
- **Auth (`/api/auth`):** Handles user login, logout, and current session inspection.
- **Kabadiwalas (`/api/kabadiwalas`):** Supports listing and Admin registration of collectors with unique phone validation.
- **Households (`/api/households`):** Supports Admin registration and role-filtered listing (masking contact details for non-admins).
- **Recyclers (`/api/recyclers`):** Supports listing and Admin registration of recycling facilities.
- **Materials (`/api/materials`):** Provides the master list of supported dry recyclable categories.
- **Price Board (`/api/prices`):** Serves current rates with best-price flags and accepts Recycler rate updates.
- **Transactions (`/api/transactions`):** Handles pickup creation (server-side pricing), listing, and monthly earnings aggregation.
- **Custody (`/api/custody`):** Manages stage advancement (`HANDED_TO_HUB`, `DELIVERED_TO_RECYCLER`) and hash-chain verification.
- **Dashboard (`/api/dashboard`):** Aggregates KPI summaries, monthly trends, material mix, status counts, and ward coverage metrics.

### 11.3 Hardware and External Interfaces
No external hardware or third-party API integrations are required for this prototype. Bluetooth/IoT digital weighing scales, SMS/OTP gateways, UPI payment APIs, Aadhaar e-KYC APIs, and government CPCB/EPR portals are explicitly deferred to future scope.

---

## 12. Scope

### 12.1 In Scope (Current Release)
- Web application accessible via desktop and Android mobile browsers.
- Role-based authentication and session management (Admin, Kabadiwala, Recycler, Household).
- Master data registration for kabadiwalas, households, recyclers, and 6 dry recyclable materials.
- Live market price board with best-price discovery.
- Pickup transaction recording with server-side pricing and weight validation (0 < weight <= 500 kg).
- Monthly earnings summary for kabadiwalas.
- Three-stage chain of custody with SHA-256 hash chaining and tamper detection.
- Admin analytics dashboard with ward-level coverage metrics.
- Automated test suite, privacy controls, and seeded demonstration dataset.

### 12.2 Out of Scope (Future Scope)
- Native Android or iOS mobile applications.
- Voice-based user interface or regional language speech recognition.
- WhatsApp bot or Interactive Voice Response (IVR) workflows.
- Live UPI or digital wallet payment processing.
- Micro-insurance or formal government welfare scheme enrollment APIs.
- IoT or Bluetooth-enabled digital weighing scale integration.
- Live API integration with CPCB/SPCB EPR portals.
- Real Aadhaar verification or government e-KYC integration.
- Multi-city deployment or wet/hazardous waste tracking.

---

## 13. Release and Prioritization Plan

The prototype follows a 21-day two-student build schedule mapped across the eight modules:

| Module | Build Days | Primary Deliverable | Exit Criterion |
| :--- | :--- | :--- | :--- |
| **M1: Requirement Analysis and Planning** | Days 1–3 | Completed `docs/01-requirement-analysis.md` SRS document. | SRS reviewed against all 19 required sections and traceability checks pass. |
| **M2: Authentication and Role-Based Access** | Days 4–5 | Auth routes, password hashing, session cookies, rate limiter, role middleware. | Login/logout works; unauthorized requests return HTTP 401 (unauthenticated) or HTTP 403 (wrong role). |
| **M3: Registration and Master Data** | Days 6–7 | SQLite schema, seed script, and CRUD endpoints for actors and materials. | Duplicate kabadiwala phone returns HTTP 409; no real Aadhaar fields exist. |
| **M4: Price Board and Best-Price Discovery** | Days 8–9 | Recycler rate update endpoint and price board UI with best-price flags. | Updating a rate immediately updates the highlighted best price. |
| **M5: Transactions and Earnings** | Days 10–12 | Pickup form, server-side rate lookup, weight validation, monthly earnings view. | Invalid weights return HTTP 400; server ignores client-supplied totals. |
| **M6: Chain of Custody and Verification** | Days 13–14 | 3-stage custody transitions, SHA-256 hash chain, and verify endpoint/UI. | Skipping a stage returns HTTP 409; modifying a DB row triggers `TAMPERED` alert. |
| **M7: Admin Dashboard and Coverage Analytics** | Days 15–16 | Dashboard KPIs, monthly trend, material mix, status counts, ward coverage. | All dashboard metrics match seeded SQLite totals accurately. |
| **M8: Testing, Security, and Documentation** | Days 17–21 | Automated tests, security/privacy review, README, and 5-minute demo script. | All automated tests pass on a fresh clone; demo completes in under 5 minutes. |

---

## 14. Traceability Matrix

Every `Must` requirement across modules M1–M8 is mapped individually below to its linked objective(s), module, use case(s), and test case placeholder:

| Objective ID | Requirement ID | Module | Use Case | Test Case ID |
| :--- | :--- | :--- | :--- | :--- |
| OBJ-01, OBJ-02, OBJ-03, OBJ-04, OBJ-05, OBJ-06 | **FR-M1-01** | M1 | — | TC-M1-01 |
| OBJ-01, OBJ-06 | **FR-M1-02** | M1 | — | TC-M1-02 |
| OBJ-03 | **FR-M2-01** | M2 | UC-01 | TC-M2-01 |
| OBJ-03 | **FR-M2-02** | M2 | UC-01 | TC-M2-02 |
| OBJ-03 | **FR-M2-03** | M2 | UC-01 | TC-M2-03 |
| OBJ-02, OBJ-03 | **FR-M2-04** | M2 | UC-01, UC-02, UC-05 | TC-M2-04 |
| OBJ-03 | **FR-M3-01** | M3 | UC-02 | TC-M3-01 |
| OBJ-03 | **FR-M3-02** | M3 | UC-02 | TC-M3-02 |
| OBJ-01, OBJ-04 | **FR-M3-03** | M3 | UC-03 | TC-M3-03 |
| OBJ-01, OBJ-02 | **FR-M3-04** | M3 | UC-03, UC-04 | TC-M3-04 |
| OBJ-03 | **FR-M3-05** | M3 | UC-02 | TC-M3-05 |
| OBJ-01 | **FR-M4-01** | M4 | UC-03 | TC-M4-01 |
| OBJ-01, OBJ-05 | **FR-M4-02** | M4 | UC-03, UC-04 | TC-M4-02 |
| OBJ-01, OBJ-05 | **FR-M4-03** | M4 | UC-03, UC-04 | TC-M4-03 |
| OBJ-02, OBJ-05 | **FR-M5-01** | M5 | UC-04 | TC-M5-01 |
| OBJ-01, OBJ-02 | **FR-M5-02** | M5 | UC-04 | TC-M5-02 |
| OBJ-02 | **FR-M5-03** | M5 | UC-04 | TC-M5-03 |
| OBJ-02, OBJ-03 | **FR-M5-04** | M5 | UC-04 | TC-M5-04 |
| OBJ-04 | **FR-M6-01** | M6 | UC-04, UC-05, UC-06 | TC-M6-01 |
| OBJ-04 | **FR-M6-02** | M6 | UC-05, UC-06 | TC-M6-02 |
| OBJ-04 | **FR-M6-03** | M6 | UC-05, UC-06, UC-07 | TC-M6-03 |
| OBJ-04 | **FR-M6-04** | M6 | UC-07 | TC-M6-04 |
| OBJ-06 | **FR-M7-01** | M7 | UC-08 | TC-M7-01 |
| OBJ-06 | **FR-M7-03** | M7 | UC-08 | TC-M7-03 |
| OBJ-06 | **FR-M7-04** | M7 | UC-08 | TC-M7-04 |
| OBJ-02, OBJ-04 | **FR-M8-01** | M8 | UC-01 to UC-08 | TC-M8-01 |
| OBJ-03 | **FR-M8-02** | M8 | UC-02 | TC-M8-02 |
| OBJ-01, OBJ-06 | **FR-M8-03** | M8 | — | TC-M8-03 |

---

## 15. Acceptance Criteria and Definition of Done

The Kabadiwala Connect prototype shall be accepted for final university evaluation when all of the following conditions are satisfied:
1. **Functional Completeness:** 100% of `Must` priority requirements (FR-M1-01 through FR-M8-03) are implemented and verified.
2. **Automated Verification:** All automated unit and integration tests pass with zero failures after the final code edit.
3. **Reproducible Setup:** Following the `README.md` instructions on a fresh clone installs dependencies, seeds the SQLite database, and starts the server without manual workarounds.
4. **Demo Readiness:** The end-to-end live demonstration (login, price update, pickup entry, 3-stage custody, tamper detection, and admin dashboard) executes smoothly in under 5 minutes.
5. **Viva Readiness:** All business rules, security choices, hash-chain mechanics, and DPDP privacy boundaries can be clearly explained during viva questioning.

---

## 16. Risks and Mitigations

| Risk ID | Category | Risk Description | Likelihood | Impact | Mitigation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RSK-01** | Technical | Built-in `node:sqlite` (`DatabaseSync`) is unavailable on older Node.js runtimes (< 22.5), causing startup failure. | Low | High | Require Node.js 22.5 or later in `package.json` (`engines.node`) and verify the runtime version during setup. |
| **RSK-02** | Schedule | The two-student development team falls behind the 21-day schedule due to UI polishing or scope creep. | Medium | High | Strictly defer all `Out of Scope` items and prioritize `Must` requirements before `Should` features. |
| **RSK-03** | Data Quality | Seeded demonstration data lacks realistic ward or material distributions, weakening dashboard analytics. | Low | Medium | Create a structured seed script covering multiple wards, 6 materials, and multi-month historical transactions. |
| **RSK-04** | User Adoption | Low-literacy collectors find web forms confusing or slow during doorstep pickups. | Medium | Medium | Enforce large tap targets, plain labels, and a 3-input pickup workflow (`NFR-07`). |
| **RSK-05** | Privacy | Real phone numbers or personal names are accidentally entered during testing or demo. | Low | High | Use clearly synthetic names and reserved demo phone ranges; exclude Aadhaar fields entirely (`BR-07`). |
| **RSK-06** | Security | Missing role checks on an API route allow a kabadiwala or household to alter prices or view admin data. | Medium | High | Centralize role-checking middleware and cover unauthorized access in automated tests (`FR-M8-01`). |
| **RSK-07** | Integrity | Hash-chain verification produces false positives due to inconsistent JSON key ordering or timestamp formatting. | Medium | Medium | Normalize payload serialization and use consistent ISO-8601 UTC strings before hashing. |
| **RSK-08** | Operational | Port conflicts or unclosed SQLite connections during viva demo cause server startup failure. | Low | High | Document clean shutdown handling, configurable `PORT`, and a pre-demo reset command in `README.md`. |

---

## 17. Open Questions and Assumptions to Confirm

1. Which specific municipal ward name or number should be used as the primary study ward in the seeded dataset? **[CONFIRM]**
2. Should the seeded recycler facilities represent generic demo entities, or are specific local recycler contact profiles expected for the report? **[CONFIRM]**
3. Does the academic evaluator expect a sample EPR certificate reference format in the custody verification export/view, even though live EPR portal integration is out of scope? **[CONFIRM]**
4. Are there specific minimum password length or rate-limit thresholds required by the department's evaluation rubric? **[CONFIRM]**
5. Should the household role have a dedicated login in the 5-minute demo, or is viewing the public/shared price board sufficient? **[CONFIRM]**

---

## 18. Glossary

- **API (Application Programming Interface):** A set of structured HTTP endpoints enabling communication between the web client and Node.js server.
- **Chain of Custody:** A chronological, verifiable record tracking the physical transfer of recyclable materials from household collection to final recycler delivery.
- **CPCB (Central Pollution Control Board):** India's apex statutory body for pollution control and environmental compliance monitoring.
- **Diverted Tonnage:** The total weight of dry recyclable waste recovered and directed to recycling rather than landfills.
- **DPDP (Digital Personal Data Protection Act, 2023):** India's federal data privacy legislation governing the processing of digital personal data.
- **Dry Recyclables:** Non-biodegradable, clean waste materials suitable for recycling, specifically newspaper, cardboard, PET plastic, HDPE plastic, metal, and glass.
- **EPR (Extended Producer Responsibility):** A regulatory policy holding producers responsible for the post-consumer collection and recycling of their plastic packaging.
- **Hash Chain:** A sequence of cryptographic hashes where each new record includes the hash of the preceding record, making unauthorized historical edits detectable.
- **HDPE (High-Density Polyethylene):** A rigid recyclable plastic polymer (resin code 2) commonly found in containers and bottles.
- **Kabadiwala:** An informal doorstep waste collector in India who buys or collects dry recyclables from households.
- **KYC (Know Your Customer):** Formal identity verification procedures typically required for financial or regulatory onboarding.
- **MoSCoW Prioritization:** A requirement prioritization technique categorizing items as Must, Should, Could, or Won't have.
- **MVP (Minimum Viable Product):** The smallest functional version of a product capable of validating core requirements.
- **OTP (One-Time Password):** A temporary single-use verification code sent via SMS or email (out of scope for this prototype).
- **PCB (Pollution Control Board):** State-level (SPCB) or central (CPCB) environmental regulatory authorities.
- **PET (Polyethylene Terephthalate):** A lightweight recyclable plastic polymer (resin code 1) widely used in beverage bottles and food packaging.
- **Seeded Demo Data:** Pre-populated synthetic records loaded into the database for testing and academic demonstration.
- **SRS (Software Requirements Specification):** A formal document describing the functional, non-functional, data, and interface requirements of a software system.
- **SWM (Solid Waste Management):** The systematic collection, segregation, processing, and disposal or recycling of solid waste.
- **ULB (Urban Local Body):** A municipal corporation, municipality, or town panchayat responsible for urban civic services.
- **UPI (Unified Payments Interface):** India's instant real-time bank-to-bank digital payment system (out of scope for this prototype).
- **Ward:** An administrative subdivision of an Indian municipality or urban local body.

---

## 19. Sign-Off

| Role | Name | Signature | Date |
| :--- | :--- | :--- | :--- |
| **Student 1** | | | |
| **Student 2** | | | |
| **Guide** | | | |
| **Reviewer** | | | |
