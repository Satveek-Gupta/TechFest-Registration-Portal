package com.techevent.controllers;

import com.techevent.dto.EventRegistrationDTO;
import com.techevent.models.Event;
import com.techevent.models.EventParticipation;
import com.techevent.services.EventService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventService eventService;

    @GetMapping
    public ResponseEntity<List<Event>> getAllEvents() {
        return ResponseEntity.ok(eventService.getAllEvents());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Event> getById(@PathVariable Long id) {
        return ResponseEntity.ok(eventService.getById(id));
    }

    @PostMapping
    public ResponseEntity<Event> createEvent(@RequestBody Event event) {
        return ResponseEntity.ok(eventService.createEvent(event));
    }

    @PostMapping("/{eventId}/register")
    public ResponseEntity<EventParticipation> registerForEvent(
            @PathVariable Long eventId,
            @RequestBody EventRegistrationDTO dto) {
        return ResponseEntity.ok(eventService.registerForEvent(eventId, dto.getRegistrantId(), dto.getTeamId(), dto.getTeamCode(), dto.getEmail()));
    }

    @PatchMapping("/participations/{id}/status")
    public ResponseEntity<EventParticipation> updateStatus(
            @PathVariable Long id, 
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(eventService.updateStatus(id, body.get("status")));
    }
}
