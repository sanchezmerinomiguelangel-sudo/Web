
    // Muestra una diapositiva y oculta las demás.
    function mostrarPantalla(numero) {
      const totalPantallas = 11;
      for (let i = 1; i <= totalPantallas; i++) {
        document.getElementById(`pantalla${i}`).hidden = (i !== numero);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
