import React, { useState, useEffect } from 'react';
import { Card, CardContent, Grid, Typography } from '@mui/material';
import { Title } from 'react-admin';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import dataProvider from './dataProvider';

const Dashboard = () => {
    const [stats, setStats] = useState({ documents: 0, users: 0, purchases: 0 });

    useEffect(() => {
        // Fetch stats from admin endpoint if it exists, otherwise use dummy data
        dataProvider.getOne('stats', { id: 'current' })
            .then(({ data }) => setStats(data))
            .catch(() => {
                // Dummy data if stats endpoint fails
                setStats({ documents: 120, users: 450, purchases: 85 });
            });
    }, []);

    const data = [
        { name: 'Documents', value: stats.documents },
        { name: 'Utilisateurs', value: stats.users },
        { name: 'Ventes', value: stats.purchases },
    ];

    return (
        <Card sx={{ mt: 2 }}>
            <Title title="Tableau de bord" />
            <CardContent>
                <Typography variant="h5" gutterBottom>Bienvenue dans l'administration</Typography>
                
                <Grid container spacing={2} sx={{ mb: 4 }}>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ bgcolor: '#e3f2fd' }}>
                            <CardContent>
                                <Typography color="textSecondary">Total Documents</Typography>
                                <Typography variant="h4">{stats.documents}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ bgcolor: '#f1f8e9' }}>
                            <CardContent>
                                <Typography color="textSecondary">Utilisateurs</Typography>
                                <Typography variant="h4">{stats.users}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        <Card sx={{ bgcolor: '#fff3e0' }}>
                            <CardContent>
                                <Typography color="textSecondary">Ventes</Typography>
                                <Typography variant="h4">{stats.purchases}</Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Typography variant="h6" gutterBottom>Statistiques générales</Typography>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="value" fill="#4CAF50" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};

export default Dashboard;
