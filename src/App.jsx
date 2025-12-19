import React from 'react'

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'

import Header from './Components/Header'
import Footer from './Components/Footer'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import FoodonTrain from './Pages/FoodonTrain'
import PNRStatus from './Pages/PNRStatus'
import ArrivalDeparture from './Pages/ArrivalDeparture'
import TicketPage from './Pages/Ticket'
import Status from './Pages/Status'
import Home from './Pages/Home'
import RoutePage from './Pages/Route'
import PassengerDetails from './Pages/PassengerDetails'
import ETicket from './Pages/ETicket'
import UserDashboard from './Dashboard/UserDashboard'
import AdminDashboard from './Dashboard/AdminDashboard'
import { BookingProvider } from './Context/BookingContext'



const Layout = () => {

  const location = useLocation();
  const hide = ['/login', '/signup', '/admindashboard']
  const hideLayout = hide.includes(location.pathname)

  return (
    <div className="flex flex-col min-h-screen">
      {!hideLayout && <Header />}
      <main className="flex-1 w-full">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/home' element={<Home />} />
          <Route path='/search-trains' element={<TicketPage />} /> {/* Search Results / List */}
          <Route path='/tt' element={<TicketPage />} />
          <Route path='/passenger-details' element={<PassengerDetails />} />
          <Route path='/e-ticket' element={<ETicket />} />

          <Route path='/tr' element={<RoutePage />} />
          <Route path='/ft' element={<FoodonTrain />} />
          <Route path='/ts' element={<Status />} />
          <Route path='/ps' element={<PNRStatus />} />
          <Route path='/ad' element={<ArrivalDeparture />} />

          <Route path='/login' element={<Login />} />
          <Route path='/signup' element={<Signup />} />

          <Route path='/dashboard' element={<UserDashboard />} />
          <Route path='/admin' element={<AdminDashboard />} />
        </Routes>
      </main>
      {!hideLayout && <Footer />}
    </div>
  )
}


const App = () => {
  return (
    <div>
      <BookingProvider>
        <Router>
          <Layout />
        </Router>
      </BookingProvider>
    </div>
  )
}

export default App