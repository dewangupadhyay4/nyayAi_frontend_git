import { useEffect,useState } from 'react';
import api from '../../services/api';
export default function AdminDashboard(){const [stats,setStats]=useState({});useEffect(()=>{api.get('/dashboard/admin').then(r=>setStats(r.data)).catch(()=>{});},[]);return <div className='p-6'><h1 className='text-2xl font-bold'>Admin Dashboard</h1><pre>{JSON.stringify(stats,null,2)}</pre></div>}