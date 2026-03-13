package com.teoyongsong.activitytracker.dto;

import java.time.LocalDate;
import java.time.LocalTime;

public class ActivityEntryResponse {

    private Long id;
    private String activityTypeName;
    private String activityTypeColorHex;
    private LocalDate activityDate;
    private Integer durationMinutes;
    private LocalTime startTime;
    private LocalTime endTime;
    private String taskDescription;

    public ActivityEntryResponse() {
    }

    public ActivityEntryResponse(Long id,
                                 String activityTypeName,
                                 String activityTypeColorHex,
                                 LocalDate activityDate,
                                 Integer durationMinutes,
                                 LocalTime startTime,
                                 LocalTime endTime,
                                 String taskDescription) {
        this.id = id;
        this.activityTypeName = activityTypeName;
        this.activityTypeColorHex = activityTypeColorHex;
        this.activityDate = activityDate;
        this.durationMinutes = durationMinutes;
        this.startTime = startTime;
        this.endTime = endTime;
        this.taskDescription = taskDescription;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getActivityTypeName() {
        return activityTypeName;
    }

    public void setActivityTypeName(String activityTypeName) {
        this.activityTypeName = activityTypeName;
    }

    public String getActivityTypeColorHex() {
        return activityTypeColorHex;
    }

    public void setActivityTypeColorHex(String activityTypeColorHex) {
        this.activityTypeColorHex = activityTypeColorHex;
    }

    public LocalDate getActivityDate() {
        return activityDate;
    }

    public void setActivityDate(LocalDate activityDate) {
        this.activityDate = activityDate;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalTime startTime) {
        this.startTime = startTime;
    }

    public LocalTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalTime endTime) {
        this.endTime = endTime;
    }

    public String getTaskDescription() {
        return taskDescription;
    }

    public void setTaskDescription(String taskDescription) {
        this.taskDescription = taskDescription;
    }
}

