package com.filipe.neondesk;

import com.filipe.neondesk.config.DotenvLoader;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class NeonDeskApplication {
    public static void main(String[] args) {
        DotenvLoader.loadIfPresent();
        SpringApplication.run(NeonDeskApplication.class, args);
    }
}
