# 🎓 Harshaditya's Viva Prep Guide
**Project:** "Stellar" TechFest Management Platform
**Domain:** Core Logic & QR Integration + Docker Deployment

---

## 📂 File 1: `QRScanServlet.java`
This is the most important file. The faculty will almost definitely ask about this.

**What it does (in your own words):**
> *"I built a custom Java Servlet that physically bridges real-world QR code scans to our digital platform. When a volunteer scans a participant's QR code, the scanner sends a GET request to `/scan/{token}`. My servlet extracts the token from the URL, calls `registrationService.getProfile(token)` to look up the attendee in the database, and returns their complete profile as a JSON response in real-time."*

### Expected Viva Questions & Answers

| Question | Answer |
|---|---|
| **Why did you use a raw Servlet instead of a Spring Controller?** | *"Servlets give us low-level, granular control over the HTTP request and response cycle, which was necessary for managing our own custom CORS headers. Spring MVC controllers are higher-level abstractions."* |
| **What is CORS and why did you handle it manually?** | *"CORS stands for Cross-Origin Resource Sharing. Since our frontend runs on `localhost:3000` and our backend on port `8080`, the browser blocks requests between different origins by default. I manually set `Access-Control-Allow-Origin` headers so the frontend could communicate with this servlet."* |
| **What does `@WebServlet(urlPatterns = "/scan/*")` mean?** | *"The `*` wildcard means this single servlet handles ALL requests starting with `/scan/`. So `/scan/abc123` and `/scan/xyz456` both route here, and I extract the specific token from `request.getPathInfo()`."* |
| **Why did you handle `doOptions()` separately?** | *"Browsers send a preflight `OPTIONS` request before any cross-origin `GET` request to check if the server allows it. I had to handle it explicitly because this is a raw Servlet, not a Spring controller where security configs handle it automatically."* |

---

## 📂 File 2: `QRController.java`

**What it does (in your own words):**
> *"I also built a Spring REST controller that dynamically generates a QR code image for any participant. When called with a `qrToken`, it invokes `QRCodeService.generateQR()` (which uses Google's ZXing library internally) and returns the image directly as a byte array PNG. There's also a download endpoint that forces the browser to save it as a file using the `Content-Disposition: attachment` header."*

### Expected Viva Questions & Answers

| Question | Answer |
|---|---|
| **What is `MediaType.IMAGE_PNG_VALUE`?** | *"It's a Spring constant that sets the HTTP `Content-Type` response header to `image/png`. This tells the browser it's receiving a raw image, not JSON or HTML."* |
| **What library generates the actual QR image?** | *"Google's ZXing (Zebra Crossing) library, declared in `build.gradle`. It's an industry-standard open-source library used by companies like Google Pay for QR generation."* |
| **What is the difference between your two endpoints?** | *"The first `GET /api/qr/{token}` just displays the image inline (e.g., in an `<img>` tag on the frontend). The second `GET /api/qr/{token}/download` adds a `Content-Disposition: attachment` header that forces the browser to download it as a file called `qrcode.png`."* |

---

## 📂 File 3: `Dockerfile` (Multi-Stage Build)

**What it does (in your own words):**
> *"I wrote a multi-stage Dockerfile to containerize the entire backend. Stage 1, the 'builder' stage, uses a full Gradle + JDK 21 image to compile the source code into a JAR file. Stage 2 then takes ONLY that final JAR and copies it into a much lighter Alpine Linux JRE image. This drastically reduces the final image size, as the heavyweight Gradle build tools are discarded after compilation."*

### Expected Viva Questions & Answers

| Question | Answer |
|---|---|
| **What is Docker and why did you use it?** | *"Docker is a containerization platform that packages the application and all its dependencies into a portable, isolated container. This ensures the app runs identically on my laptop, my teammate's machine, and the production server — eliminating 'works on my machine' problems."* |
| **What is a multi-stage build?** | *"It's a Dockerfile pattern with multiple `FROM` instructions. The first stage is a heavy build environment. The second stage is a minimal runtime-only image. Only the compiled output (the JAR) is copied between stages, so the final image is small and secure, without build tools or source code inside it."* |
| **Why `eclipse-temurin:21-jre-alpine` for Stage 2?** | *"Alpine Linux is an extremely lightweight OS (only ~5MB). I chose the JRE (Java Runtime Environment) instead of the full JDK because we only need to **run** the JAR in production, not **compile** code. This keeps the final Docker image as small as possible."* |
| **Why `-x test` in the Gradle build command?** | *"`-x test` skips unit tests during the Docker build. This is a deliberate optimization to save build time and CI/CD pipeline minutes on the cloud server. We run tests separately in our development workflow."* |

---

## 🔑 3 Key Points to Open Your Viva With

1. *"My core responsibility was the physical-to-digital integration layer — specifically building the QR generation API and the real-time QR scan servlet that links physical festival check-ins to our backend database."*
2. *"I implemented a multi-stage Docker build to containerize and deploy our backend, optimizing the final image size by separating the Gradle build stage from the lightweight Alpine production runtime."*
3. *"I chose Google's ZXing library for QR generation because it's the same library used in production by major tech companies, making it far more reliable than simpler alternatives."*

---

> **Good luck, Harsh! 🤞**
