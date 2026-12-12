import {createElement, createRoot} from './react-runtime.generated.js';

export {EvaCountdownDigits} from './seven-seg.js';
export {EvaStatTile} from './stat-tile.react.js';
export {EvaStatusPlate} from './status-plate.react.js';
export {EvaResponseCountdown} from './response-countdown.react.js';

export function mountReadout(container, Component) {
  const root = createRoot(container);

  return {
    render(props) {
      root.render(createElement(Component, props));
    },
    unmount() {
      root.unmount();
    }
  };
}
