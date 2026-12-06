(() => {
        // 1. Mobile Navigation Drawer
        const menuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const iconOpen = document.getElementById('icon-menu-open');
        const iconClose = document.getElementById('icon-menu-close');

        const setMenuOpen = (open) => {
          if (!menuBtn || !mobileMenu || !iconOpen || !iconClose) return;
          menuBtn.setAttribute('aria-expanded', String(open));
          menuBtn.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
          mobileMenu.classList.toggle('hidden', !open);
          iconOpen.classList.toggle('hidden', open);
          iconClose.classList.toggle('hidden', !open);
        };

        if (menuBtn && mobileMenu) {
          menuBtn.addEventListener('click', () => {
            const isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
            setMenuOpen(!isOpen);
          });

          document.querySelectorAll('.mobile-nav-link').forEach((link) => {
            link.addEventListener('click', () => setMenuOpen(false));
          });
        }

        // 1b. Tentang Kami Hover Sub-Menu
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

        // 2. Expandable Program Cards
        document.querySelectorAll('.program-card').forEach((card) => {
          const btn = card.querySelector('.program-card-btn');
          const body = card.querySelector('.program-card-body');
          const label = card.querySelector('.program-toggle-label');
          const symbol = card.querySelector('.program-toggle-symbol');
          if (!btn || !body || !label || !symbol) return;

          btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            const nextState = !expanded;
            btn.setAttribute('aria-expanded', String(nextState));
            body.classList.toggle('is-open', nextState);
            card.classList.toggle('border-[#2A8A24]', nextState);
            card.classList.toggle('border-[#DAD9D0]', !nextState);
            label.textContent = nextState ? 'Tutup rincian' : 'Lihat program';
            symbol.textContent = nextState ? '−' : '+';
          });
        });

        // 3. Alumni Testimonials Spotlight Slider (Database-Driven)
        const testimonials = [{"initials":"RG","photo":"","name":"Riko Ginting","program":"Program Ginou Jisshuu \u00b7 Alumni Medan","job":"Pengolahan Makanan","location":"Prefektur Aichi, Jepang","status":"Aktif \u00b7 Berangkat 2024","jp":"\u98df\u54c1\u88fd\u9020","quote":"\u201cPembelajaran bahasa dari dasar dan pembiasaan disiplin 5S di LPK Yotsu Bagumi membuat saya cepat beradaptasi saat mulai bekerja di pabrik pengolahan makanan di Aichi.\u201d","indexLabel":"01"},{"initials":"PS","photo":"","name":"Putri Sembiring","program":"Program Tokutei Ginou \u00b7 Jalur Kaigo","job":"Perawat Lansia (Kaigo)","location":"Prefektur Osaka, Jepang","status":"Aktif \u00b7 Kontrak Resmi","jp":"\u4ecb\u8b77","quote":"\u201cDi bidang Kaigo, etika bicara dan empati sangat diutamakan. Pembinaan tata krama di LPK benar-benar menjadi bekal utama saya melayani lansia di Osaka.\u201d","indexLabel":"02"},{"initials":"DT","photo":"","name":"Daniel Tarigan","program":"Program Ginou Jisshuu \u00b7 Manufaktur","job":"Manufaktur \u0026 Mesin","location":"Prefektur Shizuoka, Jepang","status":"Aktif \u00b7 Tahun ke-2","jp":"\u88fd\u9020\u696d","quote":"\u201cKedisiplinan waktu dan ketelitian yang dilatih setiap hari di LPK membantu saya menjaga standar kualitas di lini perakitan komponen Shizuoka.\u201d","indexLabel":"03"},{"initials":"AB","photo":"","name":"Andika Barus","program":"Program Ginou Jisshuu \u00b7 Konstruksi","job":"Konstruksi Bangunan","location":"Prefektur Saitama, Jepang","status":"Aktif \u00b7 Tahun ke-2","jp":"\u5efa\u8a2d\u696d","quote":"\u201cLatihan fisik dan mental di kelas membuat saya siap secara tenaga maupun pikiran menghadapi pekerjaan proyek konstruksi di Jepang.\u201d","indexLabel":"04"},{"initials":"SP","photo":"","name":"Sari Purba","program":"Program Tokutei Ginou \u00b7 Pertanian","job":"Pertanian Modern","location":"Prefektur Ibaraki, Jepang","status":"Aktif \u00b7 Berangkat 2025","jp":"\u8fb2\u696d","quote":"\u201cDari nol bahasa Jepang hingga akhirnya bekerja di sektor pertanian modern di Ibaraki, proses pendampingan dokumen hingga keberangkatan berjalan tertib dan jelas.\u201d","indexLabel":"05"}];
        let currentTesti = 0;
        const stage = document.getElementById('testi-stage');
        const testiCounter = document.getElementById('testi-counter');
        const testiPrev = document.getElementById('testi-prev');
        const testiNext = document.getElementById('testi-next');
        const testiTabs = document.querySelectorAll('.testi-tab');
        const testiPhoto = document.getElementById('testi-photo');
        const testiPhotoFallback = document.getElementById('testi-photo-fallback');

        const showTestiFallback = () => {
          if (testiPhoto) testiPhoto.classList.add('hidden');
          if (testiPhotoFallback) {
            testiPhotoFallback.classList.remove('hidden');
            testiPhotoFallback.classList.add('flex');
          }
        };

        if (testiPhoto) {
          testiPhoto.addEventListener('error', showTestiFallback);
          testiPhoto.addEventListener('load', () => {
            if (testiPhoto.getAttribute('src')) {
              testiPhoto.classList.remove('hidden');
              if (testiPhotoFallback) {
                testiPhotoFallback.classList.add('hidden');
                testiPhotoFallback.classList.remove('flex');
              }
            }
          });
        }

        const renderTesti = (idx) => {
          const item = testimonials[idx];
          if (!item || !stage) return;
          currentTesti = idx;

          stage.style.opacity = '0.35';
          setTimeout(() => {
            const initialsEl = document.getElementById('testi-initials');
            const nameEl = document.getElementById('testi-name');
            const programEl = document.getElementById('testi-program');
            const jobEl = document.getElementById('testi-job');
            const locationEl = document.getElementById('testi-location');
            const statusEl = document.getElementById('testi-status');
            const quoteEl = document.getElementById('testi-quote');
            const badgeEl = document.getElementById('testi-photo-badge');
            const jpBadgeEl = document.getElementById('testi-jp-badge');

            if (initialsEl) initialsEl.textContent = item.initials;
            if (nameEl) nameEl.textContent = item.name;
            if (programEl) programEl.textContent = item.program;
            if (jobEl) jobEl.textContent = item.job;
            if (locationEl) locationEl.textContent = item.location;
            if (statusEl) statusEl.textContent = item.status;
            if (quoteEl) quoteEl.textContent = item.quote;
            if (badgeEl) badgeEl.textContent = 'ALUMNI · ' + item.indexLabel;
            if (jpBadgeEl) jpBadgeEl.textContent = item.jp;

            if (testiPhoto && item.photo) {
              testiPhoto.src = item.photo;
              testiPhoto.alt = item.name + ' — ' + item.job + ' di ' + item.location;
            } else {
              if (testiPhoto) testiPhoto.removeAttribute('src');
              showTestiFallback();
            }

            if (testiCounter) {
              const totalPadded = String(testimonials.length).padStart(2, '0');
              testiCounter.textContent = item.indexLabel + ' / ' + totalPadded;
            }
            stage.style.opacity = '1';
          }, 120);

          testiTabs.forEach((tab) => {
            const active = Number(tab.getAttribute('data-testi-index')) === idx;
            tab.classList.toggle('border-[#2A8A24]', active);
            tab.classList.toggle('bg-[#EAF4E8]/80', active);
            tab.classList.toggle('border-[#DAD9D0]', !active);
            tab.classList.toggle('bg-white', !active);
          });
        };

        if (testiPrev && testiNext && testimonials.length > 0) {
          testiPrev.addEventListener('click', () => {
            renderTesti((currentTesti - 1 + testimonials.length) % testimonials.length);
          });
          testiNext.addEventListener('click', () => {
            renderTesti((currentTesti + 1) % testimonials.length);
          });
        }

        testiTabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            renderTesti(Number(tab.getAttribute('data-testi-index')));
          });
        });

        // 4. 3-Tab Pillar Pendidikan
        const eduTabs = document.querySelectorAll('[data-edu-tab]');
        const eduPanels = document.querySelectorAll('[data-edu-panel]');
        const eduPanelJp = document.getElementById('edu-panel-jp');
        const eduPanelCount = document.getElementById('edu-panel-count');
        const eduMeta = [
          { jp: '日本語教育', count: '01 / 03' },
          { jp: '日本文化・マナー', count: '02 / 03' },
          { jp: '面接・書類手続き', count: '03 / 03' },
        ];

        eduTabs.forEach((tab) => {
          tab.addEventListener('click', () => {
            const targetId = tab.getAttribute('data-edu-tab');
            eduTabs.forEach((t) => {
              const active = t.getAttribute('data-edu-tab') === targetId;
              t.setAttribute('aria-selected', String(active));
              t.classList.toggle('bg-[#1B5C20]', active);
              t.classList.toggle('text-white', active);
              t.classList.toggle('text-[#5B665D]', !active);
              t.classList.toggle('hover:bg-[#EAF4E8]/70', !active);
              const numSpan = t.querySelector('.edu-tab-num');
              if (numSpan) {
                numSpan.classList.toggle('text-[#C6F3BF]', active);
                numSpan.classList.toggle('text-[#2A8A24]', !active);
              }
            });

            eduPanels.forEach((p) => {
              p.classList.toggle('hidden', p.getAttribute('data-edu-panel') !== targetId);
            });

            const idx = Number(targetId);
            if (eduMeta[idx] && eduPanelJp && eduPanelCount) {
              eduPanelJp.textContent = eduMeta[idx].jp;
              eduPanelCount.textContent = eduMeta[idx].count;
            }
          });
        });

        // 5. FAQ Accordion
        document.querySelectorAll('.faq-btn').forEach((btn) => {
          btn.addEventListener('click', () => {
            const expanded = btn.getAttribute('aria-expanded') === 'true';
            const body = btn.parentElement?.querySelector('.faq-body');
            const chevron = btn.querySelector('.faq-chevron');
            if (!body || !chevron) return;

            const next = !expanded;
            btn.setAttribute('aria-expanded', String(next));
            body.classList.toggle('is-open', next);
            chevron.classList.toggle('rotate-180', next);
            chevron.classList.toggle('text-[#2A8A24]', next);
            chevron.classList.toggle('text-[#5B665D]', !next);
          });
        });

        // 5b. Photo Slideshows (Tentang Kami & panel foto profil)
        const initFadeSlideshow = (root, config = {}) => {
          if (!root) return;

          const slideSelector = config.slideSelector || '[data-about-slide]';
          const dotSelector = config.dotSelector || '[data-slide-dot]';
          const interval = config.interval || 5000;
          const dotsRoot = config.dotsRoot || root;
          const slides = Array.from(root.querySelectorAll(slideSelector));
          const dots = Array.from(dotsRoot.querySelectorAll(dotSelector));
          const caption = root.querySelector('[data-slide-caption]');

          if (slides.length < 2) return;

          const activeDotClasses = (root.dataset.dotActive || 'w-6 bg-white').split(/\s+/).filter(Boolean);
          const inactiveDotClasses = (root.dataset.dotInactive || 'w-1.5 bg-white/60').split(/\s+/).filter(Boolean);

          let slideIndex = 0;
          let slideTimer = null;

          const showSlide = (nextIndex) => {
            slideIndex = (nextIndex + slides.length) % slides.length;

            slides.forEach((slide, index) => {
              const active = index === slideIndex;
              slide.classList.toggle('opacity-100', active);
              slide.classList.toggle('opacity-0', !active);
              slide.setAttribute('aria-hidden', String(!active));
            });

            dots.forEach((dot, index) => {
              const active = index === slideIndex;
              dot.classList.remove(...(active ? inactiveDotClasses : activeDotClasses));
              dot.classList.add(...(active ? activeDotClasses : inactiveDotClasses));
            });

            if (caption) {
              caption.textContent = slides[slideIndex].dataset.caption || '';
            }
          };

          const stopSlideshow = () => {
            if (slideTimer) {
              clearInterval(slideTimer);
              slideTimer = null;
            }
          };

          const startSlideshow = () => {
            stopSlideshow();
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              slideTimer = setInterval(() => showSlide(slideIndex + 1), interval);
            }
          };

          root.querySelector('[data-slide-prev]')?.addEventListener('click', () => {
            showSlide(slideIndex - 1);
            startSlideshow();
          });

          root.querySelector('[data-slide-next]')?.addEventListener('click', () => {
            showSlide(slideIndex + 1);
            startSlideshow();
          });

          dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
              showSlide(index);
              startSlideshow();
            });
          });

          root.addEventListener('mouseenter', stopSlideshow);
          root.addEventListener('mouseleave', startSlideshow);
          root.addEventListener('focusin', stopSlideshow);
          root.addEventListener('focusout', startSlideshow);

          startSlideshow();
        };

        initFadeSlideshow(document.querySelector('[data-about-slideshow]'));
        initFadeSlideshow(document.querySelector('[data-logo-slideshow]'), {
          slideSelector: '[data-logo-slide]',
          dotSelector: '[data-logo-dot]',
          interval: 4500,
        });

        // 6. Consultation Form Validation & Direct 1-Click WhatsApp Launch
        const form = document.getElementById('consult-form');
        const errorBox = document.getElementById('consult-error');
        const successBox = document.getElementById('consult-success');
        const resetBtn = document.getElementById('consult-reset-btn');
        const adminNumber = "6282174070452";
        const adminLabel = "Admin Resmi (0821-7407-0452)";

        if (form && errorBox && successBox) {
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fullNameInput = document.getElementById('fullName');
            const whatsappInput = document.getElementById('whatsapp');
            const fullName = fullNameInput.value.trim();
            const rawPhone = whatsappInput.value.replace(/[\s-]/g, '');
            const education = document.getElementById('education').value;
            const program = document.getElementById('programSelect').value;
            const notes = document.getElementById('notes').value.trim();

            if (fullName.length < 2) {
              errorBox.textContent = 'Mohon masukkan nama lengkap Anda.';
              errorBox.classList.remove('hidden');
              fullNameInput.focus();
              return;
            }

            if (!/^(?:\+?62|0)[0-9]{8,13}$/.test(rawPhone)) {
              errorBox.textContent = 'Mohon masukkan nomor WhatsApp yang valid (contoh: 082174070452).';
              errorBox.classList.remove('hidden');
              whatsappInput.focus();
              return;
            }

            errorBox.classList.add('hidden');

            const lines = [
              'Halo Admin LPK Yotsu Bagumi Medan, saya ingin berkonsultasi pendaftaran:',
              'Nama: ' + fullName,
              'No. WhatsApp: ' + rawPhone,
              'Pendidikan: ' + education,
              'Minat Program: ' + program,
            ];
            if (notes) lines.push('Catatan: ' + notes);

            const waUrl = 'https://wa.me/' + adminNumber + '?text=' + encodeURIComponent(lines.join('\n'));

            document.getElementById('confirm-name').textContent = fullName;
            document.getElementById('confirm-program').textContent = program;
            document.getElementById('confirm-admin').textContent = adminLabel;
            document.getElementById('confirm-phone').textContent = rawPhone;
            document.getElementById('confirm-edu').textContent = education;
            document.getElementById('confirm-wa-link').href = waUrl;

            const directLink = document.createElement('a');
            directLink.href = waUrl;
            directLink.target = '_blank';
            directLink.rel = 'noopener noreferrer';
            document.body.appendChild(directLink);
            directLink.click();
            directLink.remove();

            form.classList.add('hidden');
            successBox.classList.remove('hidden');
          });
        }

        if (resetBtn && form && successBox) {
          resetBtn.addEventListener('click', () => {
            successBox.classList.add('hidden');
            form.classList.remove('hidden');
          });
        }

        // 6b. Floating WhatsApp Concierge Toggle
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

        // 7. Lightweight IntersectionObserver Scroll Reveal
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