package com.techevent.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.EqualsAndHashCode;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@Entity
@Table(name = "event_results")
@EqualsAndHashCode(exclude = {"participation"})
@ToString(exclude = {"participation"})
public class EventResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "participation_id", unique = true)
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties("result")
    private EventParticipation participation;
    
    private Integer position;
    
    @Column(name = "xp_awarded")
    private Integer xpAwarded;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(name = "recorded_at")
    private LocalDateTime recordedAt;
    
    @PrePersist
    public void prePersist() {
        if (this.recordedAt == null) {
            this.recordedAt = LocalDateTime.now();
        }
    }
}
