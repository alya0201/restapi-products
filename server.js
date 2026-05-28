require('dotenv').config();
console.log(process.env.SUPABASE_URL);

const express = require('express');
const cors = require('cors');

const { createClient } = require('@supabase/supabase-js');

const app = express();

app.use(cors());
app.use(express.json());

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_KEY
);

/*
==================================
GET ALL PRODUCTS
==================================
*/
app.get('/api/products', async (req, res) => {
    const { data, error } = await supabase
        .from('products')
        .select('*');

    if (error) {
        return res.status(500).json(error);
    }

    res.json(data);
});

/*
==================================
POST PRODUCT
==================================
*/
app.post('/api/products', async (req, res) => {
    const { name, price, stock, category } = req.body;

    const { data, error } = await supabase
        .from('products')
        .insert([
            {
                name,
                price,
                stock,
                category
            }
        ]);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: 'Produk berhasil ditambahkan',
        data
    });
});

/*
==================================
UPDATE PRODUCT
==================================
*/
app.put('/api/products/:id', async (req, res) => {
    const id = req.params.id;
    const { price, stock } = req.body;

    const { data, error } = await supabase
        .from('products')
        .update({
            price,
            stock
        })
        .eq('id', id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: 'Produk berhasil diupdate',
        data
    });
});

/*
==================================
DELETE PRODUCT
==================================
*/
app.delete('/api/products/:id', async (req, res) => {
    const id = req.params.id;

    const { data, error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

    if (error) {
        return res.status(500).json(error);
    }

    res.json({
        message: 'Produk berhasil dihapus',
        data
    });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});