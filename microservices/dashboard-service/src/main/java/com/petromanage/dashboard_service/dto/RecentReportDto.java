// package com.petromanage.dashboard_service.dto;

// public class RecentReportDto {
    
// }


package com.petromanage.dashboard_service.dto;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RecentReportDto {
    private Long reportId;
    private Long assetId;
    private String assetName;
    private String reportType;
    private Integer safetyScore;
    private String complianceStatus;
    private String inspector;
    private String nextAuditDate;
    private String generatedDate;
    private String lastUpdatedDate;
}