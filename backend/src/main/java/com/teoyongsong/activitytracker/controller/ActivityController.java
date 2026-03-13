package com.teoyongsong.activitytracker.controller;

import com.teoyongsong.activitytracker.dto.ActivityEntryRequest;
import com.teoyongsong.activitytracker.dto.ActivityEntryResponse;
import com.teoyongsong.activitytracker.service.ActivityService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityController {

    private final ActivityService activityService;

    public ActivityController(ActivityService activityService) {
        this.activityService = activityService;
    }

    @PostMapping
    public ResponseEntity<ActivityEntryResponse> create(@Valid @RequestBody ActivityEntryRequest request) {
        return ResponseEntity.ok(activityService.createEntry(request));
    }

    @GetMapping
    public ResponseEntity<List<ActivityEntryResponse>> list(
            @RequestParam("startDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam("endDate") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate
    ) {
        return ResponseEntity.ok(activityService.getEntries(startDate, endDate));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        activityService.deleteEntry(id);
        return ResponseEntity.noContent().build();
    }
}

