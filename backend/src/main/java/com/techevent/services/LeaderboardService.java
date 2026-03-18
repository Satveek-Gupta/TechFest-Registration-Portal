package com.techevent.services;

import com.techevent.models.Registrant;
import com.techevent.repositories.RegistrantRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaderboardService {

    private final RegistrantRepository registrantRepository;

    public List<Registrant> getLeaderboard() {
        return registrantRepository.findTop50ByOrderByXpPointsDesc();
    }
}
