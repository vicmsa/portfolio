const iconCache = new Map();

function loadIcon(name, fileName) {
  if (!iconCache.has(name)) {
    const promise = fetch(`/images/icons/${fileName}.svg`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Icon "${name}" not found`);
        }

        return response.text();
      })
      .catch((error) => {
        iconCache.delete(name);
        throw error;
      });

    iconCache.set(name, promise);
  }

  return iconCache.get(name);
}

class SvgIcon extends HTMLElement {
  static observedAttributes = ["name", "size", "aria-hidden", "aria-label"];

  constructor() {
    super();

    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) {
      this.render();
    }
  }

  async render() {
    const name = this.getAttribute("name");

    if (!name) {
      this.shadowRoot.replaceChildren();

      return;
    }

    let fileName;

    switch (name) {
      case "external-link":
        fileName = "icon-arrow-up-right";
        break;
      case "forward":
        fileName = "icon-arrow-right-circle-filled";
        break;
      case "github":
        fileName = "icon-github-filled";
        break;
      case "linkedin":
        fileName = "icon-linkedin-filled";
        break;
      case "menu":
        fileName = "icon-menu";
        break;
      case "close":
        fileName = "icon-close";
        break;
      default:
        fileName = null;
    }

    try {
      let svg = await loadIcon(name, fileName);

      // Prevent an outdated request from replacing a newer icon.
      if (!this.isConnected || this.getAttribute("name") !== name) {
        return;
      }

      // Add "aria-hidden", "aria-label" and "role" attributes
      const parser = new DOMParser();
      const doc = parser.parseFromString(svg, "image/svg+xml");
      const svgElement = doc.querySelector("svg");

      if (svgElement) {
        const ariaHidden = this.getAttribute("aria-hidden");
        const ariaLabel = this.getAttribute("aria-label");
        const role = this.getAttribute("role");

        if (ariaHidden === 'true' || ariaHidden === 'false') { // valid boolean string
          svgElement.setAttribute("aria-hidden", ariaHidden);
        }

        if (ariaLabel) {
          svgElement.setAttribute("aria-label", ariaLabel);
        }

        if (role) {
          svgElement.setAttribute("role", role);
        }

        svg = svgElement.outerHTML;
      }

      // Set the size of the icon if the "size" attribute is specified
      const size = this.getAttribute("size");

      if (size && /^\d+(\.\d+)?$/.test(size)) { // valid number
        this.style.setProperty("--svg-icon-size", `${size}px`);
      } else {
        this.style.removeProperty("--svg-icon-size");
      }

      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: var(--svg-icon-size, 24px);
            height: var(--svg-icon-size, 24px);
            vertical-align: middle;
          }

          svg {
            display: block;
            width: 100%;
            height: 100%;
          }
        </style>

        ${svg}
      `;
    } catch (error) {
      console.error(error);

      if (this.getAttribute("name") === name) {
        this.shadowRoot.replaceChildren();
      }
    }
  }
}

customElements.define("svg-icon", SvgIcon);