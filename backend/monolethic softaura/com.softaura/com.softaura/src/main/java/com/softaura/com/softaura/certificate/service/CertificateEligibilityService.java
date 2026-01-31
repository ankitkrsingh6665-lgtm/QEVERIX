package com.softaura.com.softaura.certificate.service;

import com.softaura.com.softaura.task.enums.TaskStatus;
import com.softaura.com.softaura.task.repository.InternTaskRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CertificateEligibilityService {

    private final InternTaskRepository internTaskRepository;

    public boolean isEligible(Long internId) {

        long totalTasks =
                internTaskRepository.countByInternId(internId);

        if (totalTasks == 0) {
            return false;
        }

        long reviewedTasks =
                internTaskRepository.countByInternIdAndStatus(
                        internId, TaskStatus.REVIEWED
                );

        int progress =
                (int) ((reviewedTasks * 100) / totalTasks);

        return progress >= 60;
    }
}
