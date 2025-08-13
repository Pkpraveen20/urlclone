import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useFormDataStore } from '../store/formDataStore';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { Table } from './Table';

export function ClientForm() {
  const { clients, addClient, updateClient, deleteClient } = useFormDataStore();
  const [editingId, setEditingId] = useState<string | null>(null);

  const initial = {
    name: '',
    status: 'Active',
    address: '',
    description: '',
  };

  const schema = Yup.object({
    name: Yup.string().required('Required'),
    status: Yup.string().required('Required'),
    address: Yup.string().required('Required'),
    description: Yup.string(),
  });

  const selectedClient = editingId ? clients.find((c) => c.id === editingId) : null;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">{editingId ? 'Edit' : 'Add'} Client</h2>
      <Formik
        enableReinitialize
        initialValues={selectedClient || initial}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          if (editingId) {
            updateClient({ id: editingId, ...values });
            toast.success('Client updated');
            setEditingId(null);
          } else {
            addClient({ id: uuidv4(), ...values });
            toast.success('Client added');
          }
          resetForm();
        }}
      >
        <Form className="grid grid-cols-1 gap-2 max-w-md">
          <Field name="name" placeholder="Client Name" className="input" />
          <ErrorMessage name="name" component="div" className="text-red-500" />

          <Field name="status" as="select" className="input">
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </Field>
          <ErrorMessage name="status" component="div" className="text-red-500" />

          <Field name="address" placeholder="Address" className="input" />
          <ErrorMessage name="address" component="div" className="text-red-500" />

          <Field name="description" placeholder="Description" className="input" />

          <button type="submit" className="btn">{editingId ? 'Update' : 'Add'} Client</button>
        </Form>
      </Formik>

      <Table
        data={clients}
        columns={[
          { label: 'Name', accessor: 'name' },
          { label: 'Status', accessor: 'status' },
          { label: 'Address', accessor: 'address' },
          { label: 'Description', accessor: 'description' },
        ]}
        onEdit={(id) => setEditingId(id)}
        onDelete={(id) => {
          if (confirm('Delete this client?')) {
            deleteClient(id);
            toast.success('Client deleted');
          }
        }}
      />
    </div>
  );
}
