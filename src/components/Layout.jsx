import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { Suspense } from 'react'
import { Loading } from './Status.jsx'

// Wraps every page. <Outlet /> is where the page for the current URL appears.
function Layout() {
    return (
        <>
            <Header />
            <main className="container">
                <Suspense fallback={<Loading />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </>
    )
}
export default Layout