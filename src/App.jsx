import { useState, useEffect } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

function App() {
  const [userList, setUserList] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {

        const extendedData = [...data, ...data.slice(0, 5)];
        setUserList(extendedData)
        setIsLoading(false)
      })
      .catch(error => {
        console.log("Error fetching data:", error)
        setIsLoading(false)
      })
  }, [])

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      
      {/* Premium White Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
            <span className="border border-primary px-2 rounded me-2">U</span>
            USER-PORTAL
          </a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto fw-medium">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
              <li className="nav-item"><a className="nav-link" href="#">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Services</a></li>
              <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-white py-5 mb-4 border-bottom">
        <div className="container text-center">
          <h2 className="fw-bold text-dark">Member Directory</h2>
          <p className="text-muted">Manage and connect with your team members efficiently</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container pb-5 flex-grow-1">
        {isLoading ? (
          <div className="text-center py-5">
            <div className="spinner-grow text-primary" role="status"></div>
            <p className="mt-2 text-muted">Refreshing list...</p>
          </div>
        ) : (
          <div className="row g-4">
            {userList.map((user, index) => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={index}>
                <div className="card h-100 border-0 shadow-sm hover-card rounded-4">
                  {/* Card Header with Image */}
                  <div className="text-center pt-4 pb-3">
                    <div className="position-relative d-inline-block">
                      <img 
                        src={`https://i.pravatar.cc/150?u=${index}`} 
                        className="rounded-circle border border-3 border-white shadow-sm" 
                        alt={user.name}
                        style={{ width: '90px', height: '90px', objectFit: 'cover' }}
                      />
                      <span className="position-absolute bottom-0 end-0 p-1 bg-success border border-2 border-white rounded-circle"></span>
                    </div>
                    <h6 className="mt-3 fw-bold mb-0 text-dark px-2">{user.name}</h6>
                    <small className="text-primary fw-semibold">{user.company.name}</small>
                  </div>
                  
                  {/* Card Body with Detailed Info */}
                  <div className="card-body pt-0 px-3 pb-4">
                    <hr className="text-muted opacity-25 mt-0" />
                    <div className="user-details" style={{ fontSize: '0.82rem' }}>
                      <div className="d-flex align-items-start mb-2">
                        <i className="bi bi-envelope-at text-muted me-2 mt-1"></i>
                        <span className="text-secondary text-break"><strong>Email:</strong> {user.email}</span>
                      </div>
                      <div className="d-flex align-items-start mb-2">
                        <i className="bi bi-telephone text-muted me-2 mt-1"></i>
                        <span className="text-secondary"><strong>Phone:</strong> {user.phone}</span>
                      </div>
                      <div className="d-flex align-items-start mb-2">
                        <i className="bi bi-geo-alt text-muted me-2 mt-1"></i>
                        <span className="text-secondary"><strong>Address:</strong> {user.address.city}, {user.address.street}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action */}
                  <div className="card-footer bg-transparent border-0 pt-0 pb-4 px-3">
                    <button className="btn btn-light text-primary btn-sm w-100 fw-bold border-0 rounded-3 shadow-none py-2">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Simple Clean Footer */}
      <footer className="bg-white py-4 mt-auto border-top">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
          <p className="text-muted  text-center small mb-0">copyright &copy; 2026 Design by Mohammad Ali </p>
          <div className="small mt-2 mt-md-0">
             <a href="#" className="text-decoration-none text-muted me-3">Privacy</a>
             <a href="#" className="text-decoration-none text-muted">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App