
export const getProducts = (req, res) => {
    res.json({ message: "Listado de productos (prueba)" });
};

export const createProduct = (req, res) => {
    res.json({ message: "Producto creado (prueba)" });
};

export const updateProduct = (req, res) => {
    res.json({ message: `Producto ${req.params.pid} actualizado (prueba)` });
};

export const deleteProduct = (req, res) => {
    res.json({ message: `Producto ${req.params.pid} eliminado (prueba)` });
};