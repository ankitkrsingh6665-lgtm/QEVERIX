package com.softaura.com.softaura.certificate.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InternCertificateResponse {

    private Long id;
    private String title;
    private String issuedBy;
    private LocalDate issuedDate;

    private boolean eligible;
    private boolean issued;

    private String certificateUrl;
}
