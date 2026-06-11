import React, { useContext, useEffect, useState } from 'react'
import Login from './components/auth/Login'
import EmployeeDashboard from './components/dashboard/EmployeeDashboard'
import AdminDashboard from './components/dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [userData,SetUserData] = useContext(AuthContext)

  useEffect(()=>{
    const loggedInUser = localStorage.getItem('loggedInUser')
    
    if(loggedInUser){
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLoggedInUserData(userData.data)
    }

  },[])





  const handleLogin = (email, password) => {

  if (email === 'admin@me.com' && password === '123') {

    setUser('admin')

    localStorage.setItem(
      'loggedInUser',
      JSON.stringify({ role: 'admin' })
    )

    return
  }

  if (userData) {

    const employee = userData.find(
      (e) =>
        e.email === email &&
        e.password === password
    )

    if (employee) {

      setUser('employee')

      setLoggedInUserData(employee)

      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({
          role: 'employee',
          data: employee
        })
      )

      return
    }
  }

  alert('Invalid Email or Password')
}


  // const handleLogin = (email, password) => {
  //   if (email == 'admin@me.com' && password == '123') {
  //     setUser('admin')
  //     localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin' }))
  //   } else if (userData) {
  //     const employee = userData.find((e) => email == e.email && e.password == password)
  //     if (employee) {
  //       setUser('employee')
  //       setLoggedInUserData(employee)
  //       localStorage.setItem('loggedInUser', JSON.stringify({ role: 'employee',data:employee }))
  //     }
  //   }
  //   else {
  //     alert("Invalid Credentials")
  //   }
  // }



  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashboard changeUser={setUser} /> : (user == 'employee' ? <EmployeeDashboard
  changeUser={setUser}
  data={
    userData?.find(
      emp => emp.email === loggedInUserData?.email
    )
  }
/> : null) }
    </>
  )
}

export default App