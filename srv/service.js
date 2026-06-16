const cds = require('@sap/cds');

module.exports = (srv) => {

  const { Customers, AuditLogs, ChangeEvents } = srv.entities;

   // ✅ CREATE ACTION (add here)
  srv.on('createCustomer', async (req) => {

    const { name, email, phone } = req.data;

    const newCustomer = await INSERT.into(Customers).entries({
      name,
      email,
      phone
    });

    return newCustomer;
  });

  srv.after('CREATE', 'Customers', async (data, req) => {

  const auditID = cds.utils.uuid();
  let seq = 1; // reset per request

  await INSERT.into(AuditLogs).entries({
    ID: auditID,
    action: 'CREATE',
    entityName: 'Customer',
    entityId: data.ID,
    changedBy: req.user.id
  });

  const changes = [
    {
      audit_ID: auditID,
      fieldName: 'name',
      fieldLabel: 'Full Name',
      oldValue: null,
      newValue: data.name,
      changeType: 'ADDED',
      dataType: 'String',
      sequenceNo: seq++
    },
    {
      audit_ID: auditID,
      fieldName: 'email',
      fieldLabel: 'Email Address',
      oldValue: null,
      newValue: data.email,
      changeType: 'ADDED',
      dataType: 'String',
      sequenceNo: seq++
    },
    {
      audit_ID: auditID,
      fieldName: 'phone',
      fieldLabel: 'Phone Number',
      oldValue: null,
      newValue: data.phone,
      changeType: 'ADDED',
      dataType: 'Number',
      sequenceNo: seq++
    }
  ];

  await INSERT.into(ChangeEvents).entries(changes);
});



  srv.on('updateCustomer', async (req) => {

     let seq = 1; 
    const ID = req.params[0].ID;   // ✅ correct way for bound action
    const { name, email, phone } = req.data;

    // 1. Get old data
    const oldData = await SELECT.one.from(Customers).where({ ID });

    // ❗ ADD THIS CHECK
    if (!oldData) {
      req.error(404, 'Customer not found');
    }

    // 2. Update customer
    await UPDATE(Customers).set({
      name,
      email,
      phone
    }).where({ ID });

    const auditID = cds.utils.uuid();   // ✅ generate ID manually

    await INSERT.into(AuditLogs).entries({
      ID: auditID,
      action: 'UPDATE',
      entityName: 'Customer',
      entityId: ID,
      changedBy: req.user.id
    });

    // 4. Create ChangeEvents
    const changes = [];

    if (oldData.name !== name) {
      changes.push({
        audit_ID: auditID,
        fieldName: 'name',
        fieldLabel: 'Full Name',
        oldValue: oldData.name,
        newValue: name,
        changeType: 'MODIFIED',
        dataType: 'String',
        sequenceNo: seq++,
        isSensitive: false,
        comment: 'Name updated'
      });
    }
    // EMAIL
    if (oldData.email !== email) {
      changes.push({
        audit_ID: auditID,
        fieldName: 'email',
        fieldLabel: 'Email Address',
        oldValue: oldData.email,
        newValue: email,
        changeType: 'MODIFIED',
        dataType: 'String',
        sequenceNo: seq++,
        isSensitive: true,
        comment: 'Email updated'
      });
    }
    // PHONE
    if (oldData.phone !== phone) {
      changes.push({
        audit_ID: auditID,
        fieldName: 'phone',
        fieldLabel: 'Phone Number',
        oldValue: oldData.phone,
        newValue: phone,
        changeType: 'MODIFIED',
        dataType: 'Number',
        sequenceNo: seq++,
        isSensitive: false,
        comment: 'Phone updated'
      });
    }

    if (changes.length > 0) {
      await INSERT.into(ChangeEvents).entries(changes);
    }

    return await SELECT.one.from(Customers).where({ ID });
  });

  srv.before('DELETE', 'Customers', async (req) => {

    let seq = 1;

    const ID = req.data.ID;

    // 1. Get existing data
    const oldData = await SELECT.one.from(Customers).where({ ID });

    if (!oldData) return;

    // 2. Create AuditLog
    const auditID = cds.utils.uuid();

    await INSERT.into(AuditLogs).entries({
      ID: auditID,
      action: 'DELETE',
      entityName: 'Customer',
      entityId: ID,
      changedBy: req.user.id
    });

    // 3. Track deleted fields
    const changes = [
      {
        audit_ID: auditID,
        fieldName: 'name',
        fieldLabel: 'Full Name',
        oldValue: oldData.name,
        newValue: null,
        changeType: 'REMOVED',
        dataType: 'String',
        sequenceNo: seq++,
        comment: 'Customer deleted'
      },
      {
        audit_ID: auditID,
        fieldName: 'email',
        fieldLabel: 'Email Address',
        oldValue: oldData.email,
        newValue: null,
        changeType: 'REMOVED',
        dataType: 'String',
        sequenceNo: seq++
      },
      {
        audit_ID: auditID,
        fieldName: 'phone',
        fieldLabel: 'Phone Number',
        oldValue: oldData.phone,
        newValue: null,
        changeType: 'REMOVED',
        dataType: 'Number',
        sequenceNo: seq++
      }
    ];

    await INSERT.into(ChangeEvents).entries(changes);
  });

  // Prevent modification of audit data
srv.before(['UPDATE', 'DELETE'], 'AuditLogs', (req) => {
  req.error(400, 'AuditLogs are read-only (immutable)');
});

srv.before(['UPDATE', 'DELETE'], 'ChangeEvents', (req) => {
  req.error(400, 'ChangeEvents are immutable');
});

};