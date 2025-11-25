// Catálogo centralizado de produtos
// URLs de imagens do Unsplash para produtos reais

export const produtos = [
    // Grãos e Cereais
    { 
        id: 1, 
        nome: 'Arroz Tipo 1', 
        categoria: 'grãos', 
        preco: 25.90, 
        precoAntigo: 35.90,
        unidade: '5kg', 
        imagem: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        destaque: true,
        emOferta: true,
        desconto: 28
    },
    { 
        id: 2, 
        nome: 'Feijão Preto', 
        categoria: 'grãos', 
        preco: 8.50, 
        precoAntigo: 12.50,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=400',
        emOferta: true,
        desconto: 32
    },
    { 
        id: 3, 
        nome: 'Feijão Carioca', 
        categoria: 'grãos', 
        preco: 7.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=400'
    },
    { 
        id: 4, 
        nome: 'Lentilha', 
        categoria: 'grãos', 
        preco: 6.50, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1585932304277-47cb36590f1b?w=400'
    },
    { 
        id: 5, 
        nome: 'Grão de Bico', 
        categoria: 'grãos', 
        preco: 8.90, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400'
    },
    
    // Óleos e Temperos
    { 
        id: 6, 
        nome: 'Óleo de Soja', 
        categoria: 'óleos', 
        preco: 6.90, 
        precoAntigo: 9.90,
        unidade: '900ml', 
        imagem: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
        destaque: true,
        emOferta: true,
        desconto: 30
    },
    { 
        id: 7, 
        nome: 'Azeite Extra Virgem', 
        categoria: 'óleos', 
        preco: 24.90, 
        precoAntigo: 32.90,
        unidade: '500ml', 
        imagem: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
        emOferta: true,
        desconto: 24
    },
    { 
        id: 8, 
        nome: 'Óleo de Girassol', 
        categoria: 'óleos', 
        preco: 7.50, 
        unidade: '900ml', 
        imagem: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400'
    },
    { 
        id: 9, 
        nome: 'Sal Refinado', 
        categoria: 'temperos', 
        preco: 2.50, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1598409285489-498bec7fc8aa?w=400'
    },
    { 
        id: 10, 
        nome: 'Pimenta do Reino', 
        categoria: 'temperos', 
        preco: 5.90, 
        unidade: '50g', 
        imagem: 'https://images.unsplash.com/photo-1599639957043-f3aa5c986398?w=400'
    },
    
    // Açúcares
    { 
        id: 11, 
        nome: 'Açúcar Refinado', 
        categoria: 'açúcares', 
        preco: 4.20, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400'
    },
    { 
        id: 12, 
        nome: 'Açúcar Cristal', 
        categoria: 'açúcares', 
        preco: 3.80, 
        precoAntigo: 5.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400',
        emOferta: true,
        desconto: 36
    },
    { 
        id: 13, 
        nome: 'Açúcar Mascavo', 
        categoria: 'açúcares', 
        preco: 6.50, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1582169296194-e4d644c48063?w=400'
    },
    
    // Bebidas
    { 
        id: 14, 
        nome: 'Café Torrado', 
        categoria: 'bebidas', 
        preco: 12.90, 
        precoAntigo: 16.90,
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400',
        destaque: true,
        emOferta: true,
        desconto: 24
    },
    { 
        id: 15, 
        nome: 'Café Solúvel', 
        categoria: 'bebidas', 
        preco: 18.90, 
        unidade: '200g', 
        imagem: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=400'
    },
    { 
        id: 16, 
        nome: 'Suco de Laranja', 
        categoria: 'bebidas', 
        preco: 7.90, 
        precoAntigo: 9.90,
        unidade: '1L', 
        imagem: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
        emOferta: true,
        desconto: 20
    },
    { 
        id: 17, 
        nome: 'Suco de Maçã', 
        categoria: 'bebidas', 
        preco: 7.50, 
        unidade: '1L', 
        imagem: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400'
    },
    { 
        id: 18, 
        nome: 'Refrigerante Cola', 
        categoria: 'bebidas', 
        preco: 6.50, 
        precoAntigo: 8.50,
        unidade: '2L', 
        imagem: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400',
        emOferta: true,
        desconto: 24
    },
    { 
        id: 19, 
        nome: 'Refrigerante Guaraná', 
        categoria: 'bebidas', 
        preco: 6.50, 
        unidade: '2L', 
        imagem: 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=400'
    },
    { 
        id: 20, 
        nome: 'Água Mineral', 
        categoria: 'bebidas', 
        preco: 2.50, 
        unidade: '1.5L', 
        imagem: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400'
    },
    { 
        id: 21, 
        nome: 'Chá Preto', 
        categoria: 'bebidas', 
        preco: 4.90, 
        unidade: '100g', 
        imagem: 'https://images.unsplash.com/photo-1597318237514-1d80e7eb4333?w=400'
    },
    
    // Laticínios
    { 
        id: 22, 
        nome: 'Leite Integral', 
        categoria: 'laticínios', 
        preco: 5.50, 
        precoAntigo: 7.50,
        unidade: '1L', 
        imagem: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
        destaque: true,
        emOferta: true,
        desconto: 27
    },
    { 
        id: 23, 
        nome: 'Leite Desnatado', 
        categoria: 'laticínios', 
        preco: 5.90, 
        unidade: '1L', 
        imagem: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400'
    },
    { 
        id: 24, 
        nome: 'Iogurte Natural', 
        categoria: 'laticínios', 
        preco: 4.90, 
        precoAntigo: 6.90,
        unidade: '170g', 
        imagem: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400',
        emOferta: true,
        desconto: 29
    },
    { 
        id: 25, 
        nome: 'Queijo Mussarela', 
        categoria: 'laticínios', 
        preco: 32.90, 
        precoAntigo: 39.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1552767059-ce182ead6c1b?w=400',
        emOferta: true,
        desconto: 18
    },
    { 
        id: 26, 
        nome: 'Queijo Prato', 
        categoria: 'laticínios', 
        preco: 35.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1552767059-ce182ead6c1b?w=400'
    },
    { 
        id: 27, 
        nome: 'Manteiga', 
        categoria: 'laticínios', 
        preco: 8.90, 
        precoAntigo: 11.90,
        unidade: '200g', 
        imagem: 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=400',
        emOferta: true,
        desconto: 25
    },
    { 
        id: 28, 
        nome: 'Requeijão Cremoso', 
        categoria: 'laticínios', 
        preco: 7.50, 
        unidade: '220g', 
        imagem: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400'
    },
    { 
        id: 29, 
        nome: 'Creme de Leite', 
        categoria: 'laticínios', 
        preco: 3.90, 
        unidade: '200g', 
        imagem: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400'
    },
    
    // Massas e Farinhas
    { 
        id: 30, 
        nome: 'Macarrão Espaguete', 
        categoria: 'massas', 
        preco: 3.80, 
        precoAntigo: 5.50,
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400',
        emOferta: true,
        desconto: 31
    },
    { 
        id: 31, 
        nome: 'Macarrão Penne', 
        categoria: 'massas', 
        preco: 3.90, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400'
    },
    { 
        id: 32, 
        nome: 'Macarrão Parafuso', 
        categoria: 'massas', 
        preco: 3.85, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400'
    },
    { 
        id: 33, 
        nome: 'Lasanha', 
        categoria: 'massas', 
        preco: 5.50, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400'
    },
    { 
        id: 34, 
        nome: 'Farinha de Trigo', 
        categoria: 'farinhas', 
        preco: 4.50, 
        precoAntigo: 6.20,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1628188738580-c8cec7c3b90e?w=400',
        emOferta: true,
        desconto: 27
    },
    { 
        id: 35, 
        nome: 'Farinha de Mandioca', 
        categoria: 'farinhas', 
        preco: 5.20, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1628188738580-c8cec7c3b90e?w=400'
    },
    { 
        id: 36, 
        nome: 'Fubá', 
        categoria: 'farinhas', 
        preco: 3.80, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1628188738580-c8cec7c3b90e?w=400'
    },
    { 
        id: 37, 
        nome: 'Farinha Integral', 
        categoria: 'farinhas', 
        preco: 5.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1628188738580-c8cec7c3b90e?w=400'
    },
    
    // Carnes e Frios
    { 
        id: 38, 
        nome: 'Frango Congelado', 
        categoria: 'carnes', 
        preco: 16.90, 
        precoAntigo: 19.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=400',
        destaque: true,
        emOferta: true,
        desconto: 15
    },
    { 
        id: 39, 
        nome: 'Carne Bovina Moída', 
        categoria: 'carnes', 
        preco: 28.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400'
    },
    { 
        id: 40, 
        nome: 'Bisteca Suína', 
        categoria: 'carnes', 
        preco: 20.50, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400'
    },
    { 
        id: 41, 
        nome: 'Lombo Suíno', 
        categoria: 'carnes', 
        preco: 22.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400'
    },
    { 
        id: 42, 
        nome: 'Linguiça Toscana', 
        categoria: 'carnes', 
        preco: 22.90, 
        precoAntigo: 28.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
        emOferta: true,
        desconto: 21
    },
    { 
        id: 43, 
        nome: 'Costela Bovina', 
        categoria: 'carnes', 
        preco: 32.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400'
    },
    { 
        id: 44, 
        nome: 'Presunto Fatiado', 
        categoria: 'frios', 
        preco: 19.90, 
        unidade: '200g', 
        imagem: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400'
    },
    { 
        id: 45, 
        nome: 'Mortadela', 
        categoria: 'frios', 
        preco: 12.90, 
        unidade: '300g', 
        imagem: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400'
    },
    { 
        id: 46, 
        nome: 'Salsicha', 
        categoria: 'frios', 
        preco: 8.90, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400'
    },
    
    // Frutas e Verduras
    { 
        id: 47, 
        nome: 'Banana Nanica', 
        categoria: 'frutas', 
        preco: 5.90, 
        precoAntigo: 7.50,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
        destaque: true,
        emOferta: true,
        desconto: 21
    },
    { 
        id: 48, 
        nome: 'Maçã', 
        categoria: 'frutas', 
        preco: 7.90, 
        precoAntigo: 10.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
        emOferta: true,
        desconto: 28
    },
    { 
        id: 49, 
        nome: 'Laranja', 
        categoria: 'frutas', 
        preco: 4.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=400'
    },
    { 
        id: 50, 
        nome: 'Uva', 
        categoria: 'frutas', 
        preco: 12.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1599819177037-5c0a5e8ff4b1?w=400'
    },
    { 
        id: 51, 
        nome: 'Melancia', 
        categoria: 'frutas', 
        preco: 3.50, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1571575173700-afb9492e6a50?w=400'
    },
    { 
        id: 52, 
        nome: 'Manga', 
        categoria: 'frutas', 
        preco: 6.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=400'
    },
    { 
        id: 53, 
        nome: 'Tomate', 
        categoria: 'verduras', 
        preco: 6.50, 
        precoAntigo: 8.50,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1546470427-227a0508a1be?w=400',
        emOferta: true,
        desconto: 24
    },
    { 
        id: 54, 
        nome: 'Alface', 
        categoria: 'verduras', 
        preco: 3.50, 
        unidade: 'unid', 
        imagem: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400'
    },
    { 
        id: 55, 
        nome: 'Cenoura', 
        categoria: 'verduras', 
        preco: 4.20, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400'
    },
    { 
        id: 56, 
        nome: 'Batata', 
        categoria: 'verduras', 
        preco: 5.50, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400'
    },
    { 
        id: 57, 
        nome: 'Cebola', 
        categoria: 'verduras', 
        preco: 5.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=400'
    },
    { 
        id: 58, 
        nome: 'Brócolis', 
        categoria: 'verduras', 
        preco: 8.90, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400'
    },
    { 
        id: 59, 
        nome: 'Pimentão', 
        categoria: 'verduras', 
        preco: 7.50, 
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400'
    },
    
    // Limpeza
    { 
        id: 60, 
        nome: 'Sabão em Pó', 
        categoria: 'limpeza', 
        preco: 15.90, 
        precoAntigo: 22.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
        emOferta: true,
        desconto: 31
    },
    { 
        id: 61, 
        nome: 'Detergente Líquido', 
        categoria: 'limpeza', 
        preco: 2.50, 
        precoAntigo: 3.50,
        unidade: '500ml', 
        imagem: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
        emOferta: true,
        desconto: 29
    },
    { 
        id: 62, 
        nome: 'Água Sanitária', 
        categoria: 'limpeza', 
        preco: 3.90, 
        precoAntigo: 5.50,
        unidade: '1L', 
        imagem: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
        emOferta: true,
        desconto: 29
    },
    { 
        id: 63, 
        nome: 'Desinfetante', 
        categoria: 'limpeza', 
        preco: 4.50, 
        precoAntigo: 6.50,
        unidade: '500ml', 
        imagem: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
        emOferta: true,
        desconto: 31
    },
    { 
        id: 64, 
        nome: 'Esponja de Limpeza', 
        categoria: 'limpeza', 
        preco: 2.90, 
        precoAntigo: 4.50,
        unidade: '3 unid', 
        imagem: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=400',
        emOferta: true,
        desconto: 36
    },
    { 
        id: 65, 
        nome: 'Amaciante', 
        categoria: 'limpeza', 
        preco: 8.90, 
        precoAntigo: 12.90,
        unidade: '2L', 
        imagem: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400',
        emOferta: true,
        desconto: 31
    },
    { 
        id: 66, 
        nome: 'Sabonete', 
        categoria: 'higiene', 
        preco: 2.50, 
        unidade: '90g', 
        imagem: 'https://images.unsplash.com/photo-1608575375274-aaa5e2d4a30e?w=400'
    },
    
    // Biscoitos e Snacks
    { 
        id: 67, 
        nome: 'Biscoito Cream Cracker', 
        categoria: 'biscoitos', 
        preco: 3.20, 
        precoAntigo: 4.80,
        unidade: '400g', 
        imagem: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
        emOferta: true,
        desconto: 33
    },
    { 
        id: 68, 
        nome: 'Biscoito Recheado', 
        categoria: 'biscoitos', 
        preco: 4.50, 
        precoAntigo: 5.90,
        unidade: '140g', 
        imagem: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400',
        emOferta: true,
        desconto: 24
    },
    { 
        id: 69, 
        nome: 'Biscoito Maisena', 
        categoria: 'biscoitos', 
        preco: 3.90, 
        unidade: '400g', 
        imagem: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400'
    },
    { 
        id: 70, 
        nome: 'Salgadinho', 
        categoria: 'snacks', 
        preco: 6.90, 
        unidade: '100g', 
        imagem: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400'
    },
    { 
        id: 71, 
        nome: 'Chocolate ao Leite', 
        categoria: 'snacks', 
        preco: 5.50, 
        precoAntigo: 7.50,
        unidade: '90g', 
        imagem: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400',
        emOferta: true,
        desconto: 27
    },
    { 
        id: 72, 
        nome: 'Pipoca de Microondas', 
        categoria: 'snacks', 
        preco: 3.90, 
        unidade: '100g', 
        imagem: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=400'
    },
    { 
        id: 73, 
        nome: 'Amendoim', 
        categoria: 'snacks', 
        preco: 8.90, 
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1608797178974-15b35a64ede9?w=400'
    },
    
    // Padaria
    { 
        id: 74, 
        nome: 'Pão de Forma', 
        categoria: 'padaria', 
        preco: 8.90, 
        precoAntigo: 11.90,
        unidade: '500g', 
        imagem: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        emOferta: true,
        desconto: 25
    },
    { 
        id: 75, 
        nome: 'Pão Francês', 
        categoria: 'padaria', 
        preco: 12.90, 
        precoAntigo: 15.90,
        unidade: '1kg', 
        imagem: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400',
        emOferta: true,
        desconto: 19
    },
    { 
        id: 76, 
        nome: 'Bolo Caseiro', 
        categoria: 'padaria', 
        preco: 15.90, 
        precoAntigo: 19.90,
        unidade: 'unid', 
        imagem: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
        emOferta: true,
        desconto: 20
    },
    { 
        id: 77, 
        nome: 'Torradas', 
        categoria: 'padaria', 
        preco: 6.50, 
        precoAntigo: 8.50,
        unidade: '150g', 
        imagem: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
        emOferta: true,
        desconto: 24
    },
    { 
        id: 78, 
        nome: 'Pão de Queijo', 
        categoria: 'padaria', 
        preco: 9.90, 
        unidade: '400g', 
        imagem: 'https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?w=400'
    },
];

// Categorias disponíveis
export const categorias = [
    { id: 'todos', nome: '🛒 Todos os Produtos', icon: '🛒' },
    { id: 'grãos', nome: '🍚 Grãos e Cereais', icon: '🍚' },
    { id: 'óleos', nome: '🫗 Óleos e Azeites', icon: '🫗' },
    { id: 'temperos', nome: '🧂 Temperos', icon: '🧂' },
    { id: 'açúcares', nome: '🍬 Açúcares', icon: '🍬' },
    { id: 'bebidas', nome: '☕ Bebidas', icon: '☕' },
    { id: 'laticínios', nome: '🥛 Laticínios', icon: '🥛' },
    { id: 'massas', nome: '🍝 Massas', icon: '🍝' },
    { id: 'farinhas', nome: '🌾 Farinhas', icon: '🌾' },
    { id: 'carnes', nome: '🥩 Carnes', icon: '🥩' },
    { id: 'frios', nome: '🥓 Frios', icon: '🥓' },
    { id: 'frutas', nome: '🍎 Frutas', icon: '🍎' },
    { id: 'verduras', nome: '🥬 Verduras e Legumes', icon: '🥬' },
    { id: 'limpeza', nome: '🧼 Limpeza', icon: '🧼' },
    { id: 'higiene', nome: '🧴 Higiene Pessoal', icon: '🧴' },
    { id: 'biscoitos', nome: '🍪 Biscoitos', icon: '🍪' },
    { id: 'snacks', nome: '🍫 Snacks e Doces', icon: '🍫' },
    { id: 'padaria', nome: '🍞 Padaria', icon: '🍞' },
];

// Funções auxiliares
export const getProdutosEmOferta = () => produtos.filter(p => p.emOferta);
export const getProdutosDestaque = () => produtos.filter(p => p.destaque);
export const getProdutosPorCategoria = (categoria) => 
    categoria === 'todos' ? produtos : produtos.filter(p => p.categoria === categoria);
export const buscarProdutos = (termo) => 
    produtos.filter(p => p.nome.toLowerCase().includes(termo.toLowerCase()));
