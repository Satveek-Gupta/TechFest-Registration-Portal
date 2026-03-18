package com.techevent.services;

import com.techevent.dto.ParticipantProfileDTO;
import com.techevent.dto.RegistrantDTO;
import com.techevent.dto.TeamRegistrationDTO;
import com.techevent.models.EventParticipation;
import com.techevent.models.Registrant;
import com.techevent.models.Team;
import com.techevent.repositories.RegistrantRepository;
import com.techevent.repositories.TeamRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final RegistrantRepository registrantRepository;
    private final TeamRepository teamRepository;

    @Transactional
    public Registrant registerIndividual(RegistrantDTO dto) {
        if (registrantRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered: " + dto.getEmail());
        }
        
        Registrant registrant = new Registrant();
        registrant.setName(dto.getName());
        registrant.setEmail(dto.getEmail());
        registrant.setPhone(dto.getPhone());
        registrant.setCollege(dto.getCollege());
        registrant.setYearOfStudy(dto.getYearOfStudy());
        registrant.setGithubUrl(dto.getGithubUrl());
        return registrantRepository.save(registrant);
    }

    @Transactional
    public Team registerTeam(TeamRegistrationDTO dto) {
        Registrant leader = registrantRepository.findByEmail(dto.getLeaderEmail())
                .orElseThrow(() -> new RuntimeException("Leader email not found. Please register individual first."));
                
        List<Registrant> members = new ArrayList<>();
        members.add(leader);
        
        for (String email : dto.getMemberEmails()) {
            if (!email.equals(leader.getEmail())) {
                Registrant member = registrantRepository.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("Member email not found: " + email + ". All members must register individually first."));
                members.add(member);
            }
        }
        
        if (members.size() < 2 || members.size() > 5) {
            throw new RuntimeException("Team size must be between 2 and 5 members.");
        }
        
        Team team = new Team();
        team.setTeamName(dto.getTeamName());
        team.setTeamCode(UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        team.setLeader(leader);
        team.setMembers(members);
        
        return teamRepository.save(team);
    }

    public ParticipantProfileDTO getProfile(String qrToken) {
        Registrant reg = registrantRepository.findByQrToken(qrToken)
                .orElseThrow(() -> new RuntimeException("Participant not found"));
                
        ParticipantProfileDTO profile = new ParticipantProfileDTO();
        profile.setId(reg.getId());
        profile.setName(reg.getName());
        profile.setEmail(reg.getEmail());
        profile.setCollege(reg.getCollege());
        profile.setXpPoints(reg.getXpPoints());
        profile.setQrToken(reg.getQrToken());
        profile.setStellarId(reg.getStellarId());
        
        // Find if they are in any team (just picking first one for display)
        // Note: A more robust impl would list all teams, but this fits the simple display model
        Team team = teamRepository.findAll().stream()
                .filter(t -> t.getMembers().contains(reg))
                .findFirst()
                .orElse(null);
                
        if (team != null) {
            ParticipantProfileDTO.TeamInfo tInfo = new ParticipantProfileDTO.TeamInfo();
            tInfo.setTeamName(team.getTeamName());
            tInfo.setTeamCode(team.getTeamCode());
            tInfo.setMembers(team.getMembers().stream().map(m -> {
                ParticipantProfileDTO.MemberInfo minfo = new ParticipantProfileDTO.MemberInfo();
                minfo.setName(m.getName());
                minfo.setEmail(m.getEmail());
                return minfo;
            }).collect(Collectors.toList()));
            profile.setTeam(tInfo);
        }
        
        if (reg.getEventParticipations() != null) {
            profile.setEvents(reg.getEventParticipations().stream().map(ep -> {
                ParticipantProfileDTO.EventInfo eInfo = new ParticipantProfileDTO.EventInfo();
                eInfo.setParticipationId(ep.getId());
                eInfo.setEventName(ep.getEvent().getName());
                eInfo.setEventType(ep.getEvent().getType().name());
                eInfo.setStatus(ep.getStatus().name());
                if (ep.getResult() != null) {
                    eInfo.setPosition(ep.getResult().getPosition());
                    eInfo.setXpAwarded(ep.getResult().getXpAwarded());
                }
                return eInfo;
            }).collect(Collectors.toList()));
        }
        return profile;
    }
    
    public Registrant getById(Long id) {
        return registrantRepository.findById(id).orElseThrow(() -> new RuntimeException("Registrant not found"));
    }

    public String authenticate(String email) {
        Registrant reg = registrantRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Email not registered in the system."));
        return reg.getQrToken();
    }
}
