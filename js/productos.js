/* ==========================================================
   PRODUCTOS Y CONFIGURACIÓN · editá solo este archivo
   ----------------------------------------------------------
   nombre          -> título de la tarjeta (corto, va dentro de su línea)
   nombreCompleto  -> nombre comercial completo (texto alternativo y lectores de pantalla)
   metodo          -> se muestra arriba del título
   crianza         -> tiempo en lías
   imagen          -> foto PNG sin fondo dentro de img/
   notas, maridaje, temperatura -> OPCIONALES, se ven solo en "Ver info".
                      Si quedan vacíos ("") no aparecen.
   link            -> URL del producto en Tienda Nube.
                      Vacío = botón deshabilitado con "Próximamente disponible".
   Para agregar un espumante: copiá un bloque { ... } dentro de "productos".
   ========================================================== */

const CONFIG = {
  tienda: "" // URL general de Tienda Nube (activa el botón "Comprar" de la portada)
};

const LINEAS = [
  {
    titulo: "Cataleya",
    lema: "El encanto de lo espontáneo.",
    texto: "Cataleya es ese primer sorbo que sorprende, seduce y enamora. Notas frescas, frutadas y florales: una invitación a disfrutar la vida con ligereza y chispa.",
    productos: [
      {
        nombre: "Extra Brut",
        nombreCompleto: "Cataleya Extra Brut Charmat Corto",
        metodo: "Método Charmat corto",
        crianza: "2 meses en lías",
        varietales: "Chardonnay y Pinot Noir",
        descripcion: "Expresividad aromática tropical y cítrica del Chardonnay junto a la estructura del Pinot Noir. Fresco, sorpresivo y con un toque de sutil cremosidad.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/cataleya-extra-brut.png",
        link: ""
      },
      {
        nombre: "Dulce Natural",
        nombreCompleto: "Cataleya Dulce Natural",
        metodo: "Método Charmat corto",
        crianza: "2 meses en lías",
        varietales: "Chardonnay y Pinot Noir",
        descripcion: "Notas frescas, frutadas y florales con un final amable y seductor. Para los momentos que merecen un toque de dulzura.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/cataleya-dulce-natural.png",
        link: ""
      }
    ]
  },
  {
    titulo: "A La Par",
    lema: "El equilibrio exacto entre el tiempo y la intensidad.",
    texto: "A La Par es armonía: la unión entre el cuerpo y la frescura, entre la pasión y el equilibrio. Más tiempo sobre lías y una elaboración cuidada.",
    productos: [
      {
        nombre: "Extra Brut",
        nombreCompleto: "A La Par Extra Brut Charmat Largo",
        metodo: "Método Charmat largo",
        crianza: "4 a 6 meses en lías",
        varietales: "Chardonnay y Pinot Noir",
        descripcion: "La elegancia del Chardonnay y la intensidad del Pinot Noir, conjugadas gracias al reposo prolongado sobre levaduras. Un Extra Brut que refleja nuestra identidad.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/a-la-par-extra-brut.png",
        link: ""
      },
      {
        nombre: "Edición Especial Chardonnay",
        nombreCompleto: "A La Par Edición Especial Chardonnay",
        metodo: "Edición especial · partida limitada",
        crianza: "4 a 6 meses en lías",
        varietales: "Chardonnay",
        descripcion: "La sutileza y la elegancia del Chardonnay en una edición especial de partida limitada. El tiempo en lías aporta una delicada complejidad.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/a-la-par-edicion-especial-chardonnay.png",
        link: ""
      },
      {
        nombre: "Edición Especial Pinot Noir",
        nombreCompleto: "A La Par Edición Especial Pinot Noir",
        metodo: "Edición especial · partida limitada",
        crianza: "4 a 6 meses en lías",
        varietales: "Pinot Noir",
        descripcion: "La estructura y la persistencia del Pinot Noir en una edición especial de partida limitada. El tiempo en lías aporta una delicada complejidad.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/a-la-par-edicion-especial-pinot-noir.png",
        link: ""
      },
      {
        nombre: "Brut Nature Edición Especial",
        nombreCompleto: "A La Par Brut Nature Edición Especial",
        metodo: "Edición especial · Charmat largo",
        crianza: "4 a 6 meses en lías",
        varietales: "Chardonnay y Pinot Noir",
        descripcion: "La sutileza del Chardonnay y la persistencia del Pinot Noir, sin azúcar agregada. El tiempo en lías aporta una delicada complejidad a esta edición especial de partida limitada.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/a-la-par-brut-nature-edicion-especial.png",
        link: ""
      }
    ]
  },
  {
    titulo: "Gustavo Agostini Varietales",
    lema: "Tiempo. Pasión. Silencio.",
    texto: "No todos los días se brinda con más de 40 meses de paciencia. Cada etiqueta de esta línea es una obra lenta y meticulosa: un homenaje al oficio, a la tierra y a las grandes celebraciones.",
    productos: [
      {
        nombre: "Rosé",
        nombreCompleto: "Gustavo Agostini Rosé Champenoise",
        metodo: "Método Champenoise",
        crianza: "Más de 40 meses en lías",
        varietales: "Pinot Noir",
        descripcion: "Frescura, complejidad y elegancia, con una acidez final equilibrada por el largo contacto sobre lías. Un Pinot Noir que refleja el silencio y el tiempo de la bodega.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/agostini-rose.png",
        link: ""
      },
      {
        nombre: "Blanc de Blanc",
        nombreCompleto: "Gustavo Agostini Blanc de Blanc Champenoise",
        metodo: "Método Champenoise",
        crianza: "Más de 40 meses en lías",
        varietales: "Chardonnay",
        descripcion: "Elaborado íntegramente con uvas Chardonnay. Delicadeza, finura y una crianza prolongada que aporta profundidad a cada copa.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/agostini-blanc-de-blanc.png",
        link: ""
      },
      {
        nombre: "Blanc de Noir",
        nombreCompleto: "Gustavo Agostini Blanc de Noir Champenoise",
        metodo: "Método Champenoise",
        crianza: "Más de 40 meses en lías",
        varietales: "Pinot Noir",
        descripcion: "Nacido de uvas Pinot Noir: estructura, carácter y cremosidad, con la frescura y la acidez equilibrada que dan los años sobre lías.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/agostini-blanc-de-noir.png",
        link: ""
      },
      {
        nombre: "Sauvignon Blanc",
        nombreCompleto: "Gustavo Agostini Sauvignon Blanc Champenoise",
        metodo: "Método Champenoise",
        crianza: "Más de 40 meses en lías",
        varietales: "Sauvignon Blanc",
        descripcion: "La aromática intensa y fresca del Sauvignon Blanc, con la complejidad que aporta la larga crianza sobre lías. Una expresión única del oficio.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/agostini-sauvignon-blanc.png",
        link: ""
      }
    ]
  },
  {
    titulo: "Gustavo Agostini Cuvée",
    lema: "El ícono de la casa.",
    texto: "La máxima expresión del oficio: un corte elaborado por método tradicional, con más de 40 meses de paciencia sobre lías.",
    productos: [
      {
        nombre: "Cuvée Brut Nature",
        nombreCompleto: "Gustavo Agostini Cuvée Brut Nature Champenoise",
        metodo: "Método Champenoise",
        crianza: "Más de 40 meses en lías",
        varietales: "Chardonnay y Pinot Noir",
        descripcion: "El ícono de la casa. La máxima expresión del oficio, con frescura, complejidad y elegancia, para brindar por lo que realmente importa.",
        notas: "",
        maridaje: "",
        temperatura: "",
        imagen: "img/agostini-cuvee-brut-nature.png",
        link: ""
      }
    ]
  }
];
