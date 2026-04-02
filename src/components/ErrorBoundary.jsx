import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 40, color: '#ff4444', background: '#020208', minHeight: '100vh', fontFamily: 'monospace' }}>
          <h2 style={{ marginBottom: 16 }}>Something went wrong.</h2>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 20 }}>{this.state.error?.toString()}</pre>
          <button
            onClick={() => window.location.reload()}
            style={{ padding: "10px 20px", background: '#ff4444', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: 'monospace' }}>
            Reload Application
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
