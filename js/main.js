document.addEventListener('DOMContentLoaded', () => {
  const range = document.querySelector('#nps');
  const output = document.querySelector('#range-value');

  const updateRange = () => {
    const value = Number(range.value);
    const max = Number(range.max);

    range.style.setProperty('--fill', `${(value / max) * 100}%`);
    range.setAttribute('aria-valuetext', `${value} de ${max}`);

    // Solo anima si el número cambia
    if (output.textContent !== String(value)) {
      output.textContent = value;
      output.classList.remove('is-changing');
      void output.offsetWidth;         
      output.classList.add('is-changing');
    }
  };

  range.addEventListener('input', updateRange);
  updateRange();


  // Ocultar mensaje nativo de validacion
  const form = document.querySelector('.main-form-opi');
  
  form.addEventListener('invalid', (e) => {
    e.preventDefault();                    
  }, true);
  
  // Abrir modal
  const modal = document.querySelector('#modal-gracias');
  
  form.addEventListener('submit', (e) => {
    modal.showModal();     
    e.preventDefault();    
  });
  
  const btnClose = document.querySelector('#btn-close');

  btnClose.addEventListener('click', () => modal.close());
  modal.addEventListener('close', () => { form.reset(); updateRange(); });
 

});
