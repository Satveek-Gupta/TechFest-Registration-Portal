package com.techevent.dto;

import lombok.Data;
import java.util.List;

@Data
public class ParticipantProfileDTO {
    private Long id;
    private String name;
    private String email;
    private String college;
    private Integer xpPoints;
    private String stellarId;
    private String qrToken;
    private TeamInfo team;
    private List<EventInfo> events;

    @Data
    public static class TeamInfo {
        private String teamName;
        private String teamCode;
        private List<MemberInfo> members;
    }

    @Data
    public static class MemberInfo {
        private String name;
        private String email;
    }

    @Data
    public static class EventInfo {
        private Long participationId;
        private String eventName;
        private String eventType;
        private String status;
        private Integer position;
        private Integer xpAwarded;
    }
}
