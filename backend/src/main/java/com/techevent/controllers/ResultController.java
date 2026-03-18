package com.techevent.controllers;

import com.techevent.dto.EventResultDTO;
import com.techevent.models.EventResult;
import com.techevent.services.XPService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/results")
@RequiredArgsConstructor
public class ResultController {

    private final XPService xpService;

    @PostMapping
    public ResponseEntity<EventResult> recordResult(@Valid @RequestBody EventResultDTO dto) {
        return ResponseEntity.ok(xpService.recordResult(
                dto.getParticipationId(), 
                dto.getPosition() != null ? dto.getPosition() : 0, 
                dto.getNotes()
        ));
    }
}
