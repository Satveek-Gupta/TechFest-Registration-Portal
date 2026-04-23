package com.techevent.dto;

import com.techevent.models.ParticipationStatus;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParticipantDashboardDTO {
    private Long id;
    private String stellarId;
    private String name;
    private String email;
    private String college;
    private Integer xpPoints;
    private List<String> registeredEvents;
    private List<ParticipationStatus> statuses;
}
