package com.teoyongsong.activitytracker.repository;

import com.teoyongsong.activitytracker.model.ActivityEntry;
import com.teoyongsong.activitytracker.model.ActivityType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface ActivityEntryRepository extends JpaRepository<ActivityEntry, Long> {

    List<ActivityEntry> findByActivityDateBetween(LocalDate startDate, LocalDate endDate);

    List<ActivityEntry> findByActivityTypeAndActivityDateBetween(ActivityType type, LocalDate startDate, LocalDate endDate);
}

