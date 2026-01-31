package com.softaura.com.softaura.admin.service;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.admin.dto.ReviewTaskRequest;
import com.softaura.com.softaura.task.entity.InternTask;

import java.util.List;

public interface AdminTaskService {

    InternTask assignTask(AssignTaskRequest request);

    InternTask reviewTask (
            Long internTaskId,
            ReviewTaskRequest request
    );

   List<InternTask> getAllTasks(

   );


    InternTask getTaskById(Long internTaskId);

}


