package com.techevent.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@NoArgsConstructor
@Entity
@Table(name = "registrants")
@EqualsAndHashCode(exclude = {"eventParticipations"})
@ToString(exclude = {"eventParticipations"})
public class Registrant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(unique = true)
    private String email;
    
    private String phone;
    private String college;
    
    @Column(name = "year_of_study")
    private Integer yearOfStudy;
    
    @Column(name = "github_url")
    private String githubUrl;
    
    @Column(name = "qr_token", unique = true, columnDefinition = "VARCHAR(36)")
    private String qrToken;
    
    @Column(name = "xp_points", columnDefinition = "INT DEFAULT 0")
    private Integer xpPoints = 0;
    
    @Column(name = "stellar_id", unique = true, length = 20)
    private String stellarId;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @OneToMany(mappedBy = "registrant")
    private List<EventParticipation> eventParticipations;

    @PrePersist
    public void prePersist() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
        if (this.qrToken == null) {
            this.qrToken = UUID.randomUUID().toString();
        }
        if (this.xpPoints == null) {
            this.xpPoints = 0;
        }
        if (this.stellarId == null) {
            // Generate a random 6 character alphanumeric string
            String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
            StringBuilder sb = new StringBuilder("STLR-");
            java.util.Random rnd = new java.util.Random();
            while (sb.length() < 10) { 
                int index = (int) (rnd.nextFloat() * chars.length());
                sb.append(chars.charAt(index));
            }
            this.stellarId = sb.toString();
        }
    }
}
