package com.techevent.services;

import com.techevent.models.EventParticipation;
import com.techevent.models.EventResult;
import com.techevent.models.Registrant;
import com.techevent.models.ParticipationStatus;
import com.techevent.repositories.EventParticipationRepository;
import com.techevent.repositories.EventResultRepository;
import com.techevent.repositories.RegistrantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class XPService {

    private final EventParticipationRepository participationRepository;
    private final EventResultRepository resultRepository;
    private final RegistrantRepository registrantRepository;

    public int calculateXP(int position, int maxXP) {
        return switch (position) {
            case 1 -> maxXP; // 100%
            case 2 -> (int) (maxXP * 0.75);
            case 3 -> (int) (maxXP * 0.50);
            default -> (int) (maxXP * 0.25); // Participation
        };
    }

    @Transactional
    public EventResult recordResult(Long participationId, int position, String notes) {
        EventParticipation participation = participationRepository.findById(participationId)
                .orElseThrow(() -> new RuntimeException("Participation not found"));
                
        if (resultRepository.findByParticipationId(participationId).isPresent()) {
            throw new RuntimeException("Result already recorded for this participation");
        }
        
        participation.setStatus(ParticipationStatus.COMPLETED);
        participationRepository.save(participation);
        
        int xpEarned = calculateXP(position, participation.getEvent().getMaxXp());
        
        EventResult result = new EventResult();
        result.setParticipation(participation);
        result.setPosition(position);
        result.setXpAwarded(xpEarned);
        result.setNotes(notes);
        
        EventResult savedResult = resultRepository.save(result);
        
        // Distribute XP
        if (participation.getRegistrant() != null) {
            Registrant reg = participation.getRegistrant();
            reg.setXpPoints(reg.getXpPoints() + xpEarned);
            registrantRepository.save(reg);
        } else if (participation.getTeam() != null) {
            for (Registrant member : participation.getTeam().getMembers()) {
                member.setXpPoints(member.getXpPoints() + xpEarned);
                registrantRepository.save(member);
            }
        }
        
        return savedResult;
    }

    @Transactional
    public void recalculateTotalXP(Long registrantId) {
        Registrant registrant = registrantRepository.findById(registrantId)
                .orElseThrow(() -> new RuntimeException("Registrant not found"));
        
        int totalXp = participationRepository.findByRegistrantId(registrantId).stream()
                .filter(p -> p.getResult() != null)
                .mapToInt(p -> p.getResult().getXpAwarded())
                .sum();
        
        registrant.setXpPoints(totalXp);
        registrantRepository.save(registrant);
    }
}
