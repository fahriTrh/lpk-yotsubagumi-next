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

        const galleryItems = [{"id":"item-1","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.47__2__638c53aa.webp","title":"Kunjungan Kuil Shizuoka Sengen, Jepang","cat":"01 \u00b7 KEHIDUPAN DI JEPANG","desc":"Rombongan alumni bersama pembimbing saat berwisata budaya di kawasan Kuil Shizuoka Sengen, Prefektur Shizuoka, Jepang."},{"id":"item-2","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.48__2__c6123158.webp","title":"Tim Pengajar \u0026 Staf Resmi LPK Yotsu Bagumi","cat":"02 \u00b7 GEDUNG LPK \u0026 PEMBERKASAN","desc":"Jajaran instruktur bahasa Jepang dan staf pengelola LPK Yotsu Bagumi Medan yang mendampingi peserta sejak hari pertama pendaftaran."},{"id":"item-3","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.48__1__b314ba55.webp","title":"Penyerahan Kontrak Kerja \u0026 Pendampingan Orang Tua","cat":"03 \u00b7 GEDUNG LPK \u0026 PEMBERKASAN","desc":"Proses penyerahan dokumen kontrak kerja secara transparan kepada peserta yang didampingi langsung oleh orang tua."},{"id":"item-4","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.45__3__0ea3478c.webp","title":"Musim Semi Sakura di Jepang","cat":"04 \u00b7 KEHIDUPAN DI JEPANG","desc":"Momen menikmati mekarnya bunga sakura pada musim semi bersama rekan kerja di Jepang."},{"id":"item-5","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.47__3__4207074e.webp","title":"Kelulusan Sekolah Bahasa di Jepang","cat":"05 \u00b7 KEHIDUPAN DI JEPANG","desc":"Penyerahan sertifikat kelulusan pendidikan bahasa Jepang bersama sensei di Jepang."},{"id":"item-6","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.47_1dc1f506.webp","title":"Musim Dingin \u0026 Snowboarding di Jepang","cat":"06 \u00b7 KEHIDUPAN DI JEPANG","desc":"Keseruan menikmati musim salju bersama teman kerja saat libur musim dingin di Jepang."},{"id":"item-7","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.46_12dfa3c0.webp","title":"Patung Hachiko, Shibuya Tokyo","cat":"07 \u00b7 KEHIDUPAN DI JEPANG","desc":"Alumni berkunjung ke kawasan ikonik Patung Chuken Hachiko di Stasiun Shibuya, Tokyo."},{"id":"item-8","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.46__1__d62ce30f.webp","title":"Kebersamaan Pekerja Indonesia di Jepang","cat":"08 \u00b7 KEHIDUPAN DI JEPANG","desc":"Solidaritas komunitas pekerja dan alumni Indonesia di Jepang."},{"id":"item-9","src":"\/assets\/aistudio\/WhatsApp_Image_2026-12-02_at_10.27.48_4812732f.webp","title":"Perjanjian Kerja Program Tokutei Ginou","cat":"09 \u00b7 GEDUNG LPK \u0026 PEMBERKASAN","desc":"Peserta program Tokutei Ginou (SSW) menunjukkan dokumen resmi Perjanjian Kerja di ruang LPK."},{"id":"item-10","src":"\/assets\/aistudio\/hero-yotsu-cropped.webp","title":"Peserta Pelatihan \u0026 Tim Pengajar di Halaman LPK","cat":"10 \u00b7 GEDUNG LPK \u0026 PEMBERKASAN","desc":"Kebersamaan peserta berseragam resmi LPK Yotsu Bagumi Medan bersama pengajar di Pancur Batu."},{"id":"item-11","src":"\/assets\/aistudio\/galeri-gedung-lpk.webp","title":"Gedung \u0026 Papan Informasi Resmi LPK","cat":"11 \u00b7 GEDUNG LPK \u0026 PEMBERKASAN","desc":"Fasad gedung dan papan nama resmi LPK Yotsu Bagumi Medan di Pancur Batu."},{"id":"item-12","src":"\/assets\/aistudio\/galeri-gathering-angkatan.webp","title":"Gathering Kebersamaan Angkatan","cat":"12 \u00b7 KEBERSAMAAN SISWA","desc":"Momen keakraban peserta pelatihan bersama pengajar untuk membangun kekompakan angkatan."},{"id":"item-13","src":"\/assets\/aistudio\/galeri-siswa-prestasi.webp","title":"Apresiasi \u0026 Kekompakan Peserta","cat":"13 \u00b7 KEBERSAMAAN SISWA","desc":"Peserta menunjukkan medali apresiasi kegiatan kebersamaan di teras gedung LPK."}];

        const filterBtns = document.querySelectorAll('.gallery-filter-btn');
        const cards = document.querySelectorAll('.gallery-card');
        const tallCards = document.querySelectorAll('[data-tall="true"]');

        filterBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterBtns.forEach((b) => {
              const active = b === btn;
              b.classList.toggle('bg-[#1B5C20]', active);
              b.classList.toggle('text-white', active);
              b.classList.toggle('text-[#5B665D]', !active);
            });
            cards.forEach((card) => {
              const cat = card.getAttribute('data-category');
              card.classList.toggle('hidden', filter !== 'all' && cat !== filter);
            });
            tallCards.forEach((card) => {
              const isAll = filter === 'all';
              card.classList.toggle('lg:row-span-2', isAll);
              card.classList.toggle('lg:min-h-[500px]', isAll);
              card.classList.toggle('min-h-[260px]', !isAll);
            });
          });
        });

        const modal = document.getElementById('lightbox-modal');
        const closeBtn = document.getElementById('lightbox-close');
        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');
        const modalImg = document.getElementById('lightbox-img');
        const modalTitle = document.getElementById('lightbox-title');
        const modalCat = document.getElementById('lightbox-cat');
        const modalDesc = document.getElementById('lightbox-desc');
        const descToggle = document.getElementById('lightbox-desc-toggle');
        const descToggleLabel = document.getElementById('lightbox-desc-toggle-label');
        const descToggleIcon = document.getElementById('lightbox-desc-toggle-icon');

        let activeIndex = 0;

        const setDescExpanded = (expanded) => {
          if (!modalDesc || !descToggle || !descToggleLabel || !descToggleIcon) return;
          descToggle.setAttribute('aria-expanded', String(expanded));
          modalDesc.classList.toggle('hidden', !expanded);
          descToggleLabel.textContent = expanded ? 'Sembunyikan Keterangan' : 'Lihat Keterangan';
          descToggleIcon.textContent = expanded ? '−' : '+';
        };

        const openLightbox = (idx) => {
          const item = galleryItems[idx];
          if (!item || !modal) return;
          activeIndex = idx;

          if (modalCat) modalCat.textContent = item.cat;
          if (modalTitle) modalTitle.textContent = item.title;
          if (modalDesc) modalDesc.textContent = item.desc;
          if (modalImg) {
            modalImg.src = item.src;
            modalImg.alt = item.title;
          }

          setDescExpanded(false);
          modal.classList.remove('hidden');
          modal.classList.add('flex');
        };

        const closeModal = () => {
          if (!modal) return;
          modal.classList.add('hidden');
          modal.classList.remove('flex');
        };

        document.querySelectorAll('.lightbox-trigger').forEach((trigger) => {
          trigger.addEventListener('click', () => {
            const idx = Number(trigger.getAttribute('data-lightbox-index') || 0);
            openLightbox(idx);
          });
        });

        if (descToggle) {
          descToggle.addEventListener('click', () => {
            const isExpanded = descToggle.getAttribute('aria-expanded') === 'true';
            setDescExpanded(!isExpanded);
          });
        }

        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            if (!galleryItems.length) return;
            openLightbox((activeIndex - 1 + galleryItems.length) % galleryItems.length);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            if (!galleryItems.length) return;
            openLightbox((activeIndex + 1) % galleryItems.length);
          });
        }

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (modal) {
          modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
          });
        }

        document.addEventListener('keydown', (e) => {
          if (!modal || modal.classList.contains('hidden')) return;
          if (e.key === 'Escape') closeModal();
          if (e.key === 'ArrowLeft' && galleryItems.length) openLightbox((activeIndex - 1 + galleryItems.length) % galleryItems.length);
          if (e.key === 'ArrowRight' && galleryItems.length) openLightbox((activeIndex + 1) % galleryItems.length);
        });

        const params = new URLSearchParams(window.location.search);
        const requestedId = params.get('item');
        if (requestedId) {
          const foundIdx = galleryItems.findIndex((g) => g.id === requestedId);
          if (foundIdx !== -1) openLightbox(foundIdx);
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
            { threshold: 0.05 }
          );
          revealEls.forEach((el) => observer.observe(el));
        }
      })();