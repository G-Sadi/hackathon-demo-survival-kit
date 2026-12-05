import React from "react";

/**
 * ASL Spectra — Hackathon Demo Error Boundary
 * Stops unexpected judge inputs from triggering a React White Screen of Death.
 */
export default class DemoErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || "Unexpected runtime error",
    };
  }

  componentDidCatch(error, info) {
    console.error("[DemoErrorBoundary caught]:", error, info);
  }

  handleRecover = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  handleSafeDemoMode = () => {
    const url = new URL(window.location.href);
    url.searchParams.set("demo", "true");
    window.location.href = url.toString();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            background: "#080B10",
            color: "#FFFFFF",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "system-ui, sans-serif",
            padding: "24px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              maxWidth: "460px",
              padding: "28px",
              borderRadius: "16px",
              background: "rgba(18, 24, 38, 0.92)",
              border: "1px solid rgba(255, 51, 82, 0.5)",
            }}
          >
            <h2 style={{ margin: "0 0 10px", color: "#14F195" }}>
              Safe Recovery Mode Active
            </h2>
            <p style={{ margin: "0 0 20px", opacity: 0.8, fontSize: "14px" }}>
              Caught a runtime issue ({this.state.errorMessage}) without crashing the app.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button
                onClick={this.handleRecover}
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#2CE6FF",
                  color: "#041017",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Retry View
              </button>
              <button
                onClick={this.handleSafeDemoMode}
                style={{
                  padding: "10px 18px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#14F195",
                  color: "#04140C",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Launch Safe Demo Mode
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
