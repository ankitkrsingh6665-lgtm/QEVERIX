package com.softaura.com.softaura.admin.service;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.intern.entity.InternTask;
import com.softaura.com.softaura.intern.repository.InternTaskRepository;
import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AdminTaskServiceImpl implements AdminTaskService {

    private final InternTaskRepository internTaskRepository;
    private final TaskRepository taskRepository;

    @Override
    public InternTask assignTask(AssignTaskRequest request) {

        // 1️⃣ Task exist karta hai ya nahi
        Task task = taskRepository.findById(request.getTaskId())
                .orElseThrow(() ->
                        new RuntimeException("Task not found"));

        // 2️⃣ Same task same intern ko dobara assign na ho
        internTaskRepository
                .findByInternIdAndTask_Id(
                        request.getInternId(),
                        request.getTaskId()
                )
                .ifPresent(it -> {
                    throw new RuntimeException(
                            "Task already assigned to this intern"
                    );
                });

        // 3️⃣ Assignment create karo
        InternTask internTask = InternTask.builder()
                .internId(request.getInternId())
                .task(task)                 // FK set
                .maxMarks(request.getMaxMarks())
                .status(TaskStatus.ASSIGNED)
                .build();

        // 4️⃣ Save in intern_tasks table
        return internTaskRepository.save(internTask);
    }
}
