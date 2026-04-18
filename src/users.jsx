import React from 'react';
import {
    List,
    Datagrid,
    TextField,
    EmailField,
    BooleanField,
    EditButton,
    DeleteButton,
    Edit,
    SimpleForm,
    TextInput,
    BooleanInput,
    required,
} from 'react-admin';

export const UserList = (props) => (
    <List {...props}>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <EmailField source="email" />
            <TextField source="full_name" label="Nom" />
            <BooleanField source="is_admin" label="Admin" />
            <TextField source="created_at" label="Créé le" />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);

export const UserEdit = (props) => (
    <Edit {...props}>
        <SimpleForm>
            <TextInput source="email" disabled />
            <TextInput source="full_name" validate={[required()]} />
            <TextInput source="bio" multiline fullWidth />
            <BooleanInput source="is_admin" label="Administrateur" />
        </SimpleForm>
    </Edit>
);
