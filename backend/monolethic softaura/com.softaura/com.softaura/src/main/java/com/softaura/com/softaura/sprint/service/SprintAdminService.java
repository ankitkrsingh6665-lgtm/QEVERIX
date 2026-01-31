package com.softaura.com.softaura.sprint.service;

import com.softaura.com.softaura.sprint.dto.AdminSprintListResponse;
import com.softaura.com.softaura.sprint.dto.CreateSpringRequest;
import com.softaura.com.softaura.sprint.dto.SprintResponse;
import com.softaura.com.softaura.sprint.entity.Sprint;

import java.util.List;

public interface SprintAdminService {

    Sprint createSprint(CreateSpringRequest request); // 🔥 ENTITY

    List<AdminSprintListResponse> getAllSprints();

    Sprint forceSprintLock(Long sprintId);
}


