SAWT AI — Free Edition
====================

Files:
- index.html: public website
- admin.html: separate admin interface
- style.css / app.js: public site styles and browser speech preview
- admin.js: local demo admin settings

Zero-cost deployment:
- Upload this folder to a GitHub repository.
- Enable GitHub Pages from repository Settings > Pages.
- Public page: /index.html
- Separate admin demo: /admin.html

IMPORTANT LIMITATIONS:
1. The current speech preview uses browser/device speech synthesis. Voice availability and dialect quality vary by device.
2. It is not cloud AI voice generation and does not guarantee downloadable MP3.
3. Admin settings are stored only in the browser's localStorage. They do not sync to other visitors or devices.
4. Do not expose admin.html as a real private admin panel. It has no secure authentication.
5. To make changes global and secure while keeping costs at zero initially, connect a Supabase free project with server-side role checks. Free tiers have quotas and may change.
6. Real celebrity voice cloning requires explicit permission and appropriate licensing. No celebrity voice is included by default.
