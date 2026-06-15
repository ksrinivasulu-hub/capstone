const cds = require('@sap/cds');
module.exports = (srv) => {

  srv.on('updateCustomer', async (req) => {

    const { ID, name, email, phone } = req.data;

    // 1. Get old data
    const oldData = await SELECT.one.from('Customers').where({ ID });

    // 2. Update customer
    await UPDATE('Customers').set({
      name,
      email,
      phone
    }).where({ ID });

    // 3. Create AuditLog
    const audit = await INSERT.into('AuditLogs').entries({
      action: 'UPDATE',
      entityName: 'Customer',
      entityId: ID,
      changedBy: req.user.id
    });

    // 4. Create ChangeEvents
    const changes = [];

    if (oldData.name !== name) {
      changes.push({
        audit_ID: audit.ID,
        fieldName: 'name',
        oldValue: oldData.name,
        newValue: name
      });
    }

    if (oldData.email !== email) {
      changes.push({
        audit_ID: audit.ID,
        fieldName: 'email',
        oldValue: oldData.email,
        newValue: email
      });
    }

    if (oldData.phone !== phone) {
      changes.push({
        audit_ID: audit.ID,
        fieldName: 'phone',
        oldValue: oldData.phone,
        newValue: phone
      });
    }

    if (changes.length > 0) {
      await INSERT.into('ChangeEvents').entries(changes);
    }

    return await SELECT.one.from('Customers').where({ ID });
  });

};