package com.softaura.com.softaura.task.repository;

import com.softaura.com.softaura.intern.entity.InternProfile;
import com.softaura.com.softaura.sprint.entity.Sprint;
import com.softaura.com.softaura.task.entity.InternTask;
import com.softaura.com.softaura.task.enums.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface InternTaskRepository extends JpaRepository<InternTask, Long> {

    // 🔹 Intern dashboard: uske saare tasks
    List<InternTask> findByInternId(Long internId);

//    // 🔹 Status wise (ASSIGNED / SUBMITTED / REVIEWED)
//    List<InternTask> findByInternIdAndStatus(
//            Long internId,
//            TaskStatus status
//    );

    // 🔹 Duplicate assignment check (FIXED)
    Optional<InternTask> findByInternIdAndTaskId(
            Long internId,
            Long taskId
    );

    Optional<InternTask> findByIdAndInternId(Long id, Long internId);


    // 1️⃣ Total tasks assigned to intern
    long countByInternId(Long internId);

    // 2️⃣ Tasks by status
    long countByInternIdAndStatus(Long internId, TaskStatus status);


   List <InternTask> findByInternIdAndSprint(Long internId, Sprint currentSprint);
}


