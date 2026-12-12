import {css, html, isServer, nothing} from 'lit';
import {AIUXElement} from '@servicenow/aiux/aiux-components-core';

export class EvaReactReadout extends AIUXElement {
  static styles = css`
    :host {
      display: block;
      min-inline-size: 0;
    }

    .mount:empty,
    .mount:not(:empty) + slot {
      display: none;
    }
  `;

  connectedCallback() {
    super.connectedCallback();
    if (!isServer && this.hasUpdated) this.requestUpdate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._loading = undefined;
    this._readout?.unmount();
    this._readout = undefined;
  }

  updated() {
    if (isServer || !this.isConnected) return;
    if (this._readout) {
      this._readout.render(this.reactProps);
      return;
    }
    if (this._loading) return;

    const loading = import('./react-renderer.js');
    this._loading = loading;
    loading
      .then(renderer => {
        if (this._loading !== loading || !this.isConnected) return;
        this._readout = renderer.mountReadout(
          this.renderRoot.querySelector('.mount'),
          renderer[this.constructor.reactExport]
        );
        this._readout.render(this.reactProps);
      })
      .catch(error => {
        if (this._loading === loading) {
          console.warn('Could not load the Evangelion readout', error);
        }
      });
  }

  renderFallback() {
    return nothing;
  }

  render() {
    return html`
      <div
        class="mount"
        aria-hidden=${this.constructor.visualOnly ? 'true' : nothing}
      ></div>
      <slot>${this.renderFallback()}</slot>
    `;
  }
}
