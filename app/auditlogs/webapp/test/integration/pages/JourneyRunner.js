sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"wipro/capstone/project/auditlogs/test/integration/pages/AuditLogsList",
	"wipro/capstone/project/auditlogs/test/integration/pages/AuditLogsObjectPage"
], function (JourneyRunner, AuditLogsList, AuditLogsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('wipro/capstone/project/auditlogs') + '/test/flp.html#app-preview',
        pages: {
			onTheAuditLogsList: AuditLogsList,
			onTheAuditLogsObjectPage: AuditLogsObjectPage
        },
        async: true
    });

    return runner;
});

