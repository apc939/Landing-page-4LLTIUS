window.addEventListener('DOMContentLoaded', () => {
  const scrollTriggers = document.querySelectorAll('[data-scroll]');
  const modal = document.getElementById('modal');
  const modalVideo = document.getElementById('modal-video');
  const modalFormLink = document.getElementById('modal-form-link');
  const evaluationRoot = document.getElementById('evaluation-root');
  const cards = document.querySelectorAll('.card');
  let activeTemplate = null;

  const smoothScroll = (targetSelector) => {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  scrollTriggers.forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      const selector = trigger.getAttribute('data-scroll');
      if (selector) smoothScroll(selector);
    });
  });

  const openModal = (templateId, videoSrc) => {
    activeTemplate = templateId;
    const hasQuery = videoSrc.includes('?');
    modalVideo.src = `${videoSrc}${hasQuery ? '&' : '?'}autoplay=1`; // autoplay for onboarding experience
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    modalFormLink.focus({ preventScroll: true });
  };

  const closeModal = () => {
    modalVideo.src = '';
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  cards.forEach((card) => {
    const trigger = card.querySelector('.card__cta');
    trigger?.addEventListener('click', () => {
      const templateId = card.getAttribute('data-form');
      const videoSrc = card.getAttribute('data-video');
      if (!videoSrc) return;
      openModal(templateId, videoSrc);
    });
  });

  modal.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.dataset.close === 'true') {
      closeModal();
    }
  });

  const closeButton = modal.querySelector('.modal__close');
  closeButton?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  modalFormLink.addEventListener('click', (event) => {
    event.preventDefault();
    if (!activeTemplate) {
      closeModal();
      smoothScroll('#cta');
      return;
    }

    const template = document.querySelector(activeTemplate);
    if (!template) {
      closeModal();
      return;
    }

    evaluationRoot.innerHTML = '';
    evaluationRoot.classList.remove('is-active');
    const clone = template.content.cloneNode(true);
    evaluationRoot.appendChild(clone);
    requestAnimationFrame(() => {
      evaluationRoot.classList.add('is-active');
    });

    closeModal();
    smoothScroll('#evaluation-root');
  });
});
