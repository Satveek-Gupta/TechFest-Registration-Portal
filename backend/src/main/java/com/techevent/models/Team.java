package com.techevent.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;
import java.util.List;
import java.util.ArrayList;

@Data
@NoArgsConstructor
@Entity
@Table(name = "teams")
@EqualsAndHashCode(exclude = {"members", "eventParticipations"})
@ToString(exclude = {"members", "eventParticipations"})
public class Team {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "team_name")
    private String teamName;
    
    @Column(name = "team_code", unique = true)
    private String teamCode;
    
    @ManyToOne
    @JoinColumn(name = "leader_id")
    private Registrant leader;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "team_members",
        joinColumns = @JoinColumn(name = "team_id"),
        inverseJoinColumns = @JoinColumn(name = "registrant_id")
    )
    private List<Registrant> members = new ArrayList<>();
    
    @OneToMany(mappedBy = "team")
    private List<EventParticipation> eventParticipations;
    
    @PrePersist
    public void prePersist() {
        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }
}
