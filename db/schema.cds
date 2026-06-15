namespace wipro.capstone.project.compliance_audit_system;
using { cuid, managed } from '@sap/cds/common';

//////////////////////////////////////////////////////
// 1. BUSINESS ENTITY (Example: Customer)
//////////////////////////////////////////////////////

entity Customers : cuid, managed {
    name        : String(100);
    email       : String(100);
    phone       : String(20);
}

//////////////////////////////////////////////////////
// 2. AUDIT LOGS (WHAT HAPPENED)
//////////////////////////////////////////////////////

entity AuditLogs : cuid, managed {

    action      : String(10);     // CREATE / UPDATE / DELETE
    entityName  : String(50);     // Customer, Product, etc
    entityId    : String(50);     // ID of affected record
    changedBy   : String(100);    // user who did action

    // Relationship → One AuditLog has many ChangeEvents
    changes     : Composition of many ChangeEvents
                  on changes.audit = $self;
}

//////////////////////////////////////////////////////
// 3. CHANGE EVENTS (WHAT EXACTLY CHANGED)
//////////////////////////////////////////////////////

entity ChangeEvents : cuid {

    audit        : Association to AuditLogs;   // Parent AuditLog

    fieldName    : String(50);     // Which field changed
    fieldLabel   : String(100);    // UI-friendly name (Email Address)

    oldValue     : String(255);    // Before change
    newValue     : String(255);    // After change

    changeType   : String(20);     // ADDED / MODIFIED / REMOVED

    dataType     : String(20);     // String / Number / Date

    sequenceNo   : Integer;        // Order of changes (1,2,3...)

    isSensitive  : Boolean;        // Mask sensitive data (true for password/email)

    comment      : String(255);    // Optional reason/description
}