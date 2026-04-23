# Mid-Term Project Report: "Stellar" TechFest Management Platform

*(Note: This report is tailored for a 50% project completion showcase, emphasizing the core architecture, backend-frontend integration, and registration flow that you have built so far, while outlining the gamification and QR features to come.)*

---

## 1. Problem Domain Identification and Analysis (3 Marks)
**Domain:** Event Management and Digital Engagement for University Technical Festivals.

**Analysis:**
Traditional college technical festivals rely heavily on manual registration desks, paper tickets, and fragmented communication platforms. This outdated approach leads to significant bottlenecks during event check-ins, a lack of reliable real-time attendance tracking, and low attendee engagement outside of specific scheduled events. 

There is a clear need for a centralized, digital identity system that can accurately track event participation, manage user data securely (without relying on personal emails for continuous authentication), and gamify the festival experience to maintain high energy levels. The core problem this project addresses is that current off-the-shelf event platforms lack the custom, competitive gamification (e.g., automated Experience Points and Live Leaderboards) required to engage a modern, tech-savvy student audience effectively.

---

## 2. Review of Existing Systems and Project Feasibility (3 Marks)
**Review of Existing Systems:**
Current systems like Eventbrite, Google Forms, or standard WordPress ticketing plugins successfully handle basic ticketing but fail significantly at on-site real-time engagement. They do not support dynamic point systems tied to decentralized physical actions (like QR scanning at specific booths) and are often too expensive or rigid to customize for specific university event rules.

**Project Feasibility:**
*   **Technical Feasibility (High):** By decoupling the responsive frontend (React/Next.js) from the robust backend (Java Spring Boot/Servlets), the system is highly scalable. The use of Docker ensures consistent environments across development and production, preventing common integration issues.
*   **Operational Feasibility (High):** The proposed QR-code-based check-in system means any volunteer with a standard smartphone camera can manage crowds, making operational overhead extremely low.
*   **Economic Feasibility (High):** The technology stack utilizes industry-standard open-source frameworks, meaning infrastructure costs are strictly limited to basic cloud hosting.

---

## 3. Objectives and Methodology of the Proposed Work (3 Marks)
**Project Objectives:**
1.  **Streamlined Onboarding:** Develop a secure registration portal utilizing auto-generated, unique "Stellar IDs" to replace repetitive email logins.
2.  **Gamified Engagement:** Build a real-time gamification engine (`XPService`) that awards point bonuses for active event participation.
3.  **Physical-to-Digital Bridge:** Implement a hardware-to-software bridge utilizing a custom `QRScanServlet` for frictionless physical event check-ins.
4.  **Real-Time Data Visibility:** Deliver a highly responsive UI to display live event schedules and an interactive, globally synchronized Leaderboard.

**Methodology (Agile / Iterative):**
The project follows an iterative methodology. For this **50% completion milestone**, the focus has been on establishing a rock-solid core architecture: setting up the Next.js frontend, configuring the Java backend APIs, writing Dockerfiles for containerization, and completing the MVP for user registration and dynamic event data retrieval. The remaining 50% will focus on finalizing the backend QR scanning logic, linking XP to user profiles, and finalizing deployment.

---

## 4. Relevance of Algorithms / Techniques (3 Marks)
**Architectural Techniques:** 
A decoupled Client-Server architecture allows for independent scaling of services. Next.js was chosen for the frontend due to its Server-Side Rendering (SSR) capabilities, which ensures fast initial load times and high performance on mobile devices—crucial for attendees accessing the platform on the go.

**Backend Techniques:** 
Java was selected for the backend API for its robust multithreading and secure memory management. This is essential for handling concurrent API requests during peak traffic periods (e.g., when hundreds of students scan QR codes simultaneously before a major event).

**Algorithmic Relevance:** 
The platform utilizes secure randomization and hashing algorithms to auto-generate unique, collision-resistant "Stellar IDs." This ensures that each participant's identity is mathematically distinct and secure, streamlining access while protecting Personally Identifiable Information (PII).

**Deployment Techniques:** 
Docker containerization (evidenced by the `.dockerignore` and `Dockerfile` setups) is utilized to encapsulate the entire application environment, ensuring seamless Continuous Integration/Continuous Deployment (CI/CD).

---

## 5. Synchronization of Project Design & Implementation (3 Marks)
**Design vs. Implementation Alignment:**
The system was deliberately designed with strictly separated concerns (RESTful API architecture in the backend, Component-based architecture in the frontend). At the current **50% completion stage**, the physical implementation directly mirrors this proposed design. 

**Demonstration of Synchronization:**
The successful communication between the Next.js `EventCards` / `TeamForm` components and the Java backend endpoints (`RegistrationController.java`) demonstrates that the implementation is firmly synchronized with the initial architectural blueprints. Data flows perfectly from the frontend interfaces to the Java backend processing logic and vice versa. 

As the project progresses into the final 50%, the integration of the `QRScanServlet` with the frontend `Leaderboard` component will finalize this synchronization loop, proving that the theoretical system design operates efficiently in a fully realized, programmatic environment.
