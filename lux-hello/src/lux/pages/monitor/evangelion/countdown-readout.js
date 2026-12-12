import {css} from 'lit';
import {customElement} from 'lit/decorators.js';
import {EvaReactReadout} from './react-readout.js';

@customElement('x-example-luxhello-eva-countdown')
export default class EvaCountdownReadout extends EvaReactReadout {
  static reactExport = 'EvaCountdownDigits';
  // The enclosing timer provides the accessible name.
  static visualOnly = true;

  static properties = {
    tenths: {type: Number}
  };

  static styles = [EvaReactReadout.styles, css`
    :host {
      --eva-segment-on: #ff2218;
      --eva-segment-off: #150909;
    }

    .mount {
      inline-size: min(72cqi, 21rem);
    }

    .mount > svg {
      display: block;
      inline-size: 100%;
      block-size: auto;
    }

    .eu-7seg-on {
      fill: var(--eva-segment-on);
    }

    .eu-7seg-off {
      fill: var(--eva-segment-off);
    }
  `];

  constructor() {
    super();
    this.tenths = 0;
  }

  get reactProps() {
    const seconds = Math.floor(this.tenths / 10);
    return {
      mins: String(Math.floor(seconds / 60)),
      secs: String(seconds % 60).padStart(2, '0'),
      centis: String((this.tenths % 10) * 10).padStart(2, '0')
    };
  }
}
