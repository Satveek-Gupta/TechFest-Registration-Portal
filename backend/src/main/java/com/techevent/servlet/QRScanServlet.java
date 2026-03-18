package com.techevent.servlet;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.techevent.dto.ParticipantProfileDTO;
import com.techevent.services.RegistrationService;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

import java.io.IOException;

@WebServlet(name = "QRScanServlet", urlPatterns = "/scan/*")
@RequiredArgsConstructor
public class QRScanServlet extends HttpServlet {

    private final RegistrationService registrationService;
    private final ObjectMapper objectMapper;

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        // Add CORS headers here since this is raw servlet
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
        
        try {
            String pathInfo = request.getPathInfo();
            if (pathInfo == null || pathInfo.equals("/")) {
                response.setStatus(HttpServletResponse.SC_BAD_REQUEST);
                response.getWriter().write("{\"error\": \"QR token required\"}");
                return;
            }
            
            String token = pathInfo.substring(1); // removes leading slash
            ParticipantProfileDTO profile = registrationService.getProfile(token);
            
            String jsonResponse = objectMapper.writeValueAsString(profile);
            response.setStatus(HttpServletResponse.SC_OK);
            response.getWriter().write(jsonResponse);
            
        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_NOT_FOUND);
            response.getWriter().write("{\"error\": \"" + e.getMessage() + "\"}");
        }
    }
    
    @Override
    protected void doOptions(HttpServletRequest request, HttpServletResponse response) {
        response.setHeader("Access-Control-Allow-Origin", "http://localhost:3000");
        response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
        response.setStatus(HttpServletResponse.SC_OK);
    }
}
