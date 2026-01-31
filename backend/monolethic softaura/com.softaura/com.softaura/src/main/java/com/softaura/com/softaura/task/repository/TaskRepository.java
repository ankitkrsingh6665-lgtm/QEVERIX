package com.softaura.com.softaura.task.repository;

import com.softaura.com.softaura.task.entity.Task;
import com.softaura.com.softaura.task.enums.TaskDomain;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    // 🔹 Domain wise tasks (Frontend / Backend etc.)
    List<Task> findByDomain(TaskDomain domain);

    // 🔹 Prevent duplicate task titles (case-insensitive)
    boolean existsByTitleIgnoreCase(String title);

    // 🔹 Fetch task safely by title (optional future use)
    Optional<Task> findByTitleIgnoreCase(String title);

    // 🔹 Latest tasks first (admin dashboard)
    @Query("SELECT t FROM Task t ORDER BY t.createdAt DESC")
    List<Task> findAllOrderByCreatedAtDesc();

    // 🔹 Domain + latest tasks (scalable filtering)
    @Query("""
            SELECT t FROM Task t
            WHERE (:domain IS NULL OR t.domain = :domain)
            ORDER BY t.createdAt DESC
           """)
    List<Task> findTasks(
            @Param("domain") TaskDomain domain
    );
}
