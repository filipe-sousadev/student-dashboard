package com.filipe.neondesk.exception;

import java.time.Instant;
import java.util.Map;

public class ApiError {
    public String message;
    public String path;
    public Instant timestamp = Instant.now();
    public Map<String,String> fieldErrors;

    public ApiError(String message, String path, Map<String,String> fieldErrors) {
        this.message = message;
        this.path = path;
        this.fieldErrors = fieldErrors;
    }
}
