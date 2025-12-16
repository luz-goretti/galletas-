function abrirWhatsApp(){
  const telefono = "5210000000000"; 
  // 👆 CAMBIA ESTE NÚMERO POR EL TUYO (con lada 52)

  const mensaje = "Hola, me gustaría hacer un pedido de galletas 🍪";
  
  const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}
