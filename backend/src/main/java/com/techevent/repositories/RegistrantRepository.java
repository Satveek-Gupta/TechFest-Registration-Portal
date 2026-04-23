package com.techevent.repositories;

import com.techevent.models.Registrant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RegistrantRepository extends JpaRepository<Registrant, Long> {
    Optional<Registrant> findByQrToken(String qrToken);
    Optional<Registrant> findByEmail(String email);
    Optional<Registrant> findByStellarId(String stellarId);
    
    @org.springframework.data.jpa.repository.Query("SELECT DISTINCT r FROM Registrant r " +
           "LEFT JOIN r.eventParticipations ep " +
           "WHERE (:name IS NULL OR LOWER(r.name) LIKE LOWER(CONCAT('%', :name, '%'))) " +
           "AND (:eventId IS NULL OR ep.event.id = :eventId) " +
           "AND (:status IS NULL OR ep.status = :status)")
    org.springframework.data.domain.Page<Registrant> findWithFilters(
            @org.springframework.data.repository.query.Param("name") String name,
            @org.springframework.data.repository.query.Param("eventId") Long eventId,
            @org.springframework.data.repository.query.Param("status") com.techevent.models.ParticipationStatus status,
            org.springframework.data.domain.Pageable pageable);

    java.util.List<Registrant> findTop50ByOrderByXpPointsDesc();

    @org.springframework.data.jpa.repository.Query("SELECT r FROM Registrant r " +
           "JOIN r.eventParticipations ep " +
           "WHERE ep.event.id = :eventId")
    java.util.List<Registrant> findByEventId(@org.springframework.data.repository.query.Param("eventId") Long eventId);
}
