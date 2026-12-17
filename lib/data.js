export const sizes = ['XS','S','M','L','XL','XXL'];
export const photo = n => '/img/EX-' + String(n).padStart(2, '0') + '.jpg';
export const money = n => n + ' €';
export const products = [
  {slug:'camiseta-hueso', name:'Camiseta Trazo', category:'Camisetas', color:'Hueso', price:39, image:5, alt:'Camiseta hueso con una pincelada negra', story:'Un solo gesto de tinta sobre fondo hueso. El dibujo ocupa casi todo el delantero y se pierde entre los pliegues al moverte.'},
  {slug:'sudadera-negra', name:'Sudadera Órbita', category:'Sudaderas', color:'Negro', price:79, image:6, alt:'Sudadera negra con capucha y estampado en la espalda', story:'Una constelación de formas en negativo recorre la espalda. La capucha cae justo sobre el borde del estampado.'},
  {slug:'camiseta-lavada', name:'Camiseta Ascua', category:'Camisetas', color:'Negro lavado', price:42, image:7, alt:'Camiseta lavada con detalle rojizo sobre el capó de un coche', story:'El reflejo de una luz de freno sobre el asfalto inspiró este pequeño dibujo en rojo óxido.'},
  {slug:'chaqueta-denim', name:'Chaqueta Andén', category:'Chaquetas', color:'Índigo', price:115, image:8, alt:'Chaqueta vaquera índigo con dibujo blanco a la altura del pecho', story:'Una chaqueta de trabajo con bolsillos de parche. Sobre el pecho, una línea fina que recuerda los cables de la vía.'},
  {slug:'camiseta-negra-usada', name:'Camiseta Trazo', category:'Camisetas', color:'Negro', price:19, image:10, alt:'Camiseta negra con serigrafía desgastada sobre terciopelo', size:'M', condition:'Usada', seller:'vera', original:'camiseta-hueso', story:'El estampado ha perdido tinta con los lavados. La he llevado dos veranos y sigue siendo mi favorita para meter debajo de una cazadora.'},
  {slug:'chaqueta-denim-usada', name:'Chaqueta Andén', category:'Chaquetas', color:'Índigo', price:54, image:8, alt:'Referencia del modelo Andén en índigo', size:'L', condition:'Reparada', seller:'leo', original:'chaqueta-denim', story:'Lleva un remiendo interior en el puño izquierdo. Me queda grande y prefiero que alguien la saque más que yo. La foto muestra el modelo de referencia.'}
];
export const findProduct = slug => products.find(p => p.slug === slug);
export const people = [
  {id:'vera', name:'Vera', city:'Santander', image:3, bio:'Fotografía, tejados y prendas que mejoran con los años.', caption:'La última luz en el tejado. Me gusta llevar la vaquera abierta para que se vea el dibujo.', wear:['chaqueta-denim','camiseta-hueso'], likes:28},
  {id:'leo', name:'Leo', city:'Madrid', image:2, bio:'Dibujo en los trayectos de vuelta.', caption:'Último metro. El negro lavado cambia de color bajo los fluorescentes.', wear:['sudadera-negra','camiseta-lavada'], likes:16},
  {id:'ines', name:'Inés', city:'Bilbao', image:4, bio:'Conciertos en salas pequeñas y fotografía con flash.', caption:'Al salir de la sala nos dimos cuenta de que los tres llevábamos el mismo dibujo.', wear:['camiseta-hueso'], likes:34}
];
export const nav = [['/coleccion','Tienda'],['/segunda-vida','Segunda vida'],['/tu-idea','Creadores'],['/comunidad','Comunidad'],['/nosotros','Sobre EX']];

