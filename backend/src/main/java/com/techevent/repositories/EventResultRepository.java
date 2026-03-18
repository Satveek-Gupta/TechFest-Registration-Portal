package com.techevent.repositories;

import com.techevent.models.EventResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface EventResultRepository extends JpaRepository<EventResult, Long> {
    List<EventResult> findByParticipationRegistrantIdOrderByXpAwardedDesc(Long registrantId);
    Optional<EventResult> findByParticipationId(Long participationId);
}
