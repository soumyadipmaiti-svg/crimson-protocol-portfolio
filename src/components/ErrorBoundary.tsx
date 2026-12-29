import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { failed: boolean };

/**
 * Last line of defence: a failed render must not leave a blank page.
 * There is no backend to log to, so the error goes to the browser console and
 * the visitor gets a readable fallback with a reload control.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[CRIMSON PROTOCOL] render error", error, info.componentStack);
  }

  private reload = () => {
    window.location.assign("/");
  };

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="error-fallback">
        <span className="mono">SIGNAL LOST — 500</span>
        <h1>That part did not load.</h1>
        <p>
          Something broke while drawing this page. The rest of the site is fine.
        </p>
        <div className="error-actions">
          <button className="btn btn-solid" type="button" onClick={this.reload}>
            Back to the portfolio
          </button>
          <button
            className="btn btn-line"
            type="button"
            onClick={() => window.location.reload()}
          >
            Reload this page
          </button>
        </div>
      </div>
    );
  }
}
