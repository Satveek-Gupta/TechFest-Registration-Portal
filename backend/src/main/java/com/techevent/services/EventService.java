package com.techevent.services;

import com.techevent.models.*;
import com.techevent.repositories.EventParticipationRepository;
import com.techevent.repositories.EventRepository;
import com.techevent.repositories.RegistrantRepository;
import com.techevent.repositories.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EventService {

    private final EventRepository eventRepository;
    private final EventParticipationRepository participationRepository;
    private final RegistrantRepository registrantRepository;
    private final TeamRepository teamRepository;

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }
    
    public Event getById(Long id) {
        return eventRepository.findById(id).orElseThrow(() -> new RuntimeException("Event not found"));
    }
    
    @Transactional
    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    @Transactional
    public EventParticipation registerForEvent(Long eventId, Long registrantId, Long teamId, String teamCode, String email) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new RuntimeException("Event not found"));
                
        EventParticipation participation = new EventParticipation();
        participation.setEvent(event);
        participation.setStatus(ParticipationStatus.REGISTERED);
        
        if (event.getType() == EventType.INDIVIDUAL) {
            Registrant reg = null;
            
            if (email != null && !email.trim().isEmpty()) {
                reg = registrantRepository.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Registrant not found for this email"));
            } else if (registrantId != null) {
                reg = registrantRepository.findById(registrantId)
                        .orElseThrow(() -> new RuntimeException("Registrant not found"));
            } else {
                throw new RuntimeException("Registrant ID or Email required for individual event");
            }
                    
            if (reg.getEventParticipations() != null && reg.getEventParticipations().stream().filter(ep -> ep.getEvent().getType() == EventType.INDIVIDUAL).count() >= 6) {
                throw new RuntimeException("You have reached the maximum limit of 6 individual events.");
            }
            
            if (participationRepository.findByEventIdAndRegistrantId(eventId, reg.getId()).isPresent()) {
                throw new RuntimeException("Already registered for this event");
            }
            
            participation.setRegistrant(reg);
            
        } else {
            Team team = null;
            if (teamCode != null && !teamCode.trim().isEmpty()) {
                team = teamRepository.findByTeamCode(teamCode)
                        .orElseThrow(() -> new RuntimeException("Team not found for this code"));
            } else if (teamId != null) {
                team = teamRepository.findById(teamId)
                        .orElseThrow(() -> new RuntimeException("Team not found"));
            } else {
                throw new RuntimeException("Squad Code required for team event");
            }
            
            if (participationRepository.findByEventIdAndTeamId(eventId, team.getId()).isPresent()) {
                throw new RuntimeException("Team already registered for this event");
            }
            
            participation.setTeam(team);
        }
        
        return participationRepository.save(participation);
    }

    @Transactional
    public EventParticipation updateStatus(Long participationId, String status) {
        EventParticipation participation = participationRepository.findById(participationId)
                .orElseThrow(() -> new RuntimeException("Participation not found"));
                
        participation.setStatus(ParticipationStatus.valueOf(status.toUpperCase()));
        return participationRepository.save(participation);
    }
}
