package com.filipe.neondesk.auth;

import com.filipe.neondesk.config.DotenvLoader;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Base64;
import java.util.Map;

public class JwtService {

    private final String secret;
    private final long expiresMinutes;

    public JwtService() {
        DotenvLoader.loadIfPresent();
        this.secret = System.getProperty("JWT_SECRET", "change_me");
        this.expiresMinutes = Long.parseLong(System.getProperty("JWT_EXPIRES_MINUTES", "720"));
    }

    public String sign(String userId, String tenantId, Role role) {
        long exp = Instant.now().plusSeconds(expiresMinutes * 60).getEpochSecond();

        String headerJson = "{\"alg\":\"HS256\",\"typ\":\"JWT\"}";
        String payloadJson = "{\"sub\":\"" + esc(userId) + "\",\"tenantId\":\"" + esc(tenantId) + "\",\"role\":\"" + role.name() + "\",\"exp\":" + exp + "}";

        String header = b64Url(headerJson.getBytes(StandardCharsets.UTF_8));
        String payload = b64Url(payloadJson.getBytes(StandardCharsets.UTF_8));
        String data = header + "." + payload;
        String sig = hmacSha256(data, secret);

        return data + "." + sig;
    }

    public Map<String, String> verify(String token) {
        try {
            String[] parts = token.split("\\.");
            if (parts.length != 3) return null;

            String data = parts[0] + "." + parts[1];
            String expected = hmacSha256(data, secret);
            if (!constantTimeEquals(expected, parts[2])) return null;

            String payloadJson = new String(Base64.getUrlDecoder().decode(parts[1]), StandardCharsets.UTF_8);

            String sub = extract(payloadJson, "sub");
            String tenantId = extract(payloadJson, "tenantId");
            String role = extract(payloadJson, "role");
            String expStr = extractNumber(payloadJson, "exp");

            if (sub == null || tenantId == null || role == null || expStr == null) return null;

            long exp = Long.parseLong(expStr);
            long now = Instant.now().getEpochSecond();
            if (now > exp) return null;

            return Map.of(
                    "sub", sub,
                    "tenantId", tenantId,
                    "role", role
            );
        } catch (Exception e) {
            return null;
        }
    }

    private static String extract(String json, String key) {
        String pattern = "\"" + key + "\":\"";
        int i = json.indexOf(pattern);
        if (i < 0) return null;
        int start = i + pattern.length();
        int end = json.indexOf("\"", start);
        if (end < 0) return null;
        return json.substring(start, end);
    }

    private static String extractNumber(String json, String key) {
        String pattern = "\"" + key + "\":";
        int i = json.indexOf(pattern);
        if (i < 0) return null;
        int start = i + pattern.length();
        int end = start;
        while (end < json.length() && Character.isDigit(json.charAt(end))) {
            end++;
        }
        return json.substring(start, end);
    }

    private static String esc(String s) {
        return s.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    private static String b64Url(byte[] bytes) {
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private static String hmacSha256(String data, String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] sig = mac.doFinal(data.getBytes(StandardCharsets.UTF_8));
            return b64Url(sig);
        } catch (Exception e) {
            throw new RuntimeException("HMAC error", e);
        }
    }

    private static boolean constantTimeEquals(String a, String b) {
        if (a == null || b == null) return false;
        byte[] aa = a.getBytes(StandardCharsets.UTF_8);
        byte[] bb = b.getBytes(StandardCharsets.UTF_8);
        if (aa.length != bb.length) return false;
        int r = 0;
        for (int i = 0; i < aa.length; i++) {
            r |= aa[i] ^ bb[i];
        }
        return r == 0;
    }
}