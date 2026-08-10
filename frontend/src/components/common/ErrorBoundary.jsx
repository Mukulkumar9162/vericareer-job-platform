import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      message: error?.message || "Something unexpected happened.",
    };
  }

  componentDidCatch(error, info) {
    console.error("VeriCareer UI error:", error, info);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="error-boundary page-shell">
        <div className="error-boundary-card glass">
          <span className="section-kicker">Recovery mode</span>
          <h1>That screen hit a snag.</h1>
          <p>{this.state.message}</p>
          <button
            className="ui-btn ui-btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload VeriCareer
          </button>
        </div>
      </div>
    );
  }
}
