package com.techevent.repositories;

import com.techevent.models.EventParticipation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EventParticipationRepository extends JpaRepository<EventParticipation, Long> {
    Optional<EventParticipation> findByEventIdAndRegistrantId(Long eventId, Long registrantId);
    Optional<EventParticipation> findByEventIdAndTeamId(Long eventId, Long teamId);
    List<EventParticipation> findByEventId(Long eventId);
    List<EventParticipation> findByRegistrantId(Long registrantId);
    List<EventParticipation> findByTeamId(Long teamId);
}
