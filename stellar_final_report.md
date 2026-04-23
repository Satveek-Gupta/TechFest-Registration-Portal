# Mini Project Report: "Stellar" TechFest Management Platform
**(Mid-Term Evaluation Phase - 50% Completion)**

**Project Team:**
*   **Aaryan Poonia** (Enrollment: S25BCAU0107)
*   **Satveek Gupta** (Enrollment: S25BCAU0119)
*   **Harshaditya Upadhyay** (Enrollment: S25BCAU0121)

---

## 1. Abstract
The "Stellar" TechFest Management Platform is a full-stack, gamified digital infrastructure designed to streamline university-scale technical festivals. Moving beyond basic ticketing systems, this platform implements a unique "Stellar ID" authentication system, a real-time gamification engine utilizing Experience Points (XP), and a hardware-to-software bridge for QR code event check-ins. Built utilizing a modern architecture—Next.js for the dynamic frontend and Java 21/Spring Boot 3.4.3 for robust backend processing—the platform delivers a seamless, highly engaging experience for both attendees and organizers.

---

## 2. Problem Domain Identification and Analysis
**Domain:** Event Management and Digital Engagement for Technical Festivals.

**Analysis:** Traditional college tech fests rely heavily on physical registration desks, disjointed communication channels, and paper-based tracking. This outdated approach leads to operational bottlenecks, lost data, and low attendee engagement between specific events. There is a critical need for a centralized, unified digital identity system that tracks participation accurately, manages user data securely (without the friction of constant email logins), and actively gamifies the festival experience. 

---

## 3. Review of Existing Systems and Project Feasibility
**Review of Existing Systems:**
Current off-the-shelf ticketing systems (Eventbrite, Google Forms) successfully handle basic registration but completely fail at on-site real-time engagement. They possess no built-in mechanics for dynamic point systems (XP) tied to decentralized physical actions (like scanning a QR code at a specific campus booth) and are overly rigid for custom university rules.

**Project Feasibility Analysis:**
*   **Technical Feasibility (High):** By decoupling the Client UI (Next.js) from the RESTful Server (Java/Spring Boot), the system scales efficiently. Utilizing Docker containerization ensures consistent environments.
*   **Operational Feasibility (High):** Using dynamic QR codes for check-in dramatically reduces overhead, allowing any volunteer with a smartphone camera to securely manage large crowds.
*   **Economic Feasibility (High):** The tech stack leverages open-source industry standards (React, Java, MySQL), ensuring infrastructure costs are strictly limited to basic cloud/database hosting.

---

## 4. Objectives and Methodology of the Proposed Work
**Project Objectives:**
1.  **Streamlined Onboarding:** Develop a secure registration portal utilizing auto-generated, mathematically unique "Stellar IDs."
2.  **Gamified Engagement:** Build a real-time gamification engine (`XPService`) that awards point bonuses for event completion.
3.  **Physical-to-Digital Bridge:** Implement instantaneous physical check-ins via a custom `QRScanServlet` utilizing Google's ZXing library.
4.  **Real-Time Data Access:** Deliver a responsive, Server-Side Rendered (SSR) Next.js frontend to securely display live schedules and globally synchronized Leaderboards.

**Methodology:**
The project follows an iterative Agile methodology. At this **50% completion milestone**, the team has laid the core architectural foundation. This includes establishing the React/Next.js frontend, configuring the Java 21 backend environments (with `build.gradle`), defining MySQL database schemas via ORM (Hibernate), and finalizing 16 core REST API endpoints. The remaining 50% sprint will focus on integrating live QR scanning with the XP gamification UI and final deployment.

---

## 5. Relevance of Algorithms / Techniques
To guarantee high performance and security, the system utilizes highly relevant, enterprise-grade computing techniques:

*   **Modern Java Ecosystem:** The backend is powered by **Java 21** and the latest **Spring Boot 3.4.3**. We utilize **Lombok** to drastically reduce boilerplate code, ensuring maintanable and clean architecture.
*   **Database Management (ORM):** We implemented **Spring Data JPA** over a **MySQL** database. This Object-Relational Mapping (ORM) technique prevents SQL injection vulnerabilities while mapping complex object interactions (User -> Event -> XP).
*   **Custom QR Algorithm:** Rather than utilizing generic JavaScript QR libraries, the backend relies on **Google's ZXing (Zebra Crossing) core library** for rapid, error-resistant generation and parsing of QR tokens.
*   **Security & Testing:** Endpoints are protected via **Spring Security**, and core logic (such as collision-free ID generation) is validated using **JUnit 5** unit testing (`spring-boot-starter-test`).

---

## 6. Synchronization of Project Design & Implementation
**Architectural Alignment:**
The system is constructed with strictly separated concerns—a monolithic RESTful backend communicating with a component-based Next.js frontend. Our current physical implementation perfectly mirrors this design. 

We have successfully developed and synchronized **16 distinct API endpoints**, proving flawless frontend-to-backend communication:
*   **Registration (`RegistrationController`):** 5 endpoints for creating Stellar IDs and authenticating profiles.
*   **Events (`EventController`):** 5 endpoints mapping CRUD operations for events and updating attendance statuses (`PATCH`).
*   **QR & Hardware (`QRController` & `QRScanServlet`):** 3 endpoints dedicated to generating, downloading, and translating physical QR scans into digital actions.
*   **Gamification (`LeaderboardController`, `ResultController`):** 2 endpoints syncing live scores across all active clients.
*   **Admin Utilities:** 1 secure endpoint for bulk data imports.

The seamless fetching of data into the Next.js `EventCards` proves the API implementation is fully synchronized with our initial wireframes. 

---

## 7. Contribution by Each Team Member
To ensure a high-quality product, the architecture was divided into three distinct technical pillars, with equal contribution from all members:

| Team Member | Core Responsibilities & Contributions |
| :--- | :--- |
| **Aaryan Poonia** | **Frontend Architecture (Next.js):** Responsible for designing the responsive UI components, configuring dynamic routing, and connecting the live Leaderboard/Event APIs to the React components. |
| **Satveek Gupta** | **Backend API & Database (Spring Boot):** Responsible for engineering the RESTful controllers, defining the Spring Data JPA (MySQL) relationship models, and implementing JUnit testing. |
| **Harshaditya Upadhyay** | **Core Logic & Integrations:** Responsible for implementing the Google ZXing QR token generation, building the custom `QRScanServlet`, and managing the Docker containerization. |

---

## 8. Conclusion and Future Scope
The initial phase of the "Stellar" TechFest platform successfully proves the viability of a custom digital identity and gamification engine. Moving forward into the final project phase, the team will finalize continuous integration pipelines, implement fully instantaneous WebSocket/SSE support for the Leaderboard, and conduct load testing to ensure the QR check-in hardware can support hundreds of concurrent scans during the peak hours of the festival.
