package com.techevent.models;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;
import lombok.EqualsAndHashCode;

@Data
@NoArgsConstructor
@Entity
@Table(name = "event_participations")
@EqualsAndHashCode(exclude = {"event", "registrant", "team", "result"})
@ToString(exclude = {"event", "registrant", "team", "result"})
public class EventParticipation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "event_id")
    private Event event;
    
    @ManyToOne(optional = true)
    @JoinColumn(name = "registrant_id")
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties("eventParticipations")
    private Registrant registrant;
    
    @ManyToOne(optional = true)
    @JoinColumn(name = "team_id")
    @com.fasterxml.jackson.annotation.JsonIgnoreProperties("eventParticipations")
    private Team team;
    
    @Enumerated(EnumType.STRING)
    @Column(columnDefinition = "VARCHAR(20) DEFAULT 'REGISTERED'")
    private ParticipationStatus status = ParticipationStatus.REGISTERED;

    @OneToOne(mappedBy = "participation", cascade = CascadeType.ALL)
    private EventResult result;
}
