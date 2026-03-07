package com.filipe.neondesk.config;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.util.HashMap;
import java.util.Map;

public final class DotenvLoader {

    private DotenvLoader() {
    }

    public static void loadIfPresent() {
        try {
            File envFile = new File("../.env");
            if (!envFile.exists()) {
                envFile = new File(".env");
            }
            if (!envFile.exists()) {
                return;
            }

            Map<String, String> values = parse(envFile);

            for (Map.Entry<String, String> entry : values.entrySet()) {
                if (System.getProperty(entry.getKey()) == null && System.getenv(entry.getKey()) == null) {
                    System.setProperty(entry.getKey(), entry.getValue());
                }
            }
        } catch (Exception ignored) {
        }
    }

    private static Map<String, String> parse(File file) throws Exception {
        Map<String, String> map = new HashMap<>();

        try (BufferedReader br = new BufferedReader(new FileReader(file))) {
            String line;

            while ((line = br.readLine()) != null) {
                line = line.trim();

                if (line.isEmpty() || line.startsWith("#")) {
                    continue;
                }

                int idx = line.indexOf('=');
                if (idx <= 0) {
                    continue;
                }

                String key = line.substring(0, idx).trim();
                String val = line.substring(idx + 1).trim();

                if ((val.startsWith("\"") && val.endsWith("\"")) || (val.startsWith("'") && val.endsWith("'"))) {
                    val = val.substring(1, val.length() - 1);
                }

                map.put(key, val);
            }
        }

        return map;
    }
}