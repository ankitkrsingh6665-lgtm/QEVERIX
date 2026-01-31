package com.softaura.com.softaura.certificate.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import com.softaura.com.softaura.certificate.dto.CertificatePdfData;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.time.format.DateTimeFormatter;

@Service
public class CertificatePdfServiceImpl
        implements PdfGeneratorService {

    @Override
    public byte[] generateCertificatePdf(CertificatePdfData data) {

        try {
            ByteArrayOutputStream out = new ByteArrayOutputStream();

            Document document = new Document(PageSize.A4);
            PdfWriter.getInstance(document, out);

            document.open();

            // ✅ Background image (template)
            Image bg = Image.getInstance(
                    getClass().getResource("/certificates/qevrix_certificate.png")
            );

            bg.scaleAbsolute(PageSize.A4.getHeight(), PageSize.A4.getWidth());
            bg.setAbsolutePosition(0, 0);
            document.add(bg);

            // -------- Fonts --------
            Font titleFont = new Font(Font.HELVETICA, 22, Font.BOLD);
            Font nameFont = new Font(Font.HELVETICA, 18, Font.BOLD);
            Font bodyFont = new Font(Font.HELVETICA, 12);
            Font footerFont = new Font(Font.HELVETICA, 10, Font.ITALIC);

            // -------- Title --------
            Paragraph title = new Paragraph(
                    "CERTIFICATE OF COMPLETION",
                    titleFont
            );
            title.setAlignment(Element.ALIGN_CENTER);
            title.setSpacingAfter(30);
            document.add(title);

            // -------- Body --------
            Paragraph body1 = new Paragraph(
                    "This is to certify that",
                    bodyFont
            );
            body1.setAlignment(Element.ALIGN_CENTER);
            body1.setSpacingAfter(15);
            document.add(body1);

            Paragraph name = new Paragraph(
                    data.getInternName(),
                    nameFont
            );
            name.setAlignment(Element.ALIGN_CENTER);
            name.setSpacingAfter(20);
            document.add(name);

            Paragraph body2 = new Paragraph(
                    "has successfully completed the",
                    bodyFont
            );
            body2.setAlignment(Element.ALIGN_CENTER);
            body2.setSpacingAfter(10);
            document.add(body2);

            Paragraph course = new Paragraph(
                    data.getCertificateTitle(),
                    bodyFont
            );
            course.setAlignment(Element.ALIGN_CENTER);
            course.setSpacingAfter(30);
            document.add(course);

            String issueDate = data.getIssuedDate()
                    .format(DateTimeFormatter.ofPattern("dd MMM yyyy"));

            Paragraph body3 = new Paragraph(
                    "Issued on " + issueDate,
                    bodyFont
            );
            body3.setAlignment(Element.ALIGN_CENTER);
            body3.setSpacingAfter(40);
            document.add(body3);

            // -------- Footer --------
            Paragraph footer = new Paragraph(
                    "Issued by " + data.getIssuedBy()
                            + "\nCertificate ID: " + data.getCertificateId(),
                    footerFont
            );
            footer.setAlignment(Element.ALIGN_CENTER);
            document.add(footer);

            document.close();

            return out.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Failed to generate certificate PDF", e);
        }
    }

}
