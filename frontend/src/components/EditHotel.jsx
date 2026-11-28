
import { useState, useEffect } from 'react';

const BACKEND_URL = 'https://hotelfinder-l929.onrender.com';

function EditHotel({ hotel, onCancel, onSave }) {
  const [formData, setFormData] = useState({
    title: hotel.title,
    description: hotel.description,
    latitude: hotel.latitude,
    longitude: hotel.longitude,
    price: hotel.price,
    image: null
  });

  const [imagePreview, setImagePreview] = useState(
    hotel.image ? `${BACKEND_URL}${hotel.image}` : null
  );

  useEffect(() => {
    if (!formData.image) return;

    const previewUrl = URL.createObjectURL(formData.image);
    setImagePreview(previewUrl);

    return () => URL.revokeObjectURL(previewUrl);
  }, [formData.image]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === 'image') {
      const file = files?.[0] || null;

      if (file) {
        const allowedTypes = [
          'image/jpeg',
          'image/png',
          'image/webp'
        ];

        if (!allowedTypes.includes(file.type)) {
          alert('Only JPG, PNG and WEBP images are allowed!');
          e.target.value = '';
          return;
        }

        if (file.size > 5 * 1024 * 1024) {
          alert('Image size must be less than 5 MB!');
          e.target.value = '';
          return;
        }
      }

      setFormData(prev => ({
        ...prev,
        image: file
      }));

    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);
    const price = Number(formData.price);

    if (!formData.title.trim()) {
      alert('Please enter hotel name!');
      return;
    }

    if (!formData.description.trim()) {
      alert('Please enter hotel description!');
      return;
    }

    if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
      alert('Latitude must be between -90 and 90!');
      return;
    }

    if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
      alert('Longitude must be between -180 and 180!');
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      alert('Price must be greater than zero!');
      return;
    }

    const data = new FormData();

    data.append('title', formData.title.trim());
    data.append('description', formData.description.trim());
    data.append('latitude', latitude);
    data.append('longitude', longitude);
    data.append('price', price);

    if (formData.image) {
      data.append('image', formData.image);
    }

    onSave(hotel.id, data);
  };

  return (
    <div className="edit-hotel">
      <h2>Edit Hotel</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Hotel Name"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="latitude"
          value={formData.latitude}
          onChange={handleChange}
          step="any"
          required
        />

        <input
          type="number"
          name="longitude"
          value={formData.longitude}
          onChange={handleChange}
          step="any"
          required
        />

        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          min="0.01"
          step="0.01"
          required
        />

        <label>Hotel Image</label>

        <input
          type="file"
          name="image"
          accept="image/png,image/jpeg,image/webp"
          onChange={handleChange}
        />

        {imagePreview && (
          <div className="image-preview">
            <p>Image Preview:</p>
            <img
              src={imagePreview}
              alt="Hotel preview"
            />
          </div>
        )}

        <button type="submit">Update Hotel</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditHotel;
