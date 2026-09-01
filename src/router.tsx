import {lazy, Suspense} from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layouts/Layout'
import Index from './views/Index'

const Favorites = lazy(() => import('./views/./Favorites'));
const GenerateAI = lazy(() => import('./views/GenerateAI'));

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<Layout />}>
                    <Route path='/' element={<Index />} index />

                    <Route path='/favorites' element={
                        <Suspense fallback={'Loading...'}>
                            <Favorites />
                        </Suspense>
                    } />

                    <Route path='/generate' element={
                        <Suspense fallback={'Loading...'}>
                            <GenerateAI />
                        </Suspense>
                    } />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}