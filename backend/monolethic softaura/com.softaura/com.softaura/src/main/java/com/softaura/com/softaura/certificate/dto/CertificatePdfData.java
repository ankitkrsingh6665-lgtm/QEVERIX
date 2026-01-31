package com.softaura.com.softaura.certificate.dto;

import lombok.*;

import java.time.LocalDate;
@Getter
@AllArgsConstructor
@NoArgsConstructor
@Builder
@Setter
public class CertificatePdfData {
       private  String internName;
        private String certificateTitle;
      private String issuedBy;
      private LocalDate issuedDate;
        private String certificateId;

}
