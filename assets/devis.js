// Envoi des formulaires (devis + contact) vers la boîte mail, via FormSubmit.
document.querySelectorAll('form[data-devis]').forEach(function(form){
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var btn=form.querySelector('[type=submit]'); if(btn){btn.disabled=true;}
    var url=form.action.replace('formsubmit.co/','formsubmit.co/ajax/');
    fetch(url,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)})
      .then(function(r){return r.json();})
      .then(function(d){
        var ok=d && (d.success===true || d.success==='true');
        var msg=document.createElement('p'); msg.className='btp-devis__success'; msg.setAttribute('role','status');
        msg.textContent= ok ? 'Merci, votre demande est bien envoyée. Nous vous recontactons rapidement.' : 'L’envoi n’a pas fonctionné. Appelez-nous ou écrivez-nous sur WhatsApp.';
        form.replaceWith(msg);
      })
      .catch(function(){ if(btn){btn.disabled=false;} alert('L’envoi n’a pas fonctionné. Appelez-nous ou écrivez-nous sur WhatsApp.'); });
  });
});
