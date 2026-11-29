import React from "react";

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="py-24 max-w-xl mx-auto px-6 text-center space-y-4">
          <h1 className="text-2xl font-display font-bold text-white">
            Something went wrong while rendering this page.
          </h1>
          <p className="text-sm text-slate-300">
            Please refresh the page or return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.assign("/");
            }}
            className="px-5 py-2.5 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
