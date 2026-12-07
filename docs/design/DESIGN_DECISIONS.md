# ShipShape Design Decisions Log

1. **Precision Control Center Layout:** Adopted a dense-yet-breathable 1px-bordered panel grid (inspired by enterprise CI/CD and quality control centers) rather than soft marketing cards.
2. **CSS Custom Properties + Tailwind v4:** Theme tokens live in `globals.css` so Light/Dark switching is instantaneous and zero-flicker.
3. **Persistent Mode Toggle:** Beginner Mode vs. Engineering Mode lives in the persistent sidebar footer so users can switch explanations vs. raw evidence on any screen without losing context.
4. **Mobile-First Drawer + Desktop Rail:** Desktop (`lg+`) renders a fixed 264px workflow sidebar; tablet/mobile collapse into an accessible slide-over navigation drawer.
