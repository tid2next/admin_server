import React from 'react';
import { Admin, Resource } from 'react-admin';
import dataProvider from './dataProvider';
import authProvider from './authProvider';
import Dashboard from './Dashboard';
import { DocumentList, DocumentEdit, DocumentCreate } from './documents';
import { UserList, UserEdit } from './users';
import PostIcon from '@mui/icons-material/Book';
import UserIcon from '@mui/icons-material/Group';

const App = () => (
  <Admin 
    dashboard={Dashboard} 
    authProvider={authProvider} 
    dataProvider={dataProvider}
    title="School Doc Admin"
  >
    <Resource 
      name="documents" 
      list={DocumentList} 
      edit={DocumentEdit} 
      create={DocumentCreate} 
      icon={PostIcon}
      options={{ label: 'Documents' }}
    />
    <Resource 
      name="users" 
      list={UserList} 
      edit={UserEdit} 
      icon={UserIcon}
      options={{ label: 'Utilisateurs' }}
    />
  </Admin>
);

export default App;
