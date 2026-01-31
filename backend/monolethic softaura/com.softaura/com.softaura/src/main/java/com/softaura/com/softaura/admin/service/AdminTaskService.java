package com.softaura.com.softaura.admin.service;

import com.softaura.com.softaura.admin.dto.AssignTaskRequest;
import com.softaura.com.softaura.intern.entity.InternTask;

public interface AdminTaskService {

    InternTask assignTask(AssignTaskRequest request);
}
