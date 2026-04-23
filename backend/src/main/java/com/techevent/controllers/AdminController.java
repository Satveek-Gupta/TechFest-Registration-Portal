package com.techevent.controllers;

import com.techevent.models.Event;
import com.techevent.models.EventParticipation;
import com.techevent.models.Registrant;
import com.techevent.repositories.EventRepository;
import com.techevent.repositories.EventParticipationRepository;
import com.techevent.repositories.RegistrantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.transaction.annotation.Transactional;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final RegistrantRepository registrantRepository;
    private final EventRepository eventRepository;
    private final EventParticipationRepository participationRepository;

    private final com.techevent.services.AdminDashboardService adminDashboardService;

    @GetMapping("/participants")
    public ResponseEntity<?> getParticipants(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) Long eventId,
            @RequestParam(required = false) com.techevent.models.ParticipationStatus status,
            @org.springframework.data.web.PageableDefault(size = 20) org.springframework.data.domain.Pageable pageable) {
        return ResponseEntity.ok(adminDashboardService.getParticipants(name, eventId, status, pageable));
    }

    @GetMapping("/participants/{id}")
    public ResponseEntity<?> getParticipantDetail(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(adminDashboardService.getParticipantDetail(id));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/events/{eventId}/participants")
    public ResponseEntity<?> getEventParticipants(@PathVariable Long eventId) {
        return ResponseEntity.ok(adminDashboardService.getEventParticipants(eventId));
    }

    @PutMapping("/progress/update")
    public ResponseEntity<?> updateProgress(@RequestBody com.techevent.dto.ProgressUpdateDTO update) {
        try {
            adminDashboardService.updateProgress(update);
            return ResponseEntity.ok(Map.of("message", "Progress updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/import")
    @Transactional
    public ResponseEntity<?> importCsv(@RequestParam("file") MultipartFile file) {
        try {
            BufferedReader reader = new BufferedReader(new InputStreamReader(file.getInputStream(), StandardCharsets.UTF_8));
            String line;
            boolean isHeader = true;
            int imported = 0;
            
            while ((line = reader.readLine()) != null) {
                if (isHeader) {
                    isHeader = false;
                    continue;
                }
                
                String[] cols = line.split(",(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)");
                if (cols.length < 5) continue; // Minimum columns: Name, Email, Phone, College, Event IDs
                
                String name = cols[0].replace("\"", "").trim();
                String email = cols[1].replace("\"", "").trim();
                String phone = cols[2].replace("\"", "").trim();
                String college = cols[3].replace("\"", "").trim();
                String eventsString = cols[4].replace("\"", "").trim();
                
                // Create or Grab user (we don't want duplicate emails)
                Registrant reg = registrantRepository.findByEmail(email).orElse(new Registrant());
                reg.setName(name);
                reg.setEmail(email);
                reg.setPhone(phone);
                reg.setCollege(college);
                
                // Usually year of study isn't critical for import but default to 1
                if (reg.getYearOfStudy() == null) reg.setYearOfStudy(1);
                
                reg = registrantRepository.save(reg);
                imported++;
                
                // Link events
                if (!eventsString.isEmpty()) {
                    String[] eventIds = eventsString.split("[;,]");
                    for (String eIdObj : eventIds) {
                        try {
                            Long eId = Long.parseLong(eIdObj.trim());
                            Optional<Event> eOpt = eventRepository.findById(eId);
                            if (eOpt.isPresent()) {
                                Event e = eOpt.get();
                                // Individuals usually
                                if (e.getType() == com.techevent.models.EventType.INDIVIDUAL) {
                                    if (participationRepository.findByEventIdAndRegistrantId(e.getId(), reg.getId()).isEmpty()) {
                                        EventParticipation part = new EventParticipation();
                                        part.setEvent(e);
                                        part.setRegistrant(reg);
                                        part.setStatus(com.techevent.models.ParticipationStatus.REGISTERED);
                                        participationRepository.save(part);
                                    }
                                }
                            }
                        } catch(Exception parseEx) {
                           // Skip invalid event IDs silently
                        }
                    }
                }
            }
            
            Map<String, Object> resp = new HashMap<>();
            resp.put("imported", imported);
            resp.put("message", "Successfully imported participants.");
            return ResponseEntity.ok(resp);
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("error", "Error parsing CSV: " + e.getMessage()));
        }
    }
}
