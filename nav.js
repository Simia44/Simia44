class SiteNav extends HTMLElement {
  connectedCallback() {
    const base = this.getAttribute('base') || '';
    this.innerHTML = `
      <div class="main-nav-container"
        <nav>
          <a href="${base}index.html" class="main-nav-link">Home</a>
          <a href="${base}about.html" class="main-nav-link">About</a>
          <a href="${base}projects.html" class="main-nav-link">Projects</a>
        </nav>
      </div>`;
  }
}
customElements.define('site-nav', SiteNav);