package com.softaura.com.softaura.task.entity;

import com.softaura.com.softaura.task.TaskDomain;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "tasks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Task {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Task title shown in dashboard
    @Column(nullable = false)
    private String title;

    // Detailed task description
    @Column(columnDefinition = "TEXT")
    private String description;

    // Domain of task (Frontend, Backend etc.)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskDomain domain;

    // Task deadline
    private LocalDateTime deadline;

    // Admin created timestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
