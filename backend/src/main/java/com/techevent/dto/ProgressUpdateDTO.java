package com.techevent.dto;

import com.techevent.models.ParticipationStatus;
import lombok.Data;

@Data
public class ProgressUpdateDTO {
    private Long registrantId;
    private Long eventId;
    private ParticipationStatus status;
    private Integer position;
    private Integer score; // Mapping to xpAwarded
    private String notes;
}
