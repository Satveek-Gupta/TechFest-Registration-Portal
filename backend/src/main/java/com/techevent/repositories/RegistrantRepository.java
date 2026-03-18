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
    
    // Custom query to find top 50 by XP points
    java.util.List<Registrant> findTop50ByOrderByXpPointsDesc();
}
