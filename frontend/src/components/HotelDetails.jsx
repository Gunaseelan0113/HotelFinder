
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const BACKEND_URL = 'https://hotelfinder-l929.onrender.com';

function HotelDetails() {
    const { id } = useParams();

    const hotels = useSelector((state) => state.hotels.hotels);

    const hotel = hotels.find(
        (item) => item.id === Number(id)
    );

    if (!hotel) {
        return (
            <div className="hotel-details">
                <Helmet>
                    <title>Hotel Not Found | HotelFinder</title>
                    <meta
                        name="description"
                        content="The requested hotel could not be found."
                    />
                </Helmet>

                <h2>Hotel not found</h2>
                <Link to="/">Go Home</Link>
            </div>
        );
    }

    const imageUrl = hotel.image
        ? `${BACKEND_URL}${hotel.image}`
        : null;

    const latitude = Number(hotel.latitude);
    const longitude = Number(hotel.longitude);

    const validCoordinates =
        Number.isFinite(latitude) &&
        Number.isFinite(longitude) &&
        latitude >= -90 &&
        latitude <= 90 &&
        longitude >= -180 &&
        longitude <= 180;

    const mapUrl = validCoordinates
        ? `https://maps.google.com/maps?hl=en&q=${latitude},${longitude}&z=16&output=embed`
        : null;

    const directionsUrl = validCoordinates
        ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
        : null;

    return (
        <div className="hotel-details">

            <Helmet>
                <title>{hotel.title} | HotelFinder</title>

                <meta
                    name="description"
                    content={hotel.description}
                />

                <meta
                    name="keywords"
                    content={`${hotel.title}, hotel booking, hotel stay`}
                />
            </Helmet>

            <Link to="/">← Back to Home</Link>

            <h1>{hotel.title}</h1>

            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={hotel.title}
                    className="hotel-image"
                    onError={(e) => {
                        e.currentTarget.src =
                            'https://placehold.co/600x400?text=Image+Not+Available';
                    }}
                />
            )}

            <p>{hotel.description}</p>

            <h3>Price: ₹{hotel.price}</h3>

            <p>Latitude: {hotel.latitude}</p>
            <p>Longitude: {hotel.longitude}</p>

            <h2>Hotel Location</h2>

            {validCoordinates ? (
                <>
                    <iframe
                        title={`${hotel.title} Location`}
                        width="100%"
                        height="400"
                        style={{
                            border: 0,
                            borderRadius: '10px'
                        }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={mapUrl}
                    />

                    <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="map-directions-btn"
                    >
                        Open in Google Maps →
                    </a>
                </>
            ) : (
                <p>Valid hotel location coordinates are not available.</p>
            )}

        </div>
    );
}

export default HotelDetails;
