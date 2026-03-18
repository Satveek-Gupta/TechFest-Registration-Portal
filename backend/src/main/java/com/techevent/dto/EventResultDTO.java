package com.techevent.dto;

import lombok.Data;
import jakarta.validation.constraints.NotNull;

@Data
public class EventResultDTO {
    @NotNull(message = "Participation ID is required")
    private Long participationId;
    
    private Integer position;
    
    private String notes;
}
