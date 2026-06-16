using AuditService as service from '../../srv/service';
annotate service.AuditLogs with @(
    UI.FieldGroup #GeneratedGroup : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Label : 'action',
                Value : action,
            },
            {
                $Type : 'UI.DataField',
                Label : 'entityName',
                Value : entityName,
            },
            {
                $Type : 'UI.DataField',
                Label : 'entityId',
                Value : entityId,
            },
            {
                $Type : 'UI.DataField',
                Label : 'changedBy',
                Value : changedBy,
            },
        ],
    },
    UI.Facets : [
        {
            $Type : 'UI.ReferenceFacet',
            ID : 'GeneratedFacet1',
            Label : 'General Information',
            Target : '@UI.FieldGroup#GeneratedGroup',
        },
        {
            $Type : 'UI.ReferenceFacet',
            Label : 'ChangeEvents Table',
            ID : 'ChangeEventsTable',
            Target : 'changes/@UI.LineItem#ChangeEventsTable',
        },
    ],
    UI.LineItem : [
        {
            $Type : 'UI.DataField',
            Label : 'action',
            Value : action,
        },
        {
            $Type : 'UI.DataField',
            Label : 'entityName',
            Value : entityName,
        },
        {
            $Type : 'UI.DataField',
            Label : 'entityId',
            Value : entityId,
        },
        {
            $Type : 'UI.DataField',
            Label : 'changedBy',
            Value : changedBy,
        },
    ],
    UI.FieldGroup #ChangeEventsInformations : {
        $Type : 'UI.FieldGroupType',
        Data : [
            {
                $Type : 'UI.DataField',
                Value : changes.fieldName,
                Label : 'fieldName',
            },
            {
                $Type : 'UI.DataField',
                Value : changes.oldValue,
                Label : 'oldValue',
            },
            {
                $Type : 'UI.DataField',
                Value : changes.newValue,
                Label : 'newValue',
            },
            {
                $Type : 'UI.DataField',
                Value : changes.changeType,
                Label : 'changeType',
            },
        ],
    },
);

annotate service.ChangeEvents with @(
    UI.LineItem #ChangeEventsTable : [
        {
            $Type : 'UI.DataField',
            Value : fieldName,
            Label : 'fieldName',
        },
        {
            $Type : 'UI.DataField',
            Value : oldValue,
            Label : 'oldValue',
        },
        {
            $Type : 'UI.DataField',
            Value : newValue,
            Label : 'newValue',
        },
        {
            $Type : 'UI.DataField',
            Value : changeType,
            Label : 'changeType',
        },
    ]
);

