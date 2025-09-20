import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'

const Profile = ({ isLoggedIn }) => {
  const [activeTab, setActiveTab] = useState('overview')
  const [orders, setOrders] = useState([])

  useEffect(() => {
    // Simulate fetching orders
    const mockOrders = [
      {
        id: 'ORD-12345',
        date: '2023-05-15',
        status: 'Delivered',
        items: [
          { name: 'Pearl Elegance Necklace', quantity: 1, price: 29.99 },
          { name: 'Gold Plated Hoop Earrings', quantity: 2, price: 19.99 }
        ],
        total: 69.97
      },
      {
        id: 'ORD-12346',
        date: '2023-04-22',
        status: 'Processing',
        items: [
          { name: 'Crystal Studded Bracelet', quantity: 1, price: 24.99 }
        ],
        total: 24.99
      }
    ]

    setOrders(mockOrders)
  }, [])

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="page">
      <div className="container">
        <div className="profile-header fade-in">
          <div className="profile-avatar">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&h=200&q=80" alt="Profile" />
          </div>
          <div className="profile-info">
            <h2>Sarah Johnson</h2>
            <p>Member since January 2022</p>
          </div>
        </div>

        <div className="profile-stats fade-in">
          <div className="stat-card">
            <div className="stat-number">{orders.length}</div>
            <div className="stat-label">Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">12</div>
            <div className="stat-label">Wishlist Items</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">5</div>
            <div className="stat-label">Reviews</div>
          </div>
        </div>

        <div className="profile-tabs fade-in">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
          <button 
            className={`tab-btn ${activeTab === 'wishlist' ? 'active' : ''}`}
            onClick={() => setActiveTab('wishlist')}
          >
            Wishlist
          </button>
          <button 
            className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            Settings
          </button>
        </div>

        <div className="tab-content fade-in">
          {activeTab === 'overview' && (
            <div className="overview-content">
              <h3>Recent Activity</h3>
              <div className="activity-list">
                <div className="activity-item">
                  <i className="fas fa-shopping-cart"></i>
                  <div>
                    <p>You placed a new order <strong>ORD-12346</strong></p>
                    <span>2 days ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <i className="fas fa-heart"></i>
                  <div>
                    <p>You added <strong>Statement Drop Earrings</strong> to your wishlist</p>
                    <span>5 days ago</span>
                  </div>
                </div>
                <div className="activity-item">
                  <i className="fas fa-star"></i>
                  <div>
                    <p>You reviewed <strong>Pearl Elegance Necklace</strong></p>
                    <span>1 week ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-content">
              <h3>Your Orders</h3>
              {orders.length > 0 ? (
                <div className="orders-list">
                  {orders.map(order => (
                    <div key={order.id} className="order-card">
                      <div className="order-header">
                        <div>
                          <h4>Order #{order.id}</h4>
                          <p>Placed on {order.date}</p>
                        </div>
                        <div className="order-status">
                          <span className={`status-badge ${order.status.toLowerCase()}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>
                      <div className="order-items">
                        {order.items.map((item, index) => (
                          <div key={index} className="order-item">
                            <span>{item.quantity} x {item.name}</span>
                            <span>${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="order-footer">
                        <div className="order-total">
                          <strong>Total: ${order.total.toFixed(2)}</strong>
                        </div>
                        <button className="btn btn-outline">View Details</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p>You haven't placed any orders yet.</p>
              )}
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="wishlist-content">
              <h3>Your Wishlist</h3>
              <p>Your wishlist is currently empty.</p>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="settings-content">
              <h3>Account Settings</h3>
              <form className="form-container">
                <div className="form-group">
                  <label htmlFor="fullName" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    className="form-input"
                    defaultValue="Sarah Johnson"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    className="form-input"
                    defaultValue="sarah@example.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone" className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    className="form-input"
                    defaultValue="(123) 456-7890"
                  />
                </div>
                <button type="submit" className="btn">Save Changes</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile