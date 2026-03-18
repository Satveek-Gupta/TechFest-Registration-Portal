package com.techevent.dto;

import lombok.Data;
import jakarta.validation.constraints.NotNull;

@Data
public class EventRegistrationDTO {
    private Long registrantId;
    private Long teamId;
    private String teamCode;
    private String email;
}
