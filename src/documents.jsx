import React from 'react';
import {
    List,
    Datagrid,
    TextField,
    EditButton,
    DeleteButton,
    Edit,
    Create,
    SimpleForm,
    TextInput,
    SelectInput,
    NumberInput,
    required,
} from 'react-admin';

export const DocumentList = (props) => (
    <List {...props}>
        <Datagrid rowClick="edit">
            <TextField source="id" />
            <TextField source="title" label="Titre" />
            <TextField source="subject" label="Matière" />
            <TextField source="type" label="Type" />
            <EditButton />
            <DeleteButton />
        </Datagrid>
    </List>
);

export const DocumentEdit = (props) => (
    <Edit {...props}>
        <SimpleForm>
            <TextInput source="title" validate={[required()]} fullWidth />
            <TextInput source="subject" validate={[required()]} />
            <SelectInput source="type" choices={[
                { id: 'course', name: 'Cours' },
                { id: 'exercise', name: 'Exercice' },
                { id: 'bac', name: 'Sujet BAC' },
            ]} />
            <TextInput source="pdfUrl" label="URL du PDF" fullWidth />
            <TextInput source="classLevel" label="Niveau" />
        </SimpleForm>
    </Edit>
);

export const DocumentCreate = (props) => (
    <Create {...props}>
        <SimpleForm>
            <TextInput source="title" validate={[required()]} fullWidth />
            <TextInput source="subject" validate={[required()]} />
            <SelectInput source="type" choices={[
                { id: 'course', name: 'Cours' },
                { id: 'exercise', name: 'Exercice' },
                { id: 'bac', name: 'Sujet BAC' },
            ]} />
            <TextInput source="pdfUrl" label="URL du PDF" fullWidth />
            <TextInput source="classLevel" label="Niveau" defaultValue="Terminale" />
        </SimpleForm>
    </Create>
);
