import { initializeNavigation } from "../navigation.js";

class PageSection extends HTMLElement {
  async connectedCallback() {
    if (this.loaded) {
      this.initialize();
      return;
    }

    const controller = new AbortController();
    this.controller = controller;

    try {
      const response = await fetch(this.constructor.templateUrl, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Failed to load ${this.constructor.templateUrl}: ${response.status}`);
      }

      const html = await response.text();

      if (controller.signal.aborted) {
        return;
      }

      this.innerHTML = html;
      this.initialize();
      this.loaded = true;
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error(error);
        this.textContent = `Unable to load the page ${this.constructor.sectionName}.`;
      }
    }
  }

  disconnectedCallback() {
    this.controller?.abort();
    this.cleanup?.();
    this.cleanup = null;
  }

  initialize() {}
}

class PageHeader extends PageSection {
  static templateUrl = "/scripts/components/page-header.html";
  static sectionName = "header";

  initialize() {
    this.cleanup = initializeNavigation(this);
  }
}

class PageFooter extends PageSection {
  static templateUrl = "/scripts/components/page-footer.html";
  static sectionName = "footer";
}

customElements.define("page-header", PageHeader);
customElements.define("page-footer", PageFooter);
