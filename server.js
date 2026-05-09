const express = require('express');
const Trendyol = require('./trendyol');
require('dotenv').config();

const app = express();
const trendyol = new Trendyol();

// Markaları getirir
app.get('/brands', async (req, res) => {
    try {
        const { page, size } = req.query;
        const response = await trendyol.getBrands(page, size);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// İsme göre marka getirir
app.get('/brands/name/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const response = await trendyol.getBrandsWithName(name);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Kategorileri getirir
app.get('/categories', async (req, res) => {
    try {
        const { parentId } = req.query;
        const response = await trendyol.getCategories(parentId);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Kategoriye ait özellikleri getirir
app.get('/categories/:categoryId/attributes', async (req, res) => {
    try {
        const categoryId = req.params.categoryId;
        const response = await trendyol.getCategoryAttributes(categoryId);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Kargo firmalarını getirir
app.get('/shipment-providers', async (req, res) => {
    try {
        const response = await trendyol.getShipmentProviders();
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Tedarikçi adreslerini getirir
app.get('/suppliers/address', async (req, res) => {
    try {
        const response = await trendyol.getSuppliersAddress();
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Ürünleri getirir
app.get('/products', async (req, res) => {
    try {
        const { approved, page, size, barcode, startDate, endDate } = req.query;
        const response = await trendyol.getProducts(approved, page, size, barcode, startDate, endDate);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Ürün fiyat ve envanter günceller
app.post('/products/price-and-inventory', async (req, res) => {
    try {
        const item = req.body;
        const response = await trendyol.updateProductPriceAndInventory(item);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

// Siparişleri getirir
app.get('/orders', async (req, res) => {
    try {
        const { status, size, startDate, endDate, orderByField, orderByDirection } = req.query;
        const response = await trendyol.getOrders(status, size, startDate, endDate, orderByField, orderByDirection);
        res.json(response.data);
    } catch (error) {
        res.status(500).json(error);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
