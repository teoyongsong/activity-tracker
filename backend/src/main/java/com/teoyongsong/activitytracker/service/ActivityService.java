package com.teoyongsong.activitytracker.service;

import com.teoyongsong.activitytracker.dto.ActivityEntryRequest;
import com.teoyongsong.activitytracker.dto.ActivityEntryResponse;
import com.teoyongsong.activitytracker.model.ActivityEntry;
import com.teoyongsong.activitytracker.model.ActivityType;
import com.teoyongsong.activitytracker.repository.ActivityEntryRepository;
import com.teoyongsong.activitytracker.repository.ActivityTypeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActivityService {

    private final ActivityEntryRepository entryRepository;
    private final ActivityTypeRepository typeRepository;

    public ActivityService(ActivityEntryRepository entryRepository,
                           ActivityTypeRepository typeRepository) {
        this.entryRepository = entryRepository;
        this.typeRepository = typeRepository;
    }

    @Transactional
    public ActivityEntryResponse createEntry(ActivityEntryRequest request) {
        ActivityType type = typeRepository
                .findByNameIgnoreCase(request.getActivityTypeName())
                .orElseThrow(() -> new IllegalArgumentException("Unknown activity type: " + request.getActivityTypeName()));

        if (request.getEndTime().isBefore(request.getStartTime())) {
            throw new IllegalArgumentException("End time must be after start time");
        }

        long duration = ChronoUnit.MINUTES.between(request.getStartTime(), request.getEndTime());

        ActivityEntry entry = new ActivityEntry();
        entry.setActivityType(type);
        entry.setActivityDate(request.getActivityDate());
        entry.setStartTime(request.getStartTime());
        entry.setEndTime(request.getEndTime());
        entry.setDurationMinutes((int) duration);
        entry.setTaskDescription(request.getTaskDescription());

        ActivityEntry saved = entryRepository.save(entry);
        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<ActivityEntryResponse> getEntries(LocalDate startDate, LocalDate endDate) {
        List<ActivityEntry> entries = entryRepository.findByActivityDateBetween(startDate, endDate);
        return entries.stream().map(this::toResponse).collect(Collectors.toList());
    }

    @Transactional
    public void deleteEntry(Long id) {
        entryRepository.deleteById(id);
    }

    private ActivityEntryResponse toResponse(ActivityEntry entry) {
        return new ActivityEntryResponse(
                entry.getId(),
                entry.getActivityType().getName(),
                entry.getActivityType().getColorHex(),
                entry.getActivityDate(),
                entry.getDurationMinutes(),
                entry.getStartTime(),
                entry.getEndTime(),
                entry.getTaskDescription()
        );
    }
}

