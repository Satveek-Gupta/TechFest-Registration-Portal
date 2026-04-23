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
@Table(name = "events")
@EqualsAndHashCode
@ToString
public class Event {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(unique = true)
    private String slug;
    
    @Enumerated(EnumType.STRING)
    private EventType type;
    
    @Column(columnDefinition = "TEXT")
    private String description;
    
    private String venue;
    
    @Column(name = "event_date")
    private LocalDateTime eventDate;
    
    @Column(name = "max_xp", columnDefinition = "INT DEFAULT 100")
    private Integer maxXp = 100;
    
    @Column(name = "start_time")
    private LocalDateTime startTime;
    
    @Column(name = "end_time")
    private LocalDateTime endTime;

    @Enumerated(EnumType.STRING)
    private EventStatus status;
}
