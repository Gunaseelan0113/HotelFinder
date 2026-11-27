
const pool = require("../config/db");

const addHotel = async (req, res) => {
    console.log("BODY:", req.body);
console.log("FILE:", req.file);
    try {
        const {
            title,
            description,
            latitude,
            longitude,
            price
        } = req.body;

        // Validate required fields
        if (
            !title ||
            !description ||
            latitude === undefined ||
            longitude === undefined ||
            price === undefined
        ) {
            return res.status(400).json({
                message: "All hotel fields are required"
            });
        }

        if (
            !Number.isFinite(Number(latitude)) ||
            !Number.isFinite(Number(longitude)) ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Invalid latitude, longitude or price"
            });
        }

        const image = req.file
            ? `/uploads/${req.file.filename}`
            : null;

        const result = await pool.query(
            `INSERT INTO hotels
            (image, title, description, latitude, longitude, price)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [
                image,
                title,
                description,
                latitude,
                longitude,
                price
            ]
        );

        res.status(201).json({
            message: "Hotel added successfully",
            hotel: result.rows[0]
        });

    } catch (error) {
        console.error("Add Hotel Error:", error.message);

        res.status(500).json({
            message: "Failed to add hotel"
        });
    }
};

const getHotels = async (req, res) => {
    try {
        const {
            title,
            minPrice,
            maxPrice,
            limit = 10,
            offset = 0
        } = req.query;

        let query = "SELECT * FROM hotels WHERE 1=1";
        let values = [];
        let index = 1;

        // Search by hotel title
        if (title) {
            query += ` AND title ILIKE $${index}`;
            values.push(`%${title}%`);
            index++;
        }

        // Minimum price filter
        if (minPrice !== undefined) {
            query += ` AND price >= $${index}`;
            values.push(minPrice);
            index++;
        }

        // Maximum price filter
        if (maxPrice !== undefined) {
            query += ` AND price <= $${index}`;
            values.push(maxPrice);
            index++;
        }

        // Pagination
        query += ` ORDER BY id DESC LIMIT $${index} OFFSET $${index + 1}`;
        values.push(Number(limit), Number(offset));

        const result = await pool.query(query, values);

        res.status(200).json({
            message: "Hotels fetched successfully",
            hotels: result.rows
        });

    } catch (error) {
        console.error("Get Hotels Error:", error.message);

        res.status(500).json({
            message: "Failed to fetch hotels"
        });
    }
};
const updateHotel = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, latitude, longitude, price } = req.body;

        // Check whether hotel exists
        const existingHotel = await pool.query(
            "SELECT * FROM hotels WHERE id = $1",
            [id]
        );

        if (existingHotel.rows.length === 0) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        // Validate input fields
        if (
            !title || !description ||
            latitude === undefined ||
            longitude === undefined ||
            price === undefined
        ) {
            return res.status(400).json({
                message: "All hotel fields are required"
            });
        }

        if (
            !Number.isFinite(Number(latitude)) ||
            !Number.isFinite(Number(longitude)) ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Invalid latitude, longitude or price"
            });
        }

        // Keep old image if no new image is uploaded
        const image = req.file
            ? `/uploads/${req.file.filename}`
            : existingHotel.rows[0].image;

        const result = await pool.query(
            `UPDATE hotels
             SET image = $1,
                 title = $2,
                 description = $3,
                 latitude = $4,
                 longitude = $5,
                 price = $6,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $7
             RETURNING *`,
            [image, title, description, latitude, longitude, price, id]
        );

        res.status(200).json({
            message: "Hotel updated successfully",
            hotel: result.rows[0]
        });

    } catch (error) {
        console.error("Update Hotel Error:", error.message);
        res.status(500).json({
            message: "Failed to update hotel"
        });
    }
};
const deleteHotel = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            "DELETE FROM hotels WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Hotel not found"
            });
        }

        res.status(200).json({
            message: "Hotel deleted successfully",
            hotel: result.rows[0]
        });

    } catch (error) {
        console.error("Delete Hotel Error:", error.message);

        res.status(500).json({
            message: "Failed to delete hotel"
        });
    }
};
module.exports = {
    addHotel,
    getHotels,
    updateHotel,
    deleteHotel
};