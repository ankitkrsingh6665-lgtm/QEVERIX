package com.softaura.com.softaura.task.repository;

import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskDomain;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByDomain(TaskDomain domain);

    boolean existsByTitle(String title);
}
