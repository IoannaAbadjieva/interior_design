import { createBrowserRouter, type RouteObject } from "react-router-dom";
import App from "../layout/App";
import AboutPage from "../features/AboutPage";
import ServicesPage from "../features/ServicesPage";
import ContactPage from "../features/ContactPage";



export const routes: RouteObject[] = [
    {
        path: '/',
        element: <App />,
        children: [
            { path: 'about', element: <AboutPage /> },
            { path: 'services', element: <ServicesPage /> },
            { path: 'contact', element: <ContactPage /> },
        ]
    }]

    export const router = createBrowserRouter(routes);