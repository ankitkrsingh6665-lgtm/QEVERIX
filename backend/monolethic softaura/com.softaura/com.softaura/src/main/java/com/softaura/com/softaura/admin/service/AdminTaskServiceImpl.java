package com.softaura.com.softaura.admin.service;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.admin.dto.ReviewTaskRequest;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.sprint.service.SprintService;
import com.softaura.com.softaura.task.entity.InternTask;
import com.softaura.com.softaura.task.repository.InternTaskRepository;
import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.TaskRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;   // ✅ REQUIRED IMPORT

@Service
@RequiredArgsConstructor
public class AdminTaskServiceImpl implements AdminTaskService {

    private final InternTaskRepository internTaskRepository;
    private final TaskRepository taskRepository;
    private final SprintService sprintService;

    @Override
    public InternTask assignTask(AssignTaskRequest request) {

        Long internId = request.getInternId();
        Long taskId = request.getTaskId();

        // 1️⃣ Task exist karta hai ya nahi
        Task task = taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        // 2️⃣ Same task same intern ko dobara assign na ho
        internTaskRepository
                .findByInternIdAndTaskId(internId, taskId)
                .ifPresent(it -> {
                    throw new RuntimeException(
                            "Task already assigned to this intern"
                    );
                });

        // GET CURRENT SPRING ENTITY
        Sprint currentSprint = sprintService.getCurrentSprintEntity();

        InternTask internTask = InternTask.builder()
                .internId(internId)
                .taskId(task.getId())
                .title(task.getTitle())
                .description(task.getDescription())
                .deadline(task.getDeadline())
                .maxMarks(request.getMaxMarks())
                .status(TaskStatus.ASSIGNED)
                .sprint(currentSprint)
                .build();



        return internTaskRepository.save(internTask);
    }

    @Override
    @Transactional
    public InternTask reviewTask(Long internTaskId, ReviewTaskRequest request) {

        InternTask task = internTaskRepository.findById(internTaskId)
                .orElseThrow(() ->
                        new IllegalStateException("Intern task not found with id: " + internTaskId)
                );

        // 🔒 State validation
        if (task.getStatus() != TaskStatus.SUBMITTED) {
            throw new IllegalStateException(
                    "Task in status " + task.getStatus() + " cannot be reviewed"
            );
        }

        // 🔍 Score validation
        if (request.getScore() == null) {
            throw new IllegalArgumentException("Score is required for review");
        }

        if (task.getMaxMarks() != null && request.getScore() > task.getMaxMarks()) {
            throw new IllegalArgumentException(
                    "Score cannot be greater than max marks: " + task.getMaxMarks()
            );
        }

        task.setScore(request.getScore());
        task.setFeedback(request.getFeedback());
        task.setStatus(TaskStatus.REVIEWED);
        task.setReviewedAt(LocalDateTime.now());

        return internTaskRepository.save(task);
    }


    @Override
    public List<InternTask> getAllTasks() {
        return internTaskRepository.findAll();


    }

    @Override
    public InternTask getTaskById(Long internTaskId) {
        return internTaskRepository.findById(internTaskId)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "Intern task not found with id: " + internTaskId
                        )
                );
    }

}
