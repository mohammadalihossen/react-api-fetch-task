import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [userList, setUserList] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        setUserList(data)
        setIsLoading(false)
      })
      .catch(error => {
        console.log("Error fetching data:", error)
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="container">
      <h1>User List</h1>
      
      {isLoading ? (
        <p className="loading">Loading data...</p>
      ) : (
        <div className="user-list">
          {userList.map(user => (
            <div className="user-card" key={user.id}>
              <h2>{user.name}</h2>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Address:</strong> {user.address.street}, {user.address.city}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
