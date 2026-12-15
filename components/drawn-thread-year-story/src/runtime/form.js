// Form handling for components that contain a <form>.
// The component calls form.attach(formElement, { sent, failed }) and listens for a
// "vitrine-form" event on the form ({ detail: { state } }) to play its sending / sent / failed states.
// onSubmit(formData) is yours: send the data wherever you like and return a promise
// (throw or reject to show the failed state). Without onSubmit nothing is sent: after a short
// pause the form plays its "sent" state so you can see the animation.
export function demoForm(onSubmit = null) {
  return {
    attach(form, messages = {}) {
      const status = form.querySelector('[data-form-status]') || form.parentNode?.querySelector?.('[data-form-status]') || form.getRootNode().querySelector?.('[data-form-status]');
      const set = (state, text, detail = {}) => {
        form.dataset.formState = state;
        if (status && text !== undefined) status.textContent = text;
        form.dispatchEvent(new CustomEvent('vitrine-form', { detail: { state, ...detail } }));
      };
      const onSubmitEvent = async (event) => {
        event.preventDefault();
        if (form.dataset.formState === 'sending') return;
        if (!form.checkValidity()) { form.reportValidity(); return; }
        set('sending', '');
        try {
          if (typeof onSubmit === 'function') await onSubmit(new FormData(form));
          else await new Promise((resolve) => setTimeout(resolve, 1100));
          set('sent', messages.sent || 'Thanks, sent.');
        } catch {
          set('failed', messages.failed || 'Something went wrong. Please try again.');
        }
      };
      const onInput = () => { if (['sent', 'failed'].includes(form.dataset.formState)) set('idle', ''); };
      form.addEventListener('submit', onSubmitEvent);
      form.addEventListener('input', onInput);
      form.addEventListener('change', onInput);
      form.dataset.formState = 'idle';
      return () => {
        form.removeEventListener('submit', onSubmitEvent);
        form.removeEventListener('input', onInput);
        form.removeEventListener('change', onInput);
        delete form.dataset.formState;
      };
    }
  };
}
