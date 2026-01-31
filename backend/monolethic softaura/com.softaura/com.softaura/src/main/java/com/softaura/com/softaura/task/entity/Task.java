package com.softaura.com.softaura.task.entity;

import com.softaura.com.softaura.task.TaskDomain;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(
        name = "tasks",
        indexes = {
                @Index(name = "idx_tasks_domain", columnList = "domain"),
                @Index(name = "idx_tasks_created_at", columnList = "created_at")
        }
)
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
    @Column(nullable = false, length = 150)
    private String title;

    // Detailed task description
    @Column(columnDefinition = "TEXT")
    private String description;

    // Domain of task (Frontend, Backend, DevOps etc.)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private TaskDomain domain;

    // Task deadline
    @Column(name = "deadline")
    private LocalDateTime deadline;

    // Admin created timestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    // 🔐 Ensure consistency
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
