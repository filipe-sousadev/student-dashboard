package com.filipe.neondesk.auth;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MeController {
    @GetMapping("/me")
    public UserPrincipal me(org.springframework.security.core.Authentication auth) {
        return (UserPrincipal) auth.getPrincipal();
    }
}
