(() => {
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const iconOpen = document.getElementById('icon-menu-open');
        const iconClose = document.getElementById('icon-menu-close');

        const setMenuOpen = (open) => {
          if (!menuBtn || !mobileMenu || !iconOpen || !iconClose) return;
          menuBtn.setAttribute('aria-expanded', String(open));
          mobileMenu.classList.toggle('hidden', !open);
          iconOpen.classList.toggle('hidden', open);
          iconClose.classList.toggle('hidden', !open);
        };

        if (menuBtn) {
          menuBtn.addEventListener('click', () => {
            setMenuOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
          });
        }

        const dropWrap = document.getElementById('about-dropdown-wrap');
        const dropBtn = document.getElementById('about-dropdown-btn');
        const dropMenu = document.getElementById('about-dropdown-menu');
        const dropChevron = document.getElementById('about-dropdown-chevron');
        let dropCloseTimer = null;

        const setDropOpen = (open) => {
          if (!dropBtn || !dropMenu) return;
          dropBtn.setAttribute('aria-expanded', String(open));
          dropMenu.classList.toggle('hidden', !open);
          if (dropChevron) dropChevron.classList.toggle('rotate-180', open);
        };

        const openDrop = () => {
          if (dropCloseTimer) {
            clearTimeout(dropCloseTimer);
            dropCloseTimer = null;
          }
          setDropOpen(true);
        };

        const scheduleCloseDrop = () => {
          if (dropCloseTimer) clearTimeout(dropCloseTimer);
          dropCloseTimer = setTimeout(() => setDropOpen(false), 180);
        };

        if (dropWrap && dropBtn && dropMenu) {
          dropWrap.addEventListener('mouseenter', openDrop);
          dropWrap.addEventListener('mouseleave', scheduleCloseDrop);
          dropMenu.addEventListener('mouseenter', openDrop);
          dropMenu.addEventListener('mouseleave', scheduleCloseDrop);
          dropWrap.addEventListener('focusin', openDrop);
          dropWrap.addEventListener('focusout', (e) => {
            if (!dropWrap.contains(e.relatedTarget)) setDropOpen(false);
          });
          dropBtn.addEventListener('click', () => setDropOpen(false));
          document.querySelectorAll('.about-dropdown-link').forEach((link) => {
            link.addEventListener('click', () => setDropOpen(false));
          });
          document.addEventListener('click', (e) => {
            if (!dropWrap.contains(e.target)) setDropOpen(false);
          });
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setDropOpen(false);
          });
        }

        const waFloatWrap = document.getElementById('wa-float-wrap');
        const waFloatBtn = document.getElementById('wa-float-btn');
        const waFloatPopover = document.getElementById('wa-float-popover');

        const setWaPopoverOpen = (open) => {
          if (!waFloatBtn || !waFloatPopover) return;
          waFloatBtn.setAttribute('aria-expanded', String(open));
          waFloatPopover.classList.toggle('hidden', !open);
        };

        if (waFloatWrap && waFloatBtn && waFloatPopover) {
          waFloatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = waFloatBtn.getAttribute('aria-expanded') === 'true';
            setWaPopoverOpen(!isOpen);
          });
          document.addEventListener('click', (e) => {
            if (!waFloatWrap.contains(e.target)) setWaPopoverOpen(false);
          });
          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') setWaPopoverOpen(false);
          });
        }

        const revealEls = document.querySelectorAll('.reveal-section');
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
          revealEls.forEach((el) => el.classList.add('is-visible'));
        } else {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-visible');
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
          );
          revealEls.forEach((el) => observer.observe(el));
        }
      })();