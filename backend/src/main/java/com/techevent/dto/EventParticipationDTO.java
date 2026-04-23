package com.techevent.dto;

import com.techevent.models.ParticipationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class EventParticipationDTO {
    private Long eventId;
    private String eventName;
    private ParticipationStatus status;
    private Integer position;
    private Integer xpAwarded;
}
