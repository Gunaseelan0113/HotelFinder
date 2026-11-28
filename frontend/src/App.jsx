
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from 'react-router-dom';

import About from './components/About';
import Contact from './components/Contact';
import AddHotel from './components/AddHotel';
import EditHotel from './components/EditHotel';
import HotelDetails from './components/HotelDetails';

import {
  fetchHotels,
  editHotel,
  removeHotel
} from './redux/hotelSlice';

import './App.css';

function App() {
  const dispatch = useDispatch();

  const [selectedHotel, setSelectedHotel] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const hotelsPerPage = 5;

  const { hotels, loading, error } = useSelector(
    (state) => state.hotels
  );

  // Backend URL
  const BACKEND_URL = 'https://hotelfinder-l929.onrender.com';

  useEffect(() => {
    dispatch(fetchHotels());
  }, [dispatch]);

  // Update Hotel
  const handleUpdateHotel = async (id, formData) => {
    try {
      await dispatch(
        editHotel({ id, hotelData: formData })
      ).unwrap();

      alert('Hotel updated successfully!');
      setSelectedHotel(null);
    } catch (error) {
      alert('Failed to update hotel!');
      console.error(error);
    }
  };

  // Delete Hotel
  const handleDeleteHotel = async (id) => {
    if (!window.confirm('Are you sure you want to delete this hotel?')) {
      return;
    }

    try {
      await dispatch(removeHotel(id)).unwrap();

      alert('Hotel deleted successfully!');

      if (selectedHotel?.id === id) {
        setSelectedHotel(null);
      }
    } catch (error) {
      alert('Failed to delete hotel!');
      console.error(error);
    }
  };

  // Search and Price Filter
  const filteredHotels = hotels.filter((hotel) => {
    const matchesTitle = hotel.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const price = Number(hotel.price);

    const matchesMin =
      minPrice === '' || price >= Number(minPrice);

    const matchesMax =
      maxPrice === '' || price <= Number(maxPrice);

    return matchesTitle && matchesMin && matchesMax;
  });

  // Pagination
  const totalPages = Math.ceil(
    filteredHotels.length / hotelsPerPage
  );

  const startIndex = (currentPage - 1) * hotelsPerPage;

  const currentHotels = filteredHotels.slice(
    startIndex,
    startIndex + hotelsPerPage
  );

  return (
    <BrowserRouter>
      <div className="app">

        {/* Navbar */}
        <header className="navbar">
          <h2>
            Hotel<span>Finder</span>
          </h2>

          <nav>
            <Link to="/">Home</Link>
            <a href="/#hotels">Hotels</a>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </header>

        <Routes>

          {/* Home Page */}
          <Route
            path="/"
            element={
              <main className="container">

                {/* Hero Section */}
                <section className="hero-section">
                  <h1>Find Your Perfect Stay</h1>
                  <p>
                    Discover comfortable hotels at the best prices.
                  </p>
                </section>

                {/* Add Hotel Form */}
                <AddHotel />

                {/* Available Hotels */}
                <section
                  className="hotel-section"
                  id="hotels"
                >
                  <h2>Available Hotels</h2>

                  {/* Search */}
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search hotels by name..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                  />

                  {/* Price Filter */}
                  <div className="price-filter">
                    <input
                      type="number"
                      placeholder="Minimum Price"
                      min="0"
                      value={minPrice}
                      onChange={(e) => {
                        setMinPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                    />

                    <input
                      type="number"
                      placeholder="Maximum Price"
                      min="0"
                      value={maxPrice}
                      onChange={(e) => {
                        setMaxPrice(e.target.value);
                        setCurrentPage(1);
                      }}
                    />
                  </div>

                  {/* Loading */}
                  {loading && <p>Loading hotels...</p>}

                  {/* Error */}
                  {error && (
                    <p className="error-message">
                      Error: {error}
                    </p>
                  )}

                  {/* No Hotels */}
                  {!loading && filteredHotels.length === 0 && (
                    <p className="no-hotels">
                      No hotels found.
                    </p>
                  )}

                  {/* Hotel Cards */}
                  <div className="hotel-list">
                    {currentHotels.map((hotel) => (
                      <div
                        className="hotel-card"
                        key={hotel.id}
                      >
                        <img
                          src={
                            hotel.image
                              ? `${BACKEND_URL}${hotel.image}`
                              : 'https://placehold.co/600x400?text=Hotel+Image'
                          }
                          alt={hotel.title}
                          className="hotel-image"
                          onError={(e) => {
                            e.currentTarget.src =
                              'https://placehold.co/600x400?text=Image+Not+Available';
                          }}
                        />

                        <h3>{hotel.title}</h3>

                        <p>{hotel.description}</p>

                        <p className="hotel-price">
                          Price: ₹{hotel.price}
                        </p>

                        <p>
                          Latitude: {hotel.latitude}
                        </p>

                        <p>
                          Longitude: {hotel.longitude}
                        </p>

                        {/* Action Buttons */}
                        <div className="hotel-actions">
                          <Link
                            to={`/hotels/${hotel.id}`}
                            className="view-btn"
                          >
                            View Details
                          </Link>

                          <button
                            className="edit-btn"
                            onClick={() => setSelectedHotel(hotel)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDeleteHotel(hotel.id)}
                          >
                            Delete
                          </button>
                        </div>

                        {/* Edit Form */}
                        {selectedHotel?.id === hotel.id && (
                          <EditHotel
                            hotel={selectedHotel}
                            onCancel={() => setSelectedHotel(null)}
                            onSave={handleUpdateHotel}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="pagination">
                      <button
                        disabled={currentPage === 1}
                        onClick={() =>
                          setCurrentPage(currentPage - 1)
                        }
                      >
                        Previous
                      </button>

                      <span>
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        disabled={currentPage === totalPages}
                        onClick={() =>
                          setCurrentPage(currentPage + 1)
                        }
                      >
                        Next
                      </button>
                    </div>
                  )}
                </section>
              </main>
            }
          />

          {/* About Page */}
          <Route
            path="/about"
            element={
              <main className="container">
                <About />
              </main>
            }
          />

          {/* Contact Page */}
          <Route
            path="/contact"
            element={
              <main className="container">
                <Contact />
              </main>
            }
          />

          {/* Hotel Details Page */}
          <Route
            path="/hotels/:id"
            element={
              <main className="container">
                <HotelDetails />
              </main>
            }
          />

        </Routes>

        {/* Professional Footer */}
        <footer className="site-footer">
          <div className="footer-content">

            <div className="footer-brand">
              <h2>
                Hotel<span>Finder</span>
              </h2>
              <p>
                Discover comfortable stays and explore
                hotels for your next journey.
              </p>
            </div>

            <div className="footer-links">
              <h3>Quick Links</h3>
              <Link to="/">Home</Link>
              <a href="/#hotels">Hotels</a>
              <Link to="/about">About Us</Link>
              <Link to="/contact">Contact Us</Link>
            </div>

            <div className="footer-contact">
              <h3>Explore</h3>
              <p>Find hotels</p>
              <p>View hotel details</p>
              <p>Manage hotel information</p>
            </div>

          </div>

          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} HotelFinder.
              All Rights Reserved.
            </p>
          </div>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;
