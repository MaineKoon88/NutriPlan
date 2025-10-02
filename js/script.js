// Configuración y datos de recetas - 10 por categoría
const RECETAS_DB = {
    desayunos: [
        {
            id: 1,
            nombre: "Tostadas con Palta y Huevo",
            descripcion: "Tostadas integrales con palta machacada y huevo revuelto",
            ingredientes: [
                "2 rebanadas de pan integral",
                "1/2 palta madura",
                "2 huevos",
                "Jugo de 1/2 limón",
                "Sal y pimienta a gusto",
                "1 cucharadita de aceite de oliva"
            ],
            preparacion: [
                "Tostar el pan integral hasta que esté crocante",
                "Machacar la palta con jugo de limón, sal y pimienta",
                "En una sartén, hacer los huevos revueltos con aceite de oliva",
                "Untar la palta sobre las tostadas",
                "Colocar los huevos revueltos encima",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 380,
                proteinas: 18,
                carbohidratos: 28,
                grasas: 22,
                fibra: 8
            },
            tipo: "balanced",
            tiempoPreparacion: 10
        },
        {
            id: 2,
            nombre: "Avena con Frutas",
            descripcion: "Avena cocida con frutas de estación",
            ingredientes: [
                "1/2 taza de avena tradicional",
                "1 taza de leche descremada",
                "1/2 manzana picada",
                "1 cucharada de pasas de uva",
                "1 cucharadita de miel",
                "Canela en polvo a gusto"
            ],
            preparacion: [
                "En una cacerola, calentar la leche",
                "Agregar la avena y cocinar 5 minutos revolviendo",
                "Incorporar la manzana y las pasas",
                "Cocinar 2 minutos más",
                "Servir con miel y canela"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 14,
                carbohidratos: 52,
                grasas: 6,
                fibra: 7
            },
            tipo: "vegetarian",
            tiempoPreparacion: 8
        },
        {
            id: 3,
            nombre: "Yogur con Granola Casera",
            descripcion: "Yogur natural con granola y frutos secos",
            ingredientes: [
                "1 pote de yogur natural",
                "1/4 taza de granola",
                "1 cucharada de nueces picadas",
                "1/2 banana en rodajas",
                "1 cucharadita de semillas de chía"
            ],
            preparacion: [
                "Colocar el yogur en un bowl",
                "Agregar la granola y las nueces",
                "Decorar con rodajas de banana",
                "Espolvorear con semillas de chía",
                "Revolver suavemente antes de comer"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 16,
                carbohidratos: 30,
                grasas: 12,
                fibra: 5
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 4,
            nombre: "Licuado de Banana y Avena",
            descripcion: "Licuado energético con banana y avena",
            ingredientes: [
                "1 banana madura",
                "1/4 taza de avena",
                "1 taza de leche descremada",
                "1 cucharadita de miel",
                "1 pizca de canela"
            ],
            preparacion: [
                "Pelar y cortar la banana",
                "Colocar todos los ingredientes en la licuadora",
                "Licuar hasta obtener una textura homogénea",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 290,
                proteinas: 12,
                carbohidratos: 55,
                grasas: 4,
                fibra: 6
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 5,
            nombre: "Tostadas con Queso y Tomate",
            descripcion: "Tostadas con queso fresco y tomate en rodajas",
            ingredientes: [
                "2 rebanadas de pan de salvado",
                "2 fetas de queso port salut light",
                "1 tomate perita en rodajas",
                "Orégano a gusto",
                "1 cucharadita de aceite de oliva"
            ],
            preparacion: [
                "Tostar el pan",
                "Colocar el queso sobre las tostadas",
                "Agregar las rodajas de tomate",
                "Condimentar con orégano y aceite de oliva",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 260,
                proteinas: 15,
                carbohidratos: 25,
                grasas: 12,
                fibra: 4
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 6,
            nombre: "Revuelto de Espinacas",
            descripcion: "Huevos revueltos con espinacas frescas",
            ingredientes: [
                "3 huevos",
                "1 taza de espinacas frescas",
                "1/4 cebolla picada",
                "1 cucharadita de aceite de oliva",
                "Sal y pimienta a gusto",
                "1 rebanada de pan integral"
            ],
            preparacion: [
                "Saltear la cebolla en aceite de oliva",
                "Agregar las espinacas y cocinar 2 minutos",
                "Batir los huevos y agregar a la sartén",
                "Revolver hasta que estén cocidos",
                "Servir con tostadas integrales"
            ],
            valoresNutricionales: {
                calorias: 310,
                proteinas: 20,
                carbohidratos: 15,
                grasas: 18,
                fibra: 3
            },
            tipo: "balanced",
            tiempoPreparacion: 8
        },
        {
            id: 7,
            nombre: "Porridge de Avena y Frutos Rojos",
            descripcion: "Avena cremosa con frutos rojos congelados",
            ingredientes: [
                "1/2 taza de avena",
                "1 taza de agua o leche",
                "1/2 taza de frutos rojos congelados",
                "1 cucharadita de miel",
                "1 pizca de sal"
            ],
            preparacion: [
                "Hervir el agua/leche con la sal",
                "Agregar la avena y cocinar 5 minutos",
                "Incorporar los frutos rojos",
                "Cocinar 2 minutos más revolviendo",
                "Endulzar con miel al servir"
            ],
            valoresNutricionales: {
                calorias: 250,
                proteinas: 10,
                carbohidratos: 45,
                grasas: 4,
                fibra: 8
            },
            tipo: "vegan",
            tiempoPreparacion: 8
        },
        {
            id: 8,
            nombre: "Panqueques de Avena",
            descripcion: "Panqueques saludables de avena y banana",
            ingredientes: [
                "1 banana madura",
                "1 huevo",
                "1/4 taza de avena molida",
                "1 cucharadita de polvo de hornear",
                "1 pizca de canela",
                "1 cucharadita de aceite de coco"
            ],
            preparacion: [
                "Machacar la banana con el huevo",
                "Agregar la avena, polvo de hornear y canela",
                "Mezclar hasta formar una pasta",
                "Cocinar en sartén con aceite 2 minutos por lado",
                "Servir con frutas frescas"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 14,
                carbohidratos: 45,
                grasas: 10,
                fibra: 6
            },
            tipo: "vegetarian",
            tiempoPreparacion: 12
        },
        {
            id: 9,
            nombre: "Budín de Zapallo",
            descripcion: "Budín salado de zapallo y queso",
            ingredientes: [
                "2 rebanadas de budín de zapallo",
                "1 huevo duro",
                "1 tomate cherry",
                "1 cucharadita de aceite de oliva",
                "Orégano a gusto"
            ],
            preparacion: [
                "Calentar el budín de zapallo",
                "Cortar el huevo duro en rodajas",
                "Servir el budín con huevo y tomate",
                "Condimentar con orégano y aceite"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 12,
                carbohidratos: 30,
                grasas: 12,
                fibra: 4
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 10,
            nombre: "Smoothie Verde",
            descripcion: "Smoothie energético con espinacas y frutas",
            ingredientes: [
                "1 taza de espinacas frescas",
                "1/2 banana",
                "1/2 manzana verde",
                "1 taza de agua de coco",
                "1 cucharada de avena",
                "Jugo de 1/2 limón"
            ],
            preparacion: [
                "Lavar bien las espinacas",
                "Pelar y cortar las frutas",
                "Licuar todos los ingredientes",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 5,
                carbohidratos: 35,
                grasas: 2,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        }
    ],
    colaciones: [
        {
            id: 1,
            nombre: "Batido Verde Energético",
            descripcion: "Batido refrescante de espinacas y piña",
            ingredientes: [
                "1 taza de espinacas frescas",
                "1/2 taza de piña natural",
                "1/2 banana",
                "1 taza de agua de coco",
                "Jugo de 1/2 limón",
                "1 cucharadita de jengibre rallado"
            ],
            preparacion: [
                "Lavar bien las espinacas",
                "Pelar y cortar la piña y banana",
                "Colocar todos los ingredientes en la licuadora",
                "Licuar hasta obtener textura homogénea",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 120,
                proteinas: 3,
                carbohidratos: 25,
                grasas: 1,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 2,
            nombre: "Mix de Frutos Secos",
            descripcion: "Mezcla energética de frutos secos y semillas",
            ingredientes: [
                "10 almendras",
                "5 nueces",
                "1 cucharada de pasas de uva",
                "1 cucharada de semillas de zapallo",
                "1 cucharada de arándanos deshidratados"
            ],
            preparacion: [
                "Mezclar todos los ingredientes en un bowl",
                "Dividir en porciones",
                "Almacenar en recipiente hermético",
                "Consumir como snack energético"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 6,
                carbohidratos: 12,
                grasas: 14,
                fibra: 3
            },
            tipo: "vegan",
            tiempoPreparacion: 2
        },
        {
            id: 3,
            nombre: "Yogur con Semillas",
            descripcion: "Yogur natural con mix de semillas",
            ingredientes: [
                "1 pote de yogur griego natural",
                "1 cucharadita de semillas de chía",
                "1 cucharadita de semillas de lino",
                "1 cucharadita de miel",
                "1 pizca de canela"
            ],
            preparacion: [
                "Colocar el yogur en un bowl",
                "Agregar las semillas de chía y lino",
                "Mezclar bien",
                "Endulzar con miel",
                "Espolvorear con canela"
            ],
            valoresNutricionales: {
                calorias: 150,
                proteinas: 12,
                carbohidratos: 12,
                grasas: 8,
                fibra: 4
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 4,
            nombre: "Bastones de Pepino con Limón",
            descripcion: "Pepino fresco con limón y sal",
            ingredientes: [
                "1 pepino mediano",
                "Jugo de 1/2 limón",
                "1 pizca de sal marina",
                "1 pizca de chile en polvo (opcional)"
            ],
            preparacion: [
                "Lavar y pelar el pepino",
                "Cortar en bastones largos",
                "Rociar con jugo de limón",
                "Espolvorear con sal y chile",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 45,
                proteinas: 2,
                carbohidratos: 8,
                grasas: 0,
                fibra: 3
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 5,
            nombre: "Galletas de Arroz con Palta",
            descripcion: "Galletas de arroz integral con palta machacada",
            ingredientes: [
                "2 galletas de arroz integral",
                "1/4 de palta madura",
                "Jugo de 1/4 de limón",
                "1 pizca de sal",
                "1 pizca de pimienta"
            ],
            preparacion: [
                "Machacar la palta con tenedor",
                "Agregar jugo de limón, sal y pimienta",
                "Untar sobre las galletas de arroz",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 110,
                proteinas: 3,
                carbohidratos: 15,
                grasas: 8,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 4
        },
        {
            id: 6,
            nombre: "Rollitos de Pavo y Queso",
            descripcion: "Rollitos de pechuga de pavo con queso fresco",
            ingredientes: [
                "2 fetas de pechuga de pavo",
                "1 feta de queso fresco",
                "1 hoja de lechuga",
                "1 cucharadita de mostaza"
            ],
            preparacion: [
                "Extender las fetas de pavo",
                "Untar con mostaza",
                "Colocar lechuga y queso",
                "Enrollar firmemente",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 130,
                proteinas: 18,
                carbohidratos: 2,
                grasas: 6,
                fibra: 1
            },
            tipo: "balanced",
            tiempoPreparacion: 5
        },
        {
            id: 7,
            nombre: "Manzana Horneada con Canela",
            descripcion: "Manzana asada con canela y nueces",
            ingredientes: [
                "1 manzana roja",
                "1 cucharadita de canela",
                "1 cucharadita de miel",
                "1 cucharada de nueces picadas",
                "1/4 taza de agua"
            ],
            preparacion: [
                "Precalentar horno a 180°C",
                "Quitar el centro de la manzana",
                "Rellenar con nueces y canela",
                "Colocar en molde con agua",
                "Hornear 20 minutos"
            ],
            valoresNutricionales: {
                calorias: 140,
                proteinas: 2,
                carbohidratos: 25,
                grasas: 6,
                fibra: 5
            },
            tipo: "vegan",
            tiempoPreparacion: 25
        },
        {
            id: 8,
            nombre: "Palomitas de Maíz Naturales",
            descripcion: "Palomitas de maíz sin aceite",
            ingredientes: [
                "1/4 taza de maíz para palomitas",
                "1 cucharadita de aceite de oliva",
                "1 pizca de sal",
                "1 cucharadita de levadura nutricional (opcional)"
            ],
            preparacion: [
                "Calentar sartén grande",
                "Agregar aceite y maíz",
                "Tapar y cocinar hasta que deje de explotar",
                "Condimentar con sal y levadura",
                "Servir caliente"
            ],
            valoresNutricionales: {
                calorias: 120,
                proteinas: 4,
                carbohidratos: 20,
                grasas: 4,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 8
        },
        {
            id: 9,
            nombre: "Huevo Duro con Sal Marina",
            descripcion: "Huevo cocido con sal marina",
            ingredientes: [
                "1 huevo grande",
                "1 pizca de sal marina",
                "1 pizca de pimienta negra"
            ],
            preparacion: [
                "Hervir el huevo 8-10 minutos",
                "Enfriar en agua con hielo",
                "Pelar y cortar por la mitad",
                "Condimentar con sal y pimienta",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 80,
                proteinas: 7,
                carbohidratos: 1,
                grasas: 5,
                fibra: 0
            },
            tipo: "vegetarian",
            tiempoPreparacion: 12
        },
        {
            id: 10,
            nombre: "Smoothie de Frutos del Bosque",
            descripcion: "Batido cremoso de frutos rojos",
            ingredientes: [
                "1/2 taza de frutos del bosque congelados",
                "1/2 banana",
                "1/2 taza de leche de almendras",
                "1 cucharadita de miel",
                "1 pizca de vainilla"
            ],
            preparacion: [
                "Colocar todos los ingredientes en licuadora",
                "Licuar hasta obtener textura suave",
                "Servir inmediatamente",
                "Decorar con frutos rojos frescos"
            ],
            valoresNutricionales: {
                calorias: 130,
                proteinas: 3,
                carbohidratos: 25,
                grasas: 2,
                fibra: 5
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        }
    ],
    almuerzos: [
        {
            id: 1,
            nombre: "Ensalada César con Pollo",
            descripcion: "Ensalada clásica con pollo grillé y aderezo light",
            ingredientes: [
                "1 pechuga de pollo",
                "1 lechuga mantecosa",
                "1/2 taza de croutons integrales",
                "2 cucharadas de queso rallado",
                "1 cucharada de aceite de oliva",
                "Jugo de 1/2 limón",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Cocinar el pollo a la plancha con sal y pimienta",
                "Lavar y cortar la lechuga",
                "Mezclar la lechuga con croutons",
                "Agregar el pollo en tiras",
                "Condimentar con aceite y limón",
                "Espolvorear con queso rallado"
            ],
            valoresNutricionales: {
                calorias: 420,
                proteinas: 35,
                carbohidratos: 20,
                grasas: 22,
                fibra: 4
            },
            tipo: "balanced",
            tiempoPreparacion: 15
        },
        {
            id: 2,
            nombre: "Wok de Verduras con Tofu",
            descripcion: "Salteado de verduras frescas con tofu",
            ingredientes: [
                "200g de tofu firme",
                "1 zanahoria",
                "1 morrón rojo",
                "1 cebolla",
                "1 diente de ajo",
                "2 cucharadas de salsa de soja",
                "1 cucharada de aceite de sésamo"
            ],
            preparacion: [
                "Cortar el tofu en cubos",
                "Picar todas las verduras en tiras",
                "Saltear el ajo y la cebolla",
                "Agregar las verduras y cocinar 5 minutos",
                "Incorporar el tofu y la salsa de soja",
                "Saltear 3 minutos más"
            ],
            valoresNutricionales: {
                calorias: 380,
                proteinas: 22,
                carbohidratos: 25,
                grasas: 18,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 12
        },
        {
            id: 3,
            nombre: "Milanesa de Berenjena al Horno",
            descripcion: "Milanesa saludable de berenjena horneada",
            ingredientes: [
                "1 berenjena grande",
                "1 huevo",
                "1/2 taza de pan rallado integral",
                "1 cucharada de queso rallado",
                "Orégano a gusto",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Cortar la berenjena en rodajas gruesas",
                "Pasar por huevo batido",
                "Rebozar con pan rallado mezclado con queso",
                "Colocar en placa aceitada",
                "Hornear 20 minutos a 200°C",
                "Servir con ensalada"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 12,
                carbohidratos: 35,
                grasas: 15,
                fibra: 8
            },
            tipo: "vegetarian",
            tiempoPreparacion: 25
        },
        {
            id: 4,
            nombre: "Pescado a la Plancha con Verduras",
            descripcion: "Filete de merluza con verduras al vapor",
            ingredientes: [
                "1 filete de merluza",
                "1 zapallito verde",
                "1 zanahoria",
                "1/2 limón",
                "1 cucharadita de aceite de oliva",
                "Eneldo fresco",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Condimentar el pescado con sal, pimienta y eneldo",
                "Cocinar a la plancha 4 minutos por lado",
                "Cortar las verduras y cocinar al vapor",
                "Servir el pescado con verduras",
                "Rociar con jugo de limón"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 30,
                carbohidratos: 12,
                grasas: 12,
                fibra: 4
            },
            tipo: "balanced",
            tiempoPreparacion: 15
        },
        {
            id: 5,
            nombre: "Ensalada de Lentejas",
            descripcion: "Ensalada nutritiva de lentejas y verduras",
            ingredientes: [
                "1 taza de lentejas cocidas",
                "1/2 morrón rojo",
                "1/2 cebolla morada",
                "1 tomate perita",
                "Jugo de 1 limón",
                "2 cucharadas de perejil picado",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Mezclar las lentejas con las verduras picadas",
                "Agregar el perejil",
                "Preparar el aderezo con limón y aceite",
                "Incorporar el aderezo a la ensalada",
                "Dejar reposar 10 minutos antes de servir"
            ],
            valoresNutricionales: {
                calorias: 350,
                proteinas: 18,
                carbohidratos: 45,
                grasas: 10,
                fibra: 12
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        },
        {
            id: 6,
            nombre: "Tortilla de Espinacas",
            descripcion: "Tortilla rellena de espinacas y queso",
            ingredientes: [
                "3 huevos",
                "1 taza de espinacas cocidas",
                "1/4 taza de queso rallado",
                "1 cucharadita de aceite de oliva",
                "1 pizca de nuez moscada",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Batir los huevos con sal y pimienta",
                "Agregar las espinacas y el queso",
                "Incorporar la nuez moscada",
                "Cocinar en sartén antiadherente",
                "Dar vuelta cuando esté dorada abajo",
                "Servir con ensalada verde"
            ],
            valoresNutricionales: {
                calorias: 290,
                proteinas: 20,
                carbohidratos: 5,
                grasas: 20,
                fibra: 2
            },
            tipo: "vegetarian",
            tiempoPreparacion: 12
        },
        {
            id: 7,
            nombre: "Pollo al Curry con Arroz",
            descripcion: "Pollo en salsa de curry con arroz integral",
            ingredientes: [
                "1 pechuga de pollo",
                "1/2 cebolla",
                "1 diente de ajo",
                "1 cucharadita de curry en polvo",
                "1/2 taza de leche de coco light",
                "1/2 taza de arroz integral cocido",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Cortar el pollo en cubos",
                "Saltear la cebolla y el ajo",
                "Agregar el pollo y dorar",
                "Incorporar el curry y la leche de coco",
                "Cocinar 10 minutos a fuego bajo",
                "Servir con arroz integral"
            ],
            valoresNutricionales: {
                calorias: 480,
                proteinas: 35,
                carbohidratos: 40,
                grasas: 18,
                fibra: 4
            },
            tipo: "balanced",
            tiempoPreparacion: 20
        },
        {
            id: 8,
            nombre: "Ensalada de Quinoa y Palta",
            descripcion: "Ensalada de quinoa con palta y tomate",
            ingredientes: [
                "1/2 taza de quinoa cocida",
                "1/2 palta",
                "1 tomate perita",
                "1/4 cebolla morada",
                "Jugo de 1 limón",
                "2 cucharadas de cilantro picado",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Mezclar la quinoa con las verduras picadas",
                "Agregar la palta en cubos",
                "Incorporar el cilantro",
                "Condimentar con limón y aceite",
                "Revolver suavemente"
            ],
            valoresNutricionales: {
                calorias: 420,
                proteinas: 12,
                carbohidratos: 45,
                grasas: 22,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        },
        {
            id: 9,
            nombre: "Sopa de Verduras",
            descripcion: "Sopa casera de verduras de estación",
            ingredientes: [
                "1 zanahoria",
                "1 zapallito verde",
                "1/2 cebolla",
                "1 papa chica",
                "1 litro de caldo de verduras",
                "2 cucharadas de perejil picado",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Picar todas las verduras en cubos pequeños",
                "Hervir el caldo de verduras",
                "Agregar las verduras y cocinar 15 minutos",
                "Condimentar con sal y pimienta",
                "Agregar el perejil al servir"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 6,
                carbohidratos: 30,
                grasas: 4,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 20
        },
        {
            id: 10,
            nombre: "Hamburguesa de Lentejas",
            descripcion: "Hamburguesa vegetariana de lentejas",
            ingredientes: [
                "1 taza de lentejas cocidas",
                "1/4 cebolla picada",
                "1 diente de ajo",
                "2 cucharadas de avena",
                "1 cucharadita de comino",
                "1 cucharada de aceite de oliva",
                "Pan integral para hamburguesa"
            ],
            preparacion: [
                "Procesar las lentejas con cebolla y ajo",
                "Agregar avena y comino",
                "Formar hamburguesas y refrigerar 15 min",
                "Cocinar en sartén con aceite",
                "Servir en pan integral con verduras"
            ],
            valoresNutricionales: {
                calorias: 380,
                proteinas: 18,
                carbohidratos: 45,
                grasas: 12,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 25
        }
    ],
    meriendas: [
        {
            id: 1,
            nombre: "Yogur con Frutas y Granola",
            descripcion: "Yogur natural con frutas frescas y granola",
            ingredientes: [
                "1 pote de yogur natural",
                "1/2 taza de frutillas frescas",
                "2 cucharadas de granola",
                "1 cucharadita de miel",
                "1 pizca de canela"
            ],
            preparacion: [
                "Lavar y cortar las frutillas",
                "Colocar el yogur en un bowl",
                "Agregar las frutillas y la granola",
                "Endulzar con miel",
                "Espolvorear con canela"
            ],
            valoresNutricionales: {
                calorias: 220,
                proteinas: 12,
                carbohidratos: 30,
                grasas: 6,
                fibra: 4
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 2,
            nombre: "Galletitas de Avena Caseras",
            descripcion: "Galletitas saludables de avena y pasas",
            ingredientes: [
                "1 taza de avena",
                "1 banana madura",
                "2 cucharadas de pasas de uva",
                "1 cucharadita de canela",
                "1 cucharadita de esencia de vainilla"
            ],
            preparacion: [
                "Precalentar el horno a 180°C",
                "Machacar la banana hasta hacer puré",
                "Mezclar con avena, pasas y especias",
                "Formar bolitas y aplanar",
                "Hornear 15-20 minutos hasta dorar"
            ],
            valoresNutricionales: {
                calorias: 150,
                proteinas: 4,
                carbohidratos: 28,
                grasas: 3,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 25
        },
        {
            id: 3,
            nombre: "Bowl de Frutas Tropicales",
            descripcion: "Mezcla de frutas tropicales frescas",
            ingredientes: [
                "1/2 banana",
                "1/2 taza de ananá en cubos",
                "1/2 taza de mango en cubos",
                "1 cucharada de coco rallado",
                "Jugo de 1/2 limón"
            ],
            preparacion: [
                "Pelar y cortar todas las frutas",
                "Mezclar en un bowl",
                "Rociar con jugo de limón",
                "Espolvorear con coco rallado",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 2,
                carbohidratos: 40,
                grasas: 2,
                fibra: 5
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 4,
            nombre: "Tostadas con Queso Crema",
            descripcion: "Tostadas integrales con queso crema light",
            ingredientes: [
                "2 rebanadas de pan integral",
                "2 cucharadas de queso crema light",
                "1 cucharadita de mermelada light",
                "1 pizca de canela"
            ],
            preparacion: [
                "Tostar el pan integral",
                "Untar con queso crema",
                "Agregar un poco de mermelada",
                "Espolvorear con canela",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 200,
                proteinas: 8,
                carbohidratos: 25,
                grasas: 8,
                fibra: 3
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 5,
            nombre: "Batido de Banana y Maní",
            descripcion: "Batido cremoso de banana con maní",
            ingredientes: [
                "1 banana congelada",
                "1 cucharada de pasta de maní",
                "1 taza de leche descremada",
                "1 cucharadita de miel",
                "1 pizca de canela"
            ],
            preparacion: [
                "Pelar y cortar la banana congelada",
                "Colocar todos los ingredientes en la licuadora",
                "Licuar hasta obtener textura cremosa",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 14,
                carbohidratos: 35,
                grasas: 10,
                fibra: 4
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 6,
            nombre: "Bastones de Zanahoria con Hummus",
            descripcion: "Bastones de zanahoria con dip de hummus",
            ingredientes: [
                "2 zanahorias medianas",
                "1/4 taza de hummus",
                "1 cucharadita de semillas de sésamo",
                "1 pizca de pimentón dulce"
            ],
            preparacion: [
                "Pelar y cortar zanahorias en bastones",
                "Preparar el hummus si es casero",
                "Servir los bastones con hummus",
                "Espolvorear con sésamo y pimentón"
            ],
            valoresNutricionales: {
                calorias: 150,
                proteinas: 6,
                carbohidratos: 20,
                grasas: 6,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 7,
            nombre: "Manzana con Mantequilla de Maní",
            descripcion: "Manzana en gajos con mantequilla de maní",
            ingredientes: [
                "1 manzana verde",
                "1 cucharada de mantequilla de maní natural",
                "1 cucharadita de pasas de uva",
                "1 pizca de canela"
            ],
            preparacion: [
                "Lavar y cortar la manzana en gajos",
                "Servir los gajos de manzana",
                "Agregar la mantequilla de maní como dip",
                "Decorar con pasas y canela"
            ],
            valoresNutricionales: {
                calorias: 210,
                proteinas: 5,
                carbohidratos: 30,
                grasas: 9,
                fibra: 5
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 8,
            nombre: "Pudín de Chía con Frutos Rojos",
            descripcion: "Pudín de chía con frutos rojos",
            ingredientes: [
                "3 cucharadas de semillas de chía",
                "1 taza de leche de almendras",
                "1/2 taza de frutos rojos",
                "1 cucharadita de miel",
                "1 pizca de vainilla"
            ],
            preparacion: [
                "Mezclar chía con leche y vainilla",
                "Refrigerar 4 horas o toda la noche",
                "Servir con frutos rojos frescos",
                "Endulzar con miel al gusto"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 6,
                carbohidratos: 20,
                grasas: 8,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 9,
            nombre: "Rollitos de Jamón y Queso",
            descripcion: "Rollitos de jamón cocido con queso",
            ingredientes: [
                "2 fetas de jamón cocido",
                "2 fetas de queso tybo",
                "1 cucharadita de mostaza",
                "2 hojas de lechuga"
            ],
            preparacion: [
                "Extender las fetas de jamón",
                "Untar con mostaza",
                "Colocar queso y lechuga",
                "Enrollar firmemente",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 160,
                proteinas: 15,
                carbohidratos: 2,
                grasas: 10,
                fibra: 1
            },
            tipo: "balanced",
            tiempoPreparacion: 5
        },
        {
            id: 10,
            nombre: "Energéticos de Avena y Coco",
            descripcion: "Bolitas energéticas de avena y coco",
            ingredientes: [
                "1 taza de avena",
                "1/2 taza de coco rallado",
                "3 cucharadas de miel",
                "2 cucharadas de pasta de maní",
                "1 cucharadita de esencia de vainilla"
            ],
            preparacion: [
                "Mezclar todos los ingredientes",
                "Formar bolitas pequeñas",
                "Envolver en coco rallado",
                "Refrigerar 30 minutos antes de servir"
            ],
            valoresNutricionales: {
                calorias: 120,
                proteinas: 3,
                carbohidratos: 15,
                grasas: 6,
                fibra: 2
            },
            tipo: "vegetarian",
            tiempoPreparacion: 10
        }
    ],
    colaciones2: [
        {
            id: 1,
            nombre: "Energéticos de Dátil y Coco",
            descripcion: "Bolitas energéticas de dátiles y coco",
            ingredientes: [
                "8 dátiles sin carozo",
                "1/2 taza de almendras",
                "2 cucharadas de coco rallado",
                "1 cucharadita de esencia de vainilla",
                "1 pizca de sal"
            ],
            preparacion: [
                "Procesar dátiles y almendras",
                "Agregar vainilla y sal",
                "Formar bolitas pequeñas",
                "Rebozar en coco rallado",
                "Refrigerar 30 minutos"
            ],
            valoresNutricionales: {
                calorias: 90,
                proteinas: 2,
                carbohidratos: 12,
                grasas: 5,
                fibra: 2
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        },
        {
            id: 2,
            nombre: "Zanahorias Baby con Hummus",
            descripcion: "Zanahorias pequeñas con dip de hummus",
            ingredientes: [
                "10 zanahorias baby",
                "1/4 taza de hummus",
                "1 cucharadita de semillas de sésamo",
                "1 pizca de pimentón"
            ],
            preparacion: [
                "Lavar las zanahorias baby",
                "Servir con hummus como dip",
                "Espolvorear con sésamo y pimentón",
                "Consumir fresco"
            ],
            valoresNutricionales: {
                calorias: 100,
                proteinas: 4,
                carbohidratos: 15,
                grasas: 4,
                fibra: 5
            },
            tipo: "vegan",
            tiempoPreparacion: 3
        },
        {
            id: 3,
            nombre: "Queso Fresco con Miel",
            descripcion: "Queso fresco con miel y nueces",
            ingredientes: [
                "50g de queso fresco",
                "1 cucharadita de miel",
                "5 mitades de nuez",
                "1 pizca de pimienta negra"
            ],
            preparacion: [
                "Colocar el queso en un plato",
                "Verter la miel por encima",
                "Agregar las nueces",
                "Espolvorear con pimienta",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 140,
                proteinas: 8,
                carbohidratos: 8,
                grasas: 10,
                fibra: 1
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 4,
            nombre: "Batido de Espinacas y Mango",
            descripcion: "Batido tropical de espinacas y mango",
            ingredientes: [
                "1 taza de espinacas frescas",
                "1/2 taza de mango congelado",
                "1/2 banana",
                "1 taza de agua",
                "Jugo de 1/2 limón"
            ],
            preparacion: [
                "Lavar las espinacas",
                "Pelar y cortar el mango",
                "Licuar todos los ingredientes",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 110,
                proteinas: 3,
                carbohidratos: 25,
                grasas: 1,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 5,
            nombre: "Tomates Cherry con Albahaca",
            descripcion: "Tomates cherry con albahaca fresca",
            ingredientes: [
                "10 tomates cherry",
                "5 hojas de albahaca fresca",
                "1 cucharadita de aceite de oliva",
                "1 pizca de sal",
                "1 pizca de pimienta"
            ],
            preparacion: [
                "Lavar los tomates cherry",
                "Cortar por la mitad",
                "Picar la albahaca",
                "Mezclar con aceite, sal y pimienta",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 60,
                proteinas: 2,
                carbohidratos: 8,
                grasas: 3,
                fibra: 2
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 6,
            nombre: "Yogur con Frutos Rojos",
            descripcion: "Yogur natural con frutos rojos frescos",
            ingredientes: [
                "1 pote de yogur natural",
                "1/4 taza de frutos rojos mixtos",
                "1 cucharadita de semillas de chía",
                "1 cucharadita de miel"
            ],
            preparacion: [
                "Colocar el yogur en un bowl",
                "Agregar los frutos rojos",
                "Espolvorear con semillas de chía",
                "Endulzar con miel",
                "Revolver suavemente"
            ],
            valoresNutricionales: {
                calorias: 130,
                proteinas: 10,
                carbohidratos: 15,
                grasas: 4,
                fibra: 3
            },
            tipo: "vegetarian",
            tiempoPreparacion: 3
        },
        {
            id: 7,
            nombre: "Bastones de Manzana con Canela",
            descripcion: "Manzana en bastones con canela",
            ingredientes: [
                "1 manzana verde",
                "1 cucharadita de canela en polvo",
                "Jugo de 1/2 limón"
            ],
            preparacion: [
                "Lavar y cortar manzana en bastones",
                "Rociar con jugo de limón",
                "Espolvorear con canela",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 80,
                proteinas: 0,
                carbohidratos: 20,
                grasas: 0,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 3
        },
        {
            id: 8,
            nombre: "Mix de Semillas Tostadas",
            descripcion: "Mezcla crujiente de semillas tostadas",
            ingredientes: [
                "1 cucharada de semillas de girasol",
                "1 cucharada de semillas de zapallo",
                "1 cucharada de semillas de sésamo",
                "1 pizca de sal",
                "1 pizca de curry en polvo"
            ],
            preparacion: [
                "Tostar semillas en sartén sin aceite",
                "Agregar sal y curry",
                "Mezclar bien",
                "Dejar enfriar",
                "Almacenar en frasco hermético"
            ],
            valoresNutricionales: {
                calorias: 150,
                proteinas: 6,
                carbohidratos: 8,
                grasas: 12,
                fibra: 3
            },
            tipo: "vegan",
            tiempoPreparacion: 8
        },
        {
            id: 9,
            nombre: "Rollito de Lechuga con Pavo",
            descripcion: "Rollitos de lechuga con pavo y vegetales",
            ingredientes: [
                "2 hojas de lechuga mantecosa",
                "2 fetas de pechuga de pavo",
                "1/4 zanahoria rallada",
                "1 cucharadita de mostaza"
            ],
            preparacion: [
                "Lavar y secar hojas de lechuga",
                "Untar con mostaza",
                "Agregar zanahoria rallada",
                "Colocar feta de pavo",
                "Enrollar y servir"
            ],
            valoresNutricionales: {
                calorias: 90,
                proteinas: 12,
                carbohidratos: 5,
                grasas: 3,
                fibra: 2
            },
            tipo: "balanced",
            tiempoPreparacion: 5
        },
        {
            id: 10,
            nombre: "Pudín de Chía Express",
            descripcion: "Pudín de chía rápido con frutas",
            ingredientes: [
                "3 cucharadas de semillas de chía",
                "1 taza de leche de almendras",
                "1/2 taza de frutas frescas",
                "1 cucharadita de miel",
                "1 pizca de canela"
            ],
            preparacion: [
                "Mezclar chía con leche",
                "Agitar vigorosamente 2 minutos",
                "Dejar reposar 15 minutos",
                "Agregar frutas y miel",
                "Espolvorear con canela"
            ],
            valoresNutricionales: {
                calorias: 160,
                proteinas: 5,
                carbohidratos: 20,
                grasas: 8,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 17
        }
    ],
    cenas: [
        {
            id: 1,
            nombre: "Sopa de Calabaza",
            descripcion: "Crema de calabaza con jengibre",
            ingredientes: [
                "1/2 calabaza mediana",
                "1/2 cebolla",
                "1 diente de ajo",
                "1 cucharadita de jengibre rallado",
                "2 tazas de caldo de verduras",
                "2 cucharadas de crema light",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Cortar la calabaza en cubos",
                "Saltear cebolla, ajo y jengibre",
                "Agregar calabaza y caldo, cocinar 20 min",
                "Licuar hasta obtener crema",
                "Agregar crema light al servir"
            ],
            valoresNutricionales: {
                calorias: 220,
                proteinas: 6,
                carbohidratos: 35,
                grasas: 8,
                fibra: 5
            },
            tipo: "vegetarian",
            tiempoPreparacion: 25
        },
        {
            id: 2,
            nombre: "Ensalada de Atún",
            descripcion: "Ensalada fresca de atún con verduras",
            ingredientes: [
                "1 lata de atún al natural",
                "1/2 pimiento rojo",
                "1/2 cebolla morada",
                "1 tomate perita",
                "Jugo de 1 limón",
                "1 cucharada de aceite de oliva",
                "Hojas de lechuga"
            ],
            preparacion: [
                "Desmenuzar el atún",
                "Picar todas las verduras",
                "Mezclar atún con verduras",
                "Condimentar con limón y aceite",
                "Servir sobre lechuga fresca"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 25,
                carbohidratos: 12,
                grasas: 15,
                fibra: 4
            },
            tipo: "balanced",
            tiempoPreparacion: 10
        },
        {
            id: 3,
            nombre: "Tortilla de Verduras",
            descripcion: "Tortilla rellena de verduras de estación",
            ingredientes: [
                "3 huevos",
                "1/2 zapallito verde",
                "1/2 cebolla",
                "1/4 morrón rojo",
                "1 cucharadita de aceite de oliva",
                "1 cucharada de queso rallado",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Picar todas las verduras",
                "Saltear las verduras 5 minutos",
                "Batir los huevos con sal y pimienta",
                "Agregar verduras y queso a los huevos",
                "Cocinar en sartén 4 minutos por lado"
            ],
            valoresNutricionales: {
                calorias: 310,
                proteinas: 20,
                carbohidratos: 12,
                grasas: 20,
                fibra: 3
            },
            tipo: "vegetarian",
            tiempoPreparacion: 15
        },
        {
            id: 4,
            nombre: "Salmón al Horno con Espárragos",
            descripcion: "Salmón horneado con espárragos y limón",
            ingredientes: [
                "1 filete de salmón",
                "8-10 espárragos verdes",
                "1/2 limón en rodajas",
                "1 cucharadita de aceite de oliva",
                "Eneldo fresco",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Precalentar horno a 200°C",
                "Condimentar salmón con sal, pimienta y eneldo",
                "Colocar en fuente con espárragos",
                "Rociar con aceite y limón",
                "Hornear 12-15 minutos"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 30,
                carbohidratos: 8,
                grasas: 18,
                fibra: 3
            },
            tipo: "balanced",
            tiempoPreparacion: 20
        },
        {
            id: 5,
            nombre: "Ensalada de Garbanzos",
            descripcion: "Ensalada de garbanzos con verduras",
            ingredientes: [
                "1 taza de garbanzos cocidos",
                "1/2 pepino",
                "1/2 pimiento amarillo",
                "1/4 cebolla roja",
                "Jugo de 1 limón",
                "2 cucharadas de perejil picado",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Mezclar garbanzos con verduras picadas",
                "Agregar perejil fresco",
                "Preparar aderezo con limón y aceite",
                "Incorporar el aderezo a la ensalada",
                "Dejar reposar 10 minutos"
            ],
            valoresNutricionales: {
                calorias: 350,
                proteinas: 15,
                carbohidratos: 45,
                grasas: 12,
                fibra: 12
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        },
        {
            id: 6,
            nombre: "Pollo a la Plancha con Ensalada",
            descripcion: "Pechuga de pollo grillé con ensalada verde",
            ingredientes: [
                "1 pechuga de pollo",
                "1 lechuga mantecosa",
                "1 tomate perita",
                "1/2 pepino",
                "Jugo de 1/2 limón",
                "1 cucharadita de aceite de oliva",
                "Hierbas provenzales"
            ],
            preparacion: [
                "Condimentar pollo con hierbas",
                "Cocinar a la plancha 6-8 minutos",
                "Preparar ensalada con lechuga, tomate y pepino",
                "Condimentar ensalada con limón y aceite",
                "Servir pollo con ensalada"
            ],
            valoresNutricionales: {
                calorias: 290,
                proteinas: 35,
                carbohidratos: 10,
                grasas: 12,
                fibra: 4
            },
            tipo: "balanced",
            tiempoPreparacion: 15
        },
        {
            id: 7,
            nombre: "Wok de Vegetales con Arroz",
            descripcion: "Salteado de vegetales con arroz integral",
            ingredientes: [
                "1/2 taza de arroz integral cocido",
                "1 zanahoria",
                "1 zapallito verde",
                "1/2 cebolla",
                "1 diente de ajo",
                "2 cucharadas de salsa de soja",
                "1 cucharada de aceite de oliva"
            ],
            preparacion: [
                "Cortar vegetales en tiras finas",
                "Saltear ajo y cebolla en wok",
                "Agregar vegetales y saltear 5 minutos",
                "Incorporar salsa de soja",
                "Servir con arroz integral"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 8,
                carbohidratos: 50,
                grasas: 10,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 15
        },
        {
            id: 8,
            nombre: "Omelette de Espinacas y Champiñones",
            descripcion: "Omelette relleno de espinacas y champiñones",
            ingredientes: [
                "2 huevos",
                "1/2 taza de espinacas frescas",
                "4-5 champiñones laminados",
                "1 cucharada de queso rallado",
                "1 cucharadita de aceite de oliva",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Saltear champiñones y espinacas",
                "Batir huevos con sal y pimienta",
                "Cocinar omelette en sartén",
                "Agregar relleno y doblar",
                "Espolvorear con queso rallado"
            ],
            valoresNutricionales: {
                calorias: 280,
                proteinas: 18,
                carbohidratos: 6,
                grasas: 20,
                fibra: 2
            },
            tipo: "vegetarian",
            tiempoPreparacion: 12
        },
        {
            id: 9,
            nombre: "Ensalada de Palta y Tomate",
            descripcion: "Ensalada simple de palta y tomate",
            ingredientes: [
                "1 palta madura",
                "2 tomates perita",
                "1/4 cebolla morada",
                "Jugo de 1 limón",
                "2 cucharadas de cilantro fresco",
                "1 cucharada de aceite de oliva",
                "Sal a gusto"
            ],
            preparacion: [
                "Cortar palta y tomate en cubos",
                "Picar cebolla y cilantro",
                "Mezclar todos los ingredientes",
                "Condimentar con limón y aceite",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 320,
                proteinas: 4,
                carbohidratos: 18,
                grasas: 28,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 8
        },
        {
            id: 10,
            nombre: "Sopa de Verduras con Fideos",
            descripcion: "Sopa reconfortante de verduras con fideos",
            ingredientes: [
                "1 litro de caldo de verduras",
                "1 zanahoria",
                "1 zapallito verde",
                "1/2 taza de fideos finos",
                "2 cucharadas de perejil picado",
                "1 diente de ajo",
                "Sal y pimienta a gusto"
            ],
            preparacion: [
                "Picar verduras en cubos pequeños",
                "Hervir el caldo con ajo",
                "Agregar verduras y cocinar 10 minutos",
                "Incorporar fideos y cocinar 8 minutos",
                "Agregar perejil al servir"
            ],
            valoresNutricionales: {
                calorias: 240,
                proteinas: 8,
                carbohidratos: 35,
                grasas: 8,
                fibra: 5
            },
            tipo: "vegetarian",
            tiempoPreparacion: 20
        }
    ],
    postres: [
        {
            id: 1,
            nombre: "Mousse de Chocolate Saludable",
            descripcion: "Mousse cremoso de aguacate y cacao",
            ingredientes: [
                "1 aguacate maduro",
                "2 cucharadas de cacao en polvo",
                "2 cucharadas de miel",
                "1 cucharadita de esencia de vainilla",
                "1 pizca de sal"
            ],
            preparacion: [
                "Pelar y deshuesar el aguacate",
                "Procesar todos los ingredientes",
                "Batir hasta obtener textura cremosa",
                "Refrigerar 1 hora",
                "Servir frío"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 4,
                carbohidratos: 20,
                grasas: 12,
                fibra: 8
            },
            tipo: "vegan",
            tiempoPreparacion: 65
        },
        {
            id: 2,
            nombre: "Yogur con Frutas y Miel",
            descripcion: "Yogur griego con frutas de estación y miel",
            ingredientes: [
                "1 pote de yogur griego natural",
                "1/2 taza de frutas mixtas",
                "1 cucharada de miel",
                "1 cucharada de granola",
                "1 pizca de canela"
            ],
            preparacion: [
                "Colocar yogur en copa",
                "Agregar frutas picadas",
                "Verter miel por encima",
                "Espolvorear con granola y canela",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 200,
                proteinas: 15,
                carbohidratos: 25,
                grasas: 6,
                fibra: 3
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 3,
            nombre: "Manzana Asada con Canela",
            descripcion: "Manzana entera asada con especias",
            ingredientes: [
                "1 manzana roja grande",
                "1 cucharadita de canela",
                "1 cucharadita de miel",
                "1 cucharada de pasas de uva",
                "1/4 taza de agua"
            ],
            preparacion: [
                "Precalentar horno a 180°C",
                "Vaciar el centro de la manzana",
                "Rellenar con pasas y canela",
                "Hornear 25-30 minutos",
                "Bañar con miel al servir"
            ],
            valoresNutricionales: {
                calorias: 150,
                proteinas: 1,
                carbohidratos: 35,
                grasas: 0,
                fibra: 6
            },
            tipo: "vegan",
            tiempoPreparacion: 35
        },
        {
            id: 4,
            nombre: "Galletas de Avena y Plátano",
            descripcion: "Galletas saludables de avena y plátano",
            ingredientes: [
                "1 plátano maduro",
                "1 taza de avena",
                "1 cucharadita de canela",
                "1 cucharadita de esencia de vainilla",
                "1 pizca de sal"
            ],
            preparacion: [
                "Precalentar horno a 180°C",
                "Machacar el plátano",
                "Mezclar con avena y especias",
                "Formar galletas y colocar en bandeja",
                "Hornear 15-20 minutos"
            ],
            valoresNutricionales: {
                calorias: 120,
                proteinas: 3,
                carbohidratos: 22,
                grasas: 2,
                fibra: 3
            },
            tipo: "vegan",
            tiempoPreparacion: 25
        },
        {
            id: 5,
            nombre: "Pudín de Chía con Coco",
            descripcion: "Pudín de chía con leche de coco",
            ingredientes: [
                "1/4 taza de semillas de chía",
                "1 taza de leche de coco light",
                "1 cucharada de miel",
                "1/2 cucharadita de vainilla",
                "2 cucharadas de coco rallado"
            ],
            preparacion: [
                "Mezclar chía con leche de coco",
                "Agregar miel y vainilla",
                "Refrigerar 4 horas o toda la noche",
                "Servir con coco rallado",
                "Decorar con frutas"
            ],
            valoresNutricionales: {
                calorias: 180,
                proteinas: 5,
                carbohidratos: 15,
                grasas: 12,
                fibra: 10
            },
            tipo: "vegan",
            tiempoPreparacion: 245
        },
        {
            id: 6,
            nombre: "Brochetas de Frutas",
            descripcion: "Brochetas coloridas de frutas frescas",
            ingredientes: [
                "1/2 taza de frutillas",
                "1/2 taza de cubos de piña",
                "1/2 taza de uvas",
                "1/2 banana en rodajas",
                "1 cucharadita de miel"
            ],
            preparacion: [
                "Lavar y cortar todas las frutas",
                "Ensartar en palitos de brocheta",
                "Ordenar en forma colorida",
                "Rociar con miel",
                "Servir fresco"
            ],
            valoresNutricionales: {
                calorias: 120,
                proteinas: 2,
                carbohidratos: 28,
                grasas: 1,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        },
        {
            id: 7,
            nombre: "Helado de Banana",
            descripcion: "Helado cremoso de banana sin azúcar",
            ingredientes: [
                "2 bananas maduras congeladas",
                "1 cucharadita de esencia de vainilla",
                "1 cucharada de cacao en polvo (opcional)",
                "1 cucharada de mantequilla de maní (opcional)"
            ],
            preparacion: [
                "Pelar y cortar bananas antes de congelar",
                "Procesar bananas congeladas",
                "Agregar vainilla y otros ingredientes",
                "Batir hasta cremoso",
                "Servir inmediatamente"
            ],
            valoresNutricionales: {
                calorias: 140,
                proteinas: 2,
                carbohidratos: 30,
                grasas: 2,
                fibra: 4
            },
            tipo: "vegan",
            tiempoPreparacion: 5
        },
        {
            id: 8,
            nombre: "Queso con Dulce de Membrillo",
            descripcion: "Postre clásico de queso y dulce",
            ingredientes: [
                "1 feta de queso fresco",
                "1 feta de dulce de membrillo",
                "Nueces picadas para decorar"
            ],
            preparacion: [
                "Cortar el queso en cubos",
                "Cortar el dulce en cubos similares",
                "Intercalar en brocheta o plato",
                "Decorar con nueces picadas",
                "Servir a temperatura ambiente"
            ],
            valoresNutricionales: {
                calorias: 160,
                proteinas: 8,
                carbohidratos: 20,
                grasas: 6,
                fibra: 1
            },
            tipo: "vegetarian",
            tiempoPreparacion: 5
        },
        {
            id: 9,
            nombre: "Compota de Manzana Sin Azúcar",
            descripcion: "Puré de manzana natural con canela",
            ingredientes: [
                "2 manzanas rojas",
                "1/2 cucharadita de canela",
                "1/4 taza de agua",
                "Jugo de 1/2 limón"
            ],
            preparacion: [
                "Pelar y cortar manzanas en cubos",
                "Cocinar con agua a fuego bajo",
                "Agregar canela y jugo de limón",
                "Cocinar 15 minutos hasta ablandar",
                "Machacar o procesar suavemente"
            ],
            valoresNutricionales: {
                calorias: 100,
                proteinas: 1,
                carbohidratos: 25,
                grasas: 0,
                fibra: 5
            },
            tipo: "vegan",
            tiempoPreparacion: 20
        },
        {
            id: 10,
            nombre: "Trufas de Cacao y Dátiles",
            descripcion: "Trufas energéticas de cacao y dátiles",
            ingredientes: [
                "10 dátiles sin carozo",
                "2 cucharadas de cacao en polvo",
                "1 cucharada de coco rallado",
                "1 cucharadita de esencia de vainilla",
                "1 pizca de sal"
            ],
            preparacion: [
                "Procesar dátiles hasta formar pasta",
                "Agregar cacao, vainilla y sal",
                "Formar bolitas pequeñas",
                "Rebozar en coco rallado",
                "Refrigerar 30 minutos"
            ],
            valoresNutricionales: {
                calorias: 80,
                proteinas: 1,
                carbohidratos: 15,
                grasas: 3,
                fibra: 2
            },
            tipo: "vegan",
            tiempoPreparacion: 10
        }
    ]
};

const USER_PROFILES_KEY = 'nutriplan_user_profiles';
const CURRENT_USER_KEY = 'nutriplan_current_user';

// Inicialización cuando el DOM está listo
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const getStartedBtn = document.getElementById('get-started');
    const personalDataSection = document.getElementById('personalData');
    const weeklyCalendarSection = document.getElementById('weeklyCalendar');
    const userProfilesSection = document.getElementById('userProfiles');
    const userForm = document.getElementById('userForm');
    const weightResult = document.getElementById('weight-result');
    const weightDifference = document.getElementById('weight-difference');
    const calorieRecommendation = document.getElementById('calorie-recommendation');
    const sidebar = document.getElementById('sidebar');
    const openSidebarBtn = document.getElementById('openSidebar');
    const closeSidebarBtn = document.getElementById('closeSidebar');
    const suggestMealsBtn = document.getElementById('suggestMeals');
    const exportPdfBtn = document.getElementById('exportPdf');
    const mealModal = document.getElementById('mealModal');
    const mealDetailModal = document.getElementById('mealDetailModal');
    const calorieWarningModal = document.getElementById('calorieWarningModal');
    const deleteProfileModal = document.getElementById('deleteProfileModal');
    const calendar = document.getElementById('calendar');
    const savePreferencesBtn = document.getElementById('save-preferences');
    const createNewProfileBtn = document.getElementById('create-new-profile');
    const switchProfileBtn = document.getElementById('switch-profile');
    const profilesGrid = document.getElementById('profilesGrid');
    const currentUserName = document.getElementById('current-user-name');
    
    // Variables para manejar comidas pendientes
    let currentDay = '';
    let currentMealType = '';
    let pendingMeal = null;
    let pendingMealType = '';
    let mealsData = {
        monday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        tuesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        wednesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        thursday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        friday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        saturday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
        sunday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], }
    };

    let currentUser = null;
    let userProfiles = [];

    // Inicializar la aplicación
    initApp();
    
    function initApp() {
        console.log('Inicializando aplicación...');
        console.log('Botón get-started encontrado:', document.getElementById('get-started'));
        console.log('Sección hero-modern encontrada:', document.querySelector('.hero-modern'));
        
        // Cargar perfiles de usuario
        loadUserProfiles();
        
        // Verificar si hay un usuario actual
        checkCurrentUser();
        
        // Generar calendario
        generateCalendar();
        
        // Configurar event listeners
        setupEventListeners();
        
        // Configurar modales
        setupModals();
        
        // Configurar tabs del modal de comida
        setupMealModalTabs();
        
        console.log('Aplicación inicializada correctamente');
    }
    
    function loadUserProfiles() {
        try {
            const savedProfiles = localStorage.getItem(USER_PROFILES_KEY);
            if (savedProfiles) {
                userProfiles = JSON.parse(savedProfiles);
                console.log(`📁 Perfiles cargados: ${userProfiles.length}`);
                
                // Verificar integridad de los datos
                userProfiles = userProfiles.filter(profile => 
                    profile && profile.name && profile.id
                );
                
                console.log(`📁 Perfiles válidos después de filtrar: ${userProfiles.length}`);
            } else {
                userProfiles = [];
                console.log('📁 No hay perfiles guardados');
            }
        } catch (error) {
            console.error('❌ Error cargando perfiles:', error);
            userProfiles = [];
        }
    }
    
    function saveUserProfiles() {
        localStorage.setItem(USER_PROFILES_KEY, JSON.stringify(userProfiles));
        console.log(`💾 Perfiles guardados: ${userProfiles.length}`);
    }
    
    function checkCurrentUser() {
        const savedCurrentUser = localStorage.getItem(CURRENT_USER_KEY);
        if (savedCurrentUser) {
            currentUser = JSON.parse(savedCurrentUser);
            loadUserData(currentUser.id);
            showWeeklyCalendar();
        } else {
            showHero();
        }
    }
    
    function showHero() {
        document.querySelector('.hero-modern').classList.remove('hidden');
        personalDataSection.classList.add('hidden');
        weeklyCalendarSection.classList.add('hidden');
        userProfilesSection.classList.add('hidden');
        document.getElementById('profileResults').classList.add('hidden');
    }
    
    function setupEventListeners() {
        // Event Listeners para botones principales
        getStartedBtn.addEventListener('click', showPersonalData);
        document.getElementById('view-profiles').addEventListener('click', showUserProfiles);
        openSidebarBtn.addEventListener('click', openSidebar);
        closeSidebarBtn.addEventListener('click', closeSidebar);
        suggestMealsBtn.addEventListener('click', suggestMeals);
        exportPdfBtn.addEventListener('click', exportToPdf);
        savePreferencesBtn.addEventListener('click', savePreferences);
        createNewProfileBtn.addEventListener('click', showPersonalData);
        switchProfileBtn.addEventListener('click', showUserProfiles);
        
        // NUEVO: Botón para volver al inicio desde perfiles
        document.getElementById('back-to-home').addEventListener('click', showHero);
        
        // Botón de cerrar sesión
        document.getElementById('logout').addEventListener('click', function() {
            currentUser = null;
            localStorage.removeItem(CURRENT_USER_KEY);
            showHero();
        });
        
        // Modal de eliminación de perfil
        document.getElementById('confirm-delete-profile').addEventListener('click', confirmDeleteProfile);
        document.getElementById('cancel-delete-profile').addEventListener('click', closeDeleteProfileModal);
        document.getElementById('closeDeleteModal').addEventListener('click', closeDeleteProfileModal);
    }
    
    function setupModals() {
        // Cerrar modales al hacer clic en X
        document.querySelectorAll('.modal .close').forEach(closeBtn => {
            closeBtn.addEventListener('click', function() {
                this.closest('.modal').classList.add('hidden');
            });
        });
        
        // Cerrar modales al hacer clic fuera
        window.addEventListener('click', function(event) {
            if (event.target === mealModal) {
                closeMealModal();
            }
            if (event.target === mealDetailModal) {
                closeMealDetailModal();
            }
            if (event.target === calorieWarningModal) {
                closeCalorieWarningModal();
            }
            if (event.target === deleteProfileModal) {
                closeDeleteProfileModal();
            }
        });
        
        // Configurar modal de advertencia de calorías
        document.getElementById('confirm-high-calorie').addEventListener('click', confirmHighCalorieMeal);
        document.getElementById('cancel-high-calorie').addEventListener('click', closeCalorieWarningModal);
    }
    
    function setupMealModalTabs() {
        // Tabs del modal de comida
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');
                
                // Actualizar tabs activos
                document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                
                this.classList.add('active');
                document.getElementById(`${tabName}-tab`).classList.add('active');
                
                // Si es la pestaña de comidas predefinidas, cargar las opciones
                if (tabName === 'predefined') {
                    loadPredefinedMeals();
                }
            });
        });
        
        // Cargar comidas predefinidas cuando cambia la categoría
        document.getElementById('meal-category').addEventListener('change', loadPredefinedMeals);
        
        // Mostrar vista previa cuando se selecciona una comida
        document.getElementById('predefined-meals').addEventListener('change', showMealPreview);
        
        // Agregar comidas predefinidas
        document.getElementById('add-predefined-meal').addEventListener('click', addPredefinedMeal);
        
        // Agregar comidas personalizadas
        document.getElementById('add-custom-meal').addEventListener('click', addCustomMeal);
    }
    
    function showUserProfiles() {
        document.querySelector('.hero-modern').classList.add('hidden');
        personalDataSection.classList.add('hidden');
        weeklyCalendarSection.classList.add('hidden');
        userProfilesSection.classList.remove('hidden');
        document.getElementById('profileResults').classList.add('hidden');
        
        renderUserProfiles();
    }
    
    function showPersonalData() {
        console.log('Botón Comenzar Ahora clickeado');
        document.querySelector('.hero-modern').classList.add('hidden');
        userProfilesSection.classList.add('hidden');
        weeklyCalendarSection.classList.add('hidden');
        personalDataSection.classList.remove('hidden');
        document.getElementById('profileResults').classList.add('hidden');
        
        // Limpiar formulario
        userForm.reset();
        weightResult.classList.add('hidden');
    }
    
    function showWeeklyCalendar() {
        document.querySelector('.hero-modern').classList.add('hidden');
        userProfilesSection.classList.add('hidden');
        personalDataSection.classList.add('hidden');
        weeklyCalendarSection.classList.remove('hidden');
        document.getElementById('profileResults').classList.add('hidden');
        
        // Actualizar nombre del usuario actual
        if (currentUser) {
            currentUserName.textContent = currentUser.name;
        }
        
        generateCalendar();
    }
    
    function generateCalendar() {
        const days = [
            { id: 'monday', name: 'Lunes' },
            { id: 'tuesday', name: 'Martes' },
            { id: 'wednesday', name: 'Miércoles' },
            { id: 'thursday', name: 'Jueves' },
            { id: 'friday', name: 'Viernes' },
            { id: 'saturday', name: 'Sábado' },
            { id: 'sunday', name: 'Domingo' }
        ];
        
        calendar.innerHTML = '';
        
        days.forEach(day => {
            const dayCard = document.createElement('div');
            dayCard.className = 'day-card';
            dayCard.setAttribute('data-day', day.id);
            
            dayCard.innerHTML = `
                <div class="day-header">
                    <div class="day-name">${day.name}</div>
                    <button class="add-meal-btn" data-day="${day.id}" title="Agregar comida">+</button>
                </div>
                <div class="day-card-content">
                    <div class="meal-section">
                        <div class="meal-type">Desayuno <span class="total-calories" id="${day.id}-breakfast-calories"></span></div>
                        <div class="meals-list" id="${day.id}-breakfast"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Colación Mañana <span class="total-calories" id="${day.id}-collation-calories"></span></div>
                        <div class="meals-list" id="${day.id}-collation"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Almuerzo <span class="total-calories" id="${day.id}-lunch-calories"></span></div>
                        <div class="meals-list" id="${day.id}-lunch"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Colación Tarde <span class="total-calories" id="${day.id}-collation2-calories"></span></div>
                        <div class="meals-list" id="${day.id}-collation2"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Merienda <span class="total-calories" id="${day.id}-snack-calories"></span></div>
                        <div class="meals-list" id="${day.id}-snack"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Cena <span class="total-calories" id="${day.id}-dinner-calories"></span></div>
                        <div class="meals-list" id="${day.id}-dinner"></div>
                    </div>
                    <div class="meal-section">
                        <div class="meal-type">Postre <span class="total-calories" id="${day.id}-dessert-calories"></span></div>
                        <div class="meals-list" id="${day.id}-dessert"></div>
                    </div>
                    <div class="day-total">
                        Total del día: <span id="${day.id}-total">0</span> calorías
                    </div>
                </div>
            `;
            
            calendar.appendChild(dayCard);
            
            // Event listener para botones de agregar comida
            const addMealBtn = dayCard.querySelector('.add-meal-btn');
            addMealBtn.addEventListener('click', function() {
                currentDay = day.id;
                openMealModal();
            });
        });
        
        renderMeals();

        addViewIMCButton();
    }

    // Función para agregar botón "Ver mi IMC" al calendario
function addViewIMCButton() {
    console.log('🔘 Agregando botón Ver mi IMC al calendario...');
    
    const calendarActions = document.querySelector('.calendar-actions');
    if (!calendarActions) {
        console.error('❌ No se encontró calendar-actions');
        return;
    }

    // Verificar si ya existe el botón
    const existingButton = document.getElementById('viewIMCButton');
    if (existingButton) return;

    // Crear botón "Ver mi IMC"
    const viewIMCButton = document.createElement('button');
    viewIMCButton.id = 'viewIMCButton';
    viewIMCButton.className = 'btn-secondary';
    viewIMCButton.innerHTML = '<i class="fas fa-chart-line"></i> Ver mi IMC';
    
    // Agregar evento al botón
    viewIMCButton.addEventListener('click', function() {
        console.log('📊 Navegando a vista IMC...');
        showIMCFromCalendar();
    });

    // Insertar después del botón "Preferencias"
    calendarActions.insertBefore(viewIMCButton, calendarActions.children[1]);
    
    console.log('✅ Botón "Ver mi IMC" agregado al calendario');
}

// Función para mostrar IMC desde el calendario
function showIMCFromCalendar() {
    console.log('🔄 Mostrando IMC desde calendario...');
    
    // Ocultar calendario
    document.getElementById('weeklyCalendar').classList.add('hidden');
    
    // Mostrar perfil de IMC
    const profileResults = document.getElementById('profileResults');
    if (profileResults) {
        profileResults.classList.remove('hidden');
        
        // Cargar datos del usuario actual
        const currentUser = JSON.parse(localStorage.getItem('nutriplan_current_user') || '{}');
        if (currentUser && currentUser.imcData) {
            console.log('📋 Cargando datos IMC del usuario actual:', currentUser.name);
            
            // Actualizar la interfaz con los datos guardados
            document.getElementById('profile-name').textContent = currentUser.name;
            document.getElementById('profile-age').textContent = `${currentUser.age} años`;
            document.getElementById('profile-height').textContent = `${currentUser.height} cm`;
            document.getElementById('profile-weight').textContent = `${currentUser.weight} kg`;
            
            document.getElementById('bmi-value').textContent = currentUser.imcData.bmi;
            document.getElementById('bmi-category').textContent = currentUser.imcData.bmiCategory;
            document.getElementById('bmi-category').className = `bmi-category bmi-${currentUser.imcData.bmiCategory.toLowerCase().replace(' ', '-')}`;
            
            document.getElementById('ideal-weight').textContent = currentUser.imcData.idealWeight.recommended;
            document.getElementById('weight-range').textContent = `Rango saludable: ${currentUser.imcData.idealWeight.min} - ${currentUser.imcData.idealWeight.max} kg`;
            document.getElementById('current-weight-display').textContent = `${currentUser.weight} kg`;
            document.getElementById('target-weight-display').textContent = `${currentUser.targetWeight} kg`;
            
            document.getElementById('daily-calories').textContent = currentUser.calories.toLocaleString();
            
            // Posicionar marcador de IMC
            const bmiMarker = document.getElementById('bmi-marker');
            if (bmiMarker && currentUser.imcData.bmi) {
                // Usar la función del archivo imc.js si está disponible
                if (typeof calculateExactBMIPosition === 'function') {
                    const position = calculateExactBMIPosition(currentUser.imcData.bmi);
                    bmiMarker.style.left = `${position}%`;
                    console.log(`📍 Marcador IMC posicionado en: ${position}%`);
                } else {
                    // Fallback si la función no está disponible
                    bmiMarker.style.left = '50%';
                }
            }
        }
        
        // Scroll a la sección
        setTimeout(() => {
            profileResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}
    
    function loadPredefinedMeals() {
        const category = document.getElementById('meal-category').value;
        const mealsSelect = document.getElementById('predefined-meals');
        
        // Limpiar opciones anteriores
        mealsSelect.innerHTML = '<option value="">-- Selecciona una comida --</option>';
        
        // Agregar comidas de la categoría seleccionada
        if (RECETAS_DB[category]) {
            RECETAS_DB[category].forEach(receta => {
                const option = document.createElement('option');
                option.value = receta.id;
                option.textContent = receta.nombre;
                option.setAttribute('data-calories', receta.valoresNutricionales.calorias);
                option.setAttribute('data-ingredients', JSON.stringify(receta.ingredientes));
                mealsSelect.appendChild(option);
            });
        }
        
        // Ocultar vista previa
        document.getElementById('meal-preview').classList.add('hidden');
    }
    
    function showMealPreview() {
        const selectedOption = document.getElementById('predefined-meals').selectedOptions[0];
        
        if (selectedOption && selectedOption.value) {
            const calories = selectedOption.getAttribute('data-calories');
            const ingredients = JSON.parse(selectedOption.getAttribute('data-ingredients'));
            
            document.getElementById('preview-calories').textContent = calories;
            
            const ingredientsList = document.getElementById('preview-ingredients');
            ingredientsList.innerHTML = '';
            ingredients.forEach(ingredient => {
                const li = document.createElement('li');
                li.textContent = ingredient;
                ingredientsList.appendChild(li);
            });
            
            document.getElementById('meal-preview').classList.remove('hidden');
        } else {
            document.getElementById('meal-preview').classList.add('hidden');
        }
    }
    
    function addPredefinedMeal() {
        const selectedOption = document.getElementById('predefined-meals').selectedOptions[0];
        
        if (!selectedOption || !selectedOption.value) {
            alert('Por favor, selecciona una comida.');
            return;
        }
        
        const category = document.getElementById('meal-category').value;
        const receta = RECETAS_DB[category].find(r => r.id == selectedOption.value);
        
        if (!receta) {
            alert('Error: Receta no encontrada.');
            return;
        }
        
        const meal = {
            name: receta.nombre,
            description: receta.descripcion,
            calories: receta.valoresNutricionales.calorias,
            recetaId: receta.id,
            category: category,
            highCalorie: false,
            completed: false
        };
        
        // Determinar el tipo de comida basado en la categoría
        const categoryMap = {
            'desayunos': 'breakfast',
            'colaciones': 'collation',
            'almuerzos': 'lunch',
            'meriendas': 'snack',
            'colaciones2': 'collation2',
            'cenas': 'dinner',
            'postres': 'dessert'
        };
        const mealType = categoryMap[category] || 'breakfast';
        
        // Verificar límite de calorías
        checkCalorieLimit(currentDay, mealType, meal);
    }
    
    function addCustomMeal() {
        const mealName = document.getElementById('meal-name').value.trim();
        const mealDescription = document.getElementById('meal-description').value.trim();
        const mealCalories = parseInt(document.getElementById('meal-calories').value);
        const mealType = document.getElementById('meal-type').value;
        
        if (!mealName) {
            alert('Por favor, ingresa un nombre para la comida.');
            return;
        }
        
        if (isNaN(mealCalories) || mealCalories < 0) {
            alert('Por favor, ingresa un valor válido para las calorías.');
            return;
        }
        
        const meal = {
            name: mealName,
            description: mealDescription,
            calories: mealCalories,
            custom: true,
            highCalorie: false,
            completed: false
        };
        
        // Verificar límite de calorías
        checkCalorieLimit(currentDay, mealType, meal);
    }
    
    function checkCalorieLimit(day, mealType, meal) {
        const preferences = currentUser?.preferences || { calories: 2000 };
        const targetCalories = preferences.calories || 2000;
        
        // Calcular total actual del día
        let dayTotal = 0;
        Object.keys(mealsData[day]).forEach(mt => {
            mealsData[day][mt].forEach(m => {
                dayTotal += m.calories || 0;
            });
        });
        
        const newTotal = dayTotal + meal.calories;
        
        // Si excede el 120% del objetivo, mostrar advertencia
        if (newTotal > targetCalories * 1.2) {
            pendingMeal = meal;
            pendingMealType = mealType;
            document.getElementById('warning-calories').textContent = meal.calories;
            document.getElementById('warning-total').textContent = newTotal;
            calorieWarningModal.classList.remove('hidden');
        } else {
            // Si está dentro del límite, agregar directamente
            addMealToDay(day, mealType, meal);
        }
    }
    
    function confirmHighCalorieMeal() {
        if (pendingMeal && pendingMealType) {
            pendingMeal.highCalorie = true;
            addMealToDay(currentDay, pendingMealType, pendingMeal);
            closeCalorieWarningModal();
        }
    }
    
    function addMealToDay(day, mealType, meal) {
        mealsData[day][mealType].push(meal);
        saveMealsData();
        renderMeals();
        closeMealModal();
        
        // Limpiar variables pendientes
        pendingMeal = null;
        pendingMealType = '';
    }
    
    function closeCalorieWarningModal() {
        calorieWarningModal.classList.add('hidden');
        pendingMeal = null;
        pendingMealType = '';
    }
    
    function openMealModal() {
        // Resetear el modal
        document.getElementById('meal-category').value = 'desayunos';
        document.getElementById('predefined-meals').innerHTML = '<option value="">-- Selecciona una comida --</option>';
        document.getElementById('meal-preview').classList.add('hidden');
        document.getElementById('meal-name').value = '';
        document.getElementById('meal-description').value = '';
        document.getElementById('meal-calories').value = '';
        document.getElementById('meal-type').value = 'breakfast';
        
        // Mostrar pestaña de comidas predefinidas por defecto
        document.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.querySelector('[data-tab="predefined"]').classList.add('active');
        document.getElementById('predefined-tab').classList.add('active');
        
        // Cargar comidas predefinidas
        loadPredefinedMeals();
        
        mealModal.classList.remove('hidden');
    }
    
    function closeMealModal() {
        mealModal.classList.add('hidden');
    }
    
    function closeMealDetailModal() {
        mealDetailModal.classList.add('hidden');
    }
    
    function renderMeals() {
        document.querySelectorAll('.meals-list').forEach(list => {
            list.innerHTML = '';
        });
        
        Object.keys(mealsData).forEach(day => {
            Object.keys(mealsData[day]).forEach(mealType => {
                const mealList = document.getElementById(`${day}-${mealType}`);
                const totalCaloriesElement = document.getElementById(`${day}-${mealType}-calories`);
                
                let mealTypeCalories = 0;
                
                mealsData[day][mealType].forEach((meal, index) => {
                    const mealItem = document.createElement('div');
                    mealItem.className = `meal-item ${meal.highCalorie ? 'high-calorie' : ''} ${meal.completed ? 'completed' : ''}`;
                    
                    let warningBadge = '';
                    if (meal.highCalorie) {
                        warningBadge = '<span class="calorie-warning">ALTA EN CALORÍAS</span>';
                    }
                    
                    let completionBadge = '';
                    if (meal.completed) {
                        completionBadge = '<span class="calorie-warning" style="background-color: var(--accent-color);">✓ COMPLETADA</span>';
                    }
                    
                    mealItem.innerHTML = `
                        <div class="meal-info">
                            <h4>${meal.name} ${warningBadge} ${completionBadge}</h4>
                            <p>${meal.description}</p>
                            ${meal.calories > 0 ? `<div class="meal-calories">${meal.calories} cal</div>` : ''}
                            <div class="completion-buttons">
                                <button class="completion-btn ${meal.completed ? 'completed' : 'not-completed'}" 
                                        data-day="${day}" data-meal-type="${mealType}" data-index="${index}">
                                    ${meal.completed ? '✓ Completada' : '✗ Pendiente'}
                                </button>
                            </div>
                        </div>
                        <div class="meal-actions">
                            <button class="view-details-btn" data-day="${day}" data-meal-type="${mealType}" data-index="${index}" title="Ver detalles">👁️</button>
                            <button class="delete-meal" data-day="${day}" data-meal-type="${mealType}" data-index="${index}" title="Eliminar comida">×</button>
                        </div>
                    `;
                    mealList.appendChild(mealItem);
                    
                    mealTypeCalories += meal.calories || 0;
                });
                
                if (totalCaloriesElement) {
                    totalCaloriesElement.textContent = mealTypeCalories > 0 ? `(${mealTypeCalories} cal)` : '';
                }
            });
            
            updateDayTotal(day);
        });
        
        // Agregar event listeners
        document.querySelectorAll('.delete-meal').forEach(btn => {
            btn.addEventListener('click', function() {
                const day = this.getAttribute('data-day');
                const mealType = this.getAttribute('data-meal-type');
                const index = parseInt(this.getAttribute('data-index'));
                
                if (confirm('¿Estás seguro de que quieres eliminar esta comida?')) {
                    mealsData[day][mealType].splice(index, 1);
                    saveMealsData();
                    renderMeals();
                }
            });
        });
        
        document.querySelectorAll('.view-details-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const day = this.getAttribute('data-day');
                const mealType = this.getAttribute('data-meal-type');
                const index = parseInt(this.getAttribute('data-index'));
                showMealDetails(day, mealType, index);
            });
        });
        
        // Event listeners para botones de cumplimiento
        document.querySelectorAll('.completion-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const day = this.getAttribute('data-day');
                const mealType = this.getAttribute('data-meal-type');
                const index = parseInt(this.getAttribute('data-index'));
                
                toggleMealCompletion(day, mealType, index);
            });
        });
    }
    
    function toggleMealCompletion(day, mealType, index) {
        if (mealsData[day] && mealsData[day][mealType] && mealsData[day][mealType][index]) {
            const meal = mealsData[day][mealType][index];
            meal.completed = !meal.completed;
            
            saveMealsData();
            renderMeals();
            
            // Actualizar progreso semanal
            updateWeeklyProgress();
        }
    }
    
    function updateWeeklyProgress() {
        let totalMeals = 0;
        let completedMeals = 0;
        
        Object.keys(mealsData).forEach(day => {
            Object.keys(mealsData[day]).forEach(mealType => {
                totalMeals += mealsData[day][mealType].length;
                completedMeals += mealsData[day][mealType].filter(meal => meal.completed).length;
            });
        });
        
        const completionRate = totalMeals > 0 ? Math.round((completedMeals / totalMeals) * 100) : 0;
        
        console.log(`📊 Progreso semanal: ${completedMeals}/${totalMeals} comidas (${completionRate}%)`);
        
        // Aquí podrías actualizar una barra de progreso en la interfaz si la agregas
    }
    
    function showMealDetails(day, mealType, index) {
        const meal = mealsData[day][mealType][index];
        
        if (meal.custom) {
            const content = `
                <h3>${meal.name}</h3>
                <div class="meal-detail-section">
                    <h4>Descripción</h4>
                    <p>${meal.description || 'Sin descripción disponible.'}</p>
                </div>
                <div class="meal-detail-section">
                    <h4>Información Nutricional</h4>
                    <div class="nutrition-facts">
                        <div class="nutrition-item">
                            <span class="nutrition-label">Calorías:</span>
                            <span class="nutrition-value">${meal.calories || 'No especificado'}</span>
                        </div>
                        <p><em>Información nutricional limitada para comidas personalizadas.</em></p>
                    </div>
                </div>
            `;
            document.getElementById('mealDetailContent').innerHTML = content;
        } else {
            const categoria = getCategoriaFromMealType(mealType);
            let receta = null;
            
            if (RECETAS_DB[categoria]) {
                receta = RECETAS_DB[categoria].find(r => r.id == meal.recetaId);
            }
            
            if (!receta) {
                // Si no encuentra por recetaId, buscar por nombre
                receta = RECETAS_DB[categoria]?.find(r => r.nombre === meal.name);
            }
            
            if (!receta) {
                alert('Receta no encontrada en la base de datos.');
                return;
            }
            
            const content = `
                <h3>${receta.nombre}</h3>
                <div class="meal-detail-section">
                    <h4>Descripción</h4>
                    <p>${receta.descripcion}</p>
                </div>
                
                <div class="meal-detail-section">
                    <h4>Información General</h4>
                    <div class="meal-meta-info">
                        <div class="meta-item">
                            <span class="meta-label">Tipo de dieta:</span>
                            <span class="meta-value">${getDietTypeName(receta.tipo)}</span>
                        </div>
                        <div class="meta-item">
                            <span class="meta-label">Tiempo de preparación:</span>
                            <span class="meta-value">${receta.tiempoPreparacion} minutos</span>
                        </div>
                    </div>
                </div>
                
                <div class="meal-detail-section">
                    <h4>Ingredientes</h4>
                    <ul class="ingredients-list">
                        ${receta.ingredientes.map(ingrediente => `<li>${ingrediente}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="meal-detail-section">
                    <h4>Preparación</h4>
                    <ol class="preparation-steps">
                        ${receta.preparacion.map(paso => `<li>${paso}</li>`).join('')}
                    </ol>
                </div>
                
                <div class="meal-detail-section">
                    <h4>Valores Nutricionales (por porción)</h4>
                    <div class="nutrition-facts">
                        <div class="nutrition-grid">
                            <div class="nutrition-item">
                                <span class="nutrition-label">Calorías</span>
                                <span class="nutrition-value">${receta.valoresNutricionales.calorias}</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Proteínas</span>
                                <span class="nutrition-value">${receta.valoresNutricionales.proteinas}g</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Carbohidratos</span>
                                <span class="nutrition-value">${receta.valoresNutricionales.carbohidratos}g</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Grasas</span>
                                <span class="nutrition-value">${receta.valoresNutricionales.grasas}g</span>
                            </div>
                            <div class="nutrition-item">
                                <span class="nutrition-label">Fibra</span>
                                <span class="nutrition-value">${receta.valoresNutricionales.fibra}g</span>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            document.getElementById('mealDetailContent').innerHTML = content;
        }
        
        mealDetailModal.classList.remove('hidden');
    }
    
    function getCategoriaFromMealType(mealType) {
        const mapping = {
            'breakfast': 'desayunos',
            'collation': 'colaciones',
            'lunch': 'almuerzos',
            'collation2': 'colaciones2',
            'snack': 'meriendas',
            'dinner': 'cenas',
            'dessert': 'postres'
        };
        return mapping[mealType] || 'desayunos';
    }
    
    function getDietTypeName(type) {
        const names = {
            'balanced': 'Equilibrada',
            'vegetarian': 'Vegetariana',
            'vegan': 'Vegana',
            'keto': 'Keto',
            'low-carb': 'Baja en carbohidratos',
            'mediterranean': 'Mediterránea'
        };
        return names[type] || 'Equilibrada';
    }
    
    function updateDayTotal(day) {
        const totalElement = document.getElementById(`${day}-total`);
        let dayTotal = 0;
        
        Object.keys(mealsData[day]).forEach(mealType => {
            mealsData[day][mealType].forEach(meal => {
                dayTotal += meal.calories || 0;
            });
        });
        
        if (totalElement) {
            totalElement.textContent = dayTotal;
        }
    }
    
    function saveMealsData() {
        if (currentUser) {
            const profileIndex = userProfiles.findIndex(p => p.id === currentUser.id);
            if (profileIndex !== -1) {
                userProfiles[profileIndex].mealsData = mealsData;
                saveUserProfiles();
            }
        }
    }
    
    function openSidebar() {
        sidebar.classList.add('active');
    }
    
    function closeSidebar() {
        sidebar.classList.remove('active');
    }
    
    function savePreferences() {
        if (currentUser) {
            const profileIndex = userProfiles.findIndex(p => p.id === currentUser.id);
            if (profileIndex !== -1) {
                userProfiles[profileIndex].preferences = {
                    dietType: document.getElementById('diet-type').value,
                    allergies: document.getElementById('allergies').value,
                    dislikes: document.getElementById('dislikes').value,
                    preferences: document.getElementById('preferences').value,
                    calories: document.getElementById('calories').value || currentUser.calories
                };
                saveUserProfiles();
                alert('Preferencias guardadas correctamente');
                closeSidebar();
            }
        }
    }
    
    function suggestMeals() {
        const preferences = currentUser?.preferences || { dietType: 'balanced' };
        const dietType = preferences.dietType || 'balanced';
        
        // Generar sugerencias basadas en las preferencias
        const suggestedMeals = generateMealSuggestions(dietType, preferences);
        applyMealSuggestions(suggestedMeals);
        
        alert('¡Sugerencias de comidas aplicadas! Revisa tu calendario semanal.');
    }
    
    function generateMealSuggestions(dietType, preferences = {}) {
        const weeklyPlan = {
            monday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            tuesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            wednesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            thursday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            friday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            saturday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
            sunday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], }
        };

        // Función para filtrar recetas según preferencias
        function filterRecipes(recipes) {
            return recipes.filter(receta => {
                // Filtrar por tipo de dieta
                if (dietType !== 'balanced' && receta.tipo !== dietType) {
                    return false;
                }
                
                // Filtrar por alergias
                if (preferences.allergies && preferences.allergies.trim() !== '') {
                    const alergias = preferences.allergies.toLowerCase().split(',').map(a => a.trim());
                    const ingredientesTexto = receta.ingredientes.join(' ').toLowerCase();
                    
                    for (let alergia of alergias) {
                        if (alergia && ingredientesTexto.includes(alergia)) {
                            return false;
                        }
                    }
                }
                
                // Filtrar por alimentos que no le gustan
                if (preferences.dislikes && preferences.dislikes.trim() !== '') {
                    const dislikes = preferences.dislikes.toLowerCase().split(',').map(d => d.trim());
                    const ingredientesTexto = receta.ingredientes.join(' ').toLowerCase();
                    
                    for (let dislike of dislikes) {
                        if (dislike && ingredientesTexto.includes(dislike)) {
                            return false;
                        }
                    }
                }
                
                // Filtrar por alimentos favoritos (si se especifican)
                if (preferences.preferences && preferences.preferences.trim() !== '') {
                    const favoritos = preferences.preferences.toLowerCase().split(',').map(f => f.trim());
                    const ingredientesTexto = receta.ingredientes.join(' ').toLowerCase();
                    let tieneFavorito = false;
                    
                    for (let favorito of favoritos) {
                        if (favorito && ingredientesTexto.includes(favorito)) {
                            tieneFavorito = true;
                            break;
                        }
                    }
                    
                    // Si se especificaron favoritos y la receta no tiene ninguno, excluirla
                    if (favoritos.length > 0 && !tieneFavorito) {
                        return false;
                    }
                }
                
                return true;
            });
        }

        // Filtrar recetas para cada categoría
        const desayunosFiltrados = filterRecipes(RECETAS_DB.desayunos);
        const colacionesFiltrados = filterRecipes(RECETAS_DB.colaciones);
        const almuerzosFiltrados = filterRecipes(RECETAS_DB.almuerzos);
        const meriendasFiltradas = filterRecipes(RECETAS_DB.meriendas);
        const colaciones2Filtrados = filterRecipes(RECETAS_DB.colaciones2);
        const cenasFiltradas = filterRecipes(RECETAS_DB.cenas);
        const postresFiltrados = filterRecipes(RECETAS_DB.postres);

        // Usar recetas equilibradas si no hay suficientes del tipo específico
        const desayunos = desayunosFiltrados.length > 0 ? desayunosFiltrados : RECETAS_DB.desayunos;
        const colaciones = colacionesFiltrados.length > 0 ? colacionesFiltrados : RECETAS_DB.colaciones;
        const almuerzos = almuerzosFiltrados.length > 0 ? almuerzosFiltrados : RECETAS_DB.almuerzos;
        const meriendas = meriendasFiltradas.length > 0 ? meriendasFiltradas : RECETAS_DB.meriendas;
        const colaciones2 = colaciones2Filtrados.length > 0 ? colaciones2Filtrados : RECETAS_DB.colaciones2;
        const cenas = cenasFiltradas.length > 0 ? cenasFiltradas : RECETAS_DB.cenas;
        const postres = postresFiltrados.length > 0 ? postresFiltrados : RECETAS_DB.postres;

        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        
        days.forEach((day, index) => {
            // Seleccionar recetas de forma cíclica
            const desayunoIndex = index % desayunos.length;
            const colacionIndex = index % colaciones.length;
            const almuerzoIndex = index % almuerzos.length;
            const meriendaIndex = index % meriendas.length;
            const colacion2Index = index % colaciones2.length;
            const cenaIndex = index % cenas.length;
            const postreIndex = index % postres.length;

            weeklyPlan[day].breakfast.push({
                name: desayunos[desayunoIndex].nombre,
                description: desayunos[desayunoIndex].descripcion,
                calories: desayunos[desayunoIndex].valoresNutricionales.calorias,
                recetaId: desayunos[desayunoIndex].id,
                category: 'desayunos',
                completed: false
            });

            weeklyPlan[day].collation.push({
                name: colaciones[colacionIndex].nombre,
                description: colaciones[colacionIndex].descripcion,
                calories: colaciones[colacionIndex].valoresNutricionales.calorias,
                recetaId: colaciones[colacionIndex].id,
                category: 'colaciones',
                completed: false
            });
            

            weeklyPlan[day].lunch.push({
                name: almuerzos[almuerzoIndex].nombre,
                description: almuerzos[almuerzoIndex].descripcion,
                calories: almuerzos[almuerzoIndex].valoresNutricionales.calorias,
                recetaId: almuerzos[almuerzoIndex].id,
                category: 'almuerzos',
                completed: false
            });

            weeklyPlan[day].snack.push({
                name: meriendas[meriendaIndex].nombre,
                description: meriendas[meriendaIndex].descripcion,
                calories: meriendas[meriendaIndex].valoresNutricionales.calorias,
                recetaId: meriendas[meriendaIndex].id,
                category: 'meriendas',
                completed: false
            });

            weeklyPlan[day].collation2.push({
                name: colaciones2[colacion2Index].nombre,
                description: colaciones2[colacion2Index].descripcion,
                calories: colaciones2[colacion2Index].valoresNutricionales.calorias,
                recetaId: colaciones2[colacion2Index].id,
                category: 'colaciones2',
                completed: false
            });

            weeklyPlan[day].dinner.push({
                name: cenas[cenaIndex].nombre,
                description: cenas[cenaIndex].descripcion,
                calories: cenas[cenaIndex].valoresNutricionales.calorias,
                recetaId: cenas[cenaIndex].id,
                category: 'cenas',
                completed: false
            });

            weeklyPlan[day].dessert.push({
                name: postres[postreIndex].nombre,
                description: postres[postreIndex].descripcion,
                calories: postres[postreIndex].valoresNutricionales.calorias,
                recetaId: postres[postreIndex].id,
                category: 'postres',
                completed: false
            });
        });

        return weeklyPlan;
    }
    
    function applyMealSuggestions(suggestedMeals) {
        mealsData = suggestedMeals;
        saveMealsData();
        renderMeals();
    }
    
    function exportToPdf() {
        if (typeof window.jspdf === 'undefined') {
            alert('Error: La librería jsPDF no está cargada correctamente.');
            return;
        }

        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Título
        doc.setFontSize(20);
        doc.setTextColor(41, 128, 185);
        doc.text('Planificador Semanal de Comidas - NutriPlan', 20, 20);
        
        // Información del usuario
        const userName = currentUser?.name || 'Usuario';
        const userWeight = currentUser?.weight || 'No especificado';
        const targetWeight = currentUser?.targetWeight || 'No especificado';
        
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Plan para: ${userName}`, 20, 35);
        doc.text(`Peso actual: ${userWeight} kg | Peso objetivo: ${targetWeight} kg`, 20, 42);
        
        // Preferencias dietéticas
        const preferences = currentUser?.preferences || {};
        if (preferences.dietType) {
            doc.text(`Tipo de dieta: ${preferences.dietType}`, 20, 49);
        }
        if (preferences.calories) {
            doc.text(`Calorías objetivo: ${preferences.calories} por día`, 20, 56);
        }
        
        // Fecha de generación
        const today = new Date().toLocaleDateString('es-ES');
        doc.text(`Generado el: ${today}`, 20, 63);
        
        // Generar contenido del calendario
        let yPosition = 80;
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        const dayNames = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
        const mealTypes = {
            breakfast: 'Desayuno',
            collation: 'Colacion Mañana',
            lunch: 'Almuerzo',
            collation2: 'Colacion Tarde',
            snack: 'Merienda',
            dinner: 'Cena',
            dessert: 'Postre'
        };
        
        let dayCount = 0;
        
        days.forEach((day, index) => {
            if (yPosition > 250 && dayCount > 0) {
                doc.addPage();
                yPosition = 20;
            }
            
            // Nombre del día
            doc.setFontSize(14);
            doc.setTextColor(41, 128, 185);
            doc.text(dayNames[index], 20, yPosition);
            yPosition += 8;
            
            // Calorías totales del día
            let dayTotal = 0;
            Object.keys(mealsData[day]).forEach(mealType => {
                mealsData[day][mealType].forEach(meal => {
                    dayTotal += meal.calories || 0;
                });
            });
            
            doc.setFontSize(10);
            doc.setTextColor(100, 100, 100);
            doc.text(`Total del día: ${dayTotal} calorías`, 160, yPosition - 8);
            
            // Comidas del día
            doc.setFontSize(10);
            doc.setTextColor(0, 0, 0);
            
            let hasMeals = false;
            
            Object.keys(mealsData[day]).forEach(mealType => {
                if (mealsData[day][mealType].length > 0) {
                    hasMeals = true;
                    doc.setFont(undefined, 'bold');
                    doc.text(`${mealTypes[mealType]}:`, 25, yPosition);
                    doc.setFont(undefined, 'normal');
                    yPosition += 5;
                    
                    mealsData[day][mealType].forEach(meal => {
                        if (yPosition > 270) {
                            doc.addPage();
                            yPosition = 20;
                        }
                        
                        let mealText = `• ${meal.name}`;
                        if (meal.highCalorie) {
                            mealText += ' ⚠️';
                        }
                        if (meal.completed) {
                            mealText += ' ✓';
                        }
                        
                        doc.text(mealText, 30, yPosition);
                        yPosition += 4;
                        
                        if (meal.description) {
                            const descriptionLines = doc.splitTextToSize(meal.description, 150);
                            descriptionLines.forEach(line => {
                                if (yPosition > 270) {
                                    doc.addPage();
                                    yPosition = 20;
                                }
                                doc.text(line, 35, yPosition);
                                yPosition += 4;
                            });
                        }
                        
                        if (meal.calories > 0) {
                            doc.setTextColor(100, 100, 100);
                            doc.text(`${meal.calories} calorías`, 35, yPosition);
                            doc.setTextColor(0, 0, 0);
                            yPosition += 4;
                        }
                        
                        yPosition += 2;
                    });
                    
                    yPosition += 3;
                }
            });
            
            if (!hasMeals) {
                doc.setTextColor(150, 150, 150);
                doc.text('No hay comidas planificadas', 25, yPosition);
                doc.setTextColor(0, 0, 0);
                yPosition += 8;
            }
            
            yPosition += 8;
            dayCount++;
        });
        
        try {
            const fileName = `plan_comidas_${userName.replace(/\s+/g, '_')}_${today.replace(/\//g, '-')}.pdf`;
            doc.save(fileName);
        } catch (error) {
            console.error('Error al guardar PDF:', error);
            alert('Error al generar el PDF. Inténtalo nuevamente.');
        }
    }

    // Funciones para gestión de perfiles
    // Funciones para gestión de perfiles
function renderUserProfiles() {
    console.log('🔄 Renderizando perfiles...');
    profilesGrid.innerHTML = '';
    
    // Recargar perfiles para asegurar que tenemos los más recientes
    loadUserProfiles();
    
    if (userProfiles.length === 0) {
        profilesGrid.innerHTML = `
            <div class="empty-profiles">
                <h3>No hay perfiles creados</h3>
                <p>Crea tu primer perfil para comenzar a planificar tus comidas</p>
                <button id="create-first-profile" class="btn-primary" style="margin-top: 20px;">
                    Crear Primer Perfil
                </button>
            </div>
        `;
        
        // Event listener para el botón de crear primer perfil
        document.getElementById('create-first-profile').addEventListener('click', showPersonalData);
        return;
    }
    
    userProfiles.forEach((profile, index) => {
        const profileCard = document.createElement('div');
        profileCard.className = 'profile-card';
        profileCard.innerHTML = `
            <div class="profile-header">
                <h3 class="profile-name">${profile.name}</h3>
                <div class="profile-actions">
                    <button class="delete-profile-btn" data-profile-id="${profile.id}" title="Eliminar perfil">×</button>
                </div>
            </div>
            <div class="profile-body">
                <div class="profile-info">
                    <div class="profile-detail">
                        <span class="profile-label">Edad:</span>
                        <span class="profile-value">${profile.age} años</span>
                    </div>
                    <div class="profile-detail">
                        <span class="profile-label">Estatura:</span>
                        <span class="profile-value">${profile.height} cm</span>
                    </div>
                    <div class="profile-detail">
                        <span class="profile-label">Peso actual:</span>
                        <span class="profile-value">${profile.weight} kg</span>
                    </div>
                    <div class="profile-detail">
                        <span class="profile-label">Peso objetivo:</span>
                        <span class="profile-value">${profile.targetWeight} kg</span>
                    </div>
                    <div class="profile-calories">
                        ${profile.calories} calorías/día
                    </div>
                </div>
                <button class="select-profile-btn" data-profile-id="${profile.id}">
                    Seleccionar Perfil
                </button>
            </div>
        `;
        
        profilesGrid.appendChild(profileCard);
    });
    
    // Event listeners para los botones de las cards
    document.querySelectorAll('.select-profile-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const profileId = this.getAttribute('data-profile-id');
            const profile = userProfiles.find(p => p.id === profileId);
            if (profile) {
                setCurrentUser(profile);
                showWeeklyCalendar();
            }
        });
    });
    
    document.querySelectorAll('.delete-profile-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const profileId = this.getAttribute('data-profile-id');
            const profile = userProfiles.find(p => p.id === profileId);
            if (profile) {
                showDeleteProfileModal(profile);
            }
        });
    });
}
    
    function setCurrentUser(profile) {
        currentUser = profile;
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(profile));
        loadUserData(profile.id);
        showWeeklyCalendar();
    }
    
    function loadUserData(userId) {
        const profile = userProfiles.find(p => p.id === userId);
        if (profile) {
            currentUser = profile;
            mealsData = profile.mealsData || {
                monday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                tuesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                wednesday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                thursday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                friday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                saturday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], },
                sunday: { breakfast: [], collation: [], lunch: [], collation2: [], snack: [], dinner: [], dessert: [], }
            };
            
            // Cargar preferencias en el sidebar
            document.getElementById('diet-type').value = profile.preferences.dietType || 'balanced';
            document.getElementById('allergies').value = profile.preferences.allergies || '';
            document.getElementById('dislikes').value = profile.preferences.dislikes || '';
            document.getElementById('preferences').value = profile.preferences.preferences || '';
            document.getElementById('calories').value = profile.preferences.calories || profile.calories;
            
            // Actualizar interfaz
            currentUserName.textContent = profile.name;
            renderMeals();
        }
    }
    
    function showDeleteProfileModal(profile) {
        document.getElementById('profile-to-delete-name').textContent = profile.name;
        deleteProfileModal.classList.remove('hidden');
        deleteProfileModal.setAttribute('data-profile-id', profile.id);
    }
    
    function closeDeleteProfileModal() {
        deleteProfileModal.classList.add('hidden');
        deleteProfileModal.removeAttribute('data-profile-id');
    }
    
    function confirmDeleteProfile() {
        const profileId = deleteProfileModal.getAttribute('data-profile-id');
        const profileIndex = userProfiles.findIndex(p => p.id === profileId);
        
        if (profileIndex !== -1) {
            // Si estamos eliminando el usuario actual, limpiar current user
            if (currentUser && currentUser.id === profileId) {
                currentUser = null;
                localStorage.removeItem(CURRENT_USER_KEY);
                showHero(); // Mostrar el hero cuando no hay usuario actual
            }
            
            userProfiles.splice(profileIndex, 1);
            saveUserProfiles();
            
            closeDeleteProfileModal();
            showUserProfiles();
        }
    }

    // Función para sincronizar perfiles entre diferentes partes de la aplicación
    function syncUserProfiles() {
        console.log('🔄 Sincronizando perfiles...');
        loadUserProfiles();
        
        // Si estamos en la sección de perfiles, actualizar la vista
        if (!document.getElementById('userProfiles').classList.contains('hidden')) {
            renderUserProfiles();
        }
    }

    // Llamar a la sincronización periódicamente
    setInterval(syncUserProfiles, 2000);
});