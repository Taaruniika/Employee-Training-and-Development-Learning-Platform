package com.examly.springapp.config;

import com.examly.springapp.model.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

@Service
public class JwtService {
    private final String secret;

    public JwtService(@Value("${jwt.secret:training-secret-key}") String secret) {
        this.secret = secret;
    }

    public String generateToken(User user) {
        long now = System.currentTimeMillis();
        String header = base64UrlEncode("{\"alg\":\"HS256\",\"typ\":\"JWT\"}");
        String payload = base64UrlEncode("{\"sub\":\"" + user.getEmail() + "\",\"role\":\"" + user.getRole() + "\",\"iat\":" + now + "}");
        String signature = sign(header + "." + payload);
        return header + "." + payload + "." + signature;
    }

    public String extractEmail(String token) {
        if (token == null || token.split("\\.").length != 3) {
            return null;
        }
        String payload = token.split("\\.")[1];
        String decoded = new String(Base64.getUrlDecoder().decode(payload), StandardCharsets.UTF_8);
        int start = decoded.indexOf("\"sub\":\"") + 7;
        int end = decoded.indexOf('"', start);
        return decoded.substring(start, end);
    }

    public boolean isTokenValid(String token, User user) {
        String email = extractEmail(token);
        return email != null && email.equals(user.getEmail()) && !isExpired(token);
    }

    private boolean isExpired(String token) {
        if (token == null || token.split("\\.").length != 3) {
            return true;
        }
        String payload = token.split("\\.")[1];
        String decoded = new String(Base64.getUrlDecoder().decode(payload), StandardCharsets.UTF_8);
        int start = decoded.indexOf("\"iat\":") + 6;
        int end = decoded.indexOf('}', start);
        if (start < 6 || end < 0) {
            return true;
        }
        long issuedAt = Long.parseLong(decoded.substring(start, end));
        return System.currentTimeMillis() - issuedAt > 86_400_000L;
    }

    private String sign(String value) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec secretSpec = new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256");
            mac.init(secretSpec);
            return Base64.getUrlEncoder().withoutPadding().encodeToString(mac.doFinal(value.getBytes(StandardCharsets.UTF_8)));
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            throw new IllegalStateException("Failed to sign token", e);
        }
    }

    private String base64UrlEncode(String value) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(value.getBytes(StandardCharsets.UTF_8));
    }
}
