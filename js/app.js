const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];

$$('[data-toggle]').forEach(button=>{
  button.addEventListener('click',()=>{
    const input=document.getElementById(button.dataset.toggle);
    const visible=input.type==='password';
    input.type=visible?'text':'password';
    button.setAttribute('aria-label',visible?'Hide password':'Show password');
    button.textContent=visible?'⊘':'◉';
  });
});
function validateField(input){
  const field=input.closest('.field'),error=$('.error',field);
  let message='';
  if(input.required&&!input.value.trim())message='This field is required.';
  else if(input.type==='email'&&input.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))message='Enter a valid email address.';
  else if(input.name==='password'&&input.value.length<8)message='Password must be at least 8 characters.';
  else if(input.name==='confirm'){
    const form=input.form,password=$('input[name="password"]',form);
    if(input.value!==password.value)message='Passwords do not match.';
  }
  error.textContent=message;
  input.setAttribute('aria-invalid',message?'true':'false');
  return !message;
}
$$('.register-form').forEach(form=>{
  $$('input:not([type="checkbox"])',form).forEach(input=>{
    input.addEventListener('blur',()=>validateField(input));
    input.addEventListener('input',()=>{if(input.getAttribute('aria-invalid')==='true')validateField(input);});
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const fields=$$('input:not([type="checkbox"])',form);
    const valid=fields.map(validateField).every(Boolean);
    const terms=$('input[type="checkbox"]',form);
    const status=$('.form-status',form);
    if(!terms.checked){status.textContent='Please accept the Terms & Conditions to continue.';status.style.color='#e34d62';return;}
    if(!valid){status.textContent='Please correct the highlighted fields.';status.style.color='#e34d62';return;}
    status.style.color='#278b65';
    status.textContent=`Registration details validated for ${form.elements.email.value}. Demo only — no account was created.`;
    form.reset();
    fields.forEach(input=>{input.setAttribute('aria-invalid','false');$('.error',input.closest('.field')).textContent='';});
  });
});
$$('.social-btn').forEach(button=>{
  button.addEventListener('click',()=>alert(`${button.dataset.provider} sign-in is a visual demo. OAuth is not connected.`));
});
const art=$('.art-image'),artPanel=$('.premium-art');
artPanel.addEventListener('pointermove',event=>{
  if(event.pointerType==='touch')return;
  const rect=artPanel.getBoundingClientRect();
  const x=(event.clientX-rect.left)/rect.width-.5;
  const y=(event.clientY-rect.top)/rect.height-.5;
  art.style.transform=`translate(${x*9}px,${y*7}px) scale(1.015)`;
});
artPanel.addEventListener('pointerleave',()=>art.style.transform='translateZ(0)');
