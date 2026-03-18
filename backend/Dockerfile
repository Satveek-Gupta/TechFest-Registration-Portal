# Stage 1: Build the application using Gradle and JDK 21
FROM gradle:8.5.0-jdk21 AS builder
WORKDIR /app

# Copy Gradle configuration and source code
COPY build.gradle settings.gradle ./
COPY src ./src

# Build the executable jar without running tests to save cloud minutes
RUN gradle build -x test --no-daemon

# Stage 2: Create a minimal, lightweight production runtime image
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Define standard Render.com & Spring Boot Port
ENV PORT=8080
EXPOSE 8080

# Copy the built JAR from our invisible builder stage
COPY --from=builder /app/build/libs/*-SNAPSHOT.jar app.jar

# Start the Spring Boot Web Server
ENTRYPOINT ["java", "-jar", "app.jar"]
