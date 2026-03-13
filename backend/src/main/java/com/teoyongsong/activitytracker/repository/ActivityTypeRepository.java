package com.teoyongsong.activitytracker.repository;

import com.teoyongsong.activitytracker.model.ActivityType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ActivityTypeRepository extends JpaRepository<ActivityType, Long> {

    Optional<ActivityType> findByNameIgnoreCase(String name);
}

