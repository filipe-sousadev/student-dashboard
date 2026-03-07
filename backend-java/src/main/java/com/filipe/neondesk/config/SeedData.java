package com.filipe.neondesk.config;

import com.filipe.neondesk.auth.PasswordHasher;
import com.filipe.neondesk.auth.Role;
import com.filipe.neondesk.crm.Customer;
import com.filipe.neondesk.crm.CustomerRepository;
import com.filipe.neondesk.crm.CustomerStatus;
import com.filipe.neondesk.school.Student;
import com.filipe.neondesk.school.StudentRepository;
import com.filipe.neondesk.school.StudentStatus;
import com.filipe.neondesk.tenant.Tenant;
import com.filipe.neondesk.tenant.TenantPlan;
import com.filipe.neondesk.tenant.TenantRepository;
import com.filipe.neondesk.user.User;
import com.filipe.neondesk.user.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SeedData {

    @Bean
    public CommandLineRunner seed(
            TenantRepository tenantRepo,
            UserRepository userRepo,
            StudentRepository studentRepo,
            CustomerRepository customerRepo
    ) {
        return args -> {
            if (tenantRepo.count() > 0 || userRepo.count() > 0) return;

            String tenantId = "demo-school";
            tenantRepo.save(new Tenant(tenantId, "Demo School", TenantPlan.PRO));

            String hash = PasswordHasher.hash("admin123");
            User admin = new User(tenantId, "admin@demo.com", hash, Role.ADMIN);
            userRepo.save(admin);

            studentRepo.save(new Student(tenantId, "Ana Souza", "ana@demo.com", "Mathematics", StudentStatus.ACTIVE));
            studentRepo.save(new Student(tenantId, "Carlos Lima", "carlos@demo.com", "Physics", StudentStatus.INACTIVE));
            studentRepo.save(new Student(tenantId, "Mariana Rocha", "mariana@demo.com", "Engineering", StudentStatus.ACTIVE));

            customerRepo.save(new Customer(tenantId, "ACME Corp", "contact@acme.com", "ACME", CustomerStatus.ACTIVE));
            customerRepo.save(new Customer(tenantId, "Beta Leads", "hello@beta.com", "Beta", CustomerStatus.LEAD));
        };
    }
}
