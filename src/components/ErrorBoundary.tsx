import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("ATIL CIRCLE render error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-state">
          <p className="error-state__brand">ATIL CIRCLE</p>
          <h1 className="error-state__title">Something interrupted the page.</h1>
          <p className="error-state__copy">
            Reload to return to the café. If the problem continues, please try
            again later.
          </p>
          <button
            type="button"
            className="button"
            onClick={() => window.location.reload()}
          >
            Reload the page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
