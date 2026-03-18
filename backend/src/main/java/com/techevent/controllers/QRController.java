package com.techevent.controllers;

import com.techevent.services.QRCodeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/qr")
@RequiredArgsConstructor
public class QRController {

    private final QRCodeService qrCodeService;

    @GetMapping(value = "/{qrToken}", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> getQRCode(@PathVariable String qrToken) {
        byte[] image = qrCodeService.generateQR(qrToken);
        return ResponseEntity.ok().contentType(MediaType.IMAGE_PNG).body(image);
    }

    @GetMapping("/{qrToken}/download")
    public ResponseEntity<byte[]> downloadQRCode(@PathVariable String qrToken) {
        byte[] image = qrCodeService.generateQR(qrToken);
        
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.IMAGE_PNG);
        headers.setContentDispositionFormData("attachment", "qrcode.png");
        
        return ResponseEntity.ok().headers(headers).body(image);
    }
}
