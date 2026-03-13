package com.teoyongsong.activitytracker.config;

import com.teoyongsong.activitytracker.model.ActivityType;
import com.teoyongsong.activitytracker.repository.ActivityTypeRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initActivityTypes(ActivityTypeRepository repository) {
        return args -> {
            createIfMissing(repository, "Earning", "#4CAF50");
            createIfMissing(repository, "Learning", "#2196F3");
            createIfMissing(repository, "Health", "#FF9800");
            createIfMissing(repository, "Leisure", "#9C27B0");
        };
    }

    private void createIfMissing(ActivityTypeRepository repository, String name, String colorHex) {
        repository.findByNameIgnoreCase(name)
                .orElseGet(() -> repository.save(new ActivityType(name, colorHex)));
    }
}

