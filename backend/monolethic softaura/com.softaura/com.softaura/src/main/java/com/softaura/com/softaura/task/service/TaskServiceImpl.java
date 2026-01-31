package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskDomain;
import com.softaura.com.softaura.task.repository.TaskRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class TaskServiceImpl implements TaskService {

    private final TaskRepository taskRepository;

    // ✅ Create master task
    @Override
    public Task createTask(Task task) {

        if (taskRepository.existsByTitleIgnoreCase(task.getTitle())) {
            throw new RuntimeException("Task with same title already exists");
        }

        log.info("Creating new task with title={}", task.getTitle());

        return taskRepository.save(task);
    }

    // ✅ Get all tasks (latest first)
    @Override
    public List<Task> getAllTasks() {
        return taskRepository.findAllOrderByCreatedAtDesc();
    }

    // ✅ Get tasks by domain
    @Override
    public List<Task> getTasksByDomain(TaskDomain domain) {
        return taskRepository.findByDomain(domain);
    }

    // ✅ Internal use (Assign Task API)
    @Override
    public Task getTaskById(Long taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() ->
                        new RuntimeException("Task not found with id: " + taskId));
    }
}
