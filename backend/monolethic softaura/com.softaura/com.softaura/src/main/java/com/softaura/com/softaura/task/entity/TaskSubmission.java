package com.softaura.com.softaura.task.entity;

import com.softaura.com.softaura.task.enums.TaskStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "task_submissions")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskSubmission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Intern who submitted task
    @Column(nullable = false)
    private Long internId;

    // Task reference
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id", nullable = false)
    private Task task;

    // Submitted file / github / drive link
    @Column(columnDefinition = "TEXT")
    private String submissionUrl;

    // Task status
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status;

    // Score given by admin
    private Integer score;

    // Admin feedback
    @Column(columnDefinition = "TEXT")
    private String feedback;

    // Timestamps
    private LocalDateTime submittedAt;
    private LocalDateTime reviewedAt;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.status = TaskStatus.ASSIGNED;
    }
}
