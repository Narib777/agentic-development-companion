import Foundation

/// Audit trail entry for AI-assisted operations in regulated environments.
/// Every AI operation may need logging for compliance (HIPAA, GDPR, SOC 2, PCI DSS).
struct AIOperationLog: Codable {
    let timestamp: Date
    let operation: String
    let user: String
    let dataAccessed: [String]
    let result: String
    let promptHash: String  // For prompt reconstruction if needed
}
