package com.techevent.dto;

import lombok.Data;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

@Data
public class TeamRegistrationDTO {
    @NotBlank(message = "Team name is required")
    private String teamName;
    
    @NotBlank(message = "Leader email is required")
    @Email(message = "Invalid leader email")
    private String leaderEmail;
    
    @NotEmpty(message = "Team members are required")
    private List<@Email String> memberEmails;
}
