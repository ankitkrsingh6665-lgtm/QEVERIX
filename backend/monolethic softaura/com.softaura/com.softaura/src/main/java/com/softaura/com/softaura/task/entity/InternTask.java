package com.softaura.com.softaura.task.entity;

import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.task.enums.TaskStatus;
import jakarta.persistence.*;
import lombok.*;

import javax.swing.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "intern_tasks")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // kis intern ko assign hua
    @Column(name = "intern_id", nullable = false)
    private Long internId;

    // master task reference (optional join)
    @Column(name = "task_id")
    private Long taskId;

    // snapshot data (ADMIN assign time)
    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    private LocalDateTime deadline;
    // for spring module  start========
    // change date : 29 -01-2026
    //  SPRINT MAPPING (CORRECT)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sprint_id", nullable = false)
    private Sprint sprint;

    // end

    @Column(name = "max_marks")
    private Integer maxMarks;

    private Integer score;
@Column(columnDefinition = "TEXT")
    private String feedback;

    private LocalDateTime reviewedAt;



//    @Enumerated(EnumType.STRING)
//    @Column(length = 20, nullable = false)
//    private String status; // ASSIGNED, SUBMITTED, REVIEWED

    // ✅ ENUM FIX
    @Enumerated(EnumType.STRING)
    @Column(length = 20, nullable = false)
    private TaskStatus status;   // ASSIGNED, SUBMITTED, REVIEWED

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "submission_link", columnDefinition = "TEXT")
    private String submissionLink;

    @Column(name = "submitted_at")
    private LocalDateTime submittedAt;

    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.status = TaskStatus.valueOf("ASSIGNED");
    }
}
