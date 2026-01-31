package com.softaura.com.softaura.intern.entity;

import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskStatus;
import jakarta.persistence.*;
import lombok.*;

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

    // kaunsa task assign hua (FK)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "task_id", nullable = false)
    private Task task;

    @Column(name = "max_marks")
    private Integer maxMarks;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TaskStatus status; // ASSIGNED, SUBMITTED, REVIEWED

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
