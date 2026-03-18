package com.techevent.controllers;

import com.techevent.dto.ParticipantProfileDTO;
import com.techevent.dto.RegistrantDTO;
import com.techevent.dto.TeamRegistrationDTO;
import com.techevent.models.Registrant;
import com.techevent.models.Team;
import com.techevent.services.RegistrationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class RegistrationController {

    private final RegistrationService registrationService;

    @PostMapping("/registrants")
    public ResponseEntity<Registrant> registerIndividual(@Valid @RequestBody RegistrantDTO dto) {
        return ResponseEntity.ok(registrationService.registerIndividual(dto));
    }

    @PostMapping("/teams")
    public ResponseEntity<Team> registerTeam(@Valid @RequestBody TeamRegistrationDTO dto) {
        return ResponseEntity.ok(registrationService.registerTeam(dto));
    }

    @GetMapping("/registrants/{id}")
    public ResponseEntity<Registrant> getById(@PathVariable Long id) {
        return ResponseEntity.ok(registrationService.getById(id));
    }

    @GetMapping("/registrants/profile/{qrToken}")
    public ResponseEntity<ParticipantProfileDTO> getProfile(@PathVariable String qrToken) {
        return ResponseEntity.ok(registrationService.getProfile(qrToken));
    }

    @PostMapping("/registrants/auth")
    public ResponseEntity<String> authenticate(@RequestParam String email) {
        return ResponseEntity.ok(registrationService.authenticate(email));
    }
}
