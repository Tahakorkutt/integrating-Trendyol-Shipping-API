const axios = require('axios');
require('dotenv').config();

class Trendyol {
    constructor() {
        this.supplierId = process.env.SUPPLIER_ID; // .env dosyasından değerleri al
        this.username = process.env.USERNAME;
        this.password = process.env.PASSWORD;
        this.baseurl = 'https://api.trendyol.com/sapigw/suppliers/';
        this.authHeader = {
            'Authorization': 'Basic '  + Buffer.from(`${this.username}:${this.password}`).toString('base64'),
            'Content-Type': 'application/json',
        };
    }

    // Trendyol Markalarını Getirir
    async getBrands(page = null, size = null) {
        let url = 'https://api.trendyol.com/sapigw/brands?';
        if (page) url += `page=${page}`;
        if (size) url += `&size=${size}`;

        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Markasını ismine göre getirir
    async getBrandsWithName(name) {
        const url = `https://api.trendyol.com/sapigw/brands/by-name?name=${name}`;
        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Kategorilerini Getirir
    async getCategories(parentId = 403) {
        const url = `https://api.trendyol.com/sapigw/product-categories?ParentId=${parentId}`;
        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Kategori Özelliklerini Getirir
    async getCategoryAttributes(categoryId) {
        const url = `https://api.trendyol.com/sapigw/product-categories/${categoryId}/attributes`;
        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Kargo Firmalarını getirir
    async getShipmentProviders() {
        const url = 'https://api.trendyol.com/sapigw/shipment-providers';
        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Adresleri Getirir
    async getSuppliersAddress() {
        const url = `${this.baseurl}${this.supplierId}/addresses`;
        return await axios.get(url, { headers: this.authHeader });
    }

    // Trendyol Ürünlerini Getirir   sa< -*şlç
    async getProducts(approved = true, page = null, size = null, barcode = null, startDate = null, endDate = null) {
        let url = `${this.baseurl}${this.supplierId}/products?approved=${approved}`;
        if (page) url += `&page=${page}`;
        if (size) url += `&size=${size}`;
        if (barcode) url += `&barcode=${barcode}`;
        if (startDate) url += `&startDate=${startDate}`;
        if (endDate) url += `&endDate=${endDate}`;

        return await axios.get(url, { headers: this.authHeader });
    }

    // Ürün güncelleme işlemleri (fiyat, stok)
    async updateProductPriceAndInventory(item) {
        const url = `${this.baseurl}${this.supplierId}/products/price-and-inventory`;
        return await axios.post(url, { items: [item] }, { headers: this.authHeader });
    }

    // Siparişleri Getirir
    async getOrders(status = "Created,Invoiced,Picking,Shipped,Delivered,Returned,UnDelivered", size = 200, startDate = null, endDate = null, orderByField = "PackageLastModifiedDate", orderByDirection = "DESC") {
        let url = `${this.baseurl}${this.supplierId}/orders?status=${status}&size=${size}`;
        if (startDate) url += `&startDate=${startDate}`;
        if (endDate) url += `&endDate=${endDate}`;
        url += `&orderByField=${orderByField}&orderByDirection=${orderByDirection}`;

        return await axios.get(url, { headers: this.authHeader });
    }
}

module.exports = Trendyol;
