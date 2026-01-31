//package com.softaura.com.softaura.intern.repository;
//
//import com.softaura.com.softaura.task.entity.InternTask;
//import org.springframework.data.jpa.repository.JpaRepository;
//
//import java.util.List;
//import java.util.Optional;
//
//public interface InternTaskRepository extends JpaRepository<InternTask, Long> {
//
//    List<InternTask> findByInternId(Long internId);
//
//    Optional<InternTask> findByInternIdAndTask_Id(
//            Long internId,
//            Long taskId
//    );
//}
