export class Producto{ 
    constructor(id, categoria, nombre, marca, modelo, descripcion, precio, imagen){ 
        this.id = id;
        this.categoria = categoria; 
        this.nombre = nombre; 
        this.marca = marca; 
        this.modelo = modelo; 
        this.descripcion = descripcion; 
        this.precio = precio; 
        this.imagen = imagen; 
    } 
} 

const productos = [
    // --- CATEGORÍA ESTUFAS ---
    new Producto(
        "EST-001", 
        "Estufas", 
        "Estufa de Gas 30 pies", 
        "Whirlpool", 
        "LWFR3400B", 
        "6 quemadores, acabado en acero inoxidable, encendido electrónico.", 
        3298.00, 
        "/images/estufa_whirlpool_30.webp"
    ),
    new Producto(
        "EST-002", 
        "Estufas", 
        "Estufa a Gas 20 pies", 
        "Mabe", 
        "EM5040BAIS0", 
        "4 quemadores, horno con ventana panorámica y encendido manual.", 
        1599.00, 
        "/images/estufa_mabe_20.png"
    ),
    new Producto(
        "EST-003", 
        "Estufas", 
        "Estufa Eléctrica", 
        "Frigidaire", 
        "FEAE3025MW", 
        "4 quemadores de resistencia eléctrica, horno con luz interior.", 
        2899.00, 
        "/images/estufa_frigidaire_electrica.png"
    ),
    new Producto(
        "EST-004", 
        "Estufas", 
        "Estufa de Gas 30 pies", 
        "Samsung", 
        "NX52T3311SS", 
        "5 quemadores, plancha asadora, tecnología auto-limpiante.", 
        3999.00, 
        "/images/estufa_samsung_30.png"
    ),
    new Producto(
        "EST-005", 
        "Estufas", 
        "Estufa de Gas 24 pies", 
        "Telstar", "TGC244G", 
        "4 quemadores de latón, cubierta de acero inoxidable.", 
        1899.00, 
        "/images/estufa_telstar_24.png"
    ),

    // --- CATEGORÍA REFRIGERADORES ---
    new Producto(
        "REF-001",
        "Refrigeradores",
        "Refrigeradora Top Mount 10 pies", 
        "Mabe", 
        "RMA1025PJMX0", 
        "Despachador de agua, sistema de enfriamiento rápido, color silver.", 
        3798.00, 
        "/images/refri_mabe_10.png"
    ),
    new Producto(
        "REF-002",
        "Refrigeradores",
        "Refrigeradora Side by Side 16 pies", 
        "Hisense", 
        "RS3P428NEDA2", 
        "Tecnología Inverter, control táctil, acabado en acero inoxidable.", 
        4296.00, 
        "/images/refri_hisense_sidebyside.png"
    ),
    new Producto(
        "REF-003",
        "Refrigeradores",
        "Refrigeradora French Door 26 pies", 
        "Whirlpool", 
        "WRF535SWHZ", 
        "Iluminación LED, cajones para vegetales control de humedad.", 
        12495.00, 
        "/images/refri_whirlpool_french.png"
    ),
    new Producto(
        "REF-004", 
        "Refrigeradores",
        "Refrigeradora Bottom Freezer", 
        "LG", 
        "LB28BPV", 
        "Congelador en la parte inferior, compresor Smart Inverter.", 
        6999.00, 
        "/images/refri_lg_bottom.png"
    ),
    new Producto(
        "REF-005", 
        "Refrigeradores",
        "Minibar 4.4 pies", 
        "Frigidaire", 
        "FRD04G3HPIB", 
        "Compacta con congelador pequeño, ideal para oficina o dormitorio.", 
        1495.00, 
        "/images/minibar_frigidaire.png"
    ),

    // --- CATEGORÍA LAVADORAS ---
    new Producto(
        "LAV-001",
        "Lavadoras",
        "Lavadora de Carga Superior 20 kg", 
        "Whirlpool", "8MWTW2023WPM", 
        "Sistema Xpert System, agitador Dual Action, color blanco/gris.", 
        3298.00, 
        "/images/lavadora_whirlpool_20kg.webp"
    ),
    new Producto(
        "LAV-002",
        "Lavadoras",
        "Lavadora de Carga Frontal 15 kg", 
        "Samsung", 
        "WF15A", 
        "Tecnología EcoBubble, motor Digital Inverter, función de vapor.", 
        5999.00, 
        "/images/lavadora_samsung_front_15kg.png"
    ),
    new Producto(
        "LAV-003",
        "Lavadoras",
        "Lavadora Carga Superior 42 lbs", 
        "Mabe", 
        "LMH72201PBAB0", 
        "Tecnología Aqua Saver Green, tapa de cristal templado.", 
        4299.00, 
        "/images/lavadora_mabe_42lbs.png"
    ),
    new Producto(
        "LAV-004",
        "Lavadoras",
        "Lavadora Carga Superior 21 kg", 
        "LG", 
        "WT21WT", 
        "Smart Inverter Control, movimiento TurboDrum, filtro de pelusas.", 
        5499.00, 
        "/images/lavadora_lg_21kg.png"
    ),
    new Producto(
        "LAV-005",
        "Lavadoras",
        "Centro de Lavado 15 kg", 
        "Roshthal", 
        "1109637", 
        "Lavadora y secadora eléctrica en torre, carga frontal.", 
        8995.00, 
        "/images/torre_lavado_roshthal.png"
    )
];

export default productos;