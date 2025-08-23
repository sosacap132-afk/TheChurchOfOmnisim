
document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(){
      var status = document.getElementById('form-status');
      if(status) status.textContent = 'Sending...';
    });
  }
});
