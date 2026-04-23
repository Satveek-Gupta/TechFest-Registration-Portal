package com.techevent.services;

import com.techevent.dto.*;
import com.techevent.models.*;
import com.techevent.repositories.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AdminDashboardService {

    private final RegistrantRepository registrantRepository;
    private final EventParticipationRepository participationRepository;
    private final EventRepository eventRepository;
    private final EventResultRepository resultRepository;
    private final XPService xpService;

    public Page<ParticipantDashboardDTO> getParticipants(String name, Long eventId, ParticipationStatus status, Pageable pageable) {
        return registrantRepository.findWithFilters(name, eventId, status, pageable)
                .map(this::convertToDashboardDTO);
    }

    public ParticipantDetailDTO getParticipantDetail(Long id) {
        Registrant registrant = registrantRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Participant not found"));

        List<EventParticipationDTO> participations = registrant.getEventParticipations().stream()
                .map(this::convertToParticipationDTO)
                .collect(Collectors.toList());

        List<TeamDTO> teams = registrant.getEventParticipations().stream()
                .filter(p -> p.getTeam() != null)
                .map(p -> convertToTeamDTO(p.getTeam()))
                .distinct()
                .collect(Collectors.toList());

        return new ParticipantDetailDTO(
                registrant.getId(),
                registrant.getStellarId(),
                registrant.getName(),
                registrant.getEmail(),
                registrant.getPhone(),
                registrant.getCollege(),
                registrant.getYearOfStudy(),
                registrant.getGithubUrl(),
                registrant.getXpPoints(),
                participations,
                teams
        );
    }

    public List<ParticipantDashboardDTO> getEventParticipants(Long eventId) {
        return registrantRepository.findByEventId(eventId).stream()
                .map(this::convertToDashboardDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public void updateProgress(ProgressUpdateDTO update) {
        EventParticipation participation = participationRepository.findByEventIdAndRegistrantId(update.getEventId(), update.getRegistrantId())
                .orElseThrow(() -> new RuntimeException("Participation not found"));

        participation.setStatus(update.getStatus());
        participationRepository.save(participation);

        if (update.getPosition() != null || update.getScore() != null) {
            EventResult result = participation.getResult();
            if (result == null) {
                result = new EventResult();
                result.setParticipation(participation);
            }
            result.setPosition(update.getPosition());
            result.setXpAwarded(update.getScore());
            result.setNotes(update.getNotes());
            resultRepository.save(result);

            // Update user total XP if score is awarded
            if (update.getScore() != null) {
                xpService.recalculateTotalXP(update.getRegistrantId());
            }
        }
    }

    private ParticipantDashboardDTO convertToDashboardDTO(Registrant r) {
        List<String> eventNames = r.getEventParticipations().stream()
                .map(p -> p.getEvent().getName())
                .collect(Collectors.toList());
        List<ParticipationStatus> statuses = r.getEventParticipations().stream()
                .map(EventParticipation::getStatus)
                .collect(Collectors.toList());

        return new ParticipantDashboardDTO(
                r.getId(),
                r.getStellarId(),
                r.getName(),
                r.getEmail(),
                r.getCollege(),
                r.getXpPoints(),
                eventNames,
                statuses
        );
    }

    private EventParticipationDTO convertToParticipationDTO(EventParticipation p) {
        Integer position = p.getResult() != null ? p.getResult().getPosition() : null;
        Integer xpAwarded = p.getResult() != null ? p.getResult().getXpAwarded() : null;

        return new EventParticipationDTO(
                p.getEvent().getId(),
                p.getEvent().getName(),
                p.getStatus(),
                position,
                xpAwarded
        );
    }

    private TeamDTO convertToTeamDTO(Team t) {
        List<String> memberNames = t.getMembers().stream()
                .map(Registrant::getName)
                .collect(Collectors.toList());
        String leaderName = t.getLeader() != null ? t.getLeader().getName() : "N/A";

        return new TeamDTO(
                t.getId(),
                t.getTeamName(),
                t.getTeamCode(),
                leaderName,
                memberNames
        );
    }
}
