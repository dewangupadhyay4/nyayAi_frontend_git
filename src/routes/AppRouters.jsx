import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import CitizenDashboard from '../pages/citizen/CitizenDashboard';
export default function AppRouter(){return <BrowserRouter><Routes><Route path='/' element={<Home/>}/><Route path='/login' element={<Login/>}/><Route path='/register' element={<Register/>}/><Route path='/citizen' element={<CitizenDashboard/>}/></Routes></BrowserRouter>}