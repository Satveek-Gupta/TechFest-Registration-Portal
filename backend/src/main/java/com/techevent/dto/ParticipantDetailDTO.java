package com.techevent.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ParticipantDetailDTO {
    private Long id;
    private String stellarId;
    private String name;
    private String email;
    private String phone;
    private String college;
    private Integer yearOfStudy;
    private String githubUrl;
    private Integer xpPoints;
    private List<EventParticipationDTO> eventParticipations;
    private List<TeamDTO> teams;
}
