const products = {
  "uniwell-hx-3500": {
    name: "Uniwell HX-3500",
    category: "Punto de venta",
    description: "Terminal POS táctil para agilizar la atención y administrar operaciones de venta.",
    image: "https://static.wixstatic.com/media/8e8f90_4d445282e60b400297f3c46b2139164b~mv2.png",
    features: [
      "Pantalla capacitiva plana de 11,6 pulgadas, sin bisel y resistente a salpicaduras.",
      "Wi-Fi y Bluetooth integrados.",
      "Conexión para dispositivos de almacenamiento USB y soporte para toma de pedidos portátil.",
      "Compatible con display para clientes e interfaces CashGuard y dispensador de bebidas."
    ]
  },
  "kiosk-astra-2xx": {
    name: "Kiosk ASTRA-2XX",
    category: "Autoservicio",
    description: "Kiosco ASTRA-2XX para crear una experiencia de autoservicio. Consulta las opciones de configuración y compatibilidad para tu operación.",
    image: "https://static.wixstatic.com/media/8e8f90_d6c8eef588864eb8924ba04af52c5d4e~mv2.png",
    features: []
  },
  "sam4s-sapphire-700n": {
    name: "SAM4S Sapphire 700N",
    category: "Punto de venta",
    description: "Terminal POS de diseño adaptable para distintos tipos de comercio e instalación.",
    image: "https://static.wixstatic.com/media/8e8f90_fb4c0509680344888e0ddc9624cc581e~mv2.png",
    features: [
      "Diseñado para superar pruebas ESD/EFT exigentes.",
      "Acceso superior a los puertos de entrada y salida para facilitar el cableado.",
      "Monitor con ajuste de inclinación y giro."
    ]
  },
  "pos-hitec-t3-910": {
    name: "POS Hitec T3-910 i3-10th",
    category: "Punto de venta",
    description: "Terminal de punto de venta Hitec con procesador Intel Core i3 de 10.ª generación, según la referencia publicada en el catálogo.",
    image: "https://static.wixstatic.com/media/8e8f90_9bff7619678c49ceb7d82ddb5197d1b8~mv2.png",
    features: []
  },
  "pos-hitec-6412": {
    name: "POS Hitec 6412",
    category: "Punto de venta",
    description: "Equipo Hitec para operación de punto de venta. Consulta con un asesor la configuración y compatibilidad disponibles.",
    image: "https://static.wixstatic.com/media/8e8f90_9bff7619678c49ceb7d82ddb5197d1b8~mv2.png",
    features: []
  },
  "software-uniwell": {
    name: "Software Uniwell",
    category: "Software",
    description: "Soluciones de software Uniwell para sistemas de punto de venta. Nuestro equipo puede orientarte sobre módulos y compatibilidad con tus equipos.",
    image: "https://static.wixstatic.com/media/8e8f90_537d126cc4ac4620b9818915f93d4dbc~mv2.png",
    features: []
  },
  cizaro: {
    name: "CIZARO",
    category: "Software ERP, POS y CRM",
    description: "Plataforma flexible de gestión empresarial para pymes, con ERP, punto de venta electrónico y CRM.",
    image: "https://static.wixstatic.com/media/8e8f90_c59110f04f8844149a37e1360a88a09c~mv2.png",
    features: [
      "Diseñado para comercios minoristas, restaurantes, mayoristas, distribuidores, fabricantes y empresas de servicios.",
      "Integra gestión empresarial, punto de venta y relación con clientes."
    ]
  },
  "odoo-erp": {
    name: "Odoo ERP",
    category: "Software ERP",
    description: "Plataforma empresarial modular y adaptable para centralizar procesos y conectar aplicaciones de negocio.",
    image: "https://static.wixstatic.com/media/8e8f90_01e233f6f3944c5e94e065d354807d2d~mv2.png",
    features: [
      "Personaliza pantallas, informes y automatizaciones con Odoo Studio.",
      "Edición Community de código abierto y edición Enterprise con aplicaciones y servicios adicionales."
    ]
  },
  "balanza-industrial-db-1h": {
    name: "Balanza industrial 200 Kg DB-1H",
    category: "Balanzas",
    description: "Balanza industrial de hasta 200 kg, diseñada para el uso diario y el pesaje en comercios.",
    image: "https://static.wixstatic.com/media/8e8f90_72899e175a66403a82cf4d91758e1cff~mv2.png",
    features: [
      "Capacidad máxima de 200 kg.",
      "Indicador orientable y carcasa sólida.",
      "Plataforma de aluminio inyectado y plato de acero inoxidable.",
      "Función Auto-zero."
    ]
  },
  "balanza-cas-cl-5200-p": {
    name: "Balanza CAS CL-5200 P",
    category: "Balanzas comerciales",
    description: "Balanza comercial con impresión térmica de etiquetas adhesivas o tiquetes.",
    image: "https://static.wixstatic.com/media/8e8f90_17a23a92b5d44222a0fa1014833a1664~mv2.png",
    features: [
      "Capacidad de 15/30 kg y sensibilidad de 5/10 g.",
      "Pantalla gráfica LCD doble y bandeja de acero inoxidable grado alimenticio 304.",
      "Impresión térmica de hasta 100 mm por segundo.",
      "Certificación OIML y registro en el sistema SIMEL."
    ]
  },
  "balanza-cas-prii-30cb": {
    name: "Balanza CAS PRII-30CB",
    category: "Balanzas comerciales",
    description: "Balanza comercial CAS con funciones de pesaje, suma de artículos y cálculo de cambio.",
    image: "https://static.wixstatic.com/media/8e8f90_d7a716acec67485c88d9e2254359ff31~mv2.png",
    features: [
      "Capacidad de 15/30 kg y sensibilidad de 5/10 g.",
      "Resolución 1/3,000 y pantalla LCD con luz de fondo.",
      "Bandeja de acero inoxidable grado alimenticio 304.",
      "Suma artículos pesados y no pesados; incluye función de cambio.",
      "Certificación OIML y registro en el sistema SIMEL."
    ]
  },
  "balanza-cas-prii-30cp": {
    name: "Balanza CAS PRII-30CP",
    category: "Balanzas comerciales",
    description: "Balanza comercial CAS con batería recargable para operar con mayor flexibilidad.",
    image: "https://static.wixstatic.com/media/8e8f90_043dc89946e749dda02a6f4e63ac5b3a~mv2.png",
    features: [
      "Capacidad de 15/30 kg y sensibilidad de 5/10 g.",
      "Resolución 1/3,000 y pantalla LCD con luz de fondo.",
      "Batería recargable con autonomía aproximada de 240 horas.",
      "Bandeja de acero inoxidable grado alimenticio 304.",
      "Suma artículos pesados y no pesados; incluye función de cambio."
    ]
  }
};

const additionalProducts = [
  ["mb460", "MB460", "Equipo de comercio", "8e8f90_97c52b61238540beadd496f83123e5af~mv2.png"],
  ["gp-c80250i-plus", "GP-C80250I Plus", "Equipo de comercio", "8e8f90_2bbbeeec6f174c22942784f0402f9c1b~mv2.png"],
  ["uniwell-hx-7500", "UNIWELL HX-7500", "Punto de venta", "8e8f90_df120dc1493b4b23a3239ee9c6bdaf10~mv2.png"],
  ["aclas-cr6pro", "ACLAS CR6PRO", "Facturación electrónica", "8e8f90_7789b574352c43a5ae1642391384a31f~mv2.png"],
  ["papel-termico-80x24x13", "Papel Térmico 80 mm x 24 m x 13 mm", "Suministros y consumibles", "8e8f90_819b52d117c047529ecd49fabf0d599b~mv2.png"],
  ["papel-termico-57x37", "Papel térmico 57 x 37", "Suministros y consumibles", "8e8f90_359623ac2f0e4493b76f7a76d1c22b2e~mv2.png"],
  ["fiscat-fe-2", "FisCat FE-2", "Facturación electrónica", "8e8f90_da84cf420b9544558ed8356176423f2e~mv2.png"],
  ["flow-pro-mini", "Flow Pro Mini", "Equipo de comercio", "8e8f90_d5a3244380464b81a10e873d7ac9e5f6~mv2.png"],
  ["eco-pack-portatil", "Eco-Pack Portátil", "Equipo de comercio", "8e8f90_db7abe32dde644b99c2d28a6eae13d27~mv2.png"],
  ["fiscat-fe-1", "FisCat FE-1", "Facturación electrónica", "8e8f90_0256ead370f5428d950b03811d12fa5d~mv2.png"],
  ["smart-cash", "SMART CASH", "Punto de venta", "8e8f90_9e4acef3f5244df289381ccdaabb3cdb~mv2.png"],
  ["gaveta-pequena", "Gaveta de dinero pequeña", "Accesorios para punto de venta", "8e8f90_1c08b3bc7fad4fbab4e6017d3aaad72d~mv2.png"],
  ["gaveta-grande", "Gaveta de dinero grande", "Accesorios para punto de venta", "8e8f90_8dbfaf6734eb49b1ace57d75f2e64606~mv2.png"],
  ["hprt-tp80be", "HPRT TP80BE", "Impresoras POS", "8e8f90_5ed6c48471f54da9a88ac564599d8d81~mv2.png"],
  ["innova-soft", "Innova Soft", "Software", "8e8f90_79ac66bb69264695a2c6b90ca0023c05~mv2.png"],
  ["d-movil", "D-movil Facturación Electrónica", "Facturación electrónica", "8e8f90_ef704ffb39f94058bd0816d0f389c0b4~mv2.png"],
  ["systel-fasticket-comanda", "SYSTEL FASTICKET-COMANDA", "Software de comandas", "8e8f90_aa9430422b3143a4b5c9225f9a0cf83b~mv2.png"],
  ["masas-hierro-fundido", "Masas de Hierro Fundido de 5 Kg a 250 Kg", "Pesas y masas", "8e8f90_74a39654edb74378a6a78b64820a4ac1~mv2.png"],
  ["masa-f1-acero-inox", "Masa F1 Acero Inox", "Pesas y masas", "8e8f90_080bdb1330f44099bb88b2d3bfa724d1~mv2.png"],
  ["balanza-systel-nexa-300", "Balanza SYSTEL NEXA 300 Kg", "Balanzas", "8e8f90_965854141bb44168a3db472ae36f3578~mv2.png"],
  ["balanza-kretz-elite-15kg", "Balanza Kretz Elite 15KG", "Balanzas", "8e8f90_c59bc2511a4845fb9af8edf96c567a9e~mv2.png"],
  ["bateria-apc-1000va", "Batería APC 600 Vatios 1000 VA", "Respaldo de energía", "8e8f90_4f2e6ac1722e4560a365f0194ba050af~mv2.png"],
  ["bateria-apc-800va", "Batería APC 400 Vatios 800 VA", "Respaldo de energía", "8e8f90_4f2e6ac1722e4560a365f0194ba050af~mv2.png"],
  ["bateria-apc-600va", "Batería APC 300 Vatios 600 VA", "Respaldo de energía", "8e8f90_4f2e6ac1722e4560a365f0194ba050af~mv2.png"],
  ["omni-barcode-xl-9522", "Omni Barcode XL-9522", "Lectores de código de barras", "8e8f90_dc01a1e296904e6094e08a28ecf74e20~mv2.jpg"],
  ["omni-barcode-xl-3600c", "Omni Barcode XL-3600C", "Lectores de código de barras", "8e8f90_40d15f33046245b19a53cefa27022b32~mv2.png"],
  ["omni-barcode-k-921h", "Omni Barcode K-921H", "Lectores de código de barras", "8e8f90_32ef227a275e4e2abb0e6db65f7b0953~mv2.jpg"],
  ["fiscat-max809", "FisCat Max809", "Facturación electrónica", "8e8f90_84b130c141ad4986a3fae9bc959a1c81~mv2.png"],
  ["fiscat-galaxy", "FisCat Galaxy", "Facturación electrónica", "8e8f90_da84cf420b9544558ed8356176423f2e~mv2.png"],
  ["papel-termico-57x50", "Papel Térmico 57 x 50 mm", "Suministros y consumibles", "8e8f90_0cae9260b7e649a2ad991697d4319d32~mv2.png"],
  ["monitor-dell-19", "Monitor DELL de 19 pulgadas", "Monitores y accesorios", "8e8f90_1e1ce1ebb0da4545b38d9302430846a0~mv2.png"],
  ["monitor-dell-20", "Monitor DELL de 20 pulgadas", "Monitores y accesorios", "8e8f90_e24bc194d1c447cb89585708b053590e~mv2.png"],
  ["soporte-monitor", "Soporte de monitor", "Monitores y accesorios", "8e8f90_a8202e5f32814b6d86c9d22e285fdf12~mv2.png"],
  ["mini-com-posberry", "MINI-COM Posberry", "Punto de venta", "8e8f90_49ea680c01ea4f11b40ea68a88470502~mv2.png"],
  ["dispositivo-solux", "Dispositivo Solux", "Equipo de comercio", "8e8f90_9820f4625c8b4c228426644c1a7a6919~mv2.png"],
  ["hka-imobile", "HKA IMOBILE", "Facturación electrónica", "8e8f90_8c2f7c094a4a47029740facbdbbdea3d~mv2.png"],
  ["posberry", "Posberry", "Punto de venta", "8e8f90_a733c3c3c57f47e799a70b7d66ed8e02~mv2.png"],
  ["etiqueta-56x29", "Etiqueta 56 mm x 29 mm", "Suministros y consumibles", "8e8f90_f5d23c8c76a945bf9a5e15b99919d43e~mv2.png"],
  ["etiqueta-56x44", "Etiqueta 56 mm x 44 mm", "Suministros y consumibles", "8e8f90_b776345365534108b5a767908db9abd0~mv2.jpg"],
  ["apc-bx1500m", "APC Back-UPS Pro BX1500M", "Respaldo de energía", "8e8f90_e5ae26097e47490884e9ba1021e1418d~mv2.png"],
  ["mc1-1080p-zkteco", "MC1-1080P ZKTECO · Cámara Wi-Fi", "Seguridad electrónica", "8e8f90_0df2f1903ed24e609b42d370c70a8ca1~mv2.png"],
  ["dvr-dv081zkt01", "DVR DV081ZKT01", "Seguridad electrónica", "8e8f90_cf8e3caafa714cbcb852ab06d15e635e~mv2.png"],
  ["pt1-1080p-zkteco", "PT1-1080P ZKTECO · Cámara Wi-Fi", "Seguridad electrónica", "8e8f90_e17c36d1141641db8f6ad18d8b9fc42e~mv2.png"],
  ["zkteco-alarma-ba01", "ZKTeco Alarma BA01", "Seguridad electrónica", "8e8f90_fc1322d4d12540fcad9d088293ebce19~mv2.png"],
  ["zkteco-es-32b11c", "ZKTeco Cámara 1080P ES-32B11C", "Seguridad electrónica", "8e8f90_5b9e40a702e5483aa483037211ea7697~mv2.png"],
  ["mc2-camara-wifi", "MC2 Cámara de Seguridad Wi-Fi", "Seguridad electrónica", "8e8f90_fa20d7eefabc46d7bef6010abc5586c7~mv2.png"],
  ["bs-32b21c", "BS-32B21C", "Seguridad electrónica", "8e8f90_9851932eb5194f1792f7f6cec0a54ead~mv2.png"],
  ["firestec", "Firestec", "Seguridad electrónica", "8e8f90_c2152c2780ce432dbd0b6dc737637c76~mv2.png"],
  ["papel-termico-80x60", "Papel Térmico 80 x 60", "Suministros y consumibles", "8e8f90_47a5a280a52a41a3abd18cc69484a6d5~mv2.png"],
  ["papel-termico-80x70", "Papel Térmico 80 x 70", "Suministros y consumibles", "8e8f90_1aacf927db654a1b8795270ea0bb7852~mv2.png"],
  ["newland-fr8080", "Newland FR8080", "Lectores de código de barras", "8e8f90_1bb3c70739ab401a89407d295cb145f7~mv2.png"],
  ["datalogic-quickscan-2400", "Datalogic Quickscan 2400", "Lectores de código de barras", "8e8f90_8e37b5211e7a405da8f0b10bbb10d066~mv2.png"],
  ["datalogic-magellan-9800", "Datalogic Magellan 9800", "Lectores de código de barras", "8e8f90_d92b0f2547454491a61d32e6e1655aa0~mv2.png"],
  ["datalogic-magellan-9300i", "Datalogic Magellan 9300i", "Lectores de código de barras", "8e8f90_e941e76abe184d99a9a076300e696238~mv2.jpg"],
  ["datalogic-magellan-3450", "Datalogic Magellan 3450", "Lectores de código de barras", "8e8f90_8cf4731d114f430691bee9cb4ed96ae8~mv2.png"],
  ["datalogic-gps4400", "Datalogic GPS4400", "Lectores de código de barras", "8e8f90_6e4171cbe17f496b945d6b8629ede868~mv2.png"],
  ["zkteco-zkp8008", "ZKTeco ZKP8008", "Equipo de comercio", "8e8f90_c4749f3031e34a719a96046ceb51fb53~mv2.png"],
  ["zkp8006", "ZKP8006", "Equipo de comercio", "8e8f90_bb8f4dcc8e044c39a1890f6b75104b1f~mv2.png"],
  ["systel-quo-novo", "SYSTEL QUO NOVO", "Equipo de comercio", "8e8f90_f86f89ce3a0c453baa85d1043d641503~mv2.png"],
  ["zkteco-te10", "ZKTeco TE10", "Control de acceso", "8e8f90_ccb296a84e3044ba8cb16b485b7d57dd~mv2.png"],
  ["zkteco-lf20", "ZKTeco LF20", "Control de acceso", "8e8f90_e34a941a669b42af8f094b5f3716e786~mv2.png"],
  ["horus-e1-fp", "Horus E1-FP", "Control de acceso", "8e8f90_82e815267ea248e0862161c97de9bedd~mv2.png"],
  ["g3-h", "G3-H", "Control de acceso", "8e8f90_a23e6db1faa34903ac547c22e1abfbc2~mv2.png"],
  ["d1", "D1", "Control de acceso", "8e8f90_72512c02e446449191ddc8f6e1cef4e2~mv2.png"],
  ["mb10-vl", "MB10-VL", "Control de acceso", "8e8f90_0aef68ccf1494622a0d4945ce5ef3498~mv2.png"],
  ["zkteco-zkh200", "ZKTeco ZKH200", "Control de acceso", "8e8f90_5286d90c0eb64f20ad46c2d5ae49b1a5~mv2.png"],
  ["smart-till-pos-8", "Smart Till POS 8", "Punto de venta", "8e8f90_7c618362ed0f44b29cb6a75d79588fff~mv2.png"],
  ["systel-clipse", "Systel Clipse", "Equipo de comercio", "8e8f90_9604447e4fc54b05856fe31285597117~mv2.png"],
  ["acs30", "ACS30", "Equipo de comercio", "8e8f90_ada625546bcd4e05ac9d8056b95836c8~mv2.png"],
  ["kretz-delta-eco", "Kretz Delta Eco", "Balanzas", "8e8f90_2a4737a80b2c4c5aba7794f4feef996a~mv2.png"],
  ["balanza-kretz-report-nx", "Balanza Kretz Report NX", "Balanzas", "8e8f90_6f4f3e2e05994347aadbcbac5e070f79~mv2.png"],
  ["kretz-numa", "Kretz Numa", "Caja registradora", "8e8f90_4056094974604e1893c49d598fa40de1~mv2.png"]
];

additionalProducts.forEach(([slug, name, category, image]) => {
  products[slug] = {
    name,
    category,
    description: "Producto del catálogo Servitec. Consulta con nuestro equipo las características, compatibilidad y disponibilidad.",
    image: `https://static.wixstatic.com/media/${image}`,
    features: []
  };
});

const catalogGrid = document.querySelector("#catalog-grid");
if (catalogGrid) {
  const productEntries = Object.entries(products);
  const batchSize = 12;
  const loadMoreButton = document.querySelector("#load-more-products");
  const catalogEnd = document.querySelector("#catalog-end");
  let visibleCount = 0;

  const appendProducts = () => {
    const nextProducts = productEntries.slice(visibleCount, visibleCount + batchSize);
    nextProducts.forEach(([slug, product]) => {
      const card = document.createElement("article");
      card.className = "catalog-card";

      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";

      const category = document.createElement("p");
      category.className = "catalog-card-category";
      category.textContent = product.category;

      const name = document.createElement("h4");
      name.textContent = product.name;

      const link = document.createElement("a");
      link.href = `producto.html?item=${encodeURIComponent(slug)}`;
      link.textContent = "Ver producto";

      card.append(image, category, name, link);
      catalogGrid.append(card);
    });

    visibleCount += nextProducts.length;
    if (visibleCount >= productEntries.length) {
      loadMoreButton.hidden = true;
      catalogEnd.hidden = false;
    }
  };

  loadMoreButton.addEventListener("click", appendProducts);
  appendProducts();
}

const productSection = document.querySelector("#product-detail");
if (productSection) {
  const item = new URLSearchParams(window.location.search).get("item");
  const product = item ? products[item] : null;
  const errorSection = document.querySelector("#product-error");

  if (!product) {
    errorSection.hidden = false;
  } else {
    document.title = `${product.name} | Servitec 2000`;
    document.querySelector('meta[name="description"]').content = `${product.name}: ${product.description}`;
    document.querySelector("#product-breadcrumb").textContent = product.name;
    document.querySelector("#product-category").textContent = product.category;
    document.querySelector("#product-title").textContent = product.name;
    document.querySelector("#product-description").textContent = product.description;

    const image = document.querySelector("#product-image");
    image.alt = product.name;
    image.addEventListener("error", () => {
      image.hidden = true;
      document.querySelector("#product-image-error").hidden = false;
    }, { once: true });
    image.src = product.image;

    const featureSection = document.querySelector("#product-features-section");
    const featureList = document.querySelector("#product-features");
    if (product.features.length) {
      featureSection.hidden = false;
      product.features.forEach((feature) => {
        const listItem = document.createElement("li");
        listItem.textContent = feature;
        featureList.append(listItem);
      });
    }

    const quoteMessage = encodeURIComponent(`Hola, quiero cotizar ${product.name}.`);
    document.querySelector("#product-quote").href = `https://wa.me/50766781393?text=${quoteMessage}`;
    productSection.hidden = false;
  }
}
