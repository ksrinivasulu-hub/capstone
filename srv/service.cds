using {wipro.capstone.project.compliance_audit_system as db} from '../db/schema';

//////////////////////////////////////////////////////
// 1. AUDIT SERVICE (READ-ONLY)
//////////////////////////////////////////////////////

service AuditService {

    // AuditLogs → Read-only
    @readonly
    entity AuditLogs    as projection on db.AuditLogs;

    // ChangeEvents → Read-only
    @readonly
    entity ChangeEvents as projection on db.ChangeEvents;

    entity Customers    as projection on db.Customers
        actions {

            action updateCustomer(name: String,
                                  email: String,
                                  phone: String) returns Customers;
            action createCustomer(name: String,
                                  email: String,
                                  phone: String) returns Customers;


        };
}

//////////////////////////////////////////////////////
// 2. COMPLIANCE ANALYTICS SERVICE
//////////////////////////////////////////////////////

service ComplianceAnalyticsService {

    // Expose AuditLogs for reporting
    entity AuditLogs    as projection on db.AuditLogs;

    // Expose ChangeEvents for detailed analysis
    entity ChangeEvents as projection on db.ChangeEvents;

    //////////////////////////////////////////////////////
    // Custom Actions / Functions (for Metrics)
    //////////////////////////////////////////////////////

    // Total number of changes
    function getTotalChanges()  returns Integer;

    // Count of updates
    function getUpdateCount()   returns Integer;

    // Count by action type
    function getActionSummary() returns String;
}

annotate AuditService.Customers with @(UI.LineItem: [
    {
    $Type : 'UI.DataFieldForAction',
    Action: 'AuditService.updateCustomer',
    Label : 'Update Customer'
    },
    {
    $Type : 'UI.DataFieldForAction',
    Action: 'AuditService.createCustomer',
    Label : 'Create Customer'
    }
]);
