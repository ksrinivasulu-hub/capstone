sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'wipro.capstone.project.auditlogs',
            componentId: 'AuditLogsList',
            contextPath: '/AuditLogs'
        },
        CustomPageDefinitions
    );
});