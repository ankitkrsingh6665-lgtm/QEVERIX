package com.softaura.com.softaura.task.service;

import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskDomain;

import java.util.List;

public interface TaskService {

    // 🔹 Create new master task (Admin)
    Task createTask(Task task);

    // 🔹 Get all tasks (Admin)
    List<Task> getAllTasks();

    // 🔹 Get tasks by domain (Frontend / Backend etc.)
    List<Task> getTasksByDomain(TaskDomain domain);

    // 🔹 Get task by id (internal use – assign task)
    Task getTaskById(Long taskId);
}
