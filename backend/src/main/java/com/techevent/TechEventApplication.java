package com.techevent;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.servlet.ServletComponentScan;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;

@SpringBootApplication
@ServletComponentScan // Enables finding QRScanServlet 
@EnableWebSecurity
public class TechEventApplication {

    public static void main(String[] args) {
        SpringApplication.run(TechEventApplication.class, args);
    }

    @Bean
    public org.springframework.boot.ApplicationRunner initDatabase(org.springframework.jdbc.core.JdbcTemplate jdbcTemplate) {
        return args -> {
            try {
                jdbcTemplate.execute("CREATE TABLE IF NOT EXISTS team_members (" +
                    "team_id bigint NOT NULL, " +
                    "registrant_id bigint NOT NULL, " +
                    "PRIMARY KEY (team_id, registrant_id), " +
                    "KEY FK_tm_registrant (registrant_id), " +
                    "KEY FK_tm_team (team_id), " +
                    "CONSTRAINT FK_tm_registrant FOREIGN KEY (registrant_id) REFERENCES registrants (id), " +
                    "CONSTRAINT FK_tm_team FOREIGN KEY (team_id) REFERENCES teams (id))");
            } catch (Exception e) {
                System.out.println("Could not create team_members table, maybe it already exists: " + e.getMessage());
            }
        };
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                        .allowedOriginPatterns("*")
                        .allowedMethods("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS");
            }
        };
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth
                .anyRequest().permitAll() // Basic setup: permit all for now
            );
        return http.build();
    }
}